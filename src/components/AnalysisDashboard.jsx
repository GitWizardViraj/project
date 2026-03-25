import React from 'react';
import { Target, Award, CheckCircle2, AlertCircle, Zap } from 'lucide-react';
import './AnalysisDashboard.css';

const AnalysisDashboard = ({ result }) => {
  const { score, skills, missingSkills, strengths, weaknesses, suggestions } = result;

  // Determine score color
  let scoreColorClass = 'excellent';
  if (score < 60) scoreColorClass = 'poor';
  else if (score < 80) scoreColorClass = 'good';

  return (
    <div className="analysis-dashboard">
      <div className="score-card card">
        <div className="score-header">
          <Award className={`score-icon ${scoreColorClass}`} size={32} />
          <h2>Resume Fit Score</h2>
        </div>
        
        <div className="score-container">
          <div className="circular-progress" style={{ '--progress': `${score * 3.6}deg` }}>
            <div className="inner-circle">
              <span className={`score-value ${scoreColorClass}`}>{score}</span>
              <span className="score-max">/100</span>
            </div>
          </div>
          <p className="score-text">
            {score >= 80 ? 'Excellent! Your resume is highly optimized.' : 
             score >= 60 ? 'Good, but there is room for improvement.' : 
             'Needs work. Focus on adding relevant skills.'}
          </p>
        </div>
      </div>

      <div className="skills-card card mt-4">
        <h3><Target size={20} className="mr-2" /> Skills Analysis</h3>
        
        <div className="skills-section">
          <h4>Detected Skills</h4>
          <div className="tags-container">
            {skills.map((skill, index) => (
              <span key={index} className="tag tag-success">
                <CheckCircle2 size={14} /> {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="skills-section">
          <h4>Missing but Recommended</h4>
          <div className="tags-container">
            {missingSkills.map((skill, index) => (
              <span key={index} className="tag tag-warning">
                <AlertCircle size={14} /> {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="insights-card card mt-4">
        <h3><Zap size={20} className="mr-2" /> AI Insights</h3>
        
        <div className="insight-grid">
          <div className="insight-box strengths">
            <h4>Strengths</h4>
            <ul>
              {strengths.map((str, index) => (
                <li key={index}>{str}</li>
              ))}
            </ul>
          </div>
          <div className="insight-box weaknesses">
            <h4>Areas for Improvement</h4>
            <ul>
              {weaknesses.map((wk, index) => (
                <li key={index}>{wk}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="suggestions-section">
          <h4>Actionable Suggestions</h4>
          <ul className="suggestion-list">
            {suggestions.map((sug, index) => (
              <li key={index}>{sug}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AnalysisDashboard;
