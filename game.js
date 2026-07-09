/* ==========================================================================
   SPELL.IO MAIN GAME ENGINE & LOGIC CONROLLER
   ========================================================================== */

const { Engine, World, Bodies, Body, Vector, Events } = Matter;

class SpellGame {
    constructor() {
        this.engine = null;
        this.world = null;
        
        // Game states
        this.state = 'lobby'; // 'lobby', 'playing', 'gameover'
        this.lastTime = 0;
        
        // Game Entities
        this.player = null;
        this.projectiles = [];
        this.gems = [];
        this.elementSpheres = [];
        this.walls = [];
        
        // Game Configuration
        this.maxBots = 19; // 20 players total
        this.baseArenaRadius = 900;
        this.arenaRadius = 900;
        this.arenaMinRadius = 220;
        this.shrinkDelay = 15000; // time before arena starts shrinking (15s)
        this.shrinkSpeed = 3.5;    // radius units per second
        this.maxGems = 45;
        this.maxSpheres = 4;

        // Physics / Knockback tuning
        // baseFrictionAir = normal drag while a mage is moving under their own power.
        // slideFrictionAir = drag used briefly after being hit, so a knocked-back mage
        // actually slides across the arena like on ice instead of stopping instantly.
        this.baseFrictionAir = 0.12;
        this.slideFrictionAir = 0.018;
        
        // Match metrics
        this.matchStartTime = 0;
        this.matchDuration = 0;
        this.playerKills = 0;
        this.rank = 20;
        
        // Keys & Inputs state
        this.keys = {};
        this.mouseScreenX = 0;
        this.mouseScreenY = 0;
        this.mouseWorldX = 0;
        this.mouseWorldY = 0;
        
        this.canvas = null;
        this.ctx = null;
    }

    init() {
        // Create Matter.js Engine
        this.engine = Engine.create({
            gravity: { x: 0, y: 0 } // Top-down game has no gravity
        });
        this.world = this.engine.world;

        // Hook canvas
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas.getContext('2d');
        
        renderer.init(this.canvas);
        
        // Register Input Event Listeners
        this.registerInputListeners();

        // Register Collision Listeners
        this.registerCollisionListeners();

        // UI Event Listeners
        const btnPlay = document.getElementById('btn-play');
        const btnRestart = document.getElementById('btn-restart');
        
        if (btnPlay) {
            btnPlay.addEventListener('click', () => {
                sound.resume();
                this.startGame();
            });
        }
        
        if (btnRestart) {
            btnRestart.addEventListener('click', () => {
                this.state = 'lobby';
                document.getElementById('game-over').classList.add('hidden');
                document.getElementById('main-menu').classList.remove('hidden');
                shop.updateAvatarPreview();
                shop.populateDropdowns();
            });
        }

        // Start animation loop
        requestAnimationFrame((t) => this.loop(t));
    }

    registerInputListeners() {
        // Keyboard down
        window.addEventListener('keydown', (e) => {
            const key = e.key.toLowerCase();
            this.keys[key] = true;
            sound.resume();
            
            // Cast special spell on Space key
            if (e.key === ' ' || e.key === 'Spacebar') {
                e.preventDefault();
                if (this.state === 'playing') {
                    this.castSpecialSpell();
                }
            }
        });

        // Keyboard up
        window.addEventListener('keyup', (e) => {
            const key = e.key.toLowerCase();
            this.keys[key] = false;
        });

        // Mouse coordinates mapping
        window.addEventListener('mousemove', (e) => {
            this.mouseScreenX = e.clientX;
            this.mouseScreenY = e.clientY;
        });

        // Mouse click triggers
        window.addEventListener('mousedown', (e) => {
            sound.resume();
            if (this.state !== 'playing') return;

            if (e.button === 0) {
                // Left Click: Basic Attack
                this.castBasicSpell();
            } else if (e.button === 2) {
                // Right Click: Special Attack
                e.preventDefault();
                this.castSpecialSpell();
            }
        });

        // Prevent browser context menu on right click
        window.addEventListener('contextmenu', e => e.preventDefault());
    }

    registerCollisionListeners() {
        Events.on(this.engine, 'collisionStart', (event) => {
            const pairs = event.pairs;
            pairs.forEach(pair => {
                const bodyA = pair.bodyA;
                const bodyB = pair.bodyB;

                // 1. PROJECTILE COLLISION WITH PLAYERS/BOTS
                if (bodyA.label === 'projectile' || bodyB.label === 'projectile') {
                    const projBody = bodyA.label === 'projectile' ? bodyA : bodyB;
                    const charBody = bodyA.label === 'projectile' ? bodyB : bodyA;

                    if (charBody.label === 'player' || charBody.label === 'bot') {
                        if (projBody.gameObject && charBody.gameObject) {
                            this.handleProjectileHit(projBody.gameObject, charBody.gameObject, pair.collision.normal);
                        }
                    } else if (charBody.label === 'wall') {
                        if (projBody.gameObject) {
                            this.destroyProjectile(projBody.gameObject);
                            sound.playHit();
                        }
                    }
                }

                // 2. CHARACTER COLLISION WITH GEMS (SENSOR)
                if (bodyA.label === 'gem' || bodyB.label === 'gem') {
                    const gemBody = bodyA.label === 'gem' ? bodyA : bodyB;
                    const charBody = bodyA.label === 'gem' ? bodyB : bodyA;

                    if ((charBody.label === 'player' || charBody.label === 'bot') && charBody.gameObject) {
                        this.collectGem(charBody.gameObject, gemBody);
                    }
                }

                // 3. CHARACTER COLLISION WITH ELEMENT SPHERES (SENSOR)
                if (bodyA.label === 'sphere' || bodyB.label === 'sphere') {
                    const sphereBody = bodyA.label === 'sphere' ? bodyA : bodyB;
                    const charBody = bodyA.label === 'sphere' ? bodyB : bodyA;

                    if ((charBody.label === 'player' || charBody.label === 'bot') && charBody.gameObject) {
                        this.collectElementSphere(charBody.gameObject, sphereBody);
                    }
                }
            });
        });
    }

