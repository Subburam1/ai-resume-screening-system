function LoadingSpinner({ text = 'Analyzing resume...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-5 text-center text-brand-700">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600" />
      <p className="text-sm font-medium">{text}</p>
    </div>
  );
}

export default LoadingSpinner;
