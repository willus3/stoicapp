import { useStoicStore } from '../hooks/useStoicStore';
import { CalendarDays, CheckCircle2, Flame, Trophy, Activity } from 'lucide-react';
import { useState } from 'react';

export function HistoryView() {
  const { state } = useStoicStore();
  const [expandedDate, setExpandedDate] = useState<string | null>(null);

  const dates = Object.keys(state.history).sort((a, b) => b.localeCompare(a));

  // --- Aggregate Metrics Calculation ---
  const getScore = (scorecard: any) => scorecard ? [scorecard.morningIntention, scorecard.negativeVisualization, scorecard.eveningAudit].filter(Boolean).length : 0;
  
  const todayDate = new Date();
  const todayStr = todayDate.toISOString().split('T')[0];
  const todayScore = getScore(state.dailyScorecard);

  let totalDaysTracked = dates.length + (todayScore > 0 && !dates.includes(todayStr) ? 1 : 0);
  
  let perfectDays = 0;
  if (todayScore === 3 && !dates.includes(todayStr)) perfectDays++;
  
  dates.forEach(date => {
    if (getScore(state.history[date]) === 3) perfectDays++;
  });

  // Calculate Streak
  let currentStreak = 0;
  let checkDate = new Date(todayDate);
  let streakBroken = false;
  
  if (todayScore > 0) {
    currentStreak++;
  }
  
  checkDate.setDate(checkDate.getDate() - 1);
  
  while (!streakBroken) {
    const dStr = checkDate.toISOString().split('T')[0];
    const score = state.history[dStr] ? getScore(state.history[dStr]) : 0;
    if (score > 0) {
      currentStreak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      streakBroken = true;
    }
  }
  // -------------------------------------

  return (
    <div className="flex flex-col gap-4 pb-24 px-2">
      <h1 className="text-2xl font-bold text-zinc-900 mb-2 font-serif tracking-tight">Tracking</h1>

      {/* Stats Dashboard */}
      <div className="grid grid-cols-3 gap-3 mb-2">
        <div className="bg-white p-3 rounded-2xl shadow-sm border border-zinc-200 flex flex-col items-center justify-center text-center">
          <Flame className="text-orange-500 mb-1" size={24} />
          <span className="text-2xl font-black text-zinc-800 leading-none">{currentStreak}</span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mt-1">Day Streak</span>
        </div>
        <div className="bg-white p-3 rounded-2xl shadow-sm border border-zinc-200 flex flex-col items-center justify-center text-center">
          <Activity className="text-blue-500 mb-1" size={24} />
          <span className="text-2xl font-black text-zinc-800 leading-none">{totalDaysTracked}</span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mt-1">Total Days</span>
        </div>
        <div className="bg-white p-3 rounded-2xl shadow-sm border border-zinc-200 flex flex-col items-center justify-center text-center">
          <Trophy className="text-yellow-500 mb-1" size={24} />
          <span className="text-2xl font-black text-zinc-800 leading-none">{perfectDays}</span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mt-1">Perfect</span>
        </div>
      </div>
      
      {dates.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 py-16 px-4 text-center">
          <div className="w-16 h-16 bg-zinc-100 rounded-full flex items-center justify-center mb-2">
            <CalendarDays size={32} className="text-zinc-400" />
          </div>
          <h2 className="text-xl font-bold text-zinc-800 tracking-tight">No History Yet</h2>
          <p className="text-zinc-500 text-sm max-w-xs">
            Check back tomorrow! Your completed scorecards will be automatically archived here.
          </p>
        </div>
      ) : (
        dates.map((date) => {
          const scorecard = state.history[date];
          const count = getScore(scorecard);
          const isExpanded = expandedDate === date;
          const displayDate = new Date(date + "T12:00:00"); // Avoid timezone shift bugs

          return (
            <div key={date} className="bg-white rounded-xl shadow-sm border border-zinc-200 overflow-hidden transition-all">
              <button 
                className="w-full flex items-center justify-between p-4 focus:bg-zinc-50 outline-none"
                onClick={() => setExpandedDate(isExpanded ? null : date)}
              >
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-center justify-center w-12 h-12 rounded-xl bg-zinc-50 border border-zinc-100 shrink-0">
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider leading-none mb-1">
                      {displayDate.toLocaleDateString(undefined, { month: 'short' })}
                    </span>
                    <span className="font-black text-zinc-800 text-lg leading-none">
                      {displayDate.getDate()}
                    </span>
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="font-bold text-zinc-800 tracking-tight">{displayDate.toLocaleDateString(undefined, { weekday: 'long' })}</span>
                    <span className="text-xs font-medium text-zinc-500">{count}/3 Practices Completed</span>
                  </div>
                </div>
                <div className="flex gap-1">
                   {scorecard.morningIntention ? <CheckCircle2 size={16} className="text-accent" /> : <div className="w-4 h-4 rounded-full border border-zinc-300" />}
                   {scorecard.negativeVisualization ? <CheckCircle2 size={16} className="text-accent" /> : <div className="w-4 h-4 rounded-full border border-zinc-300" />}
                   {scorecard.eveningAudit ? <CheckCircle2 size={16} className="text-accent" /> : <div className="w-4 h-4 rounded-full border border-zinc-300" />}
                </div>
              </button>
              {isExpanded && (
                <div className="p-4 pt-2 border-t border-zinc-100 bg-zinc-50/50">
                  {scorecard.auditNotes ? (
                    <div className="mt-2">
                      <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Evening Audit Notes</h4>
                      <p className="text-sm text-zinc-700 italic border-l-2 border-accent pl-3 py-1 leading-relaxed">{scorecard.auditNotes}</p>
                    </div>
                  ) : (
                    <div className="mt-2 text-sm text-zinc-400 italic">No audit notes recorded for this day.</div>
                  )}
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}
