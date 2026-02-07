import React, { useState, useEffect } from 'react';

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setData({
        totalWaste: 2450,
        costSavings: 19600,
        efficiency: 94,
        alerts: 12,
      });
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <div className="dashboard loading">
        <div className="spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Energy Dashboard</h1>
          <p>Real-time monitoring and insights</p>
        </div>
        <button className="btn btn-primary">
          <span>↻</span> Refresh
        </button>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon energy">⚡</div>
          <div className="kpi-content">
            <div className="kpi-label">Energy Wasted</div>
            <div className="kpi-value">{data.totalWaste} kWh</div>
            <div className="kpi-trend positive">↓ 23% from last month</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon cost">💰</div>
          <div className="kpi-content">
            <div className="kpi-label">Cost Savings</div>
            <div className="kpi-value">₹{data.costSavings.toLocaleString()}</div>
            <div className="kpi-trend positive">↑ 18% from last month</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon efficiency">🎯</div>
          <div className="kpi-content">
            <div className="kpi-label">Efficiency Score</div>
            <div className="kpi-value">{data.efficiency}%</div>
            <div className="kpi-trend positive">↑ 12% from last month</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon alerts">🔔</div>
          <div className="kpi-content">
            <div className="kpi-label">Active Alerts</div>
            <div className="kpi-value">{data.alerts}</div>
            <div className="kpi-trend negative">↑ 3 new alerts</div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Energy Consumption Trend</h3>
            <select className="select-sm">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
          </div>
          <div className="chart-placeholder">
            <div className="chart-bars">
              <div className="bar" style={{ height: '60%' }}></div>
              <div className="bar" style={{ height: '75%' }}></div>
              <div className="bar" style={{ height: '45%' }}></div>
              <div className="bar" style={{ height: '85%' }}></div>
              <div className="bar" style={{ height: '55%' }}></div>
              <div className="bar" style={{ height: '70%' }}></div>
              <div className="bar" style={{ height: '50%' }}></div>
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-header">
            <h3>Waste Distribution</h3>
          </div>
          <div className="waste-distribution">
            <div className="waste-item">
              <div className="waste-label">
                <span className="dot phantom"></span>
                Phantom Load
              </div>
              <div className="waste-bar">
                <div className="waste-fill phantom" style={{ width: '45%' }}></div>
              </div>
              <div className="waste-value">45%</div>
            </div>
            <div className="waste-item">
              <div className="waste-label">
                <span className="dot post"></span>
                Post-Occupancy
              </div>
              <div className="waste-bar">
                <div className="waste-fill post" style={{ width: '30%' }}></div>
              </div>
              <div className="waste-value">30%</div>
            </div>
            <div className="waste-item">
              <div className="waste-label">
                <span className="dot inefficient"></span>
                Inefficient Usage
              </div>
              <div className="waste-bar">
                <div className="waste-fill inefficient" style={{ width: '25%' }}></div>
              </div>
              <div className="waste-value">25%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Alerts Table */}
      <div className="dashboard-card">
        <div className="card-header">
          <h3>Recent Alerts</h3>
          <button className="btn btn-sm">View All</button>
        </div>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Device</th>
                <th>Type</th>
                <th>Severity</th>
                <th>Power Waste</th>
                <th>Cost Impact</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>SERVER_DC_001</td>
                <td><span className="badge phantom">Phantom Load</span></td>
                <td><span className="badge critical">Critical</span></td>
                <td>2,800W</td>
                <td>₹196,128/year</td>
                <td><button className="btn btn-sm">View</button></td>
              </tr>
              <tr>
                <td>HVAC_FL4_002</td>
                <td><span className="badge post">Post-Occupancy</span></td>
                <td><span className="badge high">High</span></td>
                <td>1,200W</td>
                <td>₹84,096/year</td>
                <td><button className="btn btn-sm">View</button></td>
              </tr>
              <tr>
                <td>LIGHTS_ZONE_A</td>
                <td><span className="badge inefficient">Inefficient</span></td>
                <td><span className="badge medium">Medium</span></td>
                <td>450W</td>
                <td>₹31,536/year</td>
                <td><button className="btn btn-sm">View</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
