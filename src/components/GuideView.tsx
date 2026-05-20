export function GuideView() {
  return (
    <div className="flex flex-col gap-6 pb-24">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-200">
        <h1 className="text-2xl font-bold text-zinc-900 mb-6 font-serif tracking-tight">How to Use StoicOS</h1>
        
        <p className="text-zinc-600 leading-relaxed mb-6">
          This application is designed to help you build resilient character habits. It is not about checking boxes; it is about continuous psychological conditioning.
        </p>

        <div className="flex flex-col gap-8">
          <section>
            <h2 className="text-lg font-bold text-zinc-800 mb-2 flex items-center gap-2">
              <span className="text-xl">1.</span> The Morning Huddle
            </h2>
            <p className="text-zinc-600 leading-relaxed pl-7">
              Start your day by setting your intention and anticipating friction. Accept that people will be difficult and things will go wrong, but your character remains in your control.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-zinc-800 mb-2 flex items-center gap-2">
              <span className="text-xl">2.</span> Situational Logging
            </h2>
            <p className="text-zinc-600 leading-relaxed pl-7">
              Throughout the day, when you face adversity or catch yourself practicing a Stoic concept (like Voluntary Discomfort or Frame Shifting), log it in the Situational Toolkit.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-zinc-800 mb-2 flex items-center gap-2">
              <span className="text-xl">3.</span> The Evening Audit
            </h2>
            <p className="text-zinc-600 leading-relaxed pl-7">
              End your day by reviewing your actions without judgment. Ask yourself: What did I do wrong? What did I do right? How can I improve tomorrow?
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
