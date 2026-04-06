import AnalysisResult from '../models/AnalysisResult.js';
import { analyzeResumeContent } from '../services/resumeAnalyzer.js';

export async function analyzeResume(req, res) {
  try {
    const resumeFile = req.file;
    const { jobDescription } = req.body;

    if (!resumeFile) {
      return res.status(400).json({ message: 'Resume file is required.' });
    }

    if (!jobDescription || !jobDescription.trim()) {
      return res.status(400).json({ message: 'Job description is required.' });
    }

    const analysis = await analyzeResumeContent({
      resumeFile,
      jobDescription,
    });

    const saved = await AnalysisResult.create({
      resumeFileName: resumeFile.originalname,
      jobDescription,
      ...analysis,
    });

    return res.status(200).json({
      id: saved._id,
      matchScore: saved.matchScore,
      matchedSkills: saved.matchedSkills,
      missingSkills: saved.missingSkills,
      suggestions: saved.suggestions,
      createdAt: saved.createdAt,
    });
  } catch (error) {
    console.error('Analyze resume error:', error);
    return res.status(500).json({ message: 'Internal server error during analysis.' });
  }
}
