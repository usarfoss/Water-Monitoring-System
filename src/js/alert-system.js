/**
 * Alert Management System
 * @author Vinit Shahdeo
 */

class AlertSystem {
    constructor() {
        this.alerts = [
            {
                id: 1,
                type: 'critical',
                title: 'Tank 4 Overflow Risk',
                message: 'Tank 4 water level is at 95%. Immediate action required.',
                timestamp: new Date(Date.now() - 300000),
                status: 'active',
                tankId: 4
            },
            {
                id: 2,
                type: 'warning',
                title: 'Tank 3 Low Level',
                message: 'Tank 3 water level is below 30%. Consider refilling.',
                timestamp: new Date(Date.now() - 600000),
                status: 'active',
                tankId: 3
            },
            {
                id: 3,
                type: 'info',
                title: 'Maintenance Scheduled',
                message: 'Routine maintenance scheduled for Tank 1 tomorrow.',
                timestamp: new Date(Date.now() - 3600000),
                status: 'resolved',
                tankId: 1
            }
        ];
        this.init();
    }

    init() {
        this.renderAlerts();
        this.setupEventListeners();
        this.startAlertMonitoring();
    }

    renderAlerts() {
        const container = document.getElementById('alertsList');
        if (!container) return;

        const activeAlerts = this.alerts.filter(alert => alert.status === 'active');
        const resolvedAlerts = this.alerts.filter(alert => alert.status === 'resolved');

        container.innerHTML = `
            <div class="alert-summary">
                <div class="summary-card critical">
                    <i class="fas fa-exclamation-triangle"></i>
                    <div>
                        <h3>${activeAlerts.filter(a => a.type === 'critical').length}</h3>
                        <p>Critical Alerts</p>
                    </div>
                </div>
                <div class="summary-card warning">
                    <i class="fas fa-exclamation-circle"></i>
                    <div>
                        <h3>${activeAlerts.filter(a => a.type === 'warning').length}</h3>
                        <p>Warning Alerts</p>
                    </div>
                </div>
                <div class="summary-card info">
                    <i class="fas fa-info-circle"></i>
                    <div>
                        <h3>${activeAlerts.filter(a => a.type === 'info').length}</h3>
                        <p>Info Alerts</p>
                    </div>
                </div>
            </div>

            <div class="alert-filters">
                <button class="filter-btn active" data-filter="all">All Alerts</button>
                <button class="filter-btn" data-filter="active">Active</button>
                <button class="filter-btn" data-filter="resolved">Resolved</button>
                <button class="filter-btn" data-filter="critical">Critical</button>
            </div>

            <div class="alerts-container">
                ${this.alerts.map(alert => this.renderAlert(alert)).join('')}
            </div>
        `;

        this.setupFilterListeners();
    }

    renderAlert(alert) {
        const timeAgo = this.getTimeAgo(alert.timestamp);
        return `
            <div class="alert-item ${alert.type} ${alert.status}" data-alert-id="${alert.id}">
                <div class="alert-icon">
                    <i class="fas ${this.getAlertIcon(alert.type)}"></i>
                </div>
                <div class="alert-content">
                    <div class="alert-header">
                        <h4>${alert.title}</h4>
                        <span class="alert-time">${timeAgo}</span>
                    </div>
                    <p class="alert-message">${alert.message}</p>
                    <div class="alert-meta">
                        <span class="alert-type">${alert.type.toUpperCase()}</span>
                        <span class="alert-status">${alert.status.toUpperCase()}</span>
                    </div>
                </div>
                <div class="alert-actions">
                    ${alert.status === 'active' ? `
                        <button class="btn-resolve" onclick="alertSystem.resolveAlert(${alert.id})">
                            <i class="fas fa-check"></i> Resolve
                        </button>
                    ` : ''}
                    <button class="btn-delete" onclick="alertSystem.deleteAlert(${alert.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    }

    getAlertIcon(type) {
        switch(type) {
            case 'critical': return 'fa-exclamation-triangle';
            case 'warning': return 'fa-exclamation-circle';
            case 'info': return 'fa-info-circle';
            default: return 'fa-bell';
        }
    }

    getTimeAgo(timestamp) {
        const now = new Date();
        const diff = now - timestamp;
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);

        if (days > 0) return `${days}d ago`;
        if (hours > 0) return `${hours}h ago`;
        if (minutes > 0) return `${minutes}m ago`;
        return 'Just now';
    }

    setupEventListeners() {
        const createBtn = document.getElementById('createAlertBtn');
        if (createBtn) {
            createBtn.addEventListener('click', () => this.showCreateAlertModal());
        }
    }

    setupFilterListeners() {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.filterAlerts(e.target.dataset.filter);
            });
        });
    }

    filterAlerts(filter) {
        const alertItems = document.querySelectorAll('.alert-item');
        alertItems.forEach(item => {
            const alert = this.alerts.find(a => a.id == item.dataset.alertId);
            let show = false;

            switch(filter) {
                case 'all':
                    show = true;
                    break;
                case 'active':
                    show = alert.status === 'active';
                    break;
                case 'resolved':
                    show = alert.status === 'resolved';
                    break;
                case 'critical':
                    show = alert.type === 'critical';
                    break;
            }

            item.style.display = show ? 'flex' : 'none';
        });
    }

    resolveAlert(alertId) {
        const alert = this.alerts.find(a => a.id === alertId);
        if (alert) {
            alert.status = 'resolved';
            this.renderAlerts();
            this.showNotification('Alert resolved successfully!', 'success');
        }
    }

    deleteAlert(alertId) {
        if (confirm('Are you sure you want to delete this alert?')) {
            this.alerts = this.alerts.filter(a => a.id !== alertId);
            this.renderAlerts();
            this.showNotification('Alert deleted successfully!', 'success');
        }
    }

    createAlert(alertData) {
        const newAlert = {
            id: Math.max(...this.alerts.map(a => a.id)) + 1,
            ...alertData,
            timestamp: new Date(),
            status: 'active'
        };
        
        this.alerts.unshift(newAlert);
        this.renderAlerts();
        this.showNotification('Alert created successfully!', 'success');
    }

    startAlertMonitoring() {
        setInterval(() => {
            // Check tank levels and create alerts if needed
            if (window.tankManager) {
                window.tankManager.tanks.forEach(tank => {
                    if (tank.currentLevel > 95 && !this.hasActiveAlert(tank.id, 'overflow')) {
                        this.createAlert({
                            type: 'critical',
                            title: `${tank.name} Overflow Risk`,
                            message: `${tank.name} water level is at ${tank.currentLevel}%. Immediate action required.`,
                            tankId: tank.id
                        });
                    } else if (tank.currentLevel < 20 && !this.hasActiveAlert(tank.id, 'low')) {
                        this.createAlert({
                            type: 'warning',
                            title: `${tank.name} Low Level`,
                            message: `${tank.name} water level is below 20%. Consider refilling.`,
                            tankId: tank.id
                        });
                    }
                });
            }
        }, 60000); // Check every minute
    }

    hasActiveAlert(tankId, type) {
        return this.alerts.some(alert => 
            alert.tankId === tankId && 
            alert.status === 'active' && 
            alert.message.toLowerCase().includes(type)
        );
    }

    showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
            ${message}
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

let alertSystem;
document.addEventListener('DOMContentLoaded', () => {
    alertSystem = new AlertSystem();
});