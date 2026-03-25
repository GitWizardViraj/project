import React, { useState } from 'react';
import Header from '../components/Header';
import UploadSection from '../components/UploadSection';
import AnalysisDashboard from '../components/AnalysisDashboard';
import JobRecommendations from '../components/JobRecommendations';
import { uploadResume, analyzeResume, getJobRecommendations } from '../services/aiService';
import './Dashboard.css';

const Dashboard = ({ darkMode, toggleTheme }) => {
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [jobs, setJobs] = useState([]);

  const handleFileUpload = async (uploadedFile) => {
    setFile(uploadedFile);
    setIsUploading(true);
    setAnalysisResult(null);
    setJobs([]);
    
    try {
      // 1. Upload to S3 (Mock)
      const uploadRes = await uploadResume(uploadedFile);
      setIsUploading(false);
      
      // 2. Analyze with Lambda/AI (Mock, passing the full object to vary results)
      setIsAnalyzing(true);
      const analysisData = await analyzeResume(uploadRes);
      setAnalysisResult(analysisData);
      setIsAnalyzing(false);
      
      // 3. Get job recommendations based on skills (Mock)
      const recommendations = await getJobRecommendations(analysisData);
      setJobs(recommendations);
    } catch (error) {
      console.error('Error during processing:', error);
      setIsUploading(false);
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setAnalysisResult(null);
    setJobs([]);
  };

  return (
    <div className="dashboard-layout">
      <Header darkMode={darkMode} toggleTheme={toggleTheme} user={{name: 'Alex Johnson'}} />
      
      <main className="dashboard-content">
        <div className="hero-section">
          <h1>Intelligent Resume Analysis</h1>
          <p className="subtitle">Upload your resume. Our system automatically parses formatting and evaluates your professional profile against industry requirements.</p>
        </div>

        {!file && !isUploading && (
          <UploadSection onUpload={handleFileUpload} />
        )}

        {(isUploading || isAnalyzing) && (
          <div className="loading-state card">
            <div className="spinner"></div>
            <h3>{isUploading ? 'Uploading document...' : 'Running semantic analysis...'}</h3>
            <p className="text-secondary">{isUploading ? 'Securing transmission.' : 'Evaluating skill matrices, experience nodes, and syntax.'}</p>
          </div>
        )}

        {analysisResult && !isAnalyzing && (
          <div className="results-container fade-in">
            <div className="actions-bar">
              <button className="btn-secondary" onClick={handleReset}>Upload Another File</button>
              <button className="btn-primary">Export Report</button>
            </div>
            
            <div className="two-col-grid">
              <div className="main-col">
                <AnalysisDashboard result={analysisResult} />
              </div>
              <div className="side-col">
                <JobRecommendations jobs={jobs} />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
