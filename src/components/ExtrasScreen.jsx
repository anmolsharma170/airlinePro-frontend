import { useBooking } from '../context/BookingContext';

export default function ExtrasScreen() {
  const { goToScreen, extras, toggleExtra, extrasCost } = useBooking();

  return (
    <div className="screen active bg-[var(--surface)] text-[var(--text)] w-full block min-h-screen">
      <button 
        className="back-btn mt-6 ml-8 inline-flex items-center text-[var(--accent)] font-['Syncopate'] text-xs tracking-widest hover:text-[var(--text)]" 
        onClick={() => goToScreen('seats')}
      >
        <span className="material-symbols-outlined text-base mr-2">arrow_back</span>
        BACK TO SEATS
      </button>

      <div className="max-w-[800px] mx-auto px-8 mt-6 pb-20">
        <h2 className="text-xl font-['Syncopate'] tracking-[0.25em] text-[var(--text)] uppercase border-b border-[var(--border)] pb-4 mb-8">
          Enhance Your Flight
        </h2>

        <div className="grid gap-6">
          {/* Sonic-WiFi */}
          <div className="bg-[var(--surface2)] border border-[var(--border)] p-6 rounded-lg flex items-center justify-between transition-colors hover:border-[var(--accent)] backdrop-blur-sm bg-opacity-80">
            <div>
              <h3 className="font-['Syncopate'] text-sm tracking-wider text-[var(--accent)] mb-2">SONIC-WIFI</h3>
              <p className="text-[var(--muted2)] text-sm max-w-md">Stay connected at Mach 2.4 with satellite-backed uninterrupted internet access.</p>
            </div>
            <div className="flex items-center gap-6">
              <span className="font-mono text-lg font-bold text-[var(--text)]">+$50</span>
              <button 
                onClick={() => toggleExtra('wifi')}
                className={`px-6 py-2 rounded-sm font-['Syncopate'] text-xs tracking-wider transition-colors ${extras.wifi ? 'bg-[var(--accent)] text-black' : 'bg-transparent border border-[var(--border2)] text-[var(--text)]'}`}
              >
                {extras.wifi ? 'ADDED' : 'ADD'}
              </button>
            </div>
          </div>

          {/* Priority Mach-Boarding */}
          <div className="bg-[var(--surface2)] border border-[var(--border)] p-6 rounded-lg flex items-center justify-between transition-colors hover:border-[var(--accent)] backdrop-blur-sm bg-opacity-80">
            <div>
              <h3 className="font-['Syncopate'] text-sm tracking-wider text-[var(--accent)] mb-2">PRIORITY MACH-BOARDING</h3>
              <p className="text-[var(--muted2)] text-sm max-w-md">Skip the queue. Includes priority baggage handling and early lounge access.</p>
            </div>
            <div className="flex items-center gap-6">
              <span className="font-mono text-lg font-bold text-[var(--text)]">+$75</span>
              <button 
                onClick={() => toggleExtra('priority')}
                className={`px-6 py-2 rounded-sm font-['Syncopate'] text-xs tracking-wider transition-colors ${extras.priority ? 'bg-[var(--accent)] text-black' : 'bg-transparent border border-[var(--border2)] text-[var(--text)]'}`}
              >
                {extras.priority ? 'ADDED' : 'ADD'}
              </button>
            </div>
          </div>

          {/* Carbon Offset */}
          <div className="bg-[var(--surface2)] border border-[var(--border)] p-6 rounded-lg flex items-center justify-between transition-colors hover:border-[var(--accent)] backdrop-blur-sm bg-opacity-80">
            <div>
              <h3 className="font-['Syncopate'] text-sm tracking-wider text-[var(--accent)] mb-2">CARBON OFFSET</h3>
              <p className="text-[var(--muted2)] text-sm max-w-md">Invest in next-gen atmospheric scrubbers to make your supersonic journey 100% carbon neutral.</p>
            </div>
            <div className="flex items-center gap-6">
              <span className="font-mono text-lg font-bold text-[var(--text)]">+$20</span>
              <button 
                onClick={() => toggleExtra('carbon')}
                className={`px-6 py-2 rounded-sm font-['Syncopate'] text-xs tracking-wider transition-colors ${extras.carbon ? 'bg-[#50fa7b] text-black' : 'bg-transparent border border-[var(--border2)] text-[var(--text)]'}`}
              >
                {extras.carbon ? 'ADDED' : 'ADD'}
              </button>
            </div>
          </div>
        </div>

        {/* Floating action bar */}
        <div className="mt-12 flex items-center justify-between border-t border-[var(--border)] pt-8">
          <div>
            <div className="font-mono text-xs text-[var(--muted)] tracking-widest uppercase mb-1">Extras Total</div>
            <div className="font-mono text-2xl">${extrasCost}</div>
          </div>
          <button 
            className="book-btn w-auto px-10" 
            onClick={() => goToScreen('passenger')}
          >
            CONTINUE &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}