    startGame() {
        // Transition screens
        document.getElementById('main-menu').classList.add('hidden');
        document.getElementById('game-hud').classList.remove('hidden');
        
        // Reset variables
        this.arenaRadius = this.baseArenaRadius;
        this.projectiles.forEach(p => World.remove(this.world, p.body));
        this.projectiles = [];
        
        this.gems.forEach(g => World.remove(this.world, g));
        this.gems = [];
        
        this.elementSpheres.forEach(s => World.remove(this.world, s));
        this.elementSpheres = [];

        this.walls.forEach(w => World.remove(this.world, w.body));
        this.walls = [];

        botManager.reset();
        
        // Clear engine and build fresh
        World.clear(this.world);
        this.engine.timing.timestamp = 0;
        
        this.matchStartTime = Date.now();
        this.playerKills = 0;
        this.rank = 20;

        // Update HUD
        this.updateHUDKills();

        // Spawn local player
        const nickname = document.getElementById('nickname-input').value.trim() || t('menu.defaultNickname');
        const robe = shop.getEquippedRobeDetails();
        const hat = shop.getEquippedHatDetails();
        const trail = shop.getEquippedTrailDetails();

        const playerBody = Bodies.circle(0, 0, 22, {
            frictionAir: this.baseFrictionAir,
            density: 0.001,
            restitution: 0.1,
            label: 'player'
        });

        this.player = {
            id: 'player',
            name: nickname,
            body: playerBody,
            radius: 22,
            
            // Stats
            weight: 100,
            maxWeight: 100,
            xp: 0,
            level: 1,
            kills: 0,
            isDead: false,
            
            // Spell limits
            lastBasicShot: 0,
            lastSpecialShot: 0,
            cooldownBasic: 500, // ms
            cooldownSpecial: 4000,
            
            // Visual / cosmetics
            robe: robe,
            hat: hat,
            trail: trail,
            perks: { weightBonus: 0, knockbackBonus: 0, cooldownBonus: 0 },
            element: null,
            frozen: false,
            frozenTimer: 0,
            
            visualScale: 1.0,
            opacity: 1.0,
            isFalling: false,
            fallTime: 0,

            // Knockback slide state - while slideUntil is in the future, the body
            // has reduced friction and no self-imposed max speed cap, so a hit
            // actually sends the mage sliding across the ice-like arena floor.
            slideUntil: null
        };
        shop.applyEquippedPerksToCharacter(this.player);

        playerBody.gameObject = this.player;
        World.add(this.world, playerBody);

        // Spawn Bots
        for (let i = 0; i < this.maxBots; i++) {
            // Spawn in circular formation around center
            const angle = (Math.PI * 2 / this.maxBots) * i;
            const dist = 300 + Math.random() * 450;
            const bx = Math.cos(angle) * dist;
            const by = Math.sin(angle) * dist;
            botManager.createBot(this, bx, by);
        }

        // Spawn Initial Loot Gems
        for (let i = 0; i < this.maxGems; i++) {
            this.spawnGem();
        }

        // Spawn Initial Element Spheres
        for (let i = 0; i < this.maxSpheres; i++) {
            this.spawnElementSphere();
        }

        // Announce Lobby Start
        this.announceKillFeed(t('feed.join', { name: this.player.name }));
        this.updateLeaderboard();

        // Reset HUD Elements
        this.updateHUDWeight();
        this.updateHUDXP();
        this.updateHUDSpellCooldowns(0, 0);
        this.updateHUDElement();

        // Trigger loop start
        this.state = 'playing';
        sound.playLevelUp(); // Sound start chord
    }

    loop(time) {
        requestAnimationFrame((t) => this.loop(t));

        let dt = (time - this.lastTime) / 1000;
        // Cap dt to prevent massive jumps when tab becomes inactive
        if (dt > 0.1) dt = 0.1;
        this.lastTime = time;

        if (this.state === 'playing') {
            this.updateGameplay(dt);
        }

        // Render scene
        renderer.draw(this);
        
        // Update visual particles
        renderer.updateParticles(dt);
    }

