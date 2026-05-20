import { useState, type ReactNode } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

function Accordion({ title, children }: { title: string, children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border border-zinc-200 rounded-xl overflow-hidden mb-3 bg-white shadow-sm">
      <button 
        className="w-full flex justify-between items-center p-4 text-left font-bold text-zinc-800 focus:outline-none focus:bg-zinc-50 min-h-[44px]"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{title}</span>
        {isOpen ? <ChevronUp size={20} className="text-zinc-500" /> : <ChevronDown size={20} className="text-zinc-500" />}
      </button>
      {isOpen && (
        <div className="p-4 pt-0 text-zinc-600 bg-white">
          {children}
        </div>
      )}
    </div>
  );
}

export function QuickReferenceView() {
  return (
    <div className="flex flex-col gap-2 pb-24">
      <h1 className="text-2xl font-bold text-zinc-900 mb-4 font-serif tracking-tight px-2">Library</h1>
      
      <Accordion title="The Four Cardinal Virtues">
        <ul className="flex flex-col gap-4">
          <li><strong>Wisdom (Prudence):</strong> Knowing what is good, what is bad, and what is indifferent.</li>
          <li><strong>Courage (Fortitude):</strong> Standing firm in the face of fear or desire. Doing the right thing even when it's hard.</li>
          <li><strong>Justice:</strong> Treating others with fairness and benevolence. We are all citizens of the world.</li>
          <li><strong>Temperance (Self-Discipline):</strong> Doing the right thing in the right amount. Avoiding excess.</li>
        </ul>
      </Accordion>

      <Accordion title="Core Principles">
        <ul className="flex flex-col gap-4">
          <li><strong>Tranquility (Apatheia):</strong> The absence of negative emotions and the presence of joy. Not an unfeeling state, but an even keel.</li>
          <li><strong>Dichotomy of Control:</strong> Separating what is up to us (our character and choices) from what is not (reputation, wealth, weather).</li>
          <li><strong>Amor Fati:</strong> Loving your fate. Embracing everything that happens because it is necessary.</li>
          <li><strong>Sympatheia:</strong> The interconnectedness of all things. Harming others harms yourself.</li>
        </ul>
      </Accordion>

      <Accordion title="Practical Exercises (Toolkit)">
        <ul className="flex flex-col gap-4">
          <li><strong>Negative Visualization (Premeditatio Malorum):</strong> Rehearsing worst-case scenarios to diminish fear and increase gratitude for what you have.</li>
          <li><strong>Memento Mori:</strong> Meditating on your mortality to prioritize what truly matters and avoid wasting time.</li>
          <li><strong>The View from Above:</strong> Taking a cosmic perspective to shrink your earthly problems and anxieties.</li>
          <li><strong>Voluntary Discomfort:</strong> Willingly exposing yourself to hardship (e.g., cold showers, fasting) to build resilience and appreciate comfort.</li>
        </ul>
      </Accordion>

      <Accordion title="Key Stoic Figures">
        <ul className="flex flex-col gap-4">
          <li><strong>Marcus Aurelius:</strong> The Roman Emperor whose private journal (Meditations) became a cornerstone of Stoic thought. Focused on duty and avoiding distractions.</li>
          <li><strong>Epictetus:</strong> A former slave who became a prominent teacher. Emphasized radical acceptance and the dichotomy of control.</li>
          <li><strong>Seneca:</strong> A statesman and playwright. Wrote extensively on the shortness of life, anger, and the practical application of philosophy.</li>
        </ul>
      </Accordion>
    </div>
  );
}
