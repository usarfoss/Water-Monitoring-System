/**
 * Tank Management System
 * @author Vinit Shahdeo
 */

class TankManager {
    constructor() {
        this.tanks = [
            { id: 1, name: 'Tank 1', capacity: 1000, currentLevel: 70, status: 'normal', location: 'Building A' },
            { id: 2, name: 'Tank 2', capacity: 1500, currentLevel: 85, status: 'warning', location: 'Building B' },
            { id: 3, name: 'Tank 3', capacity: 800, currentLevel: 30, status: 'low', location: 'Building C' },
            { id: 4, name: 'Tank 4', capacity: 1200, currentLevel: 95, status: 'critical', location: 'Building D' }
        ];
        this.init();
    }

    init() {
        this.renderTankGrid();
        this.setupEventListeners();
        this.startRealTimeUpdates();
    }

    renderTankGrid() {
        const container = document.getElementById('tankGrid');
        if (!container) return;

        container.innerHTML = this.tanks.map(tank => `
            <div class="tank-card ${tank.status}" data-tank-id="${tank.id}">
                <div class="tank-header">
                    <h3>${tank.name}</h3>
                    <span class="tank-status ${tank.status}">${tank.status.toUpperCase()}</span>
                </div>
                <div class="tank-visual">
                    <div class="tank-container">
                        <div class="water-level" style="height: ${tank.currentLevel}%"></div>
                        <div class="level-indicator">${tank.currentLevel}%</div>
                    </div>
                </div>
                <div class="tank-info">
                    <div class="info-row">
                        <span>Capacity:</span>
                        <span>${tank.capacity}L</span>
                    </div>
                    <div class="info-row">
                        <span>Current:</span>
                        <span>${Math.round(tank.capacity * tank.currentLevel / 100)}L</span>
                    </div>
                    <div class="info-row">
                        <span>Location:</span>
                        <span>${tank.location}</span>
                    </div>
                </div>
                <div class="tank-actions">
                    <button class="btn-primary" onclick="tankManager.viewDetails(${tank.id})">
                        <i class="fas fa-eye"></i> Details
                    </button>
                    <button class="btn-secondary" onclick="tankManager.editTank(${tank.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                </div>
            </div>
        `).join('');
    }

    viewDetails(tankId) {
        const tank = this.tanks.find(t => t.id === tankId);
        if (!tank) return;

        alert(`Tank Details:\nName: ${tank.name}\nCapacity: ${tank.capacity}L\nCurrent Level: ${tank.currentLevel}%\nStatus: ${tank.status}\nLocation: ${tank.location}`);
    }

    editTank(tankId) {
        const tank = this.tanks.find(t => t.id === tankId);
        if (!tank) return;

        const newName = prompt('Enter new tank name:', tank.name);
        if (newName) {
            tank.name = newName;
            this.renderTankGrid();
        }
    }

    setupEventListeners() {
        const refreshBtn = document.getElementById('refreshBtn');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => this.refreshData());
        }
    }

    refreshData() {
        this.tanks.forEach(tank => {
            tank.currentLevel = Math.max(0, Math.min(100, tank.currentLevel + (Math.random() - 0.5) * 10));
            tank.status = this.calculateStatus(tank.currentLevel);
        });
        this.renderTankGrid();
    }

    calculateStatus(level) {
        if (level < 20) return 'critical';
        if (level < 40) return 'low';
        if (level > 90) return 'warning';
        return 'normal';
    }

    startRealTimeUpdates() {
        setInterval(() => {
            this.tanks.forEach(tank => {
                const change = (Math.random() - 0.5) * 2;
                tank.currentLevel = Math.max(0, Math.min(100, tank.currentLevel + change));
                tank.status = this.calculateStatus(tank.currentLevel);
            });
            this.renderTankGrid();
        }, 30000);
    }
}

let tankManager;
document.addEventListener('DOMContentLoaded', () => {
    tankManager = new TankManager();
});