    updateGameplay(dt) {
        const timeNow = Date.now();
        this.matchDuration = Math.floor((timeNow - this.matchStartTime) / 1000);

        // 1. Tick Matter.js Physics Engine
        Engine.update(this.engine, dt * 1000);

        // 2. Track Screen Mouse to World Coordinates for camera offset
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        this.mouseWorldX = (this.mouseScreenX - cx) / renderer.zoom + renderer.camX;
        this.mouseWorldY = (this.mouseScreenY - cy) / renderer.zoom + renderer.camY;

        // 3. Process Player Inputs & Rotation (Look at mouse)
        if (!this.player.isDead && !this.player.frozen) {
            // Apply Movement Force
            let moveX = 0;
            let moveY = 0;

            if (this.keys['w'] || this.keys['arrowup']) moveY = -1;
            if (this.keys['s'] || this.keys['arrowdown']) moveY = 1;
            if (this.keys['a'] || this.keys['arrowleft']) moveX = -1;
            if (this.keys['d'] || this.keys['arrowright']) moveX = 1;

            // Normalize diagonal vector
            if (moveX !== 0 && moveY !== 0) {
                const len = Math.hypot(moveX, moveY);
                moveX /= len;
                moveY /= len;
            }

            const speed = 0.0042 + (this.player.level * 0.0004); // Scale speed with level
            Body.applyForce(this.player.body, this.player.body.position, {
                x: moveX * speed,
                y: moveY * speed
            });

            // Rotate Player body to point towards the world mouse
            const pPos = this.player.body.position;
            const lookAngle = Math.atan2(this.mouseWorldY - pPos.y, this.mouseWorldX - pPos.x);
            Body.setAngle(this.player.body, lookAngle);

            // While actively sliding from a hit, skip the self-movement speed cap
            // entirely so the knockback velocity isn't clipped away instantly.
            const playerSliding = this.player.slideUntil && timeNow < this.player.slideUntil;
            if (!playerSliding) {
                // Limit player maximum speed
                const vel = this.player.body.velocity;
                const curSpeed = Math.hypot(vel.x, vel.y);
                const maxSpeed = 4.0 + (this.player.level * 0.3);
                if (curSpeed > maxSpeed) {
                    Body.setVelocity(this.player.body, {
                        x: (vel.x / curSpeed) * maxSpeed,
                        y: (vel.y / curSpeed) * maxSpeed
                    });
                }
            }

            // Sync quests progress (Survival time)
            quests.trackProgress('survive', dt);
        }

        // Restore normal grip once the post-hit slide window has expired
        if (this.player.slideUntil && timeNow >= this.player.slideUntil) {
            this.player.body.frictionAir = this.baseFrictionAir;
            this.player.slideUntil = null;
        }

        // 4. Update Player Frozen state
        if (this.player.frozen) {
            this.player.frozenTimer -= dt;
            Body.setVelocity(this.player.body, { x: 0, y: 0 });
            if (this.player.frozenTimer <= 0) {
                this.player.frozen = false;
            }
        }

        // 5. Update AI Bots
        botManager.update(this, dt);

        // 6. Arena Collapse / Shrinking Logic
        if (timeNow - this.matchStartTime > this.shrinkDelay) {
            // Shrink radius
            this.arenaRadius = Math.max(this.arenaMinRadius, this.arenaRadius - this.shrinkSpeed * dt);
            
            // Show HUD announcement periodically
            const announceEl = document.getElementById('hud-announcement');
            if (announceEl) {
                announceEl.classList.remove('hidden');
            }
            
            // Update shrink HUD bar
            const barFill = document.getElementById('shrink-progress-fill');
            const timerText = document.getElementById('shrink-timer-text');
            if (barFill && timerText) {
                barFill.classList.add('danger');
                const pct = ((this.arenaRadius - this.arenaMinRadius) / (this.baseArenaRadius - this.arenaMinRadius)) * 100;
                barFill.style.width = `${pct}%`;
                timerText.textContent = t('hud.shrinking', { radius: Math.round(this.arenaRadius) });
            }
        } else {
            // Lobby pre-shrink period display
            const barFill = document.getElementById('shrink-progress-fill');
            const timerText = document.getElementById('shrink-timer-text');
            if (barFill && timerText) {
                const elapsed = timeNow - this.matchStartTime;
                const pct = 100 - (elapsed / this.shrinkDelay) * 100;
                barFill.style.width = `${pct}%`;
                timerText.textContent = t('hud.shrinkCountdown', { sec: Math.ceil((this.shrinkDelay - elapsed) / 1000) });
            }
        }

        // Check falling outside arena for Player
        this.checkAbyssFall(this.player, dt);

        // Check falling for Bots
        botManager.bots.forEach(bot => this.checkAbyssFall(bot, dt));

        // 7. Update Walls Lifespan
        this.updateWalls(dt);

        // 8. Update HUD spell cooldowns overlays
        this.updateHUDSpellCooldowns(timeNow);

        // 9. Update Leaderboard periodically (every 1 second approx)
        if (Math.random() < 0.02) {
            this.updateLeaderboard();
        }
    }

    checkAbyssFall(char, dt) {
        if (char.isDead) return;

        const pos = char.body.position;
        const dist = Math.hypot(pos.x, pos.y);

        if (dist > this.arenaRadius) {
            // Character is falling into the abyss!
            if (!char.isFalling) {
                char.isFalling = true;
                char.fallTime = 0;
                // Play falling audio
                if (char.id === 'player') {
                    sound.playLose();
                } else {
                    sound.playHit();
                }
            }
            
            char.fallTime += dt;
            char.visualScale = Math.max(0, 1.0 - char.fallTime / 1.2);
            char.opacity = Math.max(0, 1.0 - char.fallTime / 1.2);

            // Turn off physics collision when falling so they float out
            char.body.collisionFilter.mask = 0;

            if (char.fallTime >= 1.2) {
                this.eliminateCharacter(char);
            }
        } else if (char.isFalling && dist < this.arenaRadius) {
            // Saved! Back on solid platform
            char.isFalling = false;
            char.visualScale = 1.0;
            char.opacity = 1.0;
            char.body.collisionFilter.mask = 0xFFFFFFFF; // restore collisions
        }
    }

