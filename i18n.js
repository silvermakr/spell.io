/* ==========================================================================
   SPELL.IO — SYSTEM LOCALIZATION (i18n)
   Supported languages: Ukrainian (uk, default), English (en), Portuguese (pt)
   ========================================================================== */

const I18N_LANG_KEY = 'spell_io_lang';
const I18N_DEFAULT_LANG = 'uk';
const I18N_SUPPORTED = ['uk', 'en', 'pt'];

const I18N = {
    /* ---------------------------------------------------------------- */
    uk: {
        // Main Menu
        'menu.subtitle': 'Магічна Арена Смерті',
        'menu.customization': 'Кастомізація',
        'menu.robe': 'Мантія:',
        'menu.hat': 'Капелюх:',
        'menu.trail': 'Ефект:',
        'menu.openShop': 'Магазин Скінів',
        'menu.nicknamePlaceholder': "Введіть ім'я мага...",
        'menu.play': 'У БІЙ!',
        'menu.controlsTitle': 'Керування:',
        'menu.controlMove': ' або <span class="key">Миша</span> — Рух',
        'menu.controlBasic': '<span class="key">ЛКМ</span> — Швидка базова атака',
        'menu.controlSpecial': '<span class="key">ПКМ</span> або <span class="key">Пробіл</span> — Суперзаклинання',
        'menu.dailyQuests': 'Щоденні Квести',
        'menu.dailyBonusClaim': 'Забрати щоденний бонус',
        'menu.dailyBonusClaimFull': 'Забрати щоденний бонус (+{coins} <i class="fa-solid fa-coins gold"></i> / +{gems} 💎)',
        'menu.dailyBonusClaimed': 'Вже отримано сьогодні',
        'menu.leaders': 'Лідери',
        'menu.defaultNickname': 'Гравець',

        // Shop
        'shop.title': 'Магічна Лавка',
        'shop.balance': 'Баланс:',
        'shop.tabRobes': 'Мантії',
        'shop.tabHats': 'Капелюхи',
        'shop.tabTrails': 'Ефекти',
        'shop.equipped': 'Екіпіровано',
        'shop.select': 'Вибрати',
        'shop.rarity.rare': 'Рідкісний',
        'shop.rarity.epic': 'Епічний',
        'shop.rarity.legendary': 'Легендарний',
        'shop.alert.notEnoughGems': 'Недостатньо кристалів мани!',
        'shop.alert.notEnoughCoins': 'Недостатньо монет!',
        'shop.limited': 'ЛІМІТ',
        'shop.perk.none': 'Без бойового бонусу',
        'shop.perk.weight': '+{value}% вага',
        'shop.perk.knockback': '+{value}% відкидання',
        'shop.perk.cooldown': '-{value}% перезарядка',

        // In-game HUD
        'hud.safeZone': 'Безпечна зона',
        'hud.announcement': 'УВАГА! АРЕНА ЗВУЖУЄТЬСЯ!',
        'hud.shrinking': 'Арена руйнується! Радіус: {radius}м',
        'hud.shrinkCountdown': 'Руйнування почнеться через: {sec}с',
        'hud.weightTitle': 'ВЛАСНА ВАГА (ІНЕРЦІЯ)',
        'hud.weightWarning': 'Критична вразливість!',
        'hud.weightLabelShort': 'Вага',
        'hud.maxLevel': 'MAX РІВЕНЬ (ЛОРД)',
        'hud.xpText': '{xp} / {needed} XP',
        'hud.elementLabel': 'Поточна Стихія:',
        'hud.elem.neutral.title': 'Нейтральна',
        'hud.elem.neutral.desc': 'Підберіть сферу стихії на арені!',
        'hud.elem.neutral.spell': 'Немає стихії',
        'hud.elem.fire.title': 'Стихія Вогню',
        'hud.elem.fire.desc': 'Створює Вогняну Кулю, яка вибухає при влучанні та відкидає усіх навколо.',
        'hud.elem.fire.spell': 'Вогняний вибух',
        'hud.elem.earth.title': 'Стихія Землі',
        'hud.elem.earth.desc': 'Створює захисну кам\'яну стіну, яка блокує ворогів та снаряди протягом 5 секунд.',
        'hud.elem.earth.spell': 'Кам\'яна Стіна',
        'hud.elem.air.title': 'Стихія Повітря',
        'hud.elem.air.desc': 'Викликає круговий порив вітру, який відштовхує ворогів навколо та відбиває ворожі снаряди.',
        'hud.elem.air.spell': 'Порив Вітру',
        'hud.elem.water.title': 'Стихія Води (Лід)',
        'hud.elem.water.desc': 'Випускає крижаний шип. При влучанні ворог застигає на місці та не може рухатися.',
        'hud.elem.water.spell': 'Крижаний Постріл',
        'hud.slotBasicName': 'Іскра',
        'hud.slotSpecialDefault': 'Немає стихії',

        // Kill feed
        'feed.join': '<span class="killer me">{name}</span> вступив на Арену Магії!',
        'feed.kill': '<span class="{killerClass}">{killer}</span> виштовхнув <span class="{victimClass}">{victim}</span> в Безодню!',
        'feed.fall': '<span class="{victimClass}">{name}</span> зісковзнув у чорну безодню!',
        'feed.levelup': '<span class="killer me">{name}</span> еволюціонував до рівня {level}!',
        'feed.fallbackName': 'Маг_{num}',

        // Game Over
        'gameover.win': 'ПЕРЕМОГА!',
        'gameover.lose': 'КІНЕЦЬ ГРИ',
        'gameover.winSubtitle': 'Ви останній вцілілий Маг на арені!',
        'gameover.loseSubtitle': 'Ви злетіли у смертельну безодню!',
        'gameover.rank': 'Місце',
        'gameover.kills': 'Нокаути',
        'gameover.level': 'Макс. Рівень',
        'gameover.coins': 'Отримано монет',
        'gameover.questsTitle': 'Виконання Квестів:',
        'gameover.completed': 'ВИКОНАНО',
        'gameover.restart': 'ГРАТИ ЗНОВУ',

        // Quests
        'quest.claim': 'Забрати',
        'quest.claimedLabel': 'Виконано та отримано',
        'quest.quest_kills': 'Виштовхнути {target} магів у безодню',
        'quest.quest_survival': 'Протриматися на арені {target} сек.',
        'quest.quest_orbs': 'Зібрати {target} сфери стихій',
        'quest.quest_gems': 'Зібрати {target} кристалів досвіду',
        'quest.quest_level': 'Досягти {target}-го рівня еволюції',
        'quest.quest_damage': 'Влучити заклинаннями у ворогів {target} разів',

        // Shop items
        'shop.robe_default.name': 'Фіолетова Мантія', 'shop.robe_default.desc': 'Класична мантія початківця',
        'shop.robe_fire.name': 'Вогняна Мантія', 'shop.robe_fire.desc': "Палаючий шовк, витканий з полум'я",
        'shop.robe_ice.name': 'Крижана Мантія', 'shop.robe_ice.desc': 'Виготовлена зі стародавнього льодовика',
        'shop.robe_emerald.name': 'Смарагдова Мантія', 'shop.robe_emerald.desc': 'Наповнена природною силою лісу',
        'shop.robe_void.name': 'Мантія Безодні', 'shop.robe_void.desc': 'Поглинає світло навколо себе',
        'shop.robe_solar.name': 'Сонячна Мантія', 'shop.robe_solar.desc': 'Виткана з проміння вранішнього світила',
        'shop.robe_summer_tide.name': 'Літній Прибій', 'shop.robe_summer_tide.desc': 'Лімітована мантія з хвилями теплого моря',
        'shop.robe_frost_king.name': 'Мантія Крижаного Короля', 'shop.robe_frost_king.desc': 'Носили лише переможці арктичних турнірів',
        'shop.robe_blood.name': 'Кривава Мантія', 'shop.robe_blood.desc': 'Просякнута силою тисячі полеглих суперників',
        'shop.robe_sunburst.name': 'Сонячний Спалах', 'shop.robe_sunburst.desc': 'ЛІМІТОВАНО: літня мантія з силою полудня',
        'shop.robe_prism.name': 'Призматична Мантія', 'shop.robe_prism.desc': 'Переливається всіма кольорами арени',
        'shop.robe_celestial.name': 'Небесна Мантія', 'shop.robe_celestial.desc': 'Дарована лише Архімагам Арени',

        'shop.hat_none.name': 'Без Капелюха', 'shop.hat_none.desc': 'Маг з відкритим розумом',
        'shop.hat_wizard.name': 'Капелюх Чарівника', 'shop.hat_wizard.desc': 'Традиційний гостроверхий ковпак',
        'shop.hat_sun_cap.name': 'Сонячна Кепка', 'shop.hat_sun_cap.desc': 'Лімітований літній капелюх для швидких дуелей',
        'shop.hat_witch.name': 'Відьмацький Капелюх', 'shop.hat_witch.desc': 'Темний крислатий капелюх із пряжкою',
        'shop.hat_horns.name': 'Пекельні Ріжки', 'shop.hat_horns.desc': 'Випромінюють злість та підступність',
        'shop.hat_crown.name': 'Золота Корона', 'shop.hat_crown.desc': 'Для справжніх Лордів Арени',
        'shop.hat_halo.name': 'Німб Архімага', 'shop.hat_halo.desc': 'Кільце чистої магічної енергії над головою',
        'shop.hat_band.name': "Бойова Пов'язка", 'shop.hat_band.desc': 'Обрана бійцями, що покладаються на рефлекси',
        'shop.hat_shell_crown.name': 'Корона Мушель', 'shop.hat_shell_crown.desc': 'ЛІМІТОВАНО: яскрава корона літнього узбережжя',
        'shop.hat_void_crown.name': 'Корона Безодні', 'shop.hat_void_crown.desc': 'Викута з осколків впалих суперників',

        'shop.trail_default.name': 'Стандартна Іскра', 'shop.trail_default.desc': 'Фіолетовий магічний слід',
        'shop.trail_fire.name': 'Вогняний Слід', 'shop.trail_fire.desc': 'Залишає яскраві вогняні іскри',
        'shop.trail_surf.name': 'Серф-Слід', 'shop.trail_surf.desc': 'Лімітований слід морської піни під ногами',
        'shop.trail_ice.name': 'Крижаний Слід', 'shop.trail_ice.desc': 'Залишає дрібні кристали льоду',
        'shop.trail_emerald.name': 'Смарагдовий Слід', 'shop.trail_emerald.desc': 'Сяючий зелений пил',
        'shop.trail_void.name': 'Слід Безодні', 'shop.trail_void.desc': 'Темні згустки пустоти',
        'shop.trail_gold.name': 'Золотий Пил', 'shop.trail_gold.desc': 'Слід переможця турнірів',
        'shop.trail_toxic.name': 'Токсичний Слід', 'shop.trail_toxic.desc': 'Отруйні бульбашки позаду мага',
        'shop.trail_sunset.name': 'Захід Сонця', 'shop.trail_sunset.desc': 'ЛІМІТОВАНО: літній шлейф рожевого неба',
        'shop.trail_rainbow.name': 'Веселковий Слід', 'shop.trail_rainbow.desc': 'Кожна іскра іншого кольору',
        'shop.trail_shadow.name': 'Тіньовий Слід', 'shop.trail_shadow.desc': 'Кубики темряви, що розчиняються у повітрі',

        'lang.name': 'Українська',
        'meta.title': 'Spell.io — Магічний Батл-Рояль',
        'meta.description': 'Spell.io — це динамічна мультиплеєрна гра, де магічні лорди виштовхують один одного з платформи заклинаннями стихій!'
    },

    /* ---------------------------------------------------------------- */
    en: {
        'menu.subtitle': 'Magical Death Arena',
        'menu.customization': 'Customization',
        'menu.robe': 'Robe:',
        'menu.hat': 'Hat:',
        'menu.trail': 'Trail:',
        'menu.openShop': 'Skin Shop',
        'menu.nicknamePlaceholder': "Enter your mage's name...",
        'menu.play': 'FIGHT!',
        'menu.controlsTitle': 'Controls:',
        'menu.controlMove': ' or <span class="key">Mouse</span> — Move',
        'menu.controlBasic': '<span class="key">LMB</span> — Quick basic attack',
        'menu.controlSpecial': '<span class="key">RMB</span> or <span class="key">Space</span> — Super spell',
        'menu.dailyQuests': 'Daily Quests',
        'menu.dailyBonusClaim': 'Claim daily bonus',
        'menu.dailyBonusClaimFull': 'Claim daily bonus (+{coins} <i class="fa-solid fa-coins gold"></i> / +{gems} 💎)',
        'menu.dailyBonusClaimed': 'Already claimed today',
        'menu.leaders': 'Leaders',
        'menu.defaultNickname': 'Player',

        'shop.title': 'Magic Shop',
        'shop.balance': 'Balance:',
        'shop.tabRobes': 'Robes',
        'shop.tabHats': 'Hats',
        'shop.tabTrails': 'Trails',
        'shop.equipped': 'Equipped',
        'shop.select': 'Select',
        'shop.rarity.rare': 'Rare',
        'shop.rarity.epic': 'Epic',
        'shop.rarity.legendary': 'Legendary',
        'shop.alert.notEnoughGems': 'Not enough mana crystals!',
        'shop.alert.notEnoughCoins': 'Not enough coins!',
        'shop.limited': 'LIMITED',
        'shop.perk.none': 'No combat bonus',
        'shop.perk.weight': '+{value}% weight',
        'shop.perk.knockback': '+{value}% knockback',
        'shop.perk.cooldown': '-{value}% cooldown',

        'hud.safeZone': 'Safe zone',
        'hud.announcement': 'WARNING! ARENA IS SHRINKING!',
        'hud.shrinking': 'Arena collapsing! Radius: {radius}m',
        'hud.shrinkCountdown': 'Collapse begins in: {sec}s',
        'hud.weightTitle': 'BODY WEIGHT (INERTIA)',
        'hud.weightWarning': 'Critical vulnerability!',
        'hud.weightLabelShort': 'Weight',
        'hud.maxLevel': 'MAX LEVEL (LORD)',
        'hud.xpText': '{xp} / {needed} XP',
        'hud.elementLabel': 'Current Element:',
        'hud.elem.neutral.title': 'Neutral',
        'hud.elem.neutral.desc': 'Pick up an element orb in the arena!',
        'hud.elem.neutral.spell': 'No Element',
        'hud.elem.fire.title': 'Fire Element',
        'hud.elem.fire.desc': 'Creates a Fireball that explodes on impact and knocks everyone nearby back.',
        'hud.elem.fire.spell': 'Fire Blast',
        'hud.elem.earth.title': 'Earth Element',
        'hud.elem.earth.desc': 'Creates a protective stone wall that blocks enemies and projectiles for 5 seconds.',
        'hud.elem.earth.spell': 'Stone Wall',
        'hud.elem.air.title': 'Air Element',
        'hud.elem.air.desc': 'Summons a circular gust of wind that pushes enemies away and deflects enemy projectiles.',
        'hud.elem.air.spell': 'Gust of Wind',
        'hud.elem.water.title': 'Water Element (Ice)',
        'hud.elem.water.desc': 'Fires an ice spike. On hit, the enemy freezes in place and cannot move.',
        'hud.elem.water.spell': 'Ice Shot',
        'hud.slotBasicName': 'Spark',
        'hud.slotSpecialDefault': 'No Element',

        'feed.join': '<span class="killer me">{name}</span> entered the Arena of Magic!',
        'feed.kill': '<span class="{killerClass}">{killer}</span> knocked <span class="{victimClass}">{victim}</span> into the Abyss!',
        'feed.fall': '<span class="{victimClass}">{name}</span> slipped into the black abyss!',
        'feed.levelup': '<span class="killer me">{name}</span> evolved to level {level}!',
        'feed.fallbackName': 'Mage_{num}',

        'gameover.win': 'VICTORY!',
        'gameover.lose': 'GAME OVER',
        'gameover.winSubtitle': 'You are the last Mage standing in the arena!',
        'gameover.loseSubtitle': 'You fell into the deadly abyss!',
        'gameover.rank': 'Rank',
        'gameover.kills': 'Knockouts',
        'gameover.level': 'Max Level',
        'gameover.coins': 'Coins Earned',
        'gameover.questsTitle': 'Quest Progress:',
        'gameover.completed': 'COMPLETED',
        'gameover.restart': 'PLAY AGAIN',

        'quest.claim': 'Claim',
        'quest.claimedLabel': 'Completed and claimed',
        'quest.quest_kills': 'Knock {target} mages into the abyss',
        'quest.quest_survival': 'Survive in the arena for {target} sec.',
        'quest.quest_orbs': 'Collect {target} element orbs',
        'quest.quest_gems': 'Collect {target} experience gems',
        'quest.quest_level': 'Reach evolution level {target}',
        'quest.quest_damage': 'Hit enemies with spells {target} times',

        'shop.robe_default.name': 'Purple Robe', 'shop.robe_default.desc': "A classic beginner's robe",
        'shop.robe_fire.name': 'Fire Robe', 'shop.robe_fire.desc': 'Blazing silk woven from flame',
        'shop.robe_ice.name': 'Ice Robe', 'shop.robe_ice.desc': 'Forged from an ancient glacier',
        'shop.robe_emerald.name': 'Emerald Robe', 'shop.robe_emerald.desc': "Infused with the forest's natural power",
        'shop.robe_void.name': 'Void Robe', 'shop.robe_void.desc': 'Absorbs the light around it',
        'shop.robe_solar.name': 'Solar Robe', 'shop.robe_solar.desc': "Woven from the morning sun's rays",
        'shop.robe_summer_tide.name': 'Summer Tide', 'shop.robe_summer_tide.desc': 'Limited robe with warm sea waves',
        'shop.robe_frost_king.name': "Frost King's Robe", 'shop.robe_frost_king.desc': 'Worn only by champions of arctic tournaments',
        'shop.robe_blood.name': 'Blood Robe', 'shop.robe_blood.desc': 'Steeped in the power of a thousand fallen rivals',
        'shop.robe_sunburst.name': 'Sunburst Robe', 'shop.robe_sunburst.desc': 'LIMITED: a summer robe powered by noon sun',
        'shop.robe_prism.name': 'Prismatic Robe', 'shop.robe_prism.desc': 'Shimmers with every color of the arena',
        'shop.robe_celestial.name': 'Celestial Robe', 'shop.robe_celestial.desc': 'Granted only to Archmages of the Arena',

        'shop.hat_none.name': 'No Hat', 'shop.hat_none.desc': 'A mage with an open mind',
        'shop.hat_wizard.name': 'Wizard Hat', 'shop.hat_wizard.desc': 'The traditional pointed cap',
        'shop.hat_sun_cap.name': 'Sun Cap', 'shop.hat_sun_cap.desc': 'Limited summer hat for quick duels',
        'shop.hat_witch.name': 'Witch Hat', 'shop.hat_witch.desc': 'A dark, wide-brimmed hat with a buckle',
        'shop.hat_horns.name': 'Infernal Horns', 'shop.hat_horns.desc': 'Radiate malice and cunning',
        'shop.hat_crown.name': 'Golden Crown', 'shop.hat_crown.desc': 'For true Lords of the Arena',
        'shop.hat_halo.name': 'Archmage Halo', 'shop.hat_halo.desc': 'A ring of pure magical energy above the head',
        'shop.hat_band.name': 'Battle Headband', 'shop.hat_band.desc': 'Chosen by fighters who trust their reflexes',
        'shop.hat_shell_crown.name': 'Shell Crown', 'shop.hat_shell_crown.desc': 'LIMITED: a bright crown from the summer coast',
        'shop.hat_void_crown.name': 'Crown of the Void', 'shop.hat_void_crown.desc': 'Forged from the shards of fallen rivals',

        'shop.trail_default.name': 'Default Spark', 'shop.trail_default.desc': 'A purple magical trail',
        'shop.trail_fire.name': 'Fire Trail', 'shop.trail_fire.desc': 'Leaves bright fiery sparks',
        'shop.trail_surf.name': 'Surf Trail', 'shop.trail_surf.desc': 'Limited sea-foam trail under your feet',
        'shop.trail_ice.name': 'Ice Trail', 'shop.trail_ice.desc': 'Leaves tiny ice crystals',
        'shop.trail_emerald.name': 'Emerald Trail', 'shop.trail_emerald.desc': 'Glowing green dust',
        'shop.trail_void.name': 'Void Trail', 'shop.trail_void.desc': 'Dark clumps of nothingness',
        'shop.trail_gold.name': 'Golden Dust', 'shop.trail_gold.desc': 'The trail of a tournament champion',
        'shop.trail_toxic.name': 'Toxic Trail', 'shop.trail_toxic.desc': 'Poisonous bubbles behind the mage',
        'shop.trail_sunset.name': 'Sunset Trail', 'shop.trail_sunset.desc': 'LIMITED: a summer trail of pink sky',
        'shop.trail_rainbow.name': 'Rainbow Trail', 'shop.trail_rainbow.desc': 'Every spark a different color',
        'shop.trail_shadow.name': 'Shadow Trail', 'shop.trail_shadow.desc': 'Cubes of darkness dissolving into the air',

        'lang.name': 'English',
        'meta.title': 'Spell.io — Magical Battle Royale',
        'meta.description': "Spell.io is a dynamic multiplayer game where magical lords knock each other off a platform with elemental spells!"
    },

    /* ---------------------------------------------------------------- */
    pt: {
        'menu.subtitle': 'Arena Mágica da Morte',
        'menu.customization': 'Personalização',
        'menu.robe': 'Manto:',
        'menu.hat': 'Chapéu:',
        'menu.trail': 'Efeito:',
        'menu.openShop': 'Loja de Skins',
        'menu.nicknamePlaceholder': 'Digite o nome do seu mago...',
        'menu.play': 'LUTAR!',
        'menu.controlsTitle': 'Controles:',
        'menu.controlMove': ' ou <span class="key">Mouse</span> — Mover',
        'menu.controlBasic': '<span class="key">Clique Esq.</span> — Ataque básico rápido',
        'menu.controlSpecial': '<span class="key">Clique Dir.</span> ou <span class="key">Espaço</span> — Superfeitiço',
        'menu.dailyQuests': 'Missões Diárias',
        'menu.dailyBonusClaim': 'Resgatar bônus diário',
        'menu.dailyBonusClaimFull': 'Resgatar bônus diário (+{coins} <i class="fa-solid fa-coins gold"></i> / +{gems} 💎)',
        'menu.dailyBonusClaimed': 'Já resgatado hoje',
        'menu.leaders': 'Líderes',
        'menu.defaultNickname': 'Jogador',

        'shop.title': 'Loja Mágica',
        'shop.balance': 'Saldo:',
        'shop.tabRobes': 'Mantos',
        'shop.tabHats': 'Chapéus',
        'shop.tabTrails': 'Efeitos',
        'shop.equipped': 'Equipado',
        'shop.select': 'Selecionar',
        'shop.rarity.rare': 'Raro',
        'shop.rarity.epic': 'Épico',
        'shop.rarity.legendary': 'Lendário',
        'shop.alert.notEnoughGems': 'Cristais de mana insuficientes!',
        'shop.alert.notEnoughCoins': 'Moedas insuficientes!',
        'shop.limited': 'LIMITADO',
        'shop.perk.none': 'Sem bônus de combate',
        'shop.perk.weight': '+{value}% peso',
        'shop.perk.knockback': '+{value}% empurrão',
        'shop.perk.cooldown': '-{value}% recarga',

        'hud.safeZone': 'Zona segura',
        'hud.announcement': 'ATENÇÃO! A ARENA ESTÁ ENCOLHENDO!',
        'hud.shrinking': 'Arena colapsando! Raio: {radius}m',
        'hud.shrinkCountdown': 'O colapso começa em: {sec}s',
        'hud.weightTitle': 'PESO CORPORAL (INÉRCIA)',
        'hud.weightWarning': 'Vulnerabilidade crítica!',
        'hud.weightLabelShort': 'Peso',
        'hud.maxLevel': 'NÍVEL MÁX. (LORDE)',
        'hud.xpText': '{xp} / {needed} XP',
        'hud.elementLabel': 'Elemento Atual:',
        'hud.elem.neutral.title': 'Neutro',
        'hud.elem.neutral.desc': 'Pegue uma esfera de elemento na arena!',
        'hud.elem.neutral.spell': 'Sem Elemento',
        'hud.elem.fire.title': 'Elemento Fogo',
        'hud.elem.fire.desc': 'Cria uma Bola de Fogo que explode ao atingir e empurra todos ao redor.',
        'hud.elem.fire.spell': 'Explosão de Fogo',
        'hud.elem.earth.title': 'Elemento Terra',
        'hud.elem.earth.desc': 'Cria um muro de pedra protetor que bloqueia inimigos e projéteis por 5 segundos.',
        'hud.elem.earth.spell': 'Muro de Pedra',
        'hud.elem.air.title': 'Elemento Ar',
        'hud.elem.air.desc': 'Invoca uma rajada de vento circular que empurra inimigos e desvia projéteis inimigos.',
        'hud.elem.air.spell': 'Rajada de Vento',
        'hud.elem.water.title': 'Elemento Água (Gelo)',
        'hud.elem.water.desc': 'Dispara um espinho de gelo. Ao acertar, o inimigo congela no lugar e não pode se mover.',
        'hud.elem.water.spell': 'Tiro de Gelo',
        'hud.slotBasicName': 'Faísca',
        'hud.slotSpecialDefault': 'Sem Elemento',

        'feed.join': '<span class="killer me">{name}</span> entrou na Arena da Magia!',
        'feed.kill': '<span class="{killerClass}">{killer}</span> empurrou <span class="{victimClass}">{victim}</span> para o Abismo!',
        'feed.fall': '<span class="{victimClass}">{name}</span> escorregou para o abismo negro!',
        'feed.levelup': '<span class="killer me">{name}</span> evoluiu para o nível {level}!',
        'feed.fallbackName': 'Mago_{num}',

        'gameover.win': 'VITÓRIA!',
        'gameover.lose': 'FIM DE JOGO',
        'gameover.winSubtitle': 'Você é o último Mago vivo na arena!',
        'gameover.loseSubtitle': 'Você caiu no abismo mortal!',
        'gameover.rank': 'Posição',
        'gameover.kills': 'Nocautes',
        'gameover.level': 'Nível Máx.',
        'gameover.coins': 'Moedas Ganhas',
        'gameover.questsTitle': 'Progresso das Missões:',
        'gameover.completed': 'CONCLUÍDO',
        'gameover.restart': 'JOGAR NOVAMENTE',

        'quest.claim': 'Resgatar',
        'quest.claimedLabel': 'Concluído e resgatado',
        'quest.quest_kills': 'Empurre {target} magos para o abismo',
        'quest.quest_survival': 'Sobreviva na arena por {target} seg.',
        'quest.quest_orbs': 'Colete {target} esferas de elemento',
        'quest.quest_gems': 'Colete {target} gemas de experiência',
        'quest.quest_level': 'Alcance o nível de evolução {target}',
        'quest.quest_damage': 'Acerte inimigos com feitiços {target} vezes',

        'shop.robe_default.name': 'Manto Roxo', 'shop.robe_default.desc': 'Um manto clássico de iniciante',
        'shop.robe_fire.name': 'Manto de Fogo', 'shop.robe_fire.desc': 'Seda ardente tecida com chamas',
        'shop.robe_ice.name': 'Manto de Gelo', 'shop.robe_ice.desc': 'Forjado a partir de uma geleira antiga',
        'shop.robe_emerald.name': 'Manto Esmeralda', 'shop.robe_emerald.desc': 'Imbuído com o poder natural da floresta',
        'shop.robe_void.name': 'Manto do Vazio', 'shop.robe_void.desc': 'Absorve a luz ao seu redor',
        'shop.robe_solar.name': 'Manto Solar', 'shop.robe_solar.desc': 'Tecido com os raios do sol da manhã',
        'shop.robe_summer_tide.name': 'Maré de Verão', 'shop.robe_summer_tide.desc': 'Manto limitado com ondas do mar quente',
        'shop.robe_frost_king.name': 'Manto do Rei do Gelo', 'shop.robe_frost_king.desc': 'Usado apenas pelos campeões dos torneios árticos',
        'shop.robe_blood.name': 'Manto de Sangue', 'shop.robe_blood.desc': 'Impregnado com o poder de mil rivais caídos',
        'shop.robe_sunburst.name': 'Explosão Solar', 'shop.robe_sunburst.desc': 'LIMITADO: manto de verão com poder do meio-dia',
        'shop.robe_prism.name': 'Manto Prismático', 'shop.robe_prism.desc': 'Reluz com todas as cores da arena',
        'shop.robe_celestial.name': 'Manto Celestial', 'shop.robe_celestial.desc': 'Concedido apenas aos Arquimagos da Arena',

        'shop.hat_none.name': 'Sem Chapéu', 'shop.hat_none.desc': 'Um mago de mente aberta',
        'shop.hat_wizard.name': 'Chapéu de Mago', 'shop.hat_wizard.desc': 'O tradicional gorro pontudo',
        'shop.hat_sun_cap.name': 'Boné Solar', 'shop.hat_sun_cap.desc': 'Chapéu limitado de verão para duelos rápidos',
        'shop.hat_witch.name': 'Chapéu de Bruxa', 'shop.hat_witch.desc': 'Um chapéu escuro de aba larga com fivela',
        'shop.hat_horns.name': 'Chifres Infernais', 'shop.hat_horns.desc': 'Irradiam malícia e astúcia',
        'shop.hat_crown.name': 'Coroa Dourada', 'shop.hat_crown.desc': 'Para os verdadeiros Lordes da Arena',
        'shop.hat_halo.name': 'Auréola do Arquimago', 'shop.hat_halo.desc': 'Um anel de pura energia mágica acima da cabeça',
        'shop.hat_band.name': 'Bandana de Batalha', 'shop.hat_band.desc': 'Escolhida por lutadores que confiam nos reflexos',
        'shop.hat_shell_crown.name': 'Coroa de Conchas', 'shop.hat_shell_crown.desc': 'LIMITADO: coroa brilhante da costa de verão',
        'shop.hat_void_crown.name': 'Coroa do Vazio', 'shop.hat_void_crown.desc': 'Forjada a partir dos cacos de rivais caídos',

        'shop.trail_default.name': 'Faísca Padrão', 'shop.trail_default.desc': 'Um rastro mágico roxo',
        'shop.trail_fire.name': 'Rastro de Fogo', 'shop.trail_fire.desc': 'Deixa faíscas brilhantes de fogo',
        'shop.trail_surf.name': 'Rastro de Surfe', 'shop.trail_surf.desc': 'Rastro limitado de espuma do mar sob os pés',
        'shop.trail_ice.name': 'Rastro de Gelo', 'shop.trail_ice.desc': 'Deixa pequenos cristais de gelo',
        'shop.trail_emerald.name': 'Rastro Esmeralda', 'shop.trail_emerald.desc': 'Poeira verde brilhante',
        'shop.trail_void.name': 'Rastro do Vazio', 'shop.trail_void.desc': 'Aglomerados escuros do nada',
        'shop.trail_gold.name': 'Poeira Dourada', 'shop.trail_gold.desc': 'O rastro de um campeão de torneio',
        'shop.trail_toxic.name': 'Rastro Tóxico', 'shop.trail_toxic.desc': 'Bolhas venenosas atrás do mago',
        'shop.trail_sunset.name': 'Rastro do Pôr do Sol', 'shop.trail_sunset.desc': 'LIMITADO: rastro de verão do céu rosa',
        'shop.trail_rainbow.name': 'Rastro Arco-Íris', 'shop.trail_rainbow.desc': 'Cada faísca de uma cor diferente',
        'shop.trail_shadow.name': 'Rastro Sombrio', 'shop.trail_shadow.desc': 'Cubos de escuridão que se dissolvem no ar',

        'lang.name': 'Português',
        'meta.title': 'Spell.io — Batalha Real Mágica',
        'meta.description': 'Spell.io é um jogo multijogador dinâmico onde lordes mágicos se empurram de uma plataforma com feitiços elementais!'
    }
};

