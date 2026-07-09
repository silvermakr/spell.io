/* ==========================================================================
   SPELL.IO COSMETIC SHOP & INVENTORY MANAGER
   ========================================================================== */

class ShopManager {
    constructor() {
        this.coins = 0;
        
        // Define skins database
        // rarity controls the shop frame; costGems means premium-currency-only.
        // perk values scale with price: cheap gear has light perks, premium and
        // expensive gear carries the strongest gameplay bonuses.
        this.robes = [
            { id: 'robe_default', name: 'Фіолетова Мантія', desc: 'Класична мантія початківця', cost: 0, rarity: 'common', color: '#9d4edf', secondary: '#240046', glow: 'rgba(157, 78, 221, 0.4)', perk: {} },
            { id: 'robe_fire', name: 'Вогняна Мантія', desc: 'Палаючий шовк, витканий з полум\'я', cost: 150, rarity: 'rare', color: '#ff0054', secondary: '#9e0059', glow: 'rgba(255, 0, 84, 0.6)', perk: { knockbackBonus: 0.04 } },
            { id: 'robe_ice', name: 'Крижана Мантія', desc: 'Виготовлена зі стародавнього льодовика', cost: 200, rarity: 'rare', color: '#00b4d8', secondary: '#0077b6', glow: 'rgba(0, 180, 216, 0.6)', perk: { weightBonus: 4 } },
            { id: 'robe_emerald', name: 'Смарагдова Мантія', desc: 'Наповнена природною силою лісу', cost: 250, rarity: 'rare', color: '#38b000', secondary: '#007200', glow: 'rgba(56, 176, 0, 0.5)', perk: { weightBonus: 6 } },
            { id: 'robe_summer_tide', name: 'Літній Прибій', desc: 'Лімітована мантія з хвилями теплого моря', cost: 280, rarity: 'rare', limited: true, color: '#00d4ff', secondary: '#ffb703', glow: 'rgba(0, 212, 255, 0.7)', perk: { weightBonus: 7, cooldownBonus: 0.03 } },
            { id: 'robe_solar', name: 'Сонячна Мантія', desc: 'Виткана з проміння вранішнього світила', cost: 320, rarity: 'rare', color: '#ffb703', secondary: '#fb8500', glow: 'rgba(255, 183, 3, 0.6)', perk: { cooldownBonus: 0.04 } },
            { id: 'robe_void', name: 'Мантія Безодні', desc: 'Поглинає світло навколо себе', cost: 400, rarity: 'epic', color: '#100007', secondary: '#480ca8', glow: 'rgba(72, 12, 168, 0.8)', perk: { weightBonus: 5, knockbackBonus: 0.08 } },
            { id: 'robe_frost_king', name: 'Мантія Крижаного Короля', desc: 'Носили лише переможці арктичних турнірів', cost: 500, rarity: 'epic', color: '#caf0f8', secondary: '#0096c7', glow: 'rgba(202, 240, 248, 0.8)', perk: { weightBonus: 12 } },
            { id: 'robe_blood', name: 'Кривава Мантія', desc: 'Просякнута силою тисячі полеглих суперників', cost: 550, rarity: 'epic', color: '#6a040f', secondary: '#03071e', glow: 'rgba(157, 2, 8, 0.7)', perk: { knockbackBonus: 0.12 } },
            { id: 'robe_sunburst', name: 'Сонячний Спалах', desc: 'ЛІМІТОВАНО: літня мантія з силою полудня', costGems: 50, rarity: 'legendary', limited: true, color: '#ff6d00', secondary: '#ffea00', glow: 'rgba(255, 109, 0, 0.9)', perk: { weightBonus: 10, knockbackBonus: 0.1 } },
            { id: 'robe_prism', name: 'Призматична Мантія', desc: 'Переливається всіма кольорами арени', costGems: 60, rarity: 'legendary', color: '#f72585', secondary: '#4361ee', glow: 'rgba(247, 37, 133, 0.9)', perk: { knockbackBonus: 0.1, cooldownBonus: 0.05 } },
            { id: 'robe_celestial', name: 'Небесна Мантія', desc: 'Дарована лише Архімагам Арени', costGems: 90, rarity: 'legendary', color: '#ffffff', secondary: '#ade8f4', glow: 'rgba(255, 255, 255, 0.95)', perk: { weightBonus: 18, knockbackBonus: 0.14 } }
        ];

        this.hats = [
            { id: 'hat_none', name: 'Без Капелюха', desc: 'Маг з відкритим розумом', cost: 0, rarity: 'common', type: 'none', perk: {} },
            { id: 'hat_wizard', name: 'Капелюх Чарівника', desc: 'Традиційний гостроверхий ковпак', cost: 0, rarity: 'common', type: 'wizard', color: '#5a189a', perk: { cooldownBonus: 0.01 } },
            { id: 'hat_sun_cap', name: 'Сонячна Кепка', desc: 'Лімітований літній капелюх для швидких дуелей', cost: 90, rarity: 'common', limited: true, type: 'band', color: '#ffea00', perk: { cooldownBonus: 0.02 } },
            { id: 'hat_band', name: 'Бойова Пов\'язка', desc: 'Обрана бійцями, що покладаються на рефлекси', cost: 120, rarity: 'rare', type: 'band', color: '#ff8b00', perk: { cooldownBonus: 0.03 } },
            { id: 'hat_witch', name: 'Відьмацький Капелюх', desc: 'Темний крислатий капелюх із пряжкою', cost: 180, rarity: 'rare', type: 'witch', color: '#1a1a1a', perk: { cooldownBonus: 0.04 } },
            { id: 'hat_horns', name: 'Пекельні Ріжки', desc: 'Випромінюють злість та підступність', cost: 250, rarity: 'rare', type: 'horns', color: '#d90429', perk: { knockbackBonus: 0.05 } },
            { id: 'hat_halo', name: 'Німб Архімага', desc: 'Кільце чистої магічної енергії над головою', cost: 300, rarity: 'epic', type: 'halo', color: '#00f5d4', perk: { weightBonus: 6 } },
            { id: 'hat_crown', name: 'Золота Корона', desc: 'Для справжніх Лордів Арени', cost: 350, rarity: 'epic', type: 'crown', color: '#ffb703', perk: { weightBonus: 8, knockbackBonus: 0.04 } },
            { id: 'hat_shell_crown', name: 'Корона Мушель', desc: 'ЛІМІТОВАНО: яскрава корона літнього узбережжя', costGems: 40, rarity: 'epic', limited: true, type: 'crown', color: '#ff70a6', perk: { weightBonus: 8, knockbackBonus: 0.06 } },
            { id: 'hat_void_crown', name: 'Корона Безодні', desc: 'Викута з осколків впалих суперників', costGems: 75, rarity: 'legendary', type: 'crown', color: '#480ca8', perk: { knockbackBonus: 0.12, cooldownBonus: 0.06 } }
        ];

        this.trails = [
            { id: 'trail_default', name: 'Стандартна Іскра', desc: 'Фіолетовий магічний слід', cost: 0, rarity: 'common', color: '#e0aaff', type: 'spark', perk: {} },
            { id: 'trail_fire', name: 'Вогняний Слід', desc: 'Залишає яскраві вогняні іскри', cost: 100, rarity: 'rare', color: '#ff0054', type: 'spark', perk: { knockbackBonus: 0.02 } },
            { id: 'trail_surf', name: 'Серф-Слід', desc: 'Лімітований слід морської піни під ногами', cost: 130, rarity: 'rare', limited: true, color: '#48cae4', type: 'bubble', perk: { weightBonus: 3, cooldownBonus: 0.02 } },
            { id: 'trail_ice', name: 'Крижаний Слід', desc: 'Залишає дрібні кристали льоду', cost: 150, rarity: 'rare', color: '#00b4d8', type: 'square', perk: { weightBonus: 4 } },
            { id: 'trail_toxic', name: 'Токсичний Слід', desc: 'Отруйні бульбашки позаду мага', cost: 180, rarity: 'rare', color: '#70e000', type: 'bubble', perk: { knockbackBonus: 0.03 } },
            { id: 'trail_emerald', name: 'Смарагдовий Слід', desc: 'Сяючий зелений пил', cost: 200, rarity: 'rare', color: '#38b000', type: 'spark', perk: { cooldownBonus: 0.03 } },
            { id: 'trail_gold', name: 'Золотий Пил', desc: 'Слід переможця турнірів', cost: 220, rarity: 'rare', color: '#ffd60a', type: 'spark', perk: { weightBonus: 5, knockbackBonus: 0.02 } },
            { id: 'trail_void', name: 'Слід Безодні', desc: 'Темні згустки пустоти', cost: 250, rarity: 'epic', color: '#480ca8', type: 'bubble', perk: { knockbackBonus: 0.06 } },
            { id: 'trail_sunset', name: 'Захід Сонця', desc: 'ЛІМІТОВАНО: літній шлейф рожевого неба', costGems: 30, rarity: 'epic', limited: true, color: '#ff70a6', type: 'spark', perk: { cooldownBonus: 0.08, knockbackBonus: 0.04 } },
            { id: 'trail_shadow', name: 'Тіньовий Слід', desc: 'Кубики темряви, що розчиняються у повітрі', costGems: 35, rarity: 'epic', color: '#10002b', type: 'square', perk: { cooldownBonus: 0.07 } },
            { id: 'trail_rainbow', name: 'Веселковий Слід', desc: 'Кожна іскра іншого кольору', costGems: 45, rarity: 'legendary', color: '#f72585', type: 'spark', perk: { weightBonus: 6, knockbackBonus: 0.08 } }
        ];

        this.inventory = {
            robes: ['robe_default'],
            hats: ['hat_none', 'hat_wizard'],
            trails: ['trail_default'],
            equippedRobe: 'robe_default',
            equippedHat: 'hat_wizard',
            equippedTrail: 'trail_default'
        };

        this.currentTab = 'robes';

        this.gems = 0; // Premium currency ("Кристали Мани")
    }