    eliminateCharacter(char) {
        char.isDead = true;

        // Check who killed them
        let killerName = "";
        let isMeKiller = false;

        if (char.lastDamagedBy && (Date.now() - char.lastDamagedTime < 7000)) {
            const killer = char.lastDamagedBy;
            killer.kills++;
            killerName = killer.name;
            
            if (killer.id === 'player') {
                this.playerKills++;
                this.updateHUDKills();
                isMeKiller = true;
                
                // Track Quest progress
                quests.trackProgress('kill', 1);
            }
        }

        // Announce
        if (killerName !== "") {
            const killerClass = isMeKiller ? 'killer me' : 'killer';
            const victimClass = char.id === 'player' ? 'victim me' : 'victim';
            this.announceKillFeed(t('feed.kill', { killerClass, killer: killerName, victimClass, victim: char.name }));
        } else {
            const victimClass = char.id === 'player' ? 'victim me' : 'victim';
            this.announceKillFeed(t('feed.fall', { victimClass, name: char.name }));
        }

        // Process deaths
        if (char.id === 'player') {
            // Player died! Game over
            this.rank = botManager.bots.filter(b => !b.isDead).length + 1;
            this.endMatch(false);
        } else {
            // Bot died
            botManager.removeBot(this, char);
            
            // Check remaining count
            const remainingCount = botManager.bots.filter(b => !b.isDead).length + (this.player.isDead ? 0 : 1);
            document.getElementById('hud-players-alive').textContent = remainingCount;

            // Check if player won
            if (remainingCount === 1 && !this.player.isDead) {
                this.rank = 1;
                this.endMatch(true);
            }
        }

        this.updateLeaderboard();
    }

    endMatch(isVictory) {
        this.state = 'gameover';
        
        // Hide HUD, Show Game Over Screen
        document.getElementById('game-hud').classList.add('hidden');
        const gameOverScreen = document.getElementById('game-over');
        gameOverScreen.classList.remove('hidden');

        // Play End Audio
        if (isVictory) {
            sound.playWin();
        } else {
            sound.playLose();
        }

        // Set Stats values
        const titleEl = document.getElementById('game-over-title');
        const subtitleEl = document.getElementById('game-over-subtitle');
        
        if (isVictory) {
            titleEl.textContent = t('gameover.win');
            titleEl.className = "win";
            subtitleEl.textContent = t('gameover.winSubtitle');
            subtitleEl.className = "success";
        } else {
            titleEl.textContent = t('gameover.lose');
            titleEl.className = "";
            subtitleEl.textContent = t('gameover.loseSubtitle');
            subtitleEl.className = "danger";
        }

        document.getElementById('stat-rank').textContent = `#${this.rank}`;
        document.getElementById('stat-kills').textContent = this.playerKills;
        document.getElementById('stat-level').textContent = this.player.level;

        // Calculate coins: Rank placement bonus + Kills bonus
        // Rank 1: 100 coins, Rank 2: 70 coins, Rank 3: 50, otherwise 10 + kills*15
        const placementCoins = this.rank === 1 ? 100 : (this.rank === 2 ? 70 : (this.rank === 3 ? 50 : 10));
        const killCoins = this.playerKills * 15;
        const totalCoins = placementCoins + killCoins;
        
        shop.addCoins(totalCoins);

        // Premium currency reward - only meaningful placements earn Кристали Мани,
        // keeping gems feeling special rather than trivially farmable every match.
        const gemReward = this.rank === 1 ? 5 : (this.rank <= 3 ? 3 : 0);
        if (gemReward > 0) shop.addGems(gemReward);

        document.getElementById('stat-coins').innerHTML = `+${totalCoins} <i class="fa-solid fa-coins"></i>` +
            (gemReward > 0 ? ` <span class="gold-text" style="color:#f72585;">+${gemReward} <i class="fa-solid fa-gem"></i></span>` : '');

        // Render Quests list inside summary showing completes
        const sumQuestList = document.getElementById('summary-quests-list');
        if (sumQuestList) {
            sumQuestList.innerHTML = '';
            quests.questsList.forEach(q => {
                const div = document.createElement('div');
                div.className = `summary-quest-item ${q.completed ? 'completed' : ''}`;
                const questDesc = t('quest.' + q.id, { target: q.target });
                const statusText = q.completed ? t('gameover.completed') : `${q.progress}/${q.target}`;
                div.innerHTML = `<span>${questDesc}</span> <span>${statusText}</span>`;
                sumQuestList.appendChild(div);
            });
        }
    }

    // --- MAGICAL SPELLS SYSTEM ---

    castBasicSpell() {
        const timeNow = Date.now();
        if (timeNow - this.player.lastBasicShot < this.player.cooldownBasic) return;

        this.player.lastBasicShot = timeNow;
        
        // Calculate angle from player position to cursor
        const pPos = this.player.body.position;
        const angle = Math.atan2(this.mouseWorldY - pPos.y, this.mouseWorldX - pPos.x);

        // Spawn spell projectile
        this.spawnProjectile(
            pPos.x + Math.cos(angle) * (this.player.radius + 5),
            pPos.y + Math.sin(angle) * (this.player.radius + 5),
            angle,
            this.player,
            false // basic
        );

        // Play Sound
        sound.playShot();
    }

    castSpecialSpell() {
        if (!this.player.element) return; // Must have an element
        
        const timeNow = Date.now();
        if (timeNow - this.player.lastSpecialShot < this.player.cooldownSpecial) return;

        this.player.lastSpecialShot = timeNow;
        
        const pPos = this.player.body.position;
        const angle = Math.atan2(this.mouseWorldY - pPos.y, this.mouseWorldX - pPos.x);

        const element = this.player.element;

        if (element === 'fire') {
            // Fireball: launches explosive projectile
            this.spawnProjectile(
                pPos.x + Math.cos(angle) * (this.player.radius + 5),
                pPos.y + Math.sin(angle) * (this.player.radius + 5),
                angle,
                this.player,
                true // special
            );
            sound.playWind(); // sound of launching fire
        } else if (element === 'water') {
            // Ice Shard: launches freezing projectile
            this.spawnProjectile(
                pPos.x + Math.cos(angle) * (this.player.radius + 5),
                pPos.y + Math.sin(angle) * (this.player.radius + 5),
                angle,
                this.player,
                true
            );
            sound.playFreeze();
        } else if (element === 'air') {
            // Wind Blast: push force area around caster
            this.castAirWindBlast(this.player);
            sound.playWind();
        } else if (element === 'earth') {
            // Stone Wall: place physical rock wall at target position (limit range)
            const targetDist = Math.hypot(this.mouseWorldX - pPos.x, this.mouseWorldY - pPos.y);
            const range = Math.min(targetDist, 180);
            
            const wallX = pPos.x + Math.cos(angle) * range;
            const wallY = pPos.y + Math.sin(angle) * range;

            this.castEarthWall(this.player, wallX, wallY);
            sound.playWall();
        }

        // Consume Element sphere spell charge
        this.player.element = null;
        this.updateHUDElement();

        // Track Daily Quest progress
        quests.trackProgress('collect_orb', 1);
    }

