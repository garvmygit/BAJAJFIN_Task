import { useState } from 'react';

function InputForm({ value, onChange, onSubmit, loading }) {
  const [internalValue, setInternalValue] = useState(value);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(internalValue);
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-white">Edge Input</h2>
          <p className="mt-2 text-sm text-slate-400">Enter one directed edge per line in the format <code className="rounded bg-slate-800 px-1 py-0.5 text-sm">A-&gt;B</code>.</p>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center rounded-2xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Processing...' : 'Analyze'}
        </button>
      </div>

      <textarea
        value={internalValue}
        onChange={(event) => {
          setInternalValue(event.target.value);
          onChange(event.target.value);
        }}
        rows="10"
        className="mt-6 w-full resize-none rounded-3xl border border-slate-800 bg-slate-950 px-4 py-4 text-slate-100 shadow-inner outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/10"
        placeholder="A->B\nA->C\nB->D"
      />
    </form>
  );
}

export default InputForm;
