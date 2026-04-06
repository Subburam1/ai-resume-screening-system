import { ArrowRight, BrainCircuit, FileSearch } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PageShell from '../components/PageShell';

function HomePage() {
  const navigate = useNavigate();

  return (
    <PageShell
      title="AI Resume Screening System"
      subtitle="Analyze resumes against a role profile using AI to estimate candidate-fit, identify strengths, and highlight improvements before interview rounds."
    >
      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <article className="stagger-in">
          <div className="rounded-3xl border border-brand-200 bg-gradient-to-br from-brand-50 to-cyan-50 p-7">
            <h3 className="text-2xl font-extrabold text-slate-800">Smart Resume Intelligence for Better Hiring Decisions</h3>
            <p className="mt-4 text-slate-600">
              Upload a candidate resume and compare it to your job description in seconds. The system returns a match score, detected skills, missing capabilities, and practical suggestions.
            </p>
            <button className="button-primary mt-7" onClick={() => navigate('/upload')}>
              Start Screening
              <ArrowRight size={18} />
            </button>
          </div>
        </article>

        <aside className="grid gap-4">
          <div className="panel stagger-in stagger-delay-1">
            <div className="mb-2 inline-flex rounded-lg bg-brand-100 p-2 text-brand-700">
              <BrainCircuit size={20} />
            </div>
            <h4 className="text-base font-bold text-slate-800">AI-Powered Parsing</h4>
            <p className="mt-1 text-sm text-slate-600">
              Extracts technical and role-specific context from resume content and job requirements.
            </p>
          </div>

          <div className="panel stagger-in stagger-delay-2">
            <div className="mb-2 inline-flex rounded-lg bg-emerald-100 p-2 text-emerald-700">
              <FileSearch size={20} />
            </div>
            <h4 className="text-base font-bold text-slate-800">Actionable Insights</h4>
            <p className="mt-1 text-sm text-slate-600">
              Get clear guidance on what to add or improve to increase relevance for target roles.
            </p>
          </div>
        </aside>
      </section>
    </PageShell>
  );
}

export default HomePage;
