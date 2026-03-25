import React, { useCallback, useState } from 'react';
import { UploadCloud, FileText, CheckCircle } from 'lucide-react';
import './UploadSection.css';

const UploadSection = ({ onUpload }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelected(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelected(e.target.files[0]);
    }
  };

  const handleFileSelected = (file) => {
    // Validate file type
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (validTypes.includes(file.type)) {
      setSelectedFile(file);
    } else {
      alert('Please upload a valid PDF or DOCX file.');
    }
  };

  const submitFile = () => {
    if (selectedFile) {
      onUpload(selectedFile);
    }
  };

  return (
    <div className="upload-section card">
      <h2>Upload Resume</h2>
      <p className="text-secondary">Upload your PDF or DOCX file to get started</p>
      
      <div 
        className={`dropzone ${isDragging ? 'dragging' : ''} ${selectedFile ? 'has-file' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {!selectedFile ? (
          <>
            <UploadCloud size={64} className="upload-icon" />
            <h3>Drag & drop your resume here</h3>
            <span className="or-text">OR</span>
            <label className="browse-btn">
              Browse Files
              <input 
                type="file" 
                accept=".pdf,.docx" 
                onChange={handleFileInput} 
                style={{ display: 'none' }} 
              />
            </label>
            <p className="formats">Supported formats: PDF, DOCX (Max 5MB)</p>
          </>
        ) : (
          <div className="selected-file-view">
            <FileText size={48} className="file-icon" />
            <h3>{selectedFile.name}</h3>
            <p className="text-secondary">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
            <div className="success-badge">
              <CheckCircle size={16} /> Ready to analyze
            </div>
          </div>
        )}
      </div>

      <button 
        className="btn-primary analyze-btn" 
        onClick={submitFile} 
        disabled={!selectedFile}
      >
        Analyze Resume
      </button>
    </div>
  );
};

export default UploadSection;