    loadProgress() {
        try {
            const savedCoins = localStorage.getItem('spell_io_coins');
            if (savedCoins !== null) {
                this.coins = parseInt(savedCoins, 10);
            } else {
                this.coins = 100; // Starting bonus coins to buy something quickly
                localStorage.setItem('spell_io_coins', this.coins.toString());
            }

            const savedInventory = localStorage.getItem('spell_io_inventory');
            if (savedInventory !== null) {
                this.inventory = JSON.parse(savedInventory);
                // Ensure array properties exist
                this.inventory.trails = this.inventory.trails || ['trail_default'];
                this.inventory.equippedTrail = this.inventory.equippedTrail || 'trail_default';
            }

            const savedGems = localStorage.getItem('spell_io_gems');
            this.gems = savedGems !== null ? parseInt(savedGems, 10) : 10; // small starter gift

        } catch (e) {
            console.error("Save loading error:", e);
        }
        
        this.updateCoinDisplays();
        this.checkDailyBonus();
    }

    saveProgress() {
        try {
            localStorage.setItem('spell_io_coins', this.coins.toString());
            localStorage.setItem('spell_io_inventory', JSON.stringify(this.inventory));
            localStorage.setItem('spell_io_gems', this.gems.toString());
        } catch (e) {
            console.error("Save progress error:", e);
        }
        
        this.updateCoinDisplays();
    }

