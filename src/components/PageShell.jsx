import { Link, useLocation } from 'react-router-dom';
import { BotMessageSquare } from 'lucide-react';

function PageShell({ title, subtitle, children }) {
  const location = useLocation();

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'Upload', to: '/upload' },
    { label: 'Result', to: '/result' },
  ];

  return (
    <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-6 sm:px-6 md:py-10">
      <header className="glass-card mb-6 p-4 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-brand-600/10 p-2 text-brand-700">
              <BotMessageSquare size={26} />
            </div>
            <div>
              <p className="text-sm font-semibold text-brand-700">Final Year Project</p>
              <h1 className="text-lg font-extrabold tracking-tight text-slate-800 sm:text-xl">AI Resume Screening System</h1>
            </div>
          </div>

          <nav className="flex flex-wrap gap-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-brand-600 text-white'
                      : 'bg-white text-slate-600 hover:bg-brand-50 hover:text-brand-700'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="glass-card flex-1 p-6 sm:p-8 md:p-10">
        {(title || subtitle) && (
          <section className="mb-8">
            {title && <h2 className="text-3xl font-extrabold tracking-tight heading-accent">{title}</h2>}
            {subtitle && <p className="mt-3 max-w-3xl text-sm text-slate-600 sm:text-base">{subtitle}</p>}
          </section>
        )}
        {children}
      </main>
    </div>
  );
}

export default PageShell;
