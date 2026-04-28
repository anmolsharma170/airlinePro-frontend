import { useState } from 'react';
import { useBooking } from '../context/BookingContext';

export default function PassengerForm() {
  const { goToScreen, firstName, setFirstName, lastName, setLastName } = useBooking();
  const [passport, setPassport] = useState('');
  const [emergency, setEmergency] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // HTML5 native validation is handled by the form's onSubmit event and `required` attributes
    // If this runs, the browser validation passed.
    goToScreen('confirm');
  };

  return (
    <div id="screen-passenger" className="screen active bg-[var(--surface)] min-h-screen text-[var(--text)]">
      <div className="pt-6 px-8 max-w-[800px] mx-auto relative">
        <button 
          type="button"
          className="back-btn mt-6 mb-12 inline-flex items-center text-[var(--accent)] font-['Syncopate'] text-xs tracking-widest hover:text-[var(--text)] transition-colors" 
          onClick={() => goToScreen('extras')}
        >
          <span className="material-symbols-outlined text-base mr-2">arrow_back</span>
          BACK TO EXTRAS
        </button>

        <div className="passenger-section bg-[var(--surface2)] border border-[var(--border)] p-10 backdrop-blur-md rounded-xl shadow-2xl relative overflow-hidden group">
          
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>

          <h2 className="passenger-section-title font-['Syncopate'] text-xs tracking-[0.3em] font-bold text-[var(--muted)] border-b border-[var(--border)] pb-4 mb-8">
            PASSENGER DETAILS
          </h2>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="form-grid grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="input-field flex flex-col gap-2 relative">
                <label className="font-mono text-xs uppercase tracking-widest text-[var(--muted2)] bg-[var(--surface2)] px-2 absolute -top-2 left-3 z-10">First Name</label>
                <input 
                  type="text" 
                  required
                  className="bg-transparent border border-[var(--border2)] text-[var(--text)] p-4 pt-5 rounded outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all font-mono text-sm"
                  placeholder="John" 
                  value={firstName} 
                  onChange={e => setFirstName(e.target.value)} 
                />
              </div>
              <div className="input-field flex flex-col gap-2 relative">
                <label className="font-mono text-xs uppercase tracking-widest text-[var(--muted2)] bg-[var(--surface2)] px-2 absolute -top-2 left-3 z-10">Last Name</label>
                <input 
                  type="text" 
                  required
                  className="bg-transparent border border-[var(--border2)] text-[var(--text)] p-4 pt-5 rounded outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all font-mono text-sm"
                  placeholder="Doe" 
                  value={lastName} 
                  onChange={e => setLastName(e.target.value)} 
                />
              </div>
            </div>

            <div className="form-grid grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="input-field flex flex-col gap-2 relative">
                <label className="font-mono text-xs uppercase tracking-widest text-[var(--muted2)] bg-[var(--surface2)] px-2 absolute -top-2 left-3 z-10">Passport No.</label>
                <input 
                  type="text" 
                  required
                  pattern="[a-zA-Z0-9]{6,15}"
                  title="Enter a valid 6-15 character passport number"
                  className="bg-transparent border border-[var(--border2)] text-[var(--text)] p-4 pt-5 rounded outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all font-mono text-sm uppercase"
                  placeholder="A12345678" 
                  value={passport} 
                  onChange={e => setPassport(e.target.value.toUpperCase())} 
                />
              </div>
              <div className="input-field flex flex-col gap-2 relative">
                <label className="font-mono text-xs uppercase tracking-widest text-[var(--muted2)] bg-[var(--surface2)] px-2 absolute -top-2 left-3 z-10">Emergency Contact</label>
                <input 
                  type="tel" 
                  required
                  className="bg-transparent border border-[var(--border2)] text-[var(--text)] p-4 pt-5 rounded outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all font-mono text-sm"
                  placeholder="+1 (555) 000-0000" 
                  value={emergency} 
                  onChange={e => setEmergency(e.target.value)} 
                />
              </div>
            </div>

            <div className="pt-8 border-t border-[var(--border)] mt-8 flex justify-end">
              <button 
                type="submit"
                className="continue-btn bg-[var(--accent)] text-black w-full md:w-auto px-12 py-4 font-['Syncopate'] text-sm tracking-widest font-bold hover:shadow-[0_0_20px_rgba(0,255,255,0.6)] transition-all rounded-sm"
              >
                COMPLETE BOOKING &rarr;
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
}