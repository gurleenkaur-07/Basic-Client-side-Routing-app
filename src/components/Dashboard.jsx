function Dashboard() {
  const stats = [
    { icon: '�', label: 'Sessions', value: '12,847', trend: '↑ 24%' },
    { icon: '⚡', label: 'Active Users', value: '3,291', trend: '↑ 12%' },
    { icon: '🎯', label: 'Bounce Rate', value: '28.4%', trend: '↓ 5%' },
    { icon: '⏱️', label: 'Avg. Duration', value: '4m 32s', trend: '↑ 8%' },
  ]

  const tasks = [
    { title: 'Review pull requests', priority: 'high', due: 'Today' },
    { title: 'Update documentation', priority: 'medium', due: 'Tomorrow' },
    { title: 'Team standup meeting', priority: 'low', due: 'In 2 hours' },
    { title: 'Deploy to production', priority: 'high', due: 'Friday' },
  ]

  const metrics = [
    { label: 'CPU Usage', value: 67, color: '#06b6d4' },
    { label: 'Memory', value: 82, color: '#f59e0b' },
    { label: 'Storage', value: 45, color: '#10b981' },
  ]

  return (
    <div className="page dashboard-page">
      <div className="dash-header">
        <div>
          <h1>🚀 Control Center</h1>
          <p className="dashboard-subtitle">Real-time analytics & monitoring</p>
        </div>
        <div className="header-badge">
          <span className="live-dot"></span>
          Live
        </div>
      </div>

      {/* Stats Row */}
      <div className="stats-row">
        {stats.map((stat, index) => (
          <div className="stat-tile" key={index}>
            <div className="tile-icon">{stat.icon}</div>
            <div className="tile-data">
              <span className="tile-value">{stat.value}</span>
              <span className="tile-label">{stat.label}</span>
            </div>
            <span className="tile-trend">{stat.trend}</span>
          </div>
        ))}
      </div>

      {/* Main Layout */}
      <div className="dash-layout">
        {/* System Metrics */}
        <div className="dash-panel metrics-panel">
          <h3>⚙️ System Health</h3>
          <div className="metrics-circles">
            {metrics.map((metric, index) => (
              <div className="metric-circle" key={index}>
                <svg viewBox="0 0 100 100">
                  <circle className="bg-circle" cx="50" cy="50" r="40" />
                  <circle 
                    className="progress-circle" 
                    cx="50" cy="50" r="40"
                    style={{
                      stroke: metric.color,
                      strokeDasharray: `${metric.value * 2.51} 251`
                    }}
                  />
                </svg>
                <div className="metric-text">
                  <span className="metric-value">{metric.value}%</span>
                  <span className="metric-label">{metric.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tasks */}
        <div className="dash-panel tasks-panel">
          <h3>📋 Tasks Queue</h3>
          <div className="tasks-list">
            {tasks.map((task, index) => (
              <div className="task-row" key={index}>
                <div className={`priority-dot ${task.priority}`}></div>
                <div className="task-content">
                  <span className="task-title">{task.title}</span>
                  <span className="task-due">{task.due}</span>
                </div>
                <button className="task-check">✓</button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="dash-footer">
        <div className="footer-stat">
          <span className="footer-num">99.9%</span>
          <span className="footer-label">Uptime</span>
        </div>
        <div className="footer-stat">
          <span className="footer-num">23ms</span>
          <span className="footer-label">Latency</span>
        </div>
        <div className="footer-stat">
          <span className="footer-num">1.2M</span>
          <span className="footer-label">Requests</span>
        </div>
        <div className="footer-stat">
          <span className="footer-num">0</span>
          <span className="footer-label">Errors</span>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
