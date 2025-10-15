/**
 * Reports and Analytics System
 * @author Vinit Shahdeo
 */

class ReportsAnalytics {
    constructor() {
        this.reportData = {
            daily: this.generateDailyData(),
            weekly: this.generateWeeklyData(),
            monthly: this.generateMonthlyData()
        };
        this.init();
    }

    init() {
        this.renderReports();
        this.setupEventListeners();
    }

    generateDailyData() {
        const data = [];
        for (let i = 23; i >= 0; i--) {
            const hour = new Date();
            hour.setHours(hour.getHours() - i);
            data.push({
                time: hour.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
                tank1: Math.floor(Math.random() * 40) + 60,
                tank2: Math.floor(Math.random() * 30) + 70,
                tank3: Math.floor(Math.random() * 50) + 25,
                tank4: Math.floor(Math.random() * 20) + 80
            });
        }
        return data;
    }

    generateWeeklyData() {
        const data = [];
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        days.forEach(day => {
            data.push({
                day: day,
                avgLevel: Math.floor(Math.random() * 30) + 60,
                consumption: Math.floor(Math.random() * 500) + 1000,
                alerts: Math.floor(Math.random() * 5)
            });
        });
        return data;
    }

    generateMonthlyData() {
        const data = [];
        for (let i = 1; i <= 30; i++) {
            data.push({
                date: i,
                totalConsumption: Math.floor(Math.random() * 2000) + 3000,
                efficiency: Math.floor(Math.random() * 20) + 75,
                incidents: Math.floor(Math.random() * 3)
            });
        }
        return data;
    }

