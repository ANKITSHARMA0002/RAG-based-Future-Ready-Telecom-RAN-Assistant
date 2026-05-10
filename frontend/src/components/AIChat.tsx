'use client'

import axios from 'axios'
import { useState } from 'react'
import { ShieldCheck, Target, Activity, Database, CheckCircle2 } from 'lucide-react'

export default function AIChat() {
  const [message, setMessage] = useState('')
  const [response, setResponse] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const sendMessage = async () => {
    if (!message.trim()) return;
    setLoading(true);
    setResponse(null);
    try {
      const res = await axios.post('http://127.0.0.1:8000/query', {
        query: message,
      })
      setResponse(res.data)
    } catch (error) {
      setResponse({ answer: "Error connecting to RANVision Backend. Please check if it's running." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6 rounded-3xl bg-[#121214] border border-[#262626] shadow-2xl">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-widest flex items-center gap-2">
          <Database size={16} className="text-cyan-500" /> Telecom Query Console
        </h3>
        <div className="flex items-center gap-2 text-xs">
          <span className="flex items-center gap-1 text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded border border-emerald-400/20">
            <ShieldCheck size={14} /> PII Masking Active
          </span>
        </div>
      </div>

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Ask about 3GPP specs, O-RAN logs, e.g., 'Optimize A3 offset for IMSI 310150123456789'"
        className="w-full p-4 bg-[#0A0A0B] rounded-xl text-white placeholder-gray-500 border border-[#333] focus:outline-none focus:border-cyan-500 transition-colors"
        rows={3}
      />

      <button
        onClick={sendMessage}
        disabled={loading}
        className="mt-4 px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-semibold rounded-xl transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] disabled:opacity-50 flex items-center justify-center w-full md:w-auto"
      >
        {loading ? "Re-Ranking & Generating..." : "Process Query"}
      </button>

      {response && response.answer && (
        <div className="mt-8 space-y-4">
          <div className="p-5 rounded-xl bg-gradient-to-br from-[#1A1C23] to-[#12141A] border border-cyan-900/50 text-gray-200">
            <strong className="text-cyan-400 mb-3 flex items-center gap-2 text-sm uppercase tracking-wider">
              <Activity size={16} /> AI Assistant Output
            </strong>
            <p className="whitespace-pre-wrap leading-relaxed">{response.answer}</p>
          </div>

          {response.metrics && (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              <div className="p-3 bg-[#0A0A0B] rounded-lg border border-[#262626] text-center">
                <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Faithfulness</div>
                <div className="text-lg font-bold text-emerald-400 flex items-center justify-center gap-1">
                  {(response.metrics.faithfulness * 100).toFixed(1)}% <CheckCircle2 size={12}/>
                </div>
              </div>
              <div className="p-3 bg-[#0A0A0B] rounded-lg border border-[#262626] text-center">
                <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">MRR Score</div>
                <div className="text-lg font-bold text-cyan-400 flex items-center justify-center gap-1">
                  {(response.metrics.mrr * 100).toFixed(1)}% <Target size={12}/>
                </div>
              </div>
              <div className="p-3 bg-[#0A0A0B] rounded-lg border border-[#262626] text-center">
                <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Top-K Acc</div>
                <div className="text-lg font-bold text-blue-400">{(response.metrics.top_k_accuracy * 100).toFixed(1)}%</div>
              </div>
              <div className="p-3 bg-[#0A0A0B] rounded-lg border border-[#262626] text-center">
                <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Recall</div>
                <div className="text-lg font-bold text-purple-400">{(response.metrics.recall * 100).toFixed(1)}%</div>
              </div>
              <div className="p-3 bg-[#0A0A0B] rounded-lg border border-[#262626] text-center">
                <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Accuracy</div>
                <div className="text-lg font-bold text-pink-400">{(response.metrics.accuracy * 100).toFixed(1)}%</div>
              </div>
            </div>
          )}

          {response.sources && response.sources.length > 0 && (
            <div className="mt-4 p-4 rounded-xl bg-[#0A0A0B] border border-[#262626]">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2 block">Retrieved 3GPP/O-RAN Sources</span>
              <ul className="space-y-2">
                {response.sources.map((src: string, i: number) => (
                  <li key={i} className="text-xs text-gray-400 flex gap-2 border-l-2 border-cyan-800 pl-2">
                    {src}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