    addCoins(amount) {
        this.coins += amount;
        this.saveProgress();
    }

    addGems(amount) {
        this.gems += amount;
        this.saveProgress();
    }

    updateCoinDisplays() {
        const menuCoins = document.getElementById('menu-coins');
        const shopCoins = document.getElementById('shop-coins');
        const menuGems = document.getElementById('menu-gems');
        const shopGems = document.getElementById('shop-gems');
        if (menuCoins) menuCoins.textContent = this.coins;
        if (shopCoins) shopCoins.textContent = this.coins;
        if (menuGems) menuGems.textContent = this.gems;
        if (shopGems) shopGems.textContent = this.gems;
    }

    // --- Daily login bonus: small, transparent retention hook ---
    checkDailyBonus() {
        const todayStr = new Date().toDateString();
        const lastClaim = localStorage.getItem('spell_io_daily_bonus_date');
        const banner = document.getElementById('daily-bonus-banner');
        const btn = document.getElementById('btn-claim-daily');
        if (!banner || !btn) return;

        if (lastClaim === todayStr) {
            btn.disabled = true;
            btn.textContent = t('menu.dailyBonusClaimed');
            banner.classList.add('claimed');
        } else {
            btn.disabled = false;
            btn.innerHTML = `<i class="fa-solid fa-gift"></i> ${t('menu.dailyBonusClaimFull', { coins: 40, gems: 5 })}`;
            banner.classList.remove('claimed');
        }

        btn.onclick = () => {
            if (localStorage.getItem('spell_io_daily_bonus_date') === new Date().toDateString()) return;
            this.addCoins(40);
            this.addGems(5);
            localStorage.setItem('spell_io_daily_bonus_date', new Date().toDateString());
            sound.playLevelUp();
            this.checkDailyBonus();
        };
    }

