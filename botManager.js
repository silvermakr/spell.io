/* ==========================================================================
   SPELL.IO BOTS INTELLIGENT AI SIMULATOR
   ========================================================================== */

class BotManager {
    constructor() {
        this.botNames = [
            "Merlin", "Gandalf", "Saruman", "Morgana", "Albus", 
            "Ged", "Voldemort", "Harry", "Severus", "Jafar", 
            "Ursula", "Maleficent", "Circe", "Dr Strange", "Glinda",
            "Maron", "Kaelthas", "Medivh", "Khadgar", "Guldan",
            "Rincewind", "Yennefer", "Triss", "Geralt", "Elminster"
        ];
        this.bots = [];
    }

    createBot(game, x, y) {
        const { World, Bodies, Body } = Matter;

        // Choose random name (not taken by active bots)
        const activeNames = this.bots.map(b => b.name);
        const availableNames = this.botNames.filter(n => !activeNames.includes(n));
        const name = availableNames.length > 0 
            ? availableNames[Math.floor(Math.random() * availableNames.length)]
            : t('feed.fallbackName', { num: Math.floor(Math.random() * 100) });

        // Configure random skin cosmetics from shop database
        const randomRobe = shop.robes[Math.floor(Math.random() * shop.robes.length)];
        const randomHat = shop.hats[Math.floor(Math.random() * shop.hats.length)];

        const radius = 22; // Base radius same as player
        
        // Physics Body
        const botBody = Bodies.circle(x, y, radius, {
            frictionAir: game.baseFrictionAir, // High drag for snappy responsive movement
            density: 0.001,
            restitution: 0.1,
            label: 'bot'
        });

        // Set pointer back to game logic
        const botId = 'bot_' + Math.random().toString(36).substr(2, 9);
        botBody.gameId = botId;

        World.add(game.world, botBody);

        const bot = {
            id: botId,
            name: name,
            body: botBody,
            radius: radius,
            
            // Attributes
            weight: 100, // Percentage, initially 100. Lower = higher knockback.
            xp: 0,
            level: 1,
            kills: 0,
            isDead: false,
            
            // State
            state: 'wandering',
            target: null,
            targetMovePos: null,
            frozen: false,
            frozenTimer: 0,
            
            // Cooldowns
            lastBasicShot: 0,
            lastSpecialShot: 0,
            cooldownBasic: 650,    // ms
            cooldownSpecial: 4500,  // ms
            
            // Cosmetics
            robe: randomRobe,
            hat: randomHat,
            element: null, // 'fire', 'earth', 'air', 'water'
            
            // Visual scale multiplier
            visualScale: 1.0,
            opacity: 1.0,
            isFalling: false,
            fallTime: 0,

            // Knockback slide state (see SpellGame.applyKnockback)
            slideUntil: null
        };

        // Attach bot object reference directly to body
        botBody.gameObject = bot;

        this.bots.push(bot);
        return bot;
    }

