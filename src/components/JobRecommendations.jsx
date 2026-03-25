import React, { useState } from 'react';
import { Briefcase, Building, MapPin, CheckCircle, ExternalLink, Filter } from 'lucide-react';
import './JobRecommendations.css';

const JobRecommendations = ({ jobs }) => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(jobs.map(j => j.category))];

  const filteredJobs = filter === 'All' ? jobs : jobs.filter(j => j.category === filter);

  return (
    <div className="job-recommendations">
      <div className="jobs-header">
        <h3><Briefcase size={20} className="mr-2 text-primary" /> Top Matches</h3>
        
        <div className="filter-dropdown">
          <Filter size={16} />
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="jobs-list">
        {filteredJobs.length === 0 ? (
          <p className="no-jobs">No jobs found matching your criteria.</p>
        ) : (
          filteredJobs.map(job => (
            <div key={job.id} className="job-card">
              <div className="job-card-header">
                <div>
                  <h4 className="job-title">{job.title}</h4>
                  <div className="job-company">
                    <Building size={14} /> {job.company}
                  </div>
                </div>
                <div className="match-badge">
                  <span>{job.matchPercentage}% Match</span>
                </div>
              </div>
              
              <div className="job-skills-req">
                <span className="req-label">Required:</span>
                <div className="req-tags">
                  {job.skillsRequired.map((skill, index) => (
                    <span key={index} className="req-tag">{skill}</span>
                  ))}
                </div>
              </div>
              
              <div className="job-actions">
                <button className="btn-primary apply-btn">
                  Apply Now <ExternalLink size={14} className="ml-2" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default JobRecommendations;
