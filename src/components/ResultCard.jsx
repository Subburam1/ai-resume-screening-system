function ResultCard({ title, icon: Icon, children }) {
  return (
    <section className="panel">
      <div className="mb-4 flex items-center gap-2 text-slate-800">
        <span className="rounded-lg bg-brand-100 p-2 text-brand-700">
          <Icon size={18} />
        </span>
        <h3 className="text-lg font-bold">{title}</h3>
      </div>
      {children}
    </section>
  );
}

export default ResultCard;
