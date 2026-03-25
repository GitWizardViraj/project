import { generateDynamicAnalysis, mockJobs } from '../utils/dummyData';

export const uploadResume = async (file) => {
  return new Promise((resolve) => {
    console.log('Uploading file to AWS S3 (mock)...', file.name);
    setTimeout(() => {
      resolve({ success: true, fileUrl: `https://s3.amazonaws.com/mock-bucket/${file.name}`, originalFile: file });
    }, 1500); 
  });
};

export const analyzeResume = async (uploadRes) => {
  return new Promise((resolve) => {
    console.log('Lambda analyzing resume...', uploadRes.fileUrl);
    setTimeout(() => {
      // Generate dynamic results based on the file uploaded so it looks like it's actually analyzing
      const analysisData = generateDynamicAnalysis(uploadRes.originalFile);
      resolve(analysisData);
    }, 2000); 
  });
};

export const getJobRecommendations = async (analysisData) => {
  return new Promise((resolve) => {
    console.log('Fetching matched jobs based on skills:', analysisData.skills);
    setTimeout(() => {
      // Dynamically filter jobs to favor the category determined from the resume
      let filteredJobs = [...mockJobs];
      
      // Tweak match percentages based on the generated skills to look smart
      filteredJobs = filteredJobs.map(job => {
        let match = 50;
        let matchedSkillsCount = 0;
        
        job.skillsRequired.forEach(reqSkill => {
          if (analysisData.skills.some(s => s.toLowerCase() === reqSkill.toLowerCase())) {
            matchedSkillsCount++;
          }
        });
        
        match += (matchedSkillsCount / job.skillsRequired.length) * 45;
        // slightly randomize bounds
        match += (analysisData.score % 5);
        
        if (match > 99) match = 98;
        if (match < 45) match = 45 + (analysisData.score % 15);
        
        return { ...job, matchPercentage: Math.round(match) };
      });

      // Sort by highest match
      filteredJobs.sort((a, b) => b.matchPercentage - a.matchPercentage);
      resolve(filteredJobs);
    }, 1000); 
  });
};