    spawnProjectile(x, y, angle, owner, isSpecial) {
        const radius = isSpecial ? (owner.element === 'fire' ? 12 : 8) : 5;
        const speed = isSpecial ? (owner.element === 'fire' ? 7.5 : 9.5) : 8.5;
        
        let color = '#e0aaff'; // Neutral Spark
        if (isSpecial) {
            if (owner.element === 'fire') color = '#ff0054';
            else if (owner.element === 'water') color = '#00b4d8';
        }

        const projBody = Bodies.circle(x, y, radius, {
            frictionAir: 0,
            density: 0.0005,
            isSensor: true, // sensor avoids physical bumper glitching
            label: 'projectile'
        });

        // Apply constant velocity vector
        Body.setVelocity(projBody, {
            x: Math.cos(angle) * speed,
            y: Math.sin(angle) * speed
        });
        Body.setAngle(projBody, angle);

        const proj = {
            body: projBody,
            radius: radius,
            owner: owner,
            isSpecial: isSpecial,
            element: owner.element,
            color: color,
            spawnTime: Date.now()
        };

        projBody.gameObject = proj;
        
        World.add(this.world, projBody);
        this.projectiles.push(proj);
    }

    destroyProjectile(proj) {
        World.remove(this.world, proj.body);
        this.projectiles = this.projectiles.filter(p => p.body.id !== proj.body.id);
    }

    // Sends `char` flying in `angle` direction with real, feelable knockback:
    // instead of a weak accelerative force fighting constant drag, this shoves
    // an instant velocity boost into the body AND temporarily drops its air
    // friction so it slides across the arena floor before grip returns.
    applyKnockback(char, angle, force, slideMs = null) {
        if (!char || char.isDead) return;

        const inertiaMultiplier = 100 / Math.max(12, char.weight);
        const boost = force * inertiaMultiplier;

        const vel = char.body.velocity;
        Body.setVelocity(char.body, {
            x: vel.x + Math.cos(angle) * boost,
            y: vel.y + Math.sin(angle) * boost
        });

        const duration = slideMs !== null ? slideMs : Math.min(950, 260 + force * 55);
        char.body.frictionAir = this.slideFrictionAir;
        char.slideUntil = Date.now() + duration;
    }

    getKnockbackMultiplier(char) {
        return 1 + ((char && char.perks && char.perks.knockbackBonus) || 0);
    }

    handleProjectileHit(proj, victim, normal) {
        if (!proj || victim.isDead) return;
        if (proj.owner.id === victim.id) return;
        
        // Safety: check if projectile is already destroyed
        if (!this.projectiles.includes(proj)) return;

        // Remove projectile from world immediately
        this.destroyProjectile(proj);

        // Apply Knockback Mechanics - a real velocity shove + ice-slide, scaled
        // by spell type. Fireballs and ice shards send enemies flying furthest.
        let knockForce = proj.isSpecial
            ? (proj.element === 'fire' ? 9.5 : 6.5) // Fireball/Ice Shard deal massive knockback
            : 3.2;
        knockForce *= this.getKnockbackMultiplier(proj.owner);

        const projAngle = proj.body.angle;
        this.applyKnockback(victim, projAngle, knockForce);

        // Update Victim Weight / Damage Multiplier
        const weightLoss = proj.isSpecial 
            ? (proj.element === 'fire' ? 15 : 10) 
            : 5;
        
        victim.weight = Math.max(10, victim.weight - weightLoss);

        // Track who hit the victim (for kill tracking)
        victim.lastDamagedBy = proj.owner;
        victim.lastDamagedTime = Date.now();

        // Spawn hit visual sparks
        renderer.spawnImpactSparks(victim.body.position.x, victim.body.position.y, proj.color);
        renderer.shake(3, 0.15);

        // Play Hit Sound
        sound.playHit();

        // Handle ice freeze special effect
        if (proj.isSpecial && proj.element === 'water') {
            victim.frozen = true;
            victim.frozenTimer = 1.6; // Freeze for 1.6 seconds
            renderer.spawnFreezeVisuals(victim.body.position.x, victim.body.position.y, victim.radius);
            sound.playFreeze();
        }

        // Apply Fire AoE Explosion (Fireball special)
        if (proj.isSpecial && proj.element === 'fire') {
            this.triggerFireballExplosion(proj.body.position.x, proj.body.position.y, proj.owner);
        }

        // Update player HUD if player is affected
        if (victim.id === 'player') {
            this.updateHUDWeight();
            
            // Track Quest progress
            quests.trackProgress('hit_enemy', 1);
        }
    }