let currentLang = (function () {
    try {
        const saved = localStorage.getItem(I18N_LANG_KEY);
        if (saved && I18N_SUPPORTED.includes(saved)) return saved;
    } catch (e) { /* ignore */ }
    return I18N_DEFAULT_LANG;
})();

// Core translate function. `vars` values get substituted for {placeholders}.
function t(key, vars) {
    const dict = I18N[currentLang] || I18N[I18N_DEFAULT_LANG];
    let str = (dict && dict[key] !== undefined) ? dict[key] : (I18N[I18N_DEFAULT_LANG][key] !== undefined ? I18N[I18N_DEFAULT_LANG][key] : key);
    if (vars) {
        Object.keys(vars).forEach((k) => {
            str = str.split('{' + k + '}').join(vars[k]);
        });
    }
    return str;
}

// Applies translations to every element in the DOM tagged with data-i18n* attributes.
function applyStaticTranslations() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
        el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
        el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
    });
    document.querySelectorAll('[data-i18n-value]').forEach((el) => {
        // Only auto-fill if the user hasn't typed their own custom value yet
        if (!el.dataset.i18nUserEdited) {
            el.value = t(el.getAttribute('data-i18n-value'));
        }
    });
    document.documentElement.lang = currentLang;

    document.title = t('meta.title');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('meta.description'));

    const langLabel = document.getElementById('lang-current-label');
    if (langLabel) langLabel.textContent = currentLang.toUpperCase();

    document.querySelectorAll('.lang-option').forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === currentLang);
    });
}