    getEquippedRobeDetails() {
        return this.robes.find(r => r.id === this.inventory.equippedRobe) || this.robes[0];
    }

    getEquippedHatDetails() {
        return this.hats.find(h => h.id === this.inventory.equippedHat) || this.hats[0];
    }

    getEquippedTrailDetails() {
        return this.trails.find(t => t.id === this.inventory.equippedTrail) || this.trails[0];
    }

    getEquippedPerks() {
        const equippedItems = [
            this.getEquippedRobeDetails(),
            this.getEquippedHatDetails(),
            this.getEquippedTrailDetails()
        ];
        return equippedItems.reduce((total, item) => {
            const perk = item.perk || {};
            total.weightBonus += perk.weightBonus || 0;
            total.knockbackBonus += perk.knockbackBonus || 0;
            total.cooldownBonus += perk.cooldownBonus || 0;
            return total;
        }, { weightBonus: 0, knockbackBonus: 0, cooldownBonus: 0 });
    }

    applyEquippedPerksToCharacter(char) {
        const perks = this.getEquippedPerks();
        const cooldownMultiplier = Math.max(0.75, 1 - perks.cooldownBonus);
        char.perks = perks;
        char.maxWeight = 100 + perks.weightBonus;
        char.weight = char.maxWeight;
        char.cooldownBasic = Math.round(char.cooldownBasic * cooldownMultiplier);
        char.cooldownSpecial = Math.round(char.cooldownSpecial * cooldownMultiplier);
    }

    getPerkDescription(item) {
        const perk = item.perk || {};
        const parts = [];
        if (perk.weightBonus) parts.push(t('shop.perk.weight', { value: perk.weightBonus }));
        if (perk.knockbackBonus) parts.push(t('shop.perk.knockback', { value: Math.round(perk.knockbackBonus * 100) }));
        if (perk.cooldownBonus) parts.push(t('shop.perk.cooldown', { value: Math.round(perk.cooldownBonus * 100) }));
        return parts.length ? parts.join(' | ') : t('shop.perk.none');
    }