    update(game, dt) {
        const timeNow = game.lastTime;

        this.bots.forEach(bot => {
            if (bot.isDead) return;

            // 0. Restore normal grip once the post-hit slide window has expired.
            // Note: slideUntil is stamped with Date.now() (see applyKnockback),
            // not the rAF timestamp used below for spell cooldowns, so it must
            // be compared against Date.now() too.
            const wallClockNow = Date.now();
            if (bot.slideUntil && wallClockNow >= bot.slideUntil) {
                bot.body.frictionAir = game.baseFrictionAir;
                bot.slideUntil = null;
            }
            const isSliding = bot.slideUntil && wallClockNow < bot.slideUntil;

            // 1. Handle Frozen status (Water Element effect)
            if (bot.frozen) {
                bot.frozenTimer -= dt;
                Matter.Body.setVelocity(bot.body, { x: 0, y: 0 });
                if (bot.frozenTimer <= 0) {
                    bot.frozen = false;
                }
                return; // Frozen bots cannot perform any actions
            }

            const bodyPos = bot.body.position;
            const distFromCenter = Math.hypot(bodyPos.x, bodyPos.y);

            // 2. Fleeing the collapsing arena edge (highest priority)
            const arenaSafetyRadius = game.arenaRadius - 80;
            if (distFromCenter > arenaSafetyRadius) {
                bot.state = 'fleeing';
                // Move towards center of arena (0,0)
                bot.targetMovePos = { x: 0, y: 0 };
            } else {
                bot.state = 'wandering';
            }

            // 3. Aim & Target selection (if not fleeing for life)
            let closestEnemy = null;
            let minDist = 400; // Search range for combat

            if (bot.state !== 'fleeing') {
                // Check player
                if (!game.player.isDead) {
                    const distToPlayer = Math.hypot(game.player.body.position.x - bodyPos.x, game.player.body.position.y - bodyPos.y);
                    if (distToPlayer < minDist) {
                        minDist = distToPlayer;
                        closestEnemy = game.player;
                    }
                }

                // Check other bots
                this.bots.forEach(other => {
                    if (other.id === bot.id || other.isDead) return;
                    const distToOther = Math.hypot(other.body.position.x - bodyPos.x, other.body.position.y - bodyPos.y);
                    if (distToOther < minDist) {
                        minDist = distToOther;
                        closestEnemy = other;
                    }
                });

                if (closestEnemy) {
                    bot.state = 'chasing';
                    bot.target = closestEnemy;
                } else {
                    bot.target = null;
                }
            }

            // 4. Movement Logic
            let moveDir = { x: 0, y: 0 };

            if (bot.state === 'fleeing') {
                // Escape towards center
                const angle = Math.atan2(-bodyPos.y, -bodyPos.x);
                moveDir = { x: Math.cos(angle), y: Math.sin(angle) };
            } else if (bot.state === 'chasing' && bot.target) {
                // Combat: Circle or approach/recede
                const targetPos = bot.target.body.position;
                const angle = Math.atan2(targetPos.y - bodyPos.y, targetPos.x - bodyPos.x);
                
                // If weight is low, keep distance, otherwise close in
                if (bot.weight < 50) {
                    // Back away
                    moveDir = { x: -Math.cos(angle), y: -Math.sin(angle) };
                } else {
                    // Move closer but add slight perpendicular circle offset to dodge shots
                    const perpendicularAngle = angle + (Math.PI / 3) * (bot.id.charCodeAt(0) % 2 === 0 ? 1 : -1);
                    moveDir = { x: Math.cos(perpendicularAngle), y: Math.sin(perpendicularAngle) };
                }

                // Combat shooting trigger
                if (timeNow - bot.lastBasicShot > bot.cooldownBasic) {
                    this.botFireBasic(game, bot, targetPos);
                    bot.lastBasicShot = timeNow + Math.random() * 200; // Add slight random delay to humanize bots
                }

                // Use Special Spell if available
                if (bot.element && timeNow - bot.lastSpecialShot > bot.cooldownSpecial) {
                    this.botFireSpecial(game, bot, targetPos);
                    bot.lastSpecialShot = timeNow + Math.random() * 400;
                }
            } else {
                // Wandering: Search for nearest XP gem or Element Sphere
                let closestLoot = null;
                let minLootDist = 500;

                // Find gems
                game.gems.forEach(gem => {
                    const dist = Math.hypot(gem.position.x - bodyPos.x, gem.position.y - bodyPos.y);
                    if (dist < minLootDist) {
                        minLootDist = dist;
                        closestLoot = gem;
                    }
                });

                // Find spheres (higher priority)
                game.elementSpheres.forEach(sphere => {
                    const dist = Math.hypot(sphere.position.x - bodyPos.x, sphere.position.y - bodyPos.y);
                    if (dist < minLootDist + 150) { // Prefer elements
                        minLootDist = dist;
                        closestLoot = sphere;
                    }
                });

                if (closestLoot) {
                    const angle = Math.atan2(closestLoot.position.y - bodyPos.y, closestLoot.position.x - bodyPos.x);
                    moveDir = { x: Math.cos(angle), y: Math.sin(angle) };
                } else {
                    // Wander randomly based on time
                    const wanderAngle = (timeNow / 800) + (bot.id.charCodeAt(0) * 10);
                    moveDir = { x: Math.cos(wanderAngle), y: Math.sin(wanderAngle) };
                }
            }

            // Apply movement force (skip while sliding so the knockback isn't
            // instantly fought/cancelled by the bot's own thrust)
            if (!isSliding) {
                const speed = 0.0035 + (bot.level * 0.0004); // Speed increases with level
                Matter.Body.applyForce(bot.body, bodyPos, {
                    x: moveDir.x * speed,
                    y: moveDir.y * speed
                });

                // Prevent bot from moving too fast under its own power
                const velocity = bot.body.velocity;
                const currentSpeed = Math.hypot(velocity.x, velocity.y);
                const maxSpeed = 3.5 + (bot.level * 0.3);
                if (currentSpeed > maxSpeed) {
                    Matter.Body.setVelocity(bot.body, {
                        x: (velocity.x / currentSpeed) * maxSpeed,
                        y: (velocity.y / currentSpeed) * maxSpeed
                    });
                }
            }
        });
    }