    triggerFireballExplosion(ex, ey, shooter) {
        // Visual blast
        renderer.spawnExplosion(ex, ey, '#ff0054');
        renderer.shake(12, 0.3);
        sound.playExplosion();

        // Damage & push anyone nearby (radial blast)
        const blastRadius = 150;
        const applyAoEBlast = (char) => {
            if (char.isDead) return;
            const cPos = char.body.position;
            const dist = Math.hypot(cPos.x - ex, cPos.y - ey);

            if (dist < blastRadius && dist > 5) {
                const angle = Math.atan2(cPos.y - ey, cPos.x - ex);
                
                // Force decreases with distance from epicentre
                const intensity = (blastRadius - dist) / blastRadius;
                this.applyKnockback(char, angle, (3 + intensity * 8.5) * this.getKnockbackMultiplier(shooter), 300 + intensity * 450);

                // Fire damage
                char.weight = Math.max(10, char.weight - (10 * intensity));
                char.lastDamagedBy = shooter;
                char.lastDamagedTime = Date.now();
                
                if (char.id === 'player') {
                    this.updateHUDWeight();
                }
            }
        };

        // Apply to player
        applyAoEBlast(this.player);
        // Apply to all bots
        botManager.bots.forEach(bot => applyAoEBlast(bot));
    }

    castAirWindBlast(caster) {
        const pos = caster.body.position;
        const blastRadius = 200;

        // Wave FX
        renderer.spawnWindWave(pos.x, pos.y, blastRadius);
        renderer.shake(5, 0.2);

        const pushEntity = (char) => {
            if (char.id === caster.id || char.isDead) return;
            
            const cPos = char.body.position;
            const dist = Math.hypot(cPos.x - pos.x, cPos.y - pos.y);

            if (dist < blastRadius) {
                const angle = Math.atan2(cPos.y - pos.y, cPos.x - pos.x);
                const intensity = (blastRadius - dist) / blastRadius;
                this.applyKnockback(char, angle, (2 + intensity * 6.5) * this.getKnockbackMultiplier(caster), 250 + intensity * 350);

                char.lastDamagedBy = caster;
                char.lastDamagedTime = Date.now();

                // Air shockwave reduces weight slightly
                char.weight = Math.max(10, char.weight - 4);
                
                if (char.id === 'player') {
                    this.updateHUDWeight();
                }
            }
        };

        pushEntity(this.player);
        botManager.bots.forEach(bot => pushEntity(bot));

        // Push away active projectiles in proximity
        this.projectiles.forEach(p => {
            if (p.owner.id === caster.id) return;
            const pPos = p.body.position;
            const dist = Math.hypot(pPos.x - pos.x, pPos.y - pos.y);
            if (dist < blastRadius) {
                const angle = Math.atan2(pPos.y - pos.y, pPos.x - pos.x);
                // Invert projectile direction
                Body.setVelocity(p.body, {
                    x: Math.cos(angle) * 8.5,
                    y: Math.sin(angle) * 8.5
                });
                p.owner = caster; // Player owns deflected projectiles now
            }
        });
    }

    castEarthWall(caster, x, y) {
        // Spawns a physical Matter.js static body
        const width = 80;
        const height = 24;

        // Angle aligned perpendicular to the caster's look direction to act as shield
        const casterPos = caster.body.position;
        const lookAngle = Math.atan2(y - casterPos.y, x - casterPos.x);
        const wallAngle = lookAngle + Math.PI / 2;

        const wallBody = Bodies.rectangle(x, y, width, height, {
            isStatic: true,
            angle: wallAngle,
            label: 'wall'
        });

        const wall = {
            body: wallBody,
            width: width,
            height: height,
            spawnTime: Date.now(),
            lifeTime: 5000 // Wall crumbles after 5 seconds
        };

        World.add(this.world, wallBody);
        this.walls.push(wall);
    }

    updateWalls(dt) {
        const timeNow = Date.now();
        for (let i = this.walls.length - 1; i >= 0; i--) {
            const wall = this.walls[i];
            if (timeNow - wall.spawnTime > wall.lifeTime) {
                // Wall crumbles! Spawn dirt dust
                const pos = wall.body.position;
                for (let k = 0; k < 12; k++) {
                    renderer.addParticle(pos.x + (Math.random() - 0.5) * wall.width, pos.y + (Math.random() - 0.5) * wall.height, {
                        color: '#7f5539', // Brown soil shards
                        size: 3 + Math.random() * 5,
                        life: 0.4 + Math.random() * 0.4,
                        grow: -2
                    });
                }
                
                // Play crumble thud
                sound.playHit();
                
                World.remove(this.world, wall.body);
                this.walls.splice(i, 1);
            }
        }
    }

    // --- LOOT SPAWNING & COLLECTION ---

    spawnGem() {
        const radius = 6;
        // Spawn randomly inside the current arena circle
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * (this.arenaRadius - 50);
        const x = Math.cos(angle) * dist;
        const y = Math.sin(angle) * dist;

        // Choose gem type and coloring
        const types = [
            { weight: 70, color: '#00f5d4', xpVal: 10 },  // Green Cyan (Normal gem)
            { weight: 25, color: '#ffb703', xpVal: 25 },  // Gold (Super gem)
            { weight: 5, color: '#c77dff', xpVal: 50 }   // Purple (Ultra gem)
        ];
        
        let rng = Math.random() * 100;
        let selectedType = types[0];
        let runningSum = 0;
        for (let t of types) {
            runningSum += t.weight;
            if (rng <= runningSum) {
                selectedType = t;
                break;
            }
        }

        const gem = Bodies.circle(x, y, radius, {
            isSensor: true,
            label: 'gem'
        });

        gem.xpValue = selectedType.xpVal;
        gem.glowColor = selectedType.color;

        World.add(this.world, gem);
        this.gems.push(gem);
    }