    initUI() {
        this.loadProgress();

        // Bind Shop Button in Main Menu
        const btnOpenShop = document.getElementById('btn-open-shop');
        const btnCloseShop = document.getElementById('btn-close-shop');
        const shopModal = document.getElementById('shop-modal');

        if (btnOpenShop && shopModal) {
            btnOpenShop.addEventListener('click', () => {
                sound.resume();
                shopModal.classList.remove('hidden');
                this.renderShopItems();
            });
        }

        if (btnCloseShop && shopModal) {
            btnCloseShop.addEventListener('click', () => {
                shopModal.classList.add('hidden');
                // Refresh avatar customization on menu
                this.updateAvatarPreview();
                this.populateDropdowns();
            });
        }

        // Bind Tabs
        const tabButtons = document.querySelectorAll('.shop-tab-btn');
        tabButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                tabButtons.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentTab = e.target.getAttribute('data-tab');
                this.renderShopItems();
            });
        });

        // Dropdowns in Customization Panel
        const robeSelect = document.getElementById('robe-select');
        const hatSelect = document.getElementById('hat-select');
        const trailSelect = document.getElementById('trail-select');

        if (robeSelect) {
            robeSelect.addEventListener('change', (e) => {
                this.inventory.equippedRobe = e.target.value;
                this.saveProgress();
                this.updateAvatarPreview();
            });
        }

        if (hatSelect) {
            hatSelect.addEventListener('change', (e) => {
                this.inventory.equippedHat = e.target.value;
                this.saveProgress();
                this.updateAvatarPreview();
            });
        }

        if (trailSelect) {
            trailSelect.addEventListener('change', (e) => {
                this.inventory.equippedTrail = e.target.value;
                this.saveProgress();
                this.updateAvatarPreview();
            });
        }

        this.populateDropdowns();
        this.updateAvatarPreview();
    }

    populateDropdowns() {
        const robeSelect = document.getElementById('robe-select');
        const hatSelect = document.getElementById('hat-select');
        const trailSelect = document.getElementById('trail-select');

        if (robeSelect) {
            robeSelect.innerHTML = '';
            this.robes.forEach(robe => {
                if (this.inventory.robes.includes(robe.id)) {
                    const opt = document.createElement('option');
                    opt.value = robe.id;
                    opt.textContent = t('shop.' + robe.id + '.name');
                    opt.selected = this.inventory.equippedRobe === robe.id;
                    robeSelect.appendChild(opt);
                }
            });
        }

        if (hatSelect) {
            hatSelect.innerHTML = '';
            this.hats.forEach(hat => {
                if (this.inventory.hats.includes(hat.id)) {
                    const opt = document.createElement('option');
                    opt.value = hat.id;
                    opt.textContent = t('shop.' + hat.id + '.name');
                    opt.selected = this.inventory.equippedHat === hat.id;
                    hatSelect.appendChild(opt);
                }
            });
        }

        if (trailSelect) {
            trailSelect.innerHTML = '';
            this.trails.forEach(trail => {
                if (this.inventory.trails.includes(trail.id)) {
                    const opt = document.createElement('option');
                    opt.value = trail.id;
                    opt.textContent = t('shop.' + trail.id + '.name');
                    opt.selected = this.inventory.equippedTrail === trail.id;
                    trailSelect.appendChild(opt);
                }
            });
        }
    }

    renderShopItems() {
        const grid = document.getElementById('shop-items-grid');
        if (!grid) return;
        grid.innerHTML = '';

        const list = this.currentTab === 'robes' ? this.robes : (this.currentTab === 'hats' ? this.hats : this.trails);
        const owned = this.currentTab === 'robes' ? this.inventory.robes : (this.currentTab === 'hats' ? this.inventory.hats : this.inventory.trails);
        const equipped = this.currentTab === 'robes' ? this.inventory.equippedRobe : (this.currentTab === 'hats' ? this.inventory.equippedHat : this.inventory.equippedTrail);

        list.forEach(item => {
            const isOwned = owned.includes(item.id);
            const isEquipped = equipped === item.id;

            const card = document.createElement('div');
            card.className = `shop-item-card rarity-${item.rarity || 'common'} ${item.limited ? 'limited-item' : ''} ${isEquipped ? 'equipped' : ''}`;

            if (item.rarity && item.rarity !== 'common') {
                const rarityTag = document.createElement('div');
                rarityTag.className = `rarity-tag rarity-tag-${item.rarity}`;
                const rarityLabels = { rare: t('shop.rarity.rare'), epic: t('shop.rarity.epic'), legendary: t('shop.rarity.legendary') };
                rarityTag.textContent = rarityLabels[item.rarity] || '';
                card.appendChild(rarityTag);
            }

            if (item.limited) {
                const limitedTag = document.createElement('div');
                limitedTag.className = 'limited-tag';
                limitedTag.textContent = t('shop.limited');
                card.appendChild(limitedTag);
            }

            // Create Canvas Preview inside card
            const preview = document.createElement('div');
            preview.className = 'shop-item-preview';
            const iconCanvas = document.createElement('canvas');
            iconCanvas.width = 60;
            iconCanvas.height = 60;
            preview.appendChild(iconCanvas);

            this.drawItemPreview(iconCanvas, item, this.currentTab);

            const name = document.createElement('div');
            name.className = 'shop-item-name';
            name.textContent = t('shop.' + item.id + '.name');

            const desc = document.createElement('div');
            desc.className = 'shop-item-desc';
            desc.textContent = t('shop.' + item.id + '.desc');

            const perk = document.createElement('div');
            perk.className = 'shop-item-perk';
            perk.textContent = this.getPerkDescription(item);

            const actionBtn = document.createElement('button');
            actionBtn.className = 'shop-item-action';

            if (isEquipped) {
                actionBtn.textContent = t('shop.equipped');
                actionBtn.className += ' equipped-btn';
            } else if (isOwned) {
                actionBtn.textContent = t('shop.select');
                actionBtn.className += ' select';
                actionBtn.addEventListener('click', () => {
                    if (this.currentTab === 'robes') {
                        this.inventory.equippedRobe = item.id;
                    } else if (this.currentTab === 'hats') {
                        this.inventory.equippedHat = item.id;
                    } else {
                        this.inventory.equippedTrail = item.id;
                    }
                    this.saveProgress();
                    this.renderShopItems();
                    this.updateAvatarPreview();
                });
            } else {
                const isGemItem = typeof item.costGems === 'number';
                actionBtn.innerHTML = isGemItem
                    ? `💎 ${item.costGems}`
                    : `<i class="fa-solid fa-coins gold"></i> ${item.cost}`;
                actionBtn.className += isGemItem ? ' buy buy-gems' : ' buy';

                actionBtn.addEventListener('click', () => {
                    const canAfford = isGemItem ? this.gems >= item.costGems : this.coins >= item.cost;
                    if (canAfford) {
                        if (isGemItem) {
                            this.gems -= item.costGems;
                        } else {
                            this.coins -= item.cost;
                        }
                        owned.push(item.id);
                        if (this.currentTab === 'robes') {
                            this.inventory.equippedRobe = item.id;
                        } else if (this.currentTab === 'hats') {
                            this.inventory.equippedHat = item.id;
                        } else {
                            this.inventory.equippedTrail = item.id;
                        }
                        this.saveProgress();
                        this.renderShopItems();
                        this.updateAvatarPreview();
                        sound.playGem();
                    } else {
                        // Play buzzer sound
                        sound.playHit();
                        alert(isGemItem ? t('shop.alert.notEnoughGems') : t('shop.alert.notEnoughCoins'));
                    }
                });
            }

            card.appendChild(preview);
            card.appendChild(name);
            card.appendChild(desc);
            card.appendChild(perk);
            card.appendChild(actionBtn);
            grid.appendChild(card);
        });
    }

    drawItemPreview(canvas, item, category) {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const cx = canvas.width / 2;
        const cy = canvas.height / 2;

        if (category === 'robes') {
            // Draw a circular wizard representation with robe color
            ctx.shadowBlur = 10;
            ctx.shadowColor = item.glow || 'rgba(255,255,255,0.2)';
            
            // Robe Body
            ctx.fillStyle = item.color;
            ctx.beginPath();
            ctx.arc(cx, cy, 20, 0, Math.PI * 2);
            ctx.fill();

            // Inner robe accent
            ctx.shadowBlur = 0;
            ctx.fillStyle = item.secondary;
            ctx.beginPath();
            ctx.arc(cx, cy, 12, 0, Math.PI * 2);
            ctx.fill();
        } else if (category === 'hats') {
            // Drawing hats
            // Draw head base
            ctx.fillStyle = '#ffcc99';
            ctx.beginPath();
            ctx.arc(cx, cy + 10, 15, 0, Math.PI * 2);
            ctx.fill();

            // Draw specific hat types
            ctx.fillStyle = item.color || '#333';
            if (item.type === 'wizard') {
                // Pointy triangle hat
                ctx.beginPath();
                ctx.moveTo(cx - 20, cy + 2);
                ctx.lineTo(cx + 20, cy + 2);
                ctx.lineTo(cx, cy - 22);
                ctx.closePath();
                ctx.fill();
                
                // Brim
                ctx.lineWidth = 3;
                ctx.strokeStyle = item.color;
                ctx.beginPath();
                ctx.moveTo(cx - 25, cy + 3);
                ctx.lineTo(cx + 25, cy + 3);
                ctx.stroke();
            } else if (item.type === 'witch') {
                // Dark bent hat
                ctx.beginPath();
                ctx.moveTo(cx - 22, cy + 4);
                ctx.lineTo(cx + 22, cy + 4);
                ctx.lineTo(cx + 3, cy - 12);
                ctx.lineTo(cx - 5, cy - 20);
                ctx.closePath();
                ctx.fill();
            } else if (item.type === 'horns') {
                // Horns
                ctx.fillStyle = '#ff0054';
                // Left horn
                ctx.beginPath();
                ctx.moveTo(cx - 10, cy - 2);
                ctx.quadraticCurveTo(cx - 18, cy - 8, cx - 15, cy - 18);
                ctx.quadraticCurveTo(cx - 8, cy - 10, cx - 5, cy - 2);
                ctx.closePath();
                ctx.fill();
                // Right horn
                ctx.beginPath();
                ctx.moveTo(cx + 10, cy - 2);
                ctx.quadraticCurveTo(cx + 18, cy - 8, cx + 15, cy - 18);
                ctx.quadraticCurveTo(cx + 8, cy - 10, cx + 5, cy - 2);
                ctx.closePath();
                ctx.fill();
            } else if (item.type === 'crown') {
                // Gold Crown
                ctx.fillStyle = '#ffb703';
                ctx.beginPath();
                ctx.moveTo(cx - 15, cy + 2);
                ctx.lineTo(cx + 15, cy + 2);
                ctx.lineTo(cx + 15, cy - 10);
                ctx.lineTo(cx + 8, cy - 4);
                ctx.lineTo(cx, cy - 14);
                ctx.lineTo(cx - 8, cy - 4);
                ctx.lineTo(cx - 15, cy - 10);
                ctx.closePath();
                ctx.fill();
            } else if (item.type === 'halo') {
                // Glowing ring floating above the head
                ctx.shadowBlur = 12;
                ctx.shadowColor = item.color;
                ctx.strokeStyle = item.color;
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.ellipse(cx, cy - 20, 14, 5, 0, 0, Math.PI * 2);
                ctx.stroke();
                ctx.shadowBlur = 0;
            } else if (item.type === 'band') {
                // Simple headband
                ctx.fillStyle = item.color;
                ctx.fillRect(cx - 16, cy - 4, 32, 6);
            }
        } else if (category === 'trails') {
            // Draw a magic wand tip with trail particles
            ctx.strokeStyle = '#8e9aaf';
            ctx.lineWidth = 4;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(cx - 15, cy + 15);
            ctx.lineTo(cx + 5, cy - 5);
            ctx.stroke();

            // Glowing tip
            ctx.shadowBlur = 10;
            ctx.shadowColor = item.color;
            ctx.fillStyle = item.color;
            ctx.beginPath();
            ctx.arc(cx + 8, cy - 8, 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;

            // Trail particles fading back
            ctx.fillStyle = item.color;
            for (let i = 0; i < 4; i++) {
                const px = cx - 5 - (i * 6);
                const py = cy + 5 + (i * 6);
                const size = 5 - i;
                ctx.globalAlpha = 1.0 - (i * 0.22);
                ctx.beginPath();
                if (item.type === 'square') {
                    ctx.fillRect(px - size/2, py - size/2, size, size);
                } else if (item.type === 'bubble') {
                    ctx.strokeStyle = item.color;
                    ctx.lineWidth = 1;
                    ctx.arc(px, py, size, 0, Math.PI * 2);
                    ctx.stroke();
                } else {
                    ctx.arc(px, py, size, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
            ctx.globalAlpha = 1.0;
        }
    }

    updateAvatarPreview() {
        const canvas = document.getElementById('avatar-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const cx = canvas.width / 2;
        const cy = canvas.height / 2;

        const robe = this.getEquippedRobeDetails();
        const hat = this.getEquippedHatDetails();

        // 1. Draw Background Glow
        const gradient = ctx.createRadialGradient(cx, cy, 10, cx, cy, 60);
        gradient.addColorStop(0, robe.glow || 'rgba(157, 78, 221, 0.2)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(cx, cy, 60, 0, Math.PI * 2);
        ctx.fill();

        // 2. Draw Robe Body
        ctx.shadowBlur = 15;
        ctx.shadowColor = robe.glow || 'rgba(157, 78, 221, 0.4)';
        ctx.fillStyle = robe.color;
        ctx.beginPath();
        ctx.arc(cx, cy + 15, 35, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.fillStyle = robe.secondary;
        ctx.beginPath();
        ctx.arc(cx, cy + 15, 20, 0, Math.PI * 2);
        ctx.fill();

        // 3. Draw Hands
        ctx.fillStyle = robe.color;
        ctx.beginPath();
        ctx.arc(cx - 35, cy + 22, 10, 0, Math.PI * 2); // Left hand
        ctx.arc(cx + 35, cy + 22, 10, 0, Math.PI * 2); // Right hand
        ctx.fill();

        // 4. Draw Face
        ctx.fillStyle = '#ffcc99';
        ctx.beginPath();
        ctx.arc(cx, cy - 10, 25, 0, Math.PI * 2);
        ctx.fill();

        // Draw Cute glowing eyes
        ctx.fillStyle = robe.color;
        ctx.shadowBlur = 5;
        ctx.shadowColor = robe.color;
        ctx.beginPath();
        ctx.arc(cx - 8, cy - 10, 4, 0, Math.PI * 2);
        ctx.arc(cx + 8, cy - 10, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // 5. Draw Hat
        if (hat.type !== 'none') {
            ctx.fillStyle = hat.color || '#333';
            if (hat.type === 'wizard') {
                // High pointy hat
                ctx.beginPath();
                ctx.moveTo(cx - 30, cy - 25);
                ctx.lineTo(cx + 30, cy - 25);
                ctx.lineTo(cx, cy - 65);
                ctx.closePath();
                ctx.fill();
                
                // Brim
                ctx.lineWidth = 5;
                ctx.strokeStyle = hat.color;
                ctx.beginPath();
                ctx.moveTo(cx - 36, cy - 23);
                ctx.lineTo(cx + 36, cy - 23);
                ctx.stroke();

                // Gold star on hat
                ctx.fillStyle = '#ffb703';
                ctx.beginPath();
                ctx.arc(cx, cy - 45, 3, 0, Math.PI * 2);
                ctx.fill();
            } else if (hat.type === 'witch') {
                // Witch hat
                ctx.beginPath();
                ctx.moveTo(cx - 35, cy - 22);
                ctx.lineTo(cx + 35, cy - 22);
                ctx.lineTo(cx + 5, cy - 45);
                ctx.lineTo(cx - 10, cy - 58);
                ctx.closePath();
                ctx.fill();
                
                // Hat band
                ctx.fillStyle = '#ff0054';
                ctx.fillRect(cx - 16, cy - 26, 32, 4);
            } else if (hat.type === 'horns') {
                ctx.fillStyle = '#d90429';
                ctx.shadowBlur = 8;
                ctx.shadowColor = '#d90429';
                // Left horn
                ctx.beginPath();
                ctx.moveTo(cx - 12, cy - 28);
                ctx.quadraticCurveTo(cx - 28, cy - 38, cx - 22, cy - 52);
                ctx.quadraticCurveTo(cx - 10, cy - 40, cx - 4, cy - 28);
                ctx.closePath();
                ctx.fill();
                // Right horn
                ctx.beginPath();
                ctx.moveTo(cx + 12, cy - 28);
                ctx.quadraticCurveTo(cx + 28, cy - 38, cx + 22, cy - 52);
                ctx.quadraticCurveTo(cx + 10, cy - 40, cx + 4, cy - 28);
                ctx.closePath();
                ctx.fill();
                ctx.shadowBlur = 0;
            } else if (hat.type === 'crown') {
                const crownColor = hat.color || '#ffb703';
                ctx.fillStyle = crownColor;
                ctx.shadowBlur = 8;
                ctx.shadowColor = crownColor;
                ctx.beginPath();
                ctx.moveTo(cx - 20, cy - 24);
                ctx.lineTo(cx + 20, cy - 24);
                ctx.lineTo(cx + 22, cy - 42);
                ctx.lineTo(cx + 12, cy - 32);
                ctx.lineTo(cx, cy - 50);
                ctx.lineTo(cx - 12, cy - 32);
                ctx.lineTo(cx - 22, cy - 42);
                ctx.closePath();
                ctx.fill();
                ctx.shadowBlur = 0;
            } else if (hat.type === 'halo') {
                ctx.shadowBlur = 15;
                ctx.shadowColor = hat.color;
                ctx.strokeStyle = hat.color;
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.ellipse(cx, cy - 55, 22, 7, 0, 0, Math.PI * 2);
                ctx.stroke();
                ctx.shadowBlur = 0;
            } else if (hat.type === 'band') {
                ctx.fillStyle = hat.color;
                ctx.fillRect(cx - 28, cy - 26, 56, 8);
            }
        }
    }
}

// Global Shop Instance
const shop = new ShopManager();
document.addEventListener('DOMContentLoaded', () => {
    shop.initUI();
});

// Re-render all language-dependent dynamic content when the user switches language
window.addEventListener('spellio:languagechange', () => {
    shop.populateDropdowns();
    shop.renderShopItems();
    shop.checkDailyBonus();
});