    botFireBasic(game, bot, targetPos) {
        const bodyPos = bot.body.position;
        const angle = Math.atan2(targetPos.y - bodyPos.y, targetPos.x - bodyPos.x);
        
        // Add minor aiming error (bots aren't perfect)
        const error = (Math.random() - 0.5) * 0.25;
        const finalAngle = angle + error;

        game.spawnProjectile(
            bodyPos.x + Math.cos(finalAngle) * (bot.radius + 5),
            bodyPos.y + Math.sin(finalAngle) * (bot.radius + 5),
            finalAngle,
            bot,
            false // basic attack
        );
    }

    botFireSpecial(game, bot, targetPos) {
        const bodyPos = bot.body.position;
        const angle = Math.atan2(targetPos.y - bodyPos.y, targetPos.x - bodyPos.x);

        if (bot.element === 'fire') {
            game.spawnProjectile(
                bodyPos.x + Math.cos(angle) * (bot.radius + 5),
                bodyPos.y + Math.sin(angle) * (bot.radius + 5),
                angle,
                bot,
                true // special attack
            );
        } else if (bot.element === 'water') {
            // Ice Shard projectile
            game.spawnProjectile(
                bodyPos.x + Math.cos(angle) * (bot.radius + 5),
                bodyPos.y + Math.sin(angle) * (bot.radius + 5),
                angle,
                bot,
                true
            );
        } else if (bot.element === 'air') {
            // Wind Blast is local radius, only fire if player/enemy close
            const dist = Math.hypot(targetPos.x - bodyPos.x, targetPos.y - bodyPos.y);
            if (dist < 180) {
                game.castAirWindBlast(bot);
            } else {
                return; // Save cooldown
            }
        } else if (bot.element === 'earth') {
            // Earth wall. Place wall in front of bot to block projectiles
            const wallX = bodyPos.x + Math.cos(angle) * 70;
            const wallY = bodyPos.y + Math.sin(angle) * 70;
            game.castEarthWall(bot, wallX, wallY);
        }
        
        // Lose element after casting (elements are 1-time special use for bots, or timer. Let's make it consumable to balance)
        bot.element = null;
    }

    removeBot(game, bot) {
        // Battle Royale rule: elimination is permanent. Bots are spawned exactly
        // once at match start (see SpellGame.startGame) and never recreated
        // mid-match, so filtering a dead bot out of this.bots here guarantees
        // it can never "come back" or occupy a slot again for the rest of the match.
        Matter.World.remove(game.world, bot.body);
        bot.isDead = true;
        this.bots = this.bots.filter(b => b.id !== bot.id);
    }

    reset() {
        this.bots = [];
    }
}

// Global Bot Instance
const botManager = new BotManager();
