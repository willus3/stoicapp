import { useState } from 'react';
import { ScorecardView } from './components/ScorecardView';
import { QuickReferenceView } from './components/QuickReferenceView';
import { GuideView } from './components/GuideView';
import { HistoryView } from './components/HistoryView';
import { LayoutList, BookOpen, Compass, BarChart2 } from 'lucide-react';

function App() {
  const [activeView, setActiveView] = useState<'scorecard' | 'history' | 'guide' | 'reference'>('scorecard');

  return (
    <div className="max-w-md mx-auto min-h-screen relative bg-zinc-50 selection:bg-accent/20">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-zinc-50/80 backdrop-blur-md border-b border-zinc-200 px-4 py-4 mb-6">
        <h1 className="text-xl font-black text-zinc-900 tracking-tight">
          STOIC<span className="text-accent">OS</span>
        </h1>
      </header>

      {/* Main Content */}
      <main className="px-4">
        {activeView === 'scorecard' && <ScorecardView />}
        {activeView === 'history' && <HistoryView />}
        {activeView === 'guide' && <GuideView />}
        {activeView === 'reference' && <QuickReferenceView />}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 w-full max-w-md mx-auto bg-white border-t border-zinc-200 pb-[env(safe-area-inset-bottom)] z-20">
        <div className="flex">
          <button
            onClick={() => setActiveView('scorecard')}
            className={`flex-1 flex flex-col items-center justify-center py-3 min-h-[60px] gap-1 transition-colors ${
              activeView === 'scorecard' ? 'text-accent' : 'text-zinc-400 hover:text-zinc-600'
            }`}
          >
            <LayoutList size={20} />
            <span className="text-[10px] uppercase font-bold tracking-wider mt-0.5">Today</span>
          </button>

          <button
            onClick={() => setActiveView('history')}
            className={`flex-1 flex flex-col items-center justify-center py-3 min-h-[60px] gap-1 transition-colors ${
              activeView === 'history' ? 'text-accent' : 'text-zinc-400 hover:text-zinc-600'
            }`}
          >
            <BarChart2 size={20} />
            <span className="text-[10px] uppercase font-bold tracking-wider mt-0.5">History</span>
          </button>

          <button
            onClick={() => setActiveView('guide')}
            className={`flex-1 flex flex-col items-center justify-center py-3 min-h-[60px] gap-1 transition-colors ${
              activeView === 'guide' ? 'text-accent' : 'text-zinc-400 hover:text-zinc-600'
            }`}
          >
            <Compass size={20} />
            <span className="text-[10px] uppercase font-bold tracking-wider mt-0.5">Guide</span>
          </button>
          
          <button
            onClick={() => setActiveView('reference')}
            className={`flex-1 flex flex-col items-center justify-center py-3 min-h-[60px] gap-1 transition-colors ${
              activeView === 'reference' ? 'text-accent' : 'text-zinc-400 hover:text-zinc-600'
            }`}
          >
            <BookOpen size={20} />
            <span className="text-[10px] uppercase font-bold tracking-wider mt-0.5">Library</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

export default App;