    collectGem(char, gemBody) {
        // Collect sound
        if (char.id === 'player') {
            sound.playGem();
        }

        // Apply XP
        char.xp += gemBody.xpValue;

        // Check level thresholds
        const prevLevel = char.level;
        // Exponential-ish XP curve
        const getXPNeeded = (lvl) => lvl * 100 + (lvl - 1) * 80;
        
        let xpNeeded = getXPNeeded(char.level);
        while (char.xp >= xpNeeded && char.level < 4) {
            char.xp -= xpNeeded;
            char.level++;
            xpNeeded = getXPNeeded(char.level);
        }

        // Process Level Up visual growth
        if (char.level > prevLevel) {
            const scaleFactor = 1.14;
            char.radius *= scaleFactor;
            
            // Scale physics body
            Body.scale(char.body, scaleFactor, scaleFactor);

            // Healing / Weight reset benefit on level up
            char.weight = Math.min(char.maxWeight || 100, char.weight + 25);

            // Level Up Visuals
            renderer.spawnUpgradeHalo(char.body.position.x, char.body.position.y);
            sound.playLevelUp();

            if (char.id === 'player') {
                this.announceKillFeed(t('feed.levelup', { name: char.name, level: char.level }));
                
                // Track Quest progress
                quests.trackProgress('level', char.level);
            }
        }

        // Spawn floating gem particles
        const pos = gemBody.position;
        for (let i = 0; i < 4; i++) {
            renderer.addParticle(pos.x, pos.y, {
                color: gemBody.glowColor,
                size: 2 + Math.random() * 2,
                life: 0.3 + Math.random() * 0.2,
                grow: -1,
                glow: true
            });
        }

        // Remove from list & world
        World.remove(this.world, gemBody);
        this.gems = this.gems.filter(g => g.id !== gemBody.id);

        // Track Quest progress (XP Gem count)
        if (char.id === 'player') {
            this.updateHUDXP();
            this.updateHUDWeight();
            quests.trackProgress('collect_gem', 1);
        }

        // Respawn replacement gem
        if (this.state === 'playing') {
            this.spawnGem();
        }
    }

    spawnElementSphere() {
        const radius = 18;
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * (this.arenaRadius - 100);
        const x = Math.cos(angle) * dist;
        const y = Math.sin(angle) * dist;

        const elements = ['fire', 'earth', 'air', 'water'];
        const element = elements[Math.floor(Math.random() * elements.length)];

        const sphere = Bodies.circle(x, y, radius, {
            isSensor: true,
            label: 'sphere'
        });

        sphere.element = element;

        World.add(this.world, sphere);
        this.elementSpheres.push(sphere);
    }

    collectElementSphere(char, sphereBody) {
        char.element = sphereBody.element;

        if (char.id === 'player') {
            sound.playLevelUp(); // pickup chime
            this.updateHUDElement();
        }

        // Emit particles
        const pos = sphereBody.position;
        let color = '#fff';
        if (sphereBody.element === 'fire') color = '#ff0054';
        else if (sphereBody.element === 'earth') color = '#38b000';
        else if (sphereBody.element === 'air') color = '#00f5d4';
        else if (sphereBody.element === 'water') color = '#00b4d8';

        for (let i = 0; i < 15; i++) {
            const a = Math.random() * Math.PI * 2;
            const speed = 1 + Math.random() * 3;
            renderer.addParticle(pos.x, pos.y, {
                vx: Math.cos(a) * speed,
                vy: Math.sin(a) * speed,
                color: color,
                size: 3 + Math.random() * 4,
                life: 0.4 + Math.random() * 0.4,
                type: 'circle',
                glow: true
            });
        }

        // Remove from list & world
        World.remove(this.world, sphereBody);
        this.elementSpheres = this.elementSpheres.filter(s => s.id !== sphereBody.id);

        // Respawn replacement element sphere after delay
        if (this.state === 'playing') {
            setTimeout(() => {
                if (this.state === 'playing') {
                    this.spawnElementSphere();
                }
            }, 6000); // 6 seconds respawn
        }
    }

    // --- HUD OVERLAYS INTERACTION ---

    updateHUDWeight() {
        const fill = document.getElementById('hud-weight-fill');
        const text = document.getElementById('hud-weight-val');
        const warning = document.getElementById('hud-weight-warning');
        
        if (!fill || !text) return;
        
        const w = Math.round(this.player.weight);
        text.textContent = `${w}%`;
        const maxWeight = this.player.maxWeight || 100;
        fill.style.width = `${Math.min(100, (w / maxWeight) * 100)}%`;

        // Bar coloring warning thresholds
        if (w > 60) {
            fill.style.background = 'linear-gradient(90deg, #38b000 0%, #00f5d4 100%)';
            if (warning) warning.style.display = 'none';
        } else if (w > 30) {
            fill.style.background = 'linear-gradient(90deg, #ffb703 0%, #ff8b00 100%)';
            if (warning) warning.style.display = 'none';
        } else {
            fill.style.background = 'linear-gradient(90deg, #ff0054 0%, #d90429 100%)';
            if (warning) warning.style.display = 'block';
        }
    }

    updateHUDXP() {
        const fill = document.getElementById('hud-xp-fill');
        const text = document.getElementById('hud-xp-text');
        const lvl = document.getElementById('hud-level');

        if (!fill || !text || !lvl) return;

        const char = this.player;
        const getXPNeeded = (l) => l * 100 + (l - 1) * 80;
        
        lvl.textContent = char.level;
        
        if (char.level >= 4) {
            fill.style.width = '100%';
            text.textContent = t('hud.maxLevel');
        } else {
            const needed = getXPNeeded(char.level);
            const pct = (char.xp / needed) * 100;
            fill.style.width = `${pct}%`;
            text.textContent = t('hud.xpText', { xp: char.xp, needed: needed });
        }
    }

