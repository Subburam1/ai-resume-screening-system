function SkillChips({ items, variant = 'matched', emptyText }) {
  const theme = {
    matched: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    missing: 'bg-rose-100 text-rose-800 border-rose-200',
  };

  if (!items || items.length === 0) {
    return <p className="text-sm text-slate-500">{emptyText}</p>;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((skill) => (
        <span key={skill} className={`rounded-full border px-3 py-1 text-sm font-semibold ${theme[variant]}`}>
          {skill}
        </span>
      ))}
    </div>
  );
}

export default SkillChips;
