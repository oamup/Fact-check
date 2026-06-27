import React from 'react';
import { CheckCircle, XCircle, AlertTriangle, ExternalLink } from 'lucide-react';
import './ResultDisplay.css';

export default function ResultDisplay({ result }) {
  if (!result) return null;

  let Icon = AlertTriangle;
  let statusClass = 'status-mixed';

  const truth = result.truthfulness?.toLowerCase() || '';

  if (truth.includes('true')) {
    Icon = CheckCircle;
    statusClass = 'status-true';
  } else if (truth.includes('false')) {
    Icon = XCircle;
    statusClass = 'status-false';
  }

  return (
    <div className="result-display glass-container animate-fade-in">
      <div className={`status-header ${statusClass}`}>
        <Icon size={32} className="status-icon" />
        <h2 className="status-title">{result.truthfulness || 'Analysis Complete'}</h2>
      </div>

      <div className="result-content">
        <div className="result-section">
          <h3>Summary</h3>
          <p className="summary-text">{result.summary}</p>
        </div>

        <div className="result-section">
          <h3>Detailed Explanation</h3>
          <p className="explanation-text">{result.explanation}</p>
        </div>

        {result.sources && result.sources.length > 0 && (
          <div className="result-section sources-section">
            <h3>Sources</h3>
            <ul className="sources-list">
              {result.sources.map((source, index) => (
                <li key={index}>
                  <ExternalLink size={14} className="source-icon" />
                  {source}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
