import mammoth from 'mammoth';
import pdfParse from 'pdf-parse';

const skillKeywords = [
  'javascript',
  'typescript',
  'react',
  'node.js',
  'node',
  'express',
  'mongodb',
  'sql',
  'python',
  'java',
  'docker',
  'kubernetes',
  'aws',
  'azure',
  'git',
  'rest api',
  'tailwind',
  'html',
  'css',
  'communication',
  'problem solving',
  'data structures',
  'algorithms'
];

function normalizeText(text) {
  return String(text || '').toLowerCase();
}

async function extractTextFromResumeFile(resumeFile) {
  if (!resumeFile?.buffer || !resumeFile?.originalname) {
    return '';
  }

  const fileName = normalizeText(resumeFile.originalname);

  if (fileName.endsWith('.pdf')) {
    try {
      const parsed = await pdfParse(resumeFile.buffer);
      return parsed.text || '';
    } catch {
      return resumeFile.buffer.toString('utf8');
    }
  }

  if (fileName.endsWith('.docx')) {
    try {
      const parsed = await mammoth.extractRawText({ buffer: resumeFile.buffer });
      return parsed.value || '';
    } catch {
      return resumeFile.buffer.toString('utf8');
    }
  }

  return resumeFile.buffer.toString('utf8');
}

function hasSkill(text, skill) {
  const normalizedSkill = normalizeText(skill);
  const textToCheck = ` ${normalizeText(text)} `;

  if (normalizedSkill.includes(' ')) {
    return textToCheck.includes(` ${normalizedSkill} `);
  }

  const skillPattern = new RegExp(`\\b${normalizedSkill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
  return skillPattern.test(text);
}

export async function analyzeResumeContent({ resumeFile, jobDescription }) {
  const jdText = normalizeText(jobDescription);
  const resumeText = normalizeText(await extractTextFromResumeFile(resumeFile));

  const matchedSkills = [];
  const missingSkills = [];

  for (const skill of skillKeywords) {
    const inJd = jdText.includes(skill);
    if (!inJd) {
      continue;
    }

    const inResume = hasSkill(resumeText, skill);
    if (inResume) {
      matchedSkills.push(skill);
    } else {
      missingSkills.push(skill);
    }
  }

  const totalRelevantSkills = matchedSkills.length + missingSkills.length;
  const jobDescriptionLength = jdText.trim().length;

  const matchScore =
    totalRelevantSkills > 0
      ? Math.max(5, Math.round((matchedSkills.length / totalRelevantSkills) * 100))
      : Math.max(10, Math.min(95, Math.round((resumeText.length / Math.max(jobDescriptionLength, 1)) * 25)));

  const suggestions = [
    ...missingSkills.slice(0, 3).map((skill) => `Add project bullets that demonstrate ${skill}.`),
    'Quantify impact using metrics (performance gains, user count, cost reduction).',
    'Tailor the resume summary to mirror key terms from the job description.'
  ].slice(0, 5);

  return {
    matchScore,
    matchedSkills,
    missingSkills,
    suggestions,
  };
}
