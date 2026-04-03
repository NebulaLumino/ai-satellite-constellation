'use client';
import { useState } from 'react';
const COVERAGE = ['Global', 'Continental (North America)', 'Continental (Europe)', 'Continental (Asia)', 'Maritime/Polar', 'Urban Hotspots'];
const ALTITUDES = ['LEO (200-600km)', 'MEO (2,000-20,000km)', 'GEO (35,786km)', 'HEO (Highly Elliptical)'];
const LATENCY = ['Ultra-low (<20ms)', 'Low (20-50ms)', 'Moderate (50-150ms)', 'Tolerant (>150ms)'];
const ORBITS = ['Walker Star', 'Walker Delta', 'Street of Hoops', 'Sun-Synchronous', 'Polar'];
const COUNTS = ['Minimum (<50)', 'Small (50-200)', 'Medium (200-500)', 'Large (500-1000)', 'Mega (>1000)'];
export default function Home() {
  const [form, setForm] = useState({ coverageArea: COVERAGE[0], altitudePreference: ALTITUDES[0], latencyRequirement: LATENCY[0], bandwidthNeeds: '1 Gbps', satelliteCountPreference: COUNTS[2], orbitalShellType: ORBITS[0], orbitalDecayTolerance: 'Low (5yr deorbit)' });
  const [report, setReport] = useState(''); const [loading, setLoading] = useState(false); const [error, setError] = useState('');
  const handleSubmit = async (e: React.FormEvent) => { e.preventDefault(); setLoading(true); setError(''); setReport(''); try { const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) }); const data = await res.json(); if (data.error) { setError(data.error); return; } setReport(data.report); } catch { setError('Failed to generate report.'); } finally { setLoading(false); } };
  const ACCENT = '#22C55E';
  return (
    <main className="min-h-screen bg-gray-950 text-gray-100 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-mono mb-3 uppercase tracking-widest" style={{ color: ACCENT }}>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: ACCENT }} />Cycle 100 — AI × Space & Aerospace
          </div>
          <h1 className="text-4xl font-bold mb-2">🛰️ <span style={{ color: ACCENT }}>Satellite Constellation</span> Design</h1>
          <p className="text-gray-400">Generate constellation designs with coverage and link budget analysis</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-4">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-4">
              <h2 className="text-sm font-semibold uppercase tracking-wide" style={{ color: ACCENT }}>Constellation Parameters</h2>
              {[ { label: 'Bandwidth Needs', key: 'bandwidthNeeds', type: 'text' } ].map(({ label, key, type }) => (
                <div key={key}><label className="block text-xs text-gray-500 mb-1">{label}</label><input type={type} value={form[key as keyof typeof form]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-green-500" /></div>
              ))}
              {[ { label: 'Coverage Area', key: 'coverageArea', options: COVERAGE }, { label: 'Altitude Preference', key: 'altitudePreference', options: ALTITUDES }, { label: 'Latency Requirement', key: 'latencyRequirement', options: LATENCY }, { label: 'Satellite Count', key: 'satelliteCountPreference', options: COUNTS }, { label: 'Orbital Shell Type', key: 'orbitalShellType', options: ORBITS } ].map(({ label, key, options }) => (
                <div key={key}><label className="block text-xs text-gray-500 mb-1">{label}</label><select value={form[key as keyof typeof form]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-green-500">{options.map(o => <option key={o}>{o}</option>)}</select></div>
              ))}
              <div><label className="block text-xs text-gray-500 mb-1">Orbital Decay Tolerance</label><select value={form.orbitalDecayTolerance} onChange={e => setForm(f => ({ ...f, orbitalDecayTolerance: e.target.value }))} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-green-500"><option>Low (5yr deorbit)</option><option>Medium (10yr)</option><option>High (25yr GEO)</option></select></div>
            </div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-xl font-semibold text-white transition-all" style={{ backgroundColor: loading ? '#4B5563' : ACCENT }}>{loading ? '⏳ Designing...' : '🛰️ Generate Design'}</button>
            {error && <p className="text-red-400 text-sm text-center">{error}</p>}
          </form>
          <div className="lg:col-span-3">
            {loading && <div className="bg-gray-900 border border-gray-800 rounded-xl p-10 flex flex-col items-center justify-center text-gray-400"><div className="text-4xl mb-3">🛰️</div><p>Calculating orbital mechanics...</p></div>}
            {!loading && report && <div className="bg-gray-900 border border-gray-800 rounded-xl p-6"><div className="flex justify-between mb-4"><h3 className="text-sm font-semibold" style={{ color: ACCENT }}>Constellation Design Report</h3><button onClick={() => navigator.clipboard.writeText(report)} className="text-xs text-gray-500 hover:text-gray-300">📋 Copy</button></div><div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{report}</div></div>}
            {!loading && !report && <div className="bg-gray-900 border border-dashed border-gray-800 rounded-xl p-10 flex flex-col items-center justify-center text-gray-600"><div className="text-4xl mb-3">📡</div><p className="text-sm">Configure constellation parameters to generate design report</p></div>}
          </div>
        </div>
      </div>
    </main>
  );
}
