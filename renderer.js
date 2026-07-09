/* ==========================================================================
   SPELL.IO CANVAS GRAPHICS & PARTICLE RENDER ENGINE
   ========================================================================== */

class GameRenderer {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        
        // Camera properties
        this.camX = 0;
        this.camY = 0;
        this.zoom = 1.0;
        this.targetZoom = 1.0;
        
        // Screen Shake
        this.shakeIntensity = 0;
        this.shakeTime = 0;
        this.shakeDuration = 0;
        
        // Particle System
        this.particles = [];
        
        // Platform textures/lines (for static crumbling look)
        this.platformCracks = [];
        this.generateCracks();
    }

    init(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        if (!this.canvas) return;
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    generateCracks() {
        // Create random aesthetic cracks for the magical platform
        for (let i = 0; i < 40; i++) {
            const angle = Math.random() * Math.PI * 2;
            const dist = Math.random() * 850;
            const len = 30 + Math.random() * 80;
            const crackAngle = angle + (Math.random() - 0.5) * 1.5;
            this.platformCracks.push({
                x1: Math.cos(angle) * dist,
                y1: Math.sin(angle) * dist,
                x2: Math.cos(angle) * dist + Math.cos(crackAngle) * len,
                y2: Math.sin(angle) * dist + Math.sin(crackAngle) * len,
                alpha: 0.1 + Math.random() * 0.2
            });
        }
    }

    shake(intensity, duration) {
        this.shakeIntensity = intensity;
        this.shakeDuration = duration;
        this.shakeTime = duration;
    }

    addParticle(x, y, options = {}) {
        this.particles.push({
            x: x,
            y: y,
            vx: options.vx !== undefined ? options.vx : (Math.random() - 0.5) * 2,
            vy: options.vy !== undefined ? options.vy : (Math.random() - 0.5) * 2,
            color: options.color || '#fff',
            size: options.size || 4,
            alpha: options.alpha || 1.0,
            life: options.life || 1.0, // seconds
            maxLife: options.life || 1.0,
            decay: options.decay || 1.0, // multiplier per second
            grow: options.grow || 0, // change in size per second
            type: options.type || 'circle', // 'circle', 'square', 'spark', 'bubble'
            glow: options.glow || false,
            rotation: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 5
        });
    }

    spawnImpactSparks(x, y, color) {
        for (let i = 0; i < 15; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 2 + Math.random() * 6;
            this.addParticle(x, y, {
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                color: color,
                size: 2 + Math.random() * 3,
                life: 0.3 + Math.random() * 0.4,
                type: 'spark',
                glow: true
            });
        }
    }

    spawnExplosion(x, y, color) {
        // Fire particles
        for (let i = 0; i < 30; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 1 + Math.random() * 8;
            this.addParticle(x, y, {
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                color: color,
                size: 8 + Math.random() * 12,
                life: 0.5 + Math.random() * 0.5,
                grow: -8, // Shrink
                type: 'circle',
                glow: true
            });
        }
        
        // Smoke particles
        for (let i = 0; i < 20; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 0.5 + Math.random() * 3;
            this.addParticle(x, y, {
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                color: '#3a3a3a',
                size: 10 + Math.random() * 15,
                life: 0.8 + Math.random() * 0.6,
                grow: 12, // Expand smoke
                alpha: 0.4,
                type: 'circle'
            });
        }
    }

    spawnWindWave(x, y, radius) {
        for (let i = 0; i < 30; i++) {
            const angle = Math.random() * Math.PI * 2;
            const dist = radius * (0.6 + Math.random() * 0.4);
            const px = x + Math.cos(angle) * dist;
            const py = y + Math.sin(angle) * dist;
            
            // Tangent speed
            const speed = 1 + Math.random() * 3;
            this.addParticle(px, py, {
                vx: -Math.sin(angle) * speed + (Math.random() - 0.5),
                vy: Math.cos(angle) * speed + (Math.random() - 0.5),
                color: '#00f5d4',
                size: 2 + Math.random() * 4,
                life: 0.4 + Math.random() * 0.4,
                type: 'circle',
                glow: true
            });
        }
    }

    spawnFreezeVisuals(x, y, radius) {
        for (let i = 0; i < 15; i++) {
            const angle = Math.random() * Math.PI * 2;
            const dist = Math.random() * radius;
            this.addParticle(x + Math.cos(angle) * dist, y + Math.sin(angle) * dist, {
                vx: (Math.random() - 0.5) * 0.5,
                vy: -Math.random() * 0.5,
                color: '#a5f3fc',
                size: 3 + Math.random() * 4,
                life: 0.8 + Math.random() * 0.6,
                type: 'square',
                glow: true
            });
        }
    }

    spawnUpgradeHalo(x, y) {
        for (let i = 0; i < 40; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 3 + Math.random() * 4;
            this.addParticle(x, y, {
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                color: '#00f5d4',
                size: 4 + Math.random() * 6,
                life: 0.6 + Math.random() * 0.6,
                grow: -3,
                type: 'circle',
                glow: true
            });
        }
    }

    updateParticles(dt) {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.life -= dt;
            
            if (p.life <= 0 || p.size <= 0.1) {
                this.particles.splice(i, 1);
                continue;
            }

            p.x += p.vx;
            p.y += p.vy;
            
            // Apply scale growth
            p.size += p.grow * dt;
            
            // Rotation
            p.rotation += p.rotSpeed * dt;
        }
    }

    draw(game) {
        const ctx = this.ctx;
        if (!ctx || !game.player) return;

        // 1. CLEAR & SCREEN SHAKE
        ctx.fillStyle = '#060212';
        ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        ctx.save();

        // Handle shake
        let shakeOffsetX = 0;
        let shakeOffsetY = 0;
        if (this.shakeTime > 0) {
            this.shakeTime -= 0.016; // Assumed frame time
            const factor = this.shakeTime / this.shakeDuration;
            const val = this.shakeIntensity * factor;
            shakeOffsetX = (Math.random() - 0.5) * val;
            shakeOffsetY = (Math.random() - 0.5) * val;
            ctx.translate(shakeOffsetX, shakeOffsetY);
        }

        // 2. CAMERA CALCULATION
        const px = game.player.body.position.x;
        const py = game.player.body.position.y;
        
        // Smooth camera track
        this.camX += (px - this.camX) * 0.08;
        this.camY += (py - this.camY) * 0.08;

        // Target zoom decreases as player level/size increases, and as arena shrinks
        const levelZoom = 1.0 - (game.player.level - 1) * 0.12;
        const arenaZoom = 0.5 + (game.arenaRadius / 900) * 0.5;
        this.targetZoom = Math.max(0.45, Math.min(levelZoom, arenaZoom));
        this.zoom += (this.targetZoom - this.zoom) * 0.05;

        // Center camera on viewport
        ctx.translate(this.canvas.width / 2, this.canvas.height / 2);
        ctx.scale(this.zoom, this.zoom);
        ctx.translate(-this.camX, -this.camY);

        // 3. DRAW IN-GAME OBJECTS
        this.drawArenaBack(ctx, game.arenaRadius);
        this.drawPlatformCracks(ctx, game.arenaRadius);
        this.drawGems(ctx, game.gems);
        this.drawElementSpheres(ctx, game.elementSpheres);
        this.drawWalls(ctx, game.walls);
        
        // Draw Players (bots + player)
        botManager.bots.forEach(bot => this.drawCharacter(ctx, bot));
        if (!game.player.isDead) {
            this.drawCharacter(ctx, game.player);
        }

        this.drawProjectiles(ctx, game.projectiles);
        this.drawParticles(ctx);

        ctx.restore();
    }

    drawArenaBack(ctx, radius) {
        // Draw Abyss (outside circular arena)
        ctx.save();
        
        // Platform background
        ctx.shadowBlur = 40;
        ctx.shadowColor = 'rgba(72, 12, 168, 0.4)';
        
        // Base plate (lava/magical abyss texture beneath)
        ctx.fillStyle = '#0f0524';
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.fill();

        // Golden Runes Boundary ring
        ctx.strokeStyle = '#9d4edf';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(0, 0, radius - 7, 0, Math.PI * 2);
        ctx.stroke();

        // Inner neon warning ring (collapsing border)
        ctx.strokeStyle = 'rgba(255, 0, 84, 0.6)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, radius - 18, 0, Math.PI * 2);
        ctx.stroke();
        
        // Draw outer glowing edge crumbling warning
        const timeVal = Date.now() / 300;
        ctx.strokeStyle = '#ff0054';
        ctx.lineWidth = 2;
        ctx.setLineDash([15, 30]);
        ctx.lineDashOffset = timeVal;
        ctx.beginPath();
        ctx.arc(0, 0, radius - 2, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.restore();
    }

    drawPlatformCracks(ctx, radius) {
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 0, 84, 0.4)';
        ctx.lineWidth = 2.5;
        
        this.platformCracks.forEach(crack => {
            // Only draw cracks if they fall within the current radius
            const dist1 = Math.hypot(crack.x1, crack.y1);
            const dist2 = Math.hypot(crack.x2, crack.y2);
            if (dist1 < radius - 20 && dist2 < radius - 20) {
                ctx.strokeStyle = `rgba(157, 78, 221, ${crack.alpha})`;
                ctx.beginPath();
                ctx.moveTo(crack.x1, crack.y1);
                ctx.lineTo(crack.x2, crack.y2);
                ctx.stroke();
                
                // Add some lava cracks near the edge
                if (dist1 > radius - 250) {
                    ctx.strokeStyle = `rgba(255, 0, 84, ${crack.alpha * 1.5})`;
                    ctx.beginPath();
                    ctx.moveTo(crack.x1, crack.y1);
                    ctx.lineTo(crack.x2, crack.y2);
                    ctx.stroke();
                }
            }
        });
        
        ctx.restore();
    }

    drawCharacter(ctx, char) {
        if (char.isDead) return;

        const pos = char.body.position;
        const radius = char.radius;
        const isMe = (char.id === 'player');

        ctx.save();
        ctx.translate(pos.x, pos.y);
        ctx.globalAlpha = char.opacity;

        // Rotate character based on velocity/direction
        const angle = char.body.angle;
        ctx.rotate(angle);

        // 1. Draw Active Element Aura
        if (char.element) {
            let auraColor = '#fff';
            if (char.element === 'fire') auraColor = 'rgba(255, 0, 84, 0.4)';
            else if (char.element === 'earth') auraColor = 'rgba(56, 176, 0, 0.4)';
            else if (char.element === 'air') auraColor = 'rgba(0, 245, 212, 0.4)';
            else if (char.element === 'water') auraColor = 'rgba(0, 180, 216, 0.4)';

            ctx.shadowBlur = 20;
            ctx.shadowColor = auraColor;
            ctx.strokeStyle = auraColor;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(0, 0, radius + 8 + Math.sin(Date.now() / 150) * 3, 0, Math.PI * 2);
            ctx.stroke();
            ctx.shadowBlur = 0;
        }

        // 2. Magic Lord Halo (Level 4+)
        if (char.level >= 4) {
            ctx.strokeStyle = 'rgba(255, 183, 3, 0.5)';
            ctx.lineWidth = 2.5;
            ctx.setLineDash([5, 10]);
            ctx.lineDashOffset = Date.now() / 100;
            ctx.beginPath();
            ctx.arc(0, 0, radius + 14, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
        }

        // 3. Robe Body (Outer ring of player body)
        ctx.fillStyle = char.robe.color;
        ctx.shadowBlur = isMe ? 20 : 10;
        ctx.shadowColor = char.robe.glow || char.robe.color;
        
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // Robe secondary inner circle
        ctx.fillStyle = char.robe.secondary;
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.65, 0, Math.PI * 2);
        ctx.fill();

        // 4. Swaying Hands
        ctx.fillStyle = char.robe.color;
        const walkSway = Math.sin(Date.now() / 100) * 3 * (char.body.speed > 0.5 ? 1 : 0);
        ctx.beginPath();
        ctx.arc(-radius - 1, 6 + walkSway, radius * 0.28, 0, Math.PI * 2); // Left hand
        ctx.arc(radius + 1, 6 - walkSway, radius * 0.28, 0, Math.PI * 2); // Right hand
        ctx.fill();

        // 5. Face (pointing forwards/downwards in local rotated coords - pointing is along X axis)
        ctx.fillStyle = '#ffcc99';
        ctx.beginPath();
        ctx.arc(radius * 0.35, 0, radius * 0.55, 0, Math.PI * 2);
        ctx.fill();

        // Eyes (pointing forward, glowing based on robe color)
        ctx.fillStyle = char.robe.color;
        ctx.beginPath();
        ctx.arc(radius * 0.6, -radius * 0.2, radius * 0.1, 0, Math.PI * 2);
        ctx.arc(radius * 0.6, radius * 0.2, radius * 0.1, 0, Math.PI * 2);
        ctx.fill();

        // 6. Draw Hats (aligned facing forward)
        const hat = char.hat;
        if (hat && hat.type !== 'none') {
            ctx.fillStyle = hat.color || '#333';
            ctx.strokeStyle = hat.color || '#333';

            if (hat.type === 'wizard') {
                // Main cone pointing towards head front
                ctx.beginPath();
                ctx.moveTo(radius * 0.1, -radius * 0.6);
                ctx.lineTo(radius * 0.1, radius * 0.6);
                ctx.lineTo(radius * 0.9, 0);
                ctx.closePath();
                ctx.fill();
                
                // Brim line
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.moveTo(radius * 0.05, -radius * 0.85);
                ctx.lineTo(radius * 0.05, radius * 0.85);
                ctx.stroke();
            } else if (hat.type === 'witch') {
                ctx.beginPath();
                ctx.moveTo(radius * 0.05, -radius * 0.7);
                ctx.lineTo(radius * 0.05, radius * 0.7);
                ctx.lineTo(radius * 0.7, 0);
                ctx.closePath();
                ctx.fill();
                
                // Witch ribbon
                ctx.fillStyle = '#ff0054';
                ctx.fillRect(radius * 0.06, -radius * 0.35, radius * 0.1, radius * 0.7);
            } else if (hat.type === 'horns') {
                ctx.fillStyle = '#d90429';
                // Upper Horn
                ctx.beginPath();
                ctx.moveTo(radius * 0.25, -radius * 0.3);
                ctx.quadraticCurveTo(radius * 0.5, -radius * 0.7, radius * 0.8, -radius * 0.6);
                ctx.quadraticCurveTo(radius * 0.4, -radius * 0.2, radius * 0.25, -radius * 0.1);
                ctx.closePath();
                ctx.fill();
                // Lower Horn
                ctx.beginPath();
                ctx.moveTo(radius * 0.25, radius * 0.3);
                ctx.quadraticCurveTo(radius * 0.5, radius * 0.7, radius * 0.8, radius * 0.6);
                ctx.quadraticCurveTo(radius * 0.4, radius * 0.2, radius * 0.25, radius * 0.1);
                ctx.closePath();
                ctx.fill();
            } else if (hat.type === 'crown') {
                ctx.fillStyle = hat.color || '#ffb703';
                ctx.beginPath();
                ctx.moveTo(radius * 0.15, -radius * 0.5);
                ctx.lineTo(radius * 0.15, radius * 0.5);
                ctx.lineTo(radius * 0.45, radius * 0.5);
                ctx.lineTo(radius * 0.3, radius * 0.25);
                ctx.lineTo(radius * 0.6, 0);
                ctx.lineTo(radius * 0.3, -radius * 0.25);
                ctx.lineTo(radius * 0.45, -radius * 0.5);
                ctx.closePath();
                ctx.fill();
            } else if (hat.type === 'halo') {
                // Glowing ring floating just above/behind the head
                ctx.shadowBlur = 14;
                ctx.shadowColor = hat.color;
                ctx.strokeStyle = hat.color;
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.ellipse(radius * 0.3, 0, radius * 0.15, radius * 0.85, 0, 0, Math.PI * 2);
                ctx.stroke();
                ctx.shadowBlur = 0;
            } else if (hat.type === 'band') {
                ctx.fillStyle = hat.color;
                ctx.fillRect(-radius * 0.1, -radius * 0.9, radius * 0.22, radius * 1.8);
            }
        }

        // 7. Ice Block Visual (if frozen)
        if (char.frozen) {
            ctx.fillStyle = 'rgba(165, 243, 252, 0.45)';
            ctx.strokeStyle = '#22d3ee';
            ctx.lineWidth = 2.5;
            
            // Hexagonal block enclosing mage
            ctx.beginPath();
            const iceRad = radius + 6;
            for (let i = 0; i < 6; i++) {
                const a = (Math.PI / 3) * i;
                ctx.lineTo(Math.cos(a) * iceRad, Math.sin(a) * iceRad);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Internal ice crack lines
            ctx.strokeStyle = 'rgba(255,255,255,0.7)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(-radius * 0.5, -radius * 0.5);
            ctx.lineTo(radius * 0.5, radius * 0.5);
            ctx.moveTo(-radius * 0.5, radius * 0.5);
            ctx.lineTo(radius * 0.2, -radius * 0.2);
            ctx.stroke();
        }

        ctx.restore();

        // 8. Draw Nickname and Weight Status ABOVE character (unrotated, in world coords)
        ctx.save();
        ctx.translate(pos.x, pos.y);
        
        // Font customization
        ctx.textAlign = 'center';
        ctx.fillStyle = isMe ? '#ffb703' : '#ffffff';
        ctx.font = `bold ${12 + (char.level * 0.5)}px var(--font-body)`;
        
        // Nickname
        const levelPrefix = char.level >= 4 ? '👑 ' : '';
        ctx.fillText(`${levelPrefix}${char.name} [Lvl ${char.level}]`, 0, -radius - 16);

        // Weight text
        ctx.font = 'bold 9.5px monospace';
        const wColor = char.weight > 60 ? '#38b000' : (char.weight > 30 ? '#ffb703' : '#ff0054');
        ctx.fillStyle = wColor;
        ctx.fillText(`${t('hud.weightLabelShort')}: ${Math.round(char.weight)}%`, 0, -radius - 4);

        ctx.restore();
    }

    drawProjectiles(ctx, projectiles) {
        projectiles.forEach(proj => {
            const pos = proj.body.position;
            ctx.save();
            ctx.translate(pos.x, pos.y);
            ctx.rotate(proj.body.angle);

            ctx.shadowBlur = 15;
            ctx.shadowColor = proj.color;
            ctx.fillStyle = proj.color;

            if (proj.isSpecial) {
                // Specific shapes for element specials
                if (proj.element === 'fire') {
                    // Fireball: Spiky outer layer
                    ctx.beginPath();
                    ctx.arc(0, 0, proj.radius, 0, Math.PI * 2);
                    ctx.fill();
                    
                    ctx.fillStyle = '#ffb703';
                    ctx.beginPath();
                    ctx.arc(0, 0, proj.radius * 0.6, 0, Math.PI * 2);
                    ctx.fill();
                } else if (proj.element === 'water') {
                    // Ice spike diamond shape
                    ctx.beginPath();
                    ctx.moveTo(proj.radius * 1.5, 0);
                    ctx.lineTo(0, -proj.radius * 0.6);
                    ctx.lineTo(-proj.radius * 0.8, 0);
                    ctx.lineTo(0, proj.radius * 0.6);
                    ctx.closePath();
                    ctx.fill();
                }
            } else {
                // Basic Spark
                ctx.beginPath();
                ctx.arc(0, 0, proj.radius, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.restore();

            // Emit trail particles dynamically
            if (Math.random() < 0.4) {
                const trailColor = proj.isSpecial 
                    ? (proj.element === 'fire' ? '#ff5400' : '#22d3ee')
                    : proj.color;
                this.addParticle(pos.x, pos.y, {
                    vx: -Math.cos(proj.body.angle) * 2 + (Math.random() - 0.5),
                    vy: -Math.sin(proj.body.angle) * 2 + (Math.random() - 0.5),
                    color: trailColor,
                    size: proj.isSpecial ? 4 + Math.random() * 5 : 2 + Math.random() * 2,
                    life: 0.2 + Math.random() * 0.2,
                    grow: -2,
                    type: 'circle',
                    glow: true
                });
            }
        });
    }

    drawWalls(ctx, walls) {
        ctx.save();
        ctx.shadowBlur = 12;
        ctx.shadowColor = 'rgba(56, 176, 0, 0.4)';
        
        walls.forEach(wall => {
            const pos = wall.body.position;
            const w = wall.width;
            const h = wall.height;
            const angle = wall.body.angle;

            ctx.save();
            ctx.translate(pos.x, pos.y);
            ctx.rotate(angle);

            // Draw rock textured wall
            ctx.fillStyle = '#4a3b32'; // dark granite/brown
            ctx.strokeStyle = '#38b000'; // moss green neon border
            ctx.lineWidth = 3;
            
            ctx.beginPath();
            ctx.rect(-w/2, -h/2, w, h);
            ctx.fill();
            ctx.stroke();

            // Drawing inner stone fractures
            ctx.strokeStyle = 'rgba(0,0,0,0.3)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(-w/2 + 8, -h/2 + 8);
            ctx.lineTo(w/2 - 8, h/2 - 8);
            ctx.moveTo(w/2 - 12, -h/2 + 10);
            ctx.lineTo(-w/2 + 10, h/2 - 12);
            ctx.stroke();

            ctx.restore();
            
            // Randomly release rock dust
            if (Math.random() < 0.05) {
                this.addParticle(pos.x + (Math.random() - 0.5) * w, pos.y + (Math.random() - 0.5) * h, {
                    vx: (Math.random() - 0.5) * 0.2,
                    vy: -Math.random() * 0.5,
                    color: '#7f5539',
                    size: 2 + Math.random() * 3,
                    life: 0.5 + Math.random() * 0.5,
                    grow: -1
                });
            }
        });

        ctx.restore();
    }

    drawGems(ctx, gems) {
        ctx.save();
        ctx.shadowBlur = 8;
        
        gems.forEach(gem => {
            const pos = gem.position;
            const size = gem.circleRadius * 2;
            const glowColor = gem.glowColor || '#00f5d4';
            
            ctx.save();
            ctx.translate(pos.x, pos.y);
            // Spin gem based on time
            ctx.rotate((Date.now() / 600) + pos.x);

            ctx.shadowColor = glowColor;
            ctx.fillStyle = glowColor;
            
            // Diamond shape
            ctx.beginPath();
            ctx.moveTo(0, -size / 2);
            ctx.lineTo(size / 3, 0);
            ctx.lineTo(0, size / 2);
            ctx.lineTo(-size / 3, 0);
            ctx.closePath();
            ctx.fill();

            // Sparkle inner dot
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(-1.5, -1.5, 3, 3);

            ctx.restore();
        });

        ctx.restore();
    }

    drawElementSpheres(ctx, spheres) {
        ctx.save();
        
        spheres.forEach(sphere => {
            const pos = sphere.position;
            const radius = sphere.circleRadius;
            let color = '#fff';
            let icon = '';

            if (sphere.element === 'fire') { color = '#ff0054'; icon = '🔥'; }
            else if (sphere.element === 'earth') { color = '#38b000'; icon = '🪨'; }
            else if (sphere.element === 'air') { color = '#00f5d4'; icon = '💨'; }
            else if (sphere.element === 'water') { color = '#00b4d8'; icon = '❄️'; }

            // Outer glowing aura
            ctx.save();
            ctx.translate(pos.x, pos.y);

            const bounce = Math.sin(Date.now() / 250) * 3;
            ctx.translate(0, bounce);

            ctx.shadowBlur = 20;
            ctx.shadowColor = color;
            
            // Gradient fill
            const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, radius);
            grad.addColorStop(0, '#ffffff');
            grad.addColorStop(0.3, color);
            grad.addColorStop(1, 'rgba(0,0,0,0)');
            
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(0, 0, radius, 0, Math.PI * 2);
            ctx.fill();

            // Sphere outline ring
            ctx.strokeStyle = color;
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(0, 0, radius - 4, 0, Math.PI * 2);
            ctx.stroke();

            // Render text icon inside
            ctx.shadowBlur = 0;
            ctx.fillStyle = '#fff';
            ctx.font = '14px serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(icon, 0, 1);

            ctx.restore();

            // Emit ambient magic dust
            if (Math.random() < 0.15) {
                this.addParticle(pos.x + (Math.random() - 0.5) * radius * 1.5, pos.y + (Math.random() - 0.5) * radius * 1.5 + bounce, {
                    vx: (Math.random() - 0.5) * 0.4,
                    vy: -0.5 - Math.random() * 0.5,
                    color: color,
                    size: 2 + Math.random() * 2,
                    life: 0.5 + Math.random() * 0.5,
                    grow: -1,
                    glow: true
                });
            }
        });

        ctx.restore();
    }

    drawParticles(ctx) {
        ctx.save();

        this.particles.forEach(p => {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.globalAlpha = p.alpha * (p.life / p.maxLife);

            if (p.glow) {
                ctx.shadowBlur = 10;
                ctx.shadowColor = p.color;
            }

            ctx.fillStyle = p.color;

            if (p.type === 'spark') {
                ctx.rotate(Math.atan2(p.vy, p.vx));
                ctx.fillRect(-p.size * 2, -p.size / 2, p.size * 4, p.size);
            } else if (p.type === 'square') {
                ctx.rotate(p.rotation);
                ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            } else {
                // Circle
                ctx.beginPath();
                ctx.arc(0, 0, p.size, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.restore();
        });

        ctx.restore();
    }
}

// Global Renderer Instance
const renderer = new GameRenderer();