    renderReports() {
        const container = document.getElementById('reportsContainer');
        if (!container) return;

        container.innerHTML = `
            <div class="reports-header">
                <div class="report-controls">
                    <select id="reportType" class="report-select">
                        <option value="overview">System Overview</option>
                        <option value="consumption">Water Consumption</option>
                        <option value="efficiency">System Efficiency</option>
                        <option value="alerts">Alert Summary</option>
                    </select>
                    <select id="timeRange" class="report-select">
                        <option value="daily">Last 24 Hours</option>
                        <option value="weekly">Last 7 Days</option>
                        <option value="monthly">Last 30 Days</option>
                    </select>
                    <button id="generateReport" class="btn-primary">
                        <i class="fas fa-chart-bar"></i> Generate Report
                    </button>
                    <button id="exportReport" class="btn-secondary">
                        <i class="fas fa-download"></i> Export
                    </button>
                </div>
            </div>

            <div class="analytics-grid">
                <div class="analytics-card">
                    <h3>Total Water Consumption</h3>
                    <div class="metric-value">15,420L</div>
                    <div class="metric-change positive">+5.2% from last week</div>
                </div>
                <div class="analytics-card">
                    <h3>System Efficiency</h3>
                    <div class="metric-value">87.3%</div>
                    <div class="metric-change positive">+2.1% from last week</div>
                </div>
                <div class="analytics-card">
                    <h3>Average Tank Level</h3>
                    <div class="metric-value">72.5%</div>
                    <div class="metric-change negative">-1.8% from last week</div>
                </div>
                <div class="analytics-card">
                    <h3>Total Alerts</h3>
                    <div class="metric-value">23</div>
                    <div class="metric-change negative">-12% from last week</div>
                </div>
            </div>

            <div class="charts-container">
                <div class="chart-card">
                    <h3>Water Level Trends</h3>
                    <div class="chart-placeholder" id="levelChart">
                        <canvas width="400" height="200"></canvas>
                    </div>
                </div>
                <div class="chart-card">
                    <h3>Consumption Analysis</h3>
                    <div class="chart-placeholder" id="consumptionChart">
                        <canvas width="400" height="200"></canvas>
                    </div>
                </div>
            </div>

            <div class="report-tables">
                <div class="table-card">
                    <h3>Tank Performance Summary</h3>
                    <div class="table-container">
                        <table class="report-table">
                            <thead>
                                <tr>
                                    <th>Tank</th>
                                    <th>Current Level</th>
                                    <th>Avg Level (7d)</th>
                                    <th>Consumption (7d)</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Tank 1</td>
                                    <td>70%</td>
                                    <td>68%</td>
                                    <td>2,340L</td>
                                    <td><span class="status-badge normal">Normal</span></td>
                                </tr>
                                <tr>
                                    <td>Tank 2</td>
                                    <td>85%</td>
                                    <td>82%</td>
                                    <td>3,120L</td>
                                    <td><span class="status-badge warning">Warning</span></td>
                                </tr>
                                <tr>
                                    <td>Tank 3</td>
                                    <td>30%</td>
                                    <td>45%</td>
                                    <td>1,890L</td>
                                    <td><span class="status-badge low">Low</span></td>
                                </tr>
                                <tr>
                                    <td>Tank 4</td>
                                    <td>95%</td>
                                    <td>88%</td>
                                    <td>2,780L</td>
                                    <td><span class="status-badge critical">Critical</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div class="table-card">
                    <h3>Recent Activity Log</h3>
                    <div class="table-container">
                        <table class="report-table">
                            <thead>
                                <tr>
                                    <th>Time</th>
                                    <th>Event</th>
                                    <th>Tank</th>
                                    <th>Details</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>10:30 AM</td>
                                    <td>Level Alert</td>
                                    <td>Tank 4</td>
                                    <td>Water level reached 95%</td>
                                </tr>
                                <tr>
                                    <td>09:15 AM</td>
                                    <td>Maintenance</td>
                                    <td>Tank 2</td>
                                    <td>Routine sensor calibration</td>
                                </tr>
                                <tr>
                                    <td>08:45 AM</td>
                                    <td>Refill Complete</td>
                                    <td>Tank 1</td>
                                    <td>Tank refilled to 70%</td>
                                </tr>
                                <tr>
                                    <td>07:20 AM</td>
                                    <td>Low Level</td>
                                    <td>Tank 3</td>
                                    <td>Water level dropped to 30%</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;

        this.drawCharts();
    }

    setupEventListeners() {
        const generateBtn = document.getElementById('generateReport');
        const exportBtn = document.getElementById('exportReport');
        
        if (generateBtn) {
            generateBtn.addEventListener('click', () => this.generateCustomReport());
        }
        
        if (exportBtn) {
            exportBtn.addEventListener('click', () => this.exportReport());
        }
    }

    drawCharts() {
        this.drawLevelChart();
        this.drawConsumptionChart();
    }

    drawLevelChart() {
        const canvas = document.querySelector('#levelChart canvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Draw axes
        ctx.strokeStyle = '#ddd';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(50, height - 30);
        ctx.lineTo(width - 20, height - 30);
        ctx.moveTo(50, 20);
        ctx.lineTo(50, height - 30);
        ctx.stroke();

        // Draw sample data lines
        const data = this.reportData.daily.slice(0, 12);
        const colors = ['#3498db', '#e74c3c', '#f39c12', '#2ecc71'];
        const tanks = ['tank1', 'tank2', 'tank3', 'tank4'];

        tanks.forEach((tank, index) => {
            ctx.strokeStyle = colors[index];
            ctx.lineWidth = 2;
            ctx.beginPath();
            
            data.forEach((point, i) => {
                const x = 50 + (i * (width - 70) / (data.length - 1));
                const y = height - 30 - (point[tank] * (height - 50) / 100);
                
                if (i === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            });
            
            ctx.stroke();
        });

        // Add legend
        ctx.font = '12px Arial';
        tanks.forEach((tank, index) => {
            ctx.fillStyle = colors[index];
            ctx.fillRect(width - 150, 20 + index * 20, 15, 10);
            ctx.fillStyle = '#333';
            ctx.fillText(tank.toUpperCase(), width - 130, 30 + index * 20);
        });
    }

    drawConsumptionChart() {
        const canvas = document.querySelector('#consumptionChart canvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Draw axes
        ctx.strokeStyle = '#ddd';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(50, height - 30);
        ctx.lineTo(width - 20, height - 30);
        ctx.moveTo(50, 20);
        ctx.lineTo(50, height - 30);
        ctx.stroke();

        // Draw bars
        const data = this.reportData.weekly;
        const barWidth = (width - 70) / data.length;
        
        data.forEach((point, index) => {
            const barHeight = (point.consumption * (height - 50)) / 2000;
            const x = 50 + index * barWidth;
            const y = height - 30 - barHeight;
            
            ctx.fillStyle = '#3498db';
            ctx.fillRect(x + 5, y, barWidth - 10, barHeight);
            
            // Add day labels
            ctx.fillStyle = '#333';
            ctx.font = '10px Arial';
            ctx.fillText(point.day, x + barWidth/2 - 10, height - 10);
        });
    }

    generateCustomReport() {
        const reportType = document.getElementById('reportType').value;
        const timeRange = document.getElementById('timeRange').value;
        
        this.showNotification(`Generating ${reportType} report for ${timeRange}...`, 'info');
        
        // Simulate report generation
        setTimeout(() => {
            this.showNotification('Report generated successfully!', 'success');
        }, 2000);
    }

    exportReport() {
        // Create CSV content
        const csvContent = this.generateCSVReport();
        
        // Create download link
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `water-monitoring-report-${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        this.showNotification('Report exported successfully!', 'success');
    }

    generateCSVReport() {
        const headers = ['Tank,Current Level,Average Level,Consumption,Status'];
        const rows = [
            'Tank 1,70%,68%,2340L,Normal',
            'Tank 2,85%,82%,3120L,Warning',
            'Tank 3,30%,45%,1890L,Low',
            'Tank 4,95%,88%,2780L,Critical'
        ];
        
        return headers.concat(rows).join('\n');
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

let reportsAnalytics;
document.addEventListener('DOMContentLoaded', () => {
    reportsAnalytics = new ReportsAnalytics();
});