/* ==========================================================================
   SPELL.IO DAILY QUESTS MANAGER
   ========================================================================== */

class QuestsManager {
    constructor() {
        this.questsList = [];
        this.allQuestTemplates = [
            { id: 'quest_kills', action: 'kill', target: 3, reward: 50 },
            { id: 'quest_survival', action: 'survive', target: 80, reward: 40 },
            { id: 'quest_orbs', action: 'collect_orb', target: 3, reward: 30 },
            { id: 'quest_gems', action: 'collect_gem', target: 40, reward: 35 },
            { id: 'quest_level', action: 'level', target: 3, reward: 45 },
            { id: 'quest_damage', action: 'hit_enemy', target: 20, reward: 40 }
        ];
    }

    init() {
        this.loadQuests();
        this.renderQuestsList();
    }

    loadQuests() {
        const todayStr = new Date().toDateString();
        const savedDate = localStorage.getItem('spell_io_quests_date');
        const savedQuests = localStorage.getItem('spell_io_quests');

        // Check if it is a new day or no quests are saved
        if (savedDate !== todayStr || !savedQuests) {
            this.generateDailyQuests();
            localStorage.setItem('spell_io_quests_date', todayStr);
        } else {
            try {
                this.questsList = JSON.parse(savedQuests);
            } catch (e) {
                console.error("Quest parsing error, regenerating:", e);
                this.generateDailyQuests();
            }
        }
    }

    saveQuests() {
        localStorage.setItem('spell_io_quests', JSON.stringify(this.questsList));
    }

    generateDailyQuests() {
        this.questsList = [];
        
        // Shuffle and pick 3 unique random quests
        const templates = [...this.allQuestTemplates];
        for (let i = 0; i < 3; i++) {
            if (templates.length === 0) break;
            const index = Math.floor(Math.random() * templates.length);
            const template = templates.splice(index, 1)[0];
            
            this.questsList.push({
                id: template.id,
                target: template.target,
                action: template.action,
                reward: template.reward,
                progress: 0,
                completed: false,
                claimed: false
            });
        }
        this.saveQuests();
    }

    trackProgress(actionType, amount = 1) {
        let changed = false;
        
        this.questsList.forEach(quest => {
            if (quest.action === actionType && !quest.completed) {
                quest.progress = Math.min(quest.target, quest.progress + amount);
                if (quest.progress >= quest.target) {
                    quest.completed = true;
                }
                changed = true;
            }
        });

        if (changed) {
            this.saveQuests();
            this.renderQuestsList();
        }
    }

    claimReward(index) {
        const quest = this.questsList[index];
        if (quest && quest.completed && !quest.claimed) {
            quest.claimed = true;
            this.saveQuests();
            
            // Add coins to shop
            shop.addCoins(quest.reward);
            
            // Play victory bell chime
            sound.playLevelUp();
            
            this.renderQuestsList();
        }
    }

    renderQuestsList() {
        const listContainer = document.getElementById('quests-list');
        if (!listContainer) return;
        listContainer.innerHTML = '';

        this.questsList.forEach((quest, index) => {
            const itemDiv = document.createElement('div');
            itemDiv.className = `quest-item ${quest.completed ? 'completed' : ''}`;

            const header = document.createElement('div');
            header.className = 'quest-header';
            
            const nameSpan = document.createElement('span');
            nameSpan.className = 'quest-desc';
            nameSpan.textContent = t('quest.' + quest.id, { target: quest.target });
            
            const rewardSpan = document.createElement('span');
            rewardSpan.className = 'quest-reward';
            rewardSpan.innerHTML = `<i class="fa-solid fa-coins gold"></i> +${quest.reward}`;

            header.appendChild(nameSpan);
            header.appendChild(rewardSpan);
            itemDiv.appendChild(header);

            // Progress section
            if (!quest.claimed) {
                const progressSec = document.createElement('div');
                progressSec.className = 'quest-progress-container';

                const bar = document.createElement('div');
                bar.className = 'quest-progress-bar';

                const fill = document.createElement('div');
                fill.className = 'quest-progress-fill';
                // Calculate percentage
                const pct = (quest.progress / quest.target) * 100;
                fill.style.width = `${pct}%`;

                const progressText = document.createElement('span');
                progressText.className = 'quest-progress-text';
                progressText.textContent = `${quest.progress}/${quest.target}`;

                bar.appendChild(fill);
                progressSec.appendChild(bar);
                progressSec.appendChild(progressText);
                itemDiv.appendChild(progressSec);
            }

            // Claim button or status
            if (quest.completed && !quest.claimed) {
                const claimBtn = document.createElement('button');
                claimBtn.className = 'btn-claim-quest';
                claimBtn.textContent = t('quest.claim');
                claimBtn.addEventListener('click', () => this.claimReward(index));
                itemDiv.appendChild(claimBtn);
            } else if (quest.claimed) {
                const claimedLabel = document.createElement('div');
                claimedLabel.style.fontSize = '0.75rem';
                claimedLabel.style.color = '#38b000';
                claimedLabel.style.fontWeight = 'bold';
                claimedLabel.style.marginTop = '5px';
                claimedLabel.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${t('quest.claimedLabel')}`;
                itemDiv.appendChild(claimedLabel);
            }

            listContainer.appendChild(itemDiv);
        });
    }
}

// Global Quests Instance
const quests = new QuestsManager();
document.addEventListener('DOMContentLoaded', () => {
    quests.init();
});

window.addEventListener('spellio:languagechange', () => {
    quests.renderQuestsList();
});
