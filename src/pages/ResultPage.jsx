import { ArrowLeft, BadgeCheck, Lightbulb, ShieldAlert, Sparkles } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import PageShell from '../components/PageShell';
import ResultCard from '../components/ResultCard';
import SkillChips from '../components/SkillChips';

function normalizeResult(rawData) {
  const fallback = {
    score: 0,
    matchedSkills: [],
    missingSkills: [],
    suggestions: [],
  };

  if (!rawData || typeof rawData !== 'object') {
    return fallback;
  }

  return {
    score: Number(rawData.matchScore ?? rawData.score ?? 0),
    matchedSkills: rawData.matchedSkills || [],
    missingSkills: rawData.missingSkills || [],
    suggestions: rawData.suggestions || [],
  };
}

function ResultPage() {
  const location = useLocation();
  const result = normalizeResult(location.state?.result);
  const hasData = !!location.state?.result;

  return (
    <PageShell
      title="Screening Result"
      subtitle="Review the AI-generated fit score and competency gap analysis for the uploaded profile."
    >
      <div className="space-y-6">
        <section className="rounded-3xl border border-brand-200 bg-gradient-to-br from-brand-50 to-cyan-50 p-6 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">Resume Match Score</p>
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <div className="flex h-28 w-28 items-center justify-center rounded-full border-8 border-brand-200 bg-white text-3xl font-extrabold text-brand-700 shadow-sm">
              {Math.max(0, Math.min(100, Math.round(result.score)))}%
            </div>
            <div>
              <p className="max-w-xl text-sm text-slate-600 sm:text-base">
                {hasData
                  ? 'This score indicates alignment between the resume and role requirements based on extracted skills and context.'
                  : 'No analysis data found yet. Please upload a resume and run screening first.'}
              </p>
              {location.state?.meta?.resumeName && (
                <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-slate-500">File: {location.state.meta.resumeName}</p>
              )}
            </div>
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-2">
          <ResultCard title="Matched Skills" icon={BadgeCheck}>
            <SkillChips items={result.matchedSkills} variant="matched" emptyText="No matched skills were returned." />
          </ResultCard>

          <ResultCard title="Missing Skills" icon={ShieldAlert}>
            <SkillChips items={result.missingSkills} variant="missing" emptyText="No missing skills were identified." />
          </ResultCard>
        </section>

        <ResultCard title="Suggestions to Improve Resume" icon={Lightbulb}>
          {result.suggestions?.length > 0 ? (
            <ul className="space-y-2 text-sm text-slate-700">
              {result.suggestions.map((item) => (
                <li key={item} className="flex items-start gap-2 rounded-lg bg-amber-50 p-3">
                  <Sparkles size={16} className="mt-0.5 text-amber-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-500">No suggestions are available for this analysis.</p>
          )}
        </ResultCard>

        <div>
          <Link to="/upload" className="button-secondary">
            <ArrowLeft size={18} />
            Upload Another Resume
          </Link>
        </div>
      </div>
    </PageShell>
  );
}

export default ResultPage;
