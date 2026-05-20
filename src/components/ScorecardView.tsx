import { useState, type FormEvent } from 'react';
import { useStoicStore, type DailyScorecard } from '../hooks/useStoicStore';
import { CheckCircle2, Circle, Plus } from 'lucide-react';

export function ScorecardView() {
  const { state, updateDailyScorecard, addSituationalLog } = useStoicStore();
  const [showLogForm, setShowLogForm] = useState(false);
  const [practice, setPractice] = useState('Trichotomy of Control');
  const [note, setNote] = useState('');

  const { morningIntention, negativeVisualization, eveningAudit, auditNotes } = state.dailyScorecard;
  
  // Progress Header
  const completedCount = [morningIntention, negativeVisualization, eveningAudit].filter(Boolean).length;
  const progressPercent = (completedCount / 3) * 100;

  const toggleCheck = (field: keyof DailyScorecard) => {
    updateDailyScorecard({ [field]: !state.dailyScorecard[field] });
  };

  const handleAddLog = (e: FormEvent) => {
    e.preventDefault();
    if (practice) {
      addSituationalLog({ practice, note });
      setShowLogForm(false);
      setNote('');
    }
  };

  return (
    <div className="flex flex-col gap-6 pb-24">
      {/* Progress Header */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-zinc-200">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider">Daily Progress</h2>
          <span className="text-accent font-bold">{completedCount}/3</span>
        </div>
        <div className="w-full bg-zinc-100 rounded-full h-2.5">
          <div className="bg-accent h-2.5 rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }}></div>
        </div>
      </div>

      {/* Morning Huddle Card */}
      <section className="bg-white rounded-2xl p-5 shadow-sm border border-zinc-200">
        <h2 className="text-lg font-bold text-zinc-800 mb-4 flex items-center gap-2">
          <span className="text-xl">🌅</span> Morning Huddle
        </h2>
        <div className="flex flex-col gap-3">
          <button 
            onClick={() => toggleCheck('morningIntention')}
            className="flex items-start text-left gap-3 w-full p-2 min-h-[44px] group"
          >
            {morningIntention ? <CheckCircle2 className="text-accent shrink-0 mt-0.5" /> : <Circle className="text-zinc-300 shrink-0 mt-0.5 group-hover:text-zinc-400" />}
            <div>
              <p className={`font-medium ${morningIntention ? 'text-zinc-500 line-through' : 'text-zinc-800'}`}>Set Intention</p>
              <p className="text-sm text-zinc-500 mt-0.5">I only control my character and actions</p>
            </div>
          </button>
          
          <button 
            onClick={() => toggleCheck('negativeVisualization')}
            className="flex items-start text-left gap-3 w-full p-2 min-h-[44px] group"
          >
            {negativeVisualization ? <CheckCircle2 className="text-accent shrink-0 mt-0.5" /> : <Circle className="text-zinc-300 shrink-0 mt-0.5 group-hover:text-zinc-400" />}
            <div>
              <p className={`font-medium ${negativeVisualization ? 'text-zinc-500 line-through' : 'text-zinc-800'}`}>Negative Visualization</p>
              <p className="text-sm text-zinc-500 mt-0.5">Anticipate friction</p>
            </div>
          </button>
        </div>
      </section>

      {/* Situational Toolkit */}
      <section className="bg-white rounded-2xl p-5 shadow-sm border border-zinc-200">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-zinc-800 flex items-center gap-2">
            <span className="text-xl">🛠️</span> Situational Toolkit
          </h2>
          {!showLogForm && (
            <button 
              onClick={() => setShowLogForm(true)}
              className="flex items-center gap-1 text-sm font-semibold text-accent bg-blue-50 px-3 py-1.5 rounded-full min-h-[44px]"
            >
              <Plus size={16} /> Log
            </button>
          )}
        </div>
        
        {showLogForm ? (
          <form onSubmit={handleAddLog} className="flex flex-col gap-3 animate-in fade-in slide-in-from-top-2">
            <select 
              value={practice} 
              onChange={e => setPractice(e.target.value)}
              className="w-full p-3 min-h-[44px] bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-800 outline-none focus:border-accent focus:ring-1 focus:ring-accent"
            >
              <option>Trichotomy of Control</option>
              <option>Voluntary Discomfort</option>
              <option>Frame Shifting</option>
              <option>Amor Fati</option>
              <option>Memento Mori</option>
            </select>
            <input 
              type="text" 
              placeholder="Brief context (optional)"
              value={note}
              onChange={e => setNote(e.target.value)}
              className="w-full p-3 min-h-[44px] bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-800 outline-none focus:border-accent focus:ring-1 focus:ring-accent"
            />
            <div className="flex gap-2 mt-1">
              <button 
                type="button" 
                onClick={() => setShowLogForm(false)}
                className="flex-1 min-h-[44px] font-medium text-zinc-600 bg-zinc-100 rounded-xl"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="flex-1 min-h-[44px] font-medium text-white bg-accent rounded-xl"
              >
                Save Log
              </button>
            </div>
          </form>
        ) : (
          <div className="flex flex-col gap-3 mt-2">
            {state.situationalLogs.length === 0 ? (
              <p className="text-sm text-zinc-500 italic">No practices logged yet today.</p>
            ) : (
              state.situationalLogs.slice(0, 3).map(log => (
                <div key={log.id} className="text-sm p-3 bg-zinc-50 rounded-xl border border-zinc-100">
                  <div className="font-semibold text-zinc-800">{log.practice}</div>
                  {log.note && <div className="text-zinc-500 mt-1">{log.note}</div>}
                  <div className="text-xs text-zinc-400 mt-2">{new Date(log.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                </div>
              ))
            )}
          </div>
        )}
      </section>

      {/* Evening Audit Card */}
      <section className="bg-white rounded-2xl p-5 shadow-sm border border-zinc-200">
        <h2 className="text-lg font-bold text-zinc-800 mb-4 flex items-center gap-2">
          <span className="text-xl">🌙</span> Evening Audit
        </h2>
        <div className="flex flex-col gap-4">
          <button 
            onClick={() => toggleCheck('eveningAudit')}
            className="flex items-center text-left gap-3 w-full p-2 min-h-[44px] group"
          >
            {eveningAudit ? <CheckCircle2 className="text-accent shrink-0" /> : <Circle className="text-zinc-300 shrink-0 group-hover:text-zinc-400" />}
            <span className={`font-medium ${eveningAudit ? 'text-zinc-500 line-through' : 'text-zinc-800'}`}>Completed Daily Audit</span>
          </button>
          
          <div className="relative">
            <textarea
              value={auditNotes}
              onChange={e => updateDailyScorecard({ auditNotes: e.target.value })}
              placeholder="What did I do wrong? What did I do right?"
              className="w-full p-4 min-h-[120px] bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-800 text-sm outline-none focus:border-accent focus:ring-1 focus:ring-accent resize-none"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
