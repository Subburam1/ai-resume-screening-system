import { FileUp, SendHorizontal, TriangleAlert } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import PageShell from '../components/PageShell';
import { analyzeResume } from '../services/api';

const acceptedFiles = '.pdf,.doc,.docx';

function UploadPage() {
  const navigate = useNavigate();
  const [resumeFile, setResumeFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const onFileChange = (event) => {
    const file = event.target.files?.[0];
    setResumeFile(file || null);
  };

  const onAnalyze = async (event) => {
    event.preventDefault();
    setError('');

    if (!resumeFile) {
      setError('Please upload a resume file in PDF or DOCX format.');
      return;
    }

    if (!jobDescription.trim()) {
      setError('Please provide a job description to continue.');
      return;
    }

    try {
      setIsLoading(true);
      const result = await analyzeResume({
        resumeFile,
        jobDescription: jobDescription.trim(),
      });

      navigate('/result', {
        state: {
          result,
          meta: {
            resumeName: resumeFile.name,
          },
        },
      });
    } catch (err) {
      setError(err.message || 'Failed to analyze resume.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageShell
      title="Resume Upload"
      subtitle="Upload resume documents and paste the target role description to begin AI analysis."
    >
      <div className="mx-auto max-w-3xl">
        <form className="space-y-6" onSubmit={onAnalyze}>
          <div className="panel">
            <label className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-700" htmlFor="resumeFile">
              <FileUp size={16} />
              Resume File (PDF/DOCX)
            </label>
            <input
              id="resumeFile"
              type="file"
              accept={acceptedFiles}
              onChange={onFileChange}
              className="block w-full rounded-xl border border-slate-300 bg-white p-3 text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-brand-100 file:px-4 file:py-2 file:font-semibold file:text-brand-700 hover:file:bg-brand-200"
            />
            {resumeFile && <p className="mt-2 text-sm text-slate-600">Selected: {resumeFile.name}</p>}
          </div>

          <div className="panel">
            <label className="mb-3 block text-sm font-bold text-slate-700" htmlFor="jobDescription">
              Job Description
            </label>
            <textarea
              id="jobDescription"
              rows={8}
              value={jobDescription}
              onChange={(event) => setJobDescription(event.target.value)}
              placeholder="Paste the full job description here..."
              className="w-full rounded-xl border border-slate-300 p-3 text-sm text-slate-700 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-200"
            />
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
              <TriangleAlert size={18} className="mt-[1px]" />
              <span>{error}</span>
            </div>
          )}

          {isLoading ? (
            <LoadingSpinner text="Analyzing resume against job requirements..." />
          ) : (
            <button type="submit" className="button-primary w-full sm:w-auto">
              Analyze Resume
              <SendHorizontal size={18} />
            </button>
          )}
        </form>
      </div>
    </PageShell>
  );
}

export default UploadPage;