    updateHUDKills() {
        const killsEl = document.getElementById('hud-kills');
        if (killsEl) killsEl.textContent = this.playerKills;
    }

    updateHUDSpellCooldowns(timeNow) {
        const cdBasic = document.getElementById('cd-basic');
        const cdSpecial = document.getElementById('cd-special');

        if (cdBasic) {
            const basicElapsed = timeNow - this.player.lastBasicShot;
            const pct = Math.max(0, 100 - (basicElapsed / this.player.cooldownBasic) * 100);
            cdBasic.style.height = `${pct}%`;
        }

        if (cdSpecial) {
            const specElapsed = timeNow - this.player.lastSpecialShot;
            const pct = Math.max(0, 100 - (specElapsed / this.player.cooldownSpecial) * 100);
            cdSpecial.style.height = `${pct}%`;
        }
    }

    updateHUDElement() {
        const elemTitle = document.getElementById('hud-active-element');
        const elemDesc = document.getElementById('hud-active-desc');
        const specialName = document.getElementById('special-spell-name');
        const specialIcon = document.getElementById('special-icon');
        
        if (!elemTitle || !elemDesc || !specialName || !specialIcon) return;

        const elem = this.player.element;

        // Reset classes
        elemTitle.className = 'element-value';
        specialIcon.className = 'spell-icon special-spell-icon';

        if (!elem) {
            elemTitle.textContent = t('hud.elem.neutral.title');
            elemTitle.classList.add('el-neutral');
            elemDesc.textContent = t('hud.elem.neutral.desc');
            specialName.textContent = t('hud.elem.neutral.spell');
            specialIcon.innerHTML = '<i class="fa-solid fa-star"></i>';
        } else if (elem === 'fire') {
            elemTitle.textContent = t('hud.elem.fire.title');
            elemTitle.classList.add('el-fire');
            elemDesc.textContent = t('hud.elem.fire.desc');
            specialName.textContent = t('hud.elem.fire.spell');
            specialIcon.innerHTML = '<i class="fa-solid fa-fire"></i>';
            specialIcon.classList.add('el-fire');
        } else if (elem === 'earth') {
            elemTitle.textContent = t('hud.elem.earth.title');
            elemTitle.classList.add('el-earth');
            elemDesc.textContent = t('hud.elem.earth.desc');
            specialName.textContent = t('hud.elem.earth.spell');
            specialIcon.innerHTML = '<i class="fa-solid fa-mountain"></i>';
            specialIcon.classList.add('el-earth');
        } else if (elem === 'air') {
            elemTitle.textContent = t('hud.elem.air.title');
            elemTitle.classList.add('el-air');
            elemDesc.textContent = t('hud.elem.air.desc');
            specialName.textContent = t('hud.elem.air.spell');
            specialIcon.innerHTML = '<i class="fa-solid fa-wind"></i>';
            specialIcon.classList.add('el-air');
        } else if (elem === 'water') {
            elemTitle.textContent = t('hud.elem.water.title');
            elemTitle.classList.add('el-water');
            elemDesc.textContent = t('hud.elem.water.desc');
            specialName.textContent = t('hud.elem.water.spell');
            specialIcon.innerHTML = '<i class="fa-solid fa-snowflake"></i>';
            specialIcon.classList.add('el-water');
        }
    }

    updateLeaderboard() {
        const board = document.getElementById('leaderboard-list');
        if (!board) return;
        board.innerHTML = '';

        // Combine player and bots
        let list = [];
        if (!this.player.isDead) {
            list.push(this.player);
        }
        botManager.bots.forEach(bot => {
            if (!bot.isDead) list.push(bot);
        });

        // Sort by level (highest) -> xp (highest) -> kills (highest)
        list.sort((a, b) => {
            if (b.level !== a.level) return b.level - a.level;
            const scoreB = b.kills * 150 + b.xp;
            const scoreA = a.kills * 150 + a.xp;
            return scoreB - scoreA;
        });

        // Take top 10
        const top10 = list.slice(0, 10);
        
        top10.forEach((char, idx) => {
            const li = document.createElement('li');
            if (char.id === 'player') {
                li.className = 'me';
            }
            
            const levelIcon = char.level >= 4 ? '👑 ' : '';
            const nickname = char.name;
            const scoreVal = char.kills * 150 + char.xp;
            
            li.innerHTML = `<span>${idx + 1}. ${levelIcon}${nickname}</span> <span class="score">${scoreVal}</span>`;
            board.appendChild(li);
        });
    }

    announceKillFeed(htmlMessage) {
        const feed = document.getElementById('kill-feed');
        if (!feed) return;

        const msgDiv = document.createElement('div');
        msgDiv.className = 'kill-message';
        msgDiv.innerHTML = htmlMessage;

        feed.appendChild(msgDiv);

        // Keep maximum 5 announcements
        if (feed.children.length > 5) {
            feed.removeChild(feed.firstChild);
        }

        // Auto remove from DOM after decay duration
        setTimeout(() => {
            if (msgDiv.parentNode === feed) {
                feed.removeChild(msgDiv);
            }
        }, 5500);
    }
}

// Global Game Core Instance
const game = new SpellGame();
document.addEventListener('DOMContentLoaded', () => {
    game.init();
});

// Keep in-game HUD text in sync when the user switches language mid-session
window.addEventListener('spellio:languagechange', () => {
    if (game.state === 'playing' && game.player) {
        game.updateHUDElement();
        game.updateHUDXP();
    }
});