function setLanguage(lang) {
    if (!I18N_SUPPORTED.includes(lang)) return;
    currentLang = lang;
    try { localStorage.setItem(I18N_LANG_KEY, lang); } catch (e) { /* ignore */ }
    applyStaticTranslations();
    window.dispatchEvent(new CustomEvent('spellio:languagechange', { detail: { lang } }));
}

function initLanguageSwitcher() {
    applyStaticTranslations();

    document.querySelectorAll('[data-i18n-value]').forEach((el) => {
        el.addEventListener('input', () => { el.dataset.i18nUserEdited = '1'; });
    });

    const langBtn = document.getElementById('lang-btn');
    const langDropdown = document.getElementById('lang-dropdown');
    if (!langBtn || !langDropdown) return;

    langBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        langDropdown.classList.toggle('open');
        langBtn.classList.toggle('open');
    });

    langDropdown.querySelectorAll('.lang-option').forEach((btn) => {
        btn.addEventListener('click', () => {
            setLanguage(btn.getAttribute('data-lang'));
            langDropdown.classList.remove('open');
            langBtn.classList.remove('open');
        });
    });

    document.addEventListener('click', () => {
        langDropdown.classList.remove('open');
        langBtn.classList.remove('open');
    });
}

document.addEventListener('DOMContentLoaded', initLanguageSwitcher);
