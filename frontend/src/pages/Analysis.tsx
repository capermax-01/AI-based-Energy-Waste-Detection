import React, { useState } from 'react';

export default function Analysis() {
  const [formData, setFormData] = useState({
    applianceId: 'SERVER_DC_001',
    category: 'server',
    powerMax: 3500,
    actualPower: 3200,
    occupancy: 'unoccupied',
  });

  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setResult({
        wasteType: 'phantom_load',
        riskLevel: 'high',
        powerWaste: 2800,
        confidence: 0.95,
        costImpact: {
          daily: 537.6,
          monthly: 16128,
          annual: 196128,
        },
        reasoning: [
          'ML detected 2800W power deviation (confidence: 95%)',
          'Building is unoccupied at this time',
          'This occurs during off-hours (10 PM - 6 AM)',
          'High power consumption during unoccupancy = Phantom load',
        ],
        recommendations: [
          {
            priority: 'CRITICAL',
            description: 'Install smart power strip or occupancy-based disconnect',
            cost: 3000,
            paybackDays: 9,
          },
          {
            priority: 'HIGH',
            description: 'Enable sleep/idle mode with 15-min shutdown timer',
            cost: 0,
            paybackDays: 0,
          },
        ],
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="analysis-page">
      <div className="page-header">
        <h1>Waste Analysis</h1>
        <p>Analyze individual devices for energy waste patterns</p>
      </div>

      <div className="analysis-grid">
        {/* Form */}
        <div className="analysis-card">
          <h2>Device Parameters</h2>
          <form onSubmit={handleSubmit} className="analysis-form">
            <div className="form-group">
              <label>Appliance ID</label>
              <input
                type="text"
                value={formData.applianceId}
                onChange={(e) => setFormData({ ...formData, applianceId: e.target.value })}
                placeholder="e.g., SERVER_DC_001"
                required
              />
            </div>

            <div className="form-group">
              <label>Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              >
                <option value="server">Server</option>
                <option value="hvac">HVAC</option>
                <option value="lighting">Lighting</option>
                <option value="kitchen">Kitchen</option>
                <option value="office">Office</option>
              </select>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Max Power (W)</label>
                <input
                  type="number"
                  value={formData.powerMax}
                  onChange={(e) => setFormData({ ...formData, powerMax: Number(e.target.value) })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Actual Power (W)</label>
                <input
                  type="number"
                  value={formData.actualPower}
                  onChange={(e) => setFormData({ ...formData, actualPower: Number(e.target.value) })}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Occupancy Status</label>
              <select
                value={formData.occupancy}
                onChange={(e) => setFormData({ ...formData, occupancy: e.target.value })}
              >
                <option value="occupied">Occupied</option>
                <option value="unoccupied">Unoccupied</option>
                <option value="unknown">Unknown</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner-sm"></span>
                  Analyzing...
                </>
              ) : (
                <>
                  🔍 Analyze Waste
                </>
              )}
            </button>
          </form>
        </div>

        {/* Results */}
        <div className="analysis-card">
          {result ? (
            <>
              <div className="result-header">
                <h2>Analysis Result</h2>
                <div className="result-badges">
                  <span className={`badge ${result.wasteType}`}>
                    {result.wasteType.replace('_', ' ')}
                  </span>
                  <span className={`badge ${result.riskLevel}`}>
                    {result.riskLevel}
                  </span>
                </div>
              </div>

              <div className="result-metrics">
                <div className="metric">
                  <div className="metric-label">Power Waste</div>
                  <div className="metric-value danger">{result.powerWaste}W</div>
                </div>
                <div className="metric">
                  <div className="metric-label">Confidence</div>
                  <div className="metric-value success">{(result.confidence * 100).toFixed(0)}%</div>
                </div>
              </div>

              <div className="cost-breakdown">
                <h3>Cost Impact</h3>
                <div className="cost-item">
                  <span>Daily Loss</span>
                  <span>₹{result.costImpact.daily.toFixed(2)}</span>
                </div>
                <div className="cost-item">
                  <span>Monthly Loss</span>
                  <span>₹{result.costImpact.monthly.toLocaleString()}</span>
                </div>
                <div className="cost-item highlight">
                  <span>Annual Loss</span>
                  <span>₹{result.costImpact.annual.toLocaleString()}</span>
                </div>
              </div>

              <div className="reasoning-section">
                <h3>AI Reasoning</h3>
                <ul className="reasoning-list">
                  {result.reasoning.map((reason: string, index: number) => (
                    <li key={index}>
                      <span className="check">✓</span>
                      {reason}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="recommendations-section">
                <h3>Recommended Actions</h3>
                {result.recommendations.map((rec: any, index: number) => (
                  <div key={index} className="recommendation-card">
                    <div className="rec-header">
                      <span className={`priority ${rec.priority.toLowerCase()}`}>
                        {rec.priority}
                      </span>
                      <span className="payback">
                        Payback: {rec.paybackDays} days
                      </span>
                    </div>
                    <p>{rec.description}</p>
                    <div className="rec-cost">Cost: ₹{rec.cost.toLocaleString()}</div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <h3>No Analysis Yet</h3>
              <p>Fill the form and click "Analyze Waste" to see results</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
