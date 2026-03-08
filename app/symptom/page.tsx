'use client';

import { useState } from 'react';

const SYMPTOM_SUGGESTIONS = [
  'Fever',
  'Headache',
  'Cough',
  'Sore throat',
  'Body pain',
  'Fatigue',
  'Nausea',
  'Dizziness',
];

export default function SymptomCheckerPage() {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [customSymptoms, setCustomSymptoms] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  function addSymptom(symptom: string) {
    if (selectedSymptoms.includes(symptom)) return;
    setSelectedSymptoms((prev) => [...prev, symptom]);
  }

  function removeSymptom(symptom: string) {
    setSelectedSymptoms((prev) => prev.filter((s) => s !== symptom));
  }

  async function handleSubmit() {
    console.log(selectedSymptoms);
  }

  return (
    <main className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">AI Symptom Checker (Safe)</h1>

      {/* Suggestions */}
      <div className="mb-4">
        <p className="font-semibold mb-2">Quick Symptoms</p>
        <div className="flex flex-wrap gap-2">
          {SYMPTOM_SUGGESTIONS.map((symptom) => (
            <button
              key={symptom}
              onClick={() => addSymptom(symptom)}
              className="border px-3 py-1 rounded-full text-sm hover:bg-gray-100"
            >
              + {symptom}
            </button>
          ))}
        </div>
      </div>

      {/* Selected */}
      {selectedSymptoms.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {selectedSymptoms.map((symptom) => (
            <button
              key={symptom}
              onClick={() => removeSymptom(symptom)}
              className="bg-black text-white px-3 py-1 rounded-full text-sm"
            >
              {symptom} ✕
            </button>
          ))}
        </div>
      )}

      {/* Custom input */}
      <textarea
        value={customSymptoms}
        onChange={(e) => setCustomSymptoms(e.target.value)}
        placeholder="Add more symptoms..."
        className="w-full border p-3 rounded-md mb-4"
        rows={4}
      />

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="bg-black text-white px-4 py-2 rounded-md"
      >
        {loading ? 'Checking...' : 'Get Guidance'}
      </button>

      {result && (
        <div className="mt-6 border p-4 rounded-md">
          <p className="whitespace-pre-wrap">{result}</p>
        </div>
      )}
    </main>
  );
}
