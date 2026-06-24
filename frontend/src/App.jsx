import { useState } from 'react';
import InputForm from './components/InputForm';
import HierarchyCard from './components/HierarchyCard';
import SummaryCard from './components/SummaryCard';
import ErrorMessage from './components/ErrorMessage';
import { submitHierarchy } from './services/api';

function App() {
  const [inputValue, setInputValue] = useState('A->B\nA->C\nB->D');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (lines) => {
    setError('');
    setLoading(true);
    setResult(null);

    try {
      const response = await submitHierarchy(lines);
      setResult(response);
    } catch (err) {
      console.error(err);
      setError(err?.message || 'Unable to connect to the backend.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 px-4 py-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/20">
          <h1 className="text-4xl font-semibold tracking-tight text-white">BFHL Hierarchy Analyzer</h1>
          <p className="mt-3 max-w-2xl text-slate-400">
            Enter directed edges to build nested trees, detect cycles, and inspect invalid or duplicate entries.
          </p>
        </header>

        <InputForm
          value={inputValue}
          onChange={setInputValue}
          onSubmit={handleSubmit}
          loading={loading}
        />

        {error && <ErrorMessage message={error} />}

        {result && (
          <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
            <div className="space-y-6">
              {result.hierarchies.map((hierarchy) => (
                <HierarchyCard key={hierarchy.root} hierarchy={hierarchy} />
              ))}
            </div>

            <SummaryCard
              summary={result.summary}
              invalidEntries={result.invalid_entries}
              duplicateEdges={result.duplicate_edges}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
