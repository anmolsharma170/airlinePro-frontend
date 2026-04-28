import { useBooking } from '../context/BookingContext';

export default function SeatMap() {
  const {
    goToScreen,
    currentCabin, setCurrentCabin,
    cabinConfigs,
    occupiedSeats,
    selectedSeats, setSelectedSeats,
    selectedFlight,
    flightPrice, seatFee, taxes, total
  } = useBooking();

  const toggleSeat = (id) => {
    if (occupiedSeats.includes(id)) return;
    if (selectedSeats.includes(id)) {
      setSelectedSeats(selectedSeats.filter(s => s !== id));
    } else {
      setSelectedSeats([id]); // Only 1 passenger for this flow
    }
  };

  return (
    <div id="screen-seats" className="screen active w-full min-h-screen">
      <div className="pt-6 px-8 max-w-[1100px] mx-auto">
        <button className="back-btn mt-6 inline-flex items-center text-[var(--accent)] font-['Syncopate'] text-xs tracking-widest hover:text-[var(--text)]" onClick={() => goToScreen('results')}>
          <span className="material-symbols-outlined text-base mr-2">arrow_back</span>
          BACK TO RESULTS
        </button>
      </div>

      <div className="seat-layout px-8 pb-8 max-w-[1100px] mx-auto flex flex-col lg:flex-row gap-12 mt-8">
        {/* Left Side: Layout */}
        <div className="flex-1 bg-[var(--surface2)]/80 backdrop-blur-md rounded-xl p-8 border border-[var(--border2)]">
          <div className="seat-map-container">
            <div className="cabin-header mb-12 flex justify-between items-center pb-4 border-b border-[var(--border)]">
              <span className="cabin-label text-xs uppercase tracking-[0.2em] font-['Syncopate'] font-bold">SELECT YOUR SEAT</span>
              <div className="cabin-class-tabs flex gap-4">
                {['economy', 'business', 'first'].map(cabin => (
                  <button 
                    key={cabin}
                    className={`cabin-tab pb-2 text-xs font-['Syncopate'] uppercase tracking-wide border-b-2 transition-colors ${currentCabin === cabin ? 'text-[var(--text)] border-[var(--accent)]' : 'text-[var(--muted2)] border-transparent hover:text-[var(--text)]'}`}
                    onClick={() => setCurrentCabin(cabin)}
                  >
                    {cabin}
                  </button>
                ))}
              </div>
            </div>

            <div className="plane-visual relative">
              <div className="plane-nose absolute -top-24 left-1/2 -translate-x-1/2 w-48 h-48 border border-[var(--border)] rounded-full clip-path-polygon-[0_50%,_100%_50%,_100%_100%,_0_100%] border-t-0 shadow-[0_-20px_50px_rgba(0,255,255,0.05)]"></div>
              
              <div className="cabin-zone relative bg-[var(--surface3)] px-6 py-12 rounded-3xl mx-auto shadow-inner border border-[var(--border)]/50" style={{maxWidth: currentCabin === 'first' ? '300px' : currentCabin === 'business' ? '380px' : '420px'}}>
                <div className={`zone-label absolute top-4 left-1/2 -translate-x-1/2 font-['Syncopate'] text-[10px] tracking-[0.3em] font-bold text-[var(--accent)] bg-black px-4 py-1 rounded-full border border-[var(--accent)]/30 ${currentCabin}`}>{cabinConfigs[currentCabin].label}</div>
                
                <div className="flex justify-center gap-2 mb-6 mt-8 pl-8">
                  {cabinConfigs[currentCabin].cols.map((c, i) => (
                    c === '' 
                      ? <div key={`gap-${i}`} className="w-8"></div> 
                      : <div key={`col-${i}`} className="w-10 text-center font-mono text-xs text-[var(--muted)]">{c}</div>
                  ))}
                </div>

                <div className="space-y-3">
                  {cabinConfigs[currentCabin].rows.map(row => (
                    <div key={row} className="seat-row flex items-center justify-center relative">
                      <span className="row-num absolute left-0 w-8 text-right font-mono text-xs text-[var(--muted2)]">{row}</span>
                      <div className="seat-group flex gap-2 pl-8">
                        {cabinConfigs[currentCabin].cols.map((col, i) => {
                          if (col === '') return <div key={i} className="aisle-gap w-8 flex items-center justify-center"><div className="w-px h-full bg-[var(--border2)]"></div></div>;
                          const id = `${row}${col}`;
                          const isOcc = occupiedSeats.includes(id);
                          const isSel = selectedSeats.includes(id);
                          const isExit = (row === 15 || row === 25);
                          return (
                            <div 
                              key={id} 
                              className={`seat relative w-10 h-12 rounded-t-lg rounded-b flex items-center justify-center text-[10px] font-mono cursor-pointer transition-all border shadow-[inset_0_-4px_0_rgba(255,255,255,0.1)]
                                ${isOcc ? 'occupied bg-[var(--surface3)] border-[var(--border)] text-[var(--muted2)] opacity-40 cursor-not-allowed' : ''} 
                                ${isSel ? 'selected bg-[var(--accent)] border-[var(--accent)] text-black font-bold shadow-[0_0_15px_rgba(0,255,255,0.4)]' : ''} 
                                ${!isOcc && !isSel ? (currentCabin === 'first' ? 'bg-[#2a2a35] border-[var(--border)] text-[var(--text)] hover:border-[var(--accent)] overflow-hidden w-12 h-16' : currentCabin === 'business' ? 'bg-[#252530] border-[var(--border)] text-[var(--text)] hover:border-[var(--accent)] w-11 h-14' : 'bg-[var(--surface)] border-[var(--border2)] text-[var(--text)] hover:border-[var(--accent)]') : ''}
                                ${isExit && !isOcc ? 'exit ring-1 ring-orange-500/50' : ''}`}
                              onClick={() => toggleSeat(id)} 
                              title={id}
                            >
                              {id}
                              {currentCabin === 'first' && !isOcc && !isSel && <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface)]/80 to-transparent"></div>}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="seat-legend flex justify-center gap-8 mt-12 bg-black/50 p-4 rounded-lg border border-[var(--border)]">
              <div className="legend-item flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-[var(--text)]"><div className="legend-seat w-4 h-4 rounded bg-[var(--surface2)] border border-[var(--border2)]"></div>Available</div>
              <div className="legend-item flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-[var(--text)]"><div className="legend-seat w-4 h-4 rounded bg-[var(--accent)] border border-[var(--accent)] blur-[1px]"></div>Selected</div>
              <div className="legend-item flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-[var(--text)]"><div className="legend-seat w-4 h-4 rounded bg-[var(--surface3)] border border-[var(--border)] opacity-40"></div>Occupied</div>
            </div>
          </div>
        </div>

        {/* Right Side: Summary */}
        <div className="booking-summary w-full lg:w-[350px] shrink-0 sticky top-8">
          <div className="bg-[var(--surface2)]/80 backdrop-blur-md border border-[var(--border)] p-6 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="summary-title text-[10px] font-['Syncopate'] uppercase tracking-[0.3em] font-bold pb-4 border-b border-[var(--border)] mb-6 text-[var(--muted)]">BOOKING SUMMARY</div>
            
            <div className="summary-flight mb-8">
              <div className="sum-route flex items-center justify-between font-['Syncopate'] text-3xl font-bold tracking-widest text-[var(--text)] mb-4">
                <span className="sum-city">JFK</span>
                <span className="sum-arrow material-symbols-outlined text-xl text-[var(--accent)]">flight_takeoff</span>
                <span className="sum-city">LHR</span>
              </div>
              <div className="sum-details font-mono text-xs text-[var(--muted2)] leading-relaxed bg-[var(--surface3)] p-4 rounded border border-[var(--border2)] shadow-inner">
                <div className="text-[var(--text)] font-semibold mb-2">V-SONIC {selectedFlight?.id}</div>
                Depart: {selectedFlight?.depart} &rarr; Arrive: {selectedFlight?.arrive}<br/>
                Duration: {selectedFlight?.duration}
              </div>
            </div>

            <div className="summary-seats mb-8">
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--muted)] mb-3">Selected Seats</div>
              <div className="selected-seat-list">
                {selectedSeats.length === 0 ? 
                  <span className="no-seat font-mono text-xs italic text-[var(--muted2)] block p-3 bg-black/30 border border-dashed border-[var(--border2)] rounded">No seat selected</span> : 
                  (
                    selectedSeats.map(s => (
                      <div key={s} className="seat-item flex justify-between items-center text-sm font-mono p-3 bg-[var(--accent)]/10 border border-[var(--accent)]/30 rounded mb-2 shadow-[inset_0_0_10px_rgba(0,255,255,0.05)]">
                        <span className="text-[var(--text)]">{currentCabin.charAt(0).toUpperCase() + currentCabin.slice(1)}</span>
                        <span className="seat-tag font-bold text-[var(--accent)] tracking-widest">{s}</span>
                      </div>
                    ))
                  )
                }
              </div>
            </div>

            <div className="summary-pricing space-y-4 border-t border-[var(--border)] pt-6">
              <div className="price-row flex justify-between font-mono text-sm text-[var(--muted2)]"><span>Base Fare</span><span className="text-[var(--text)]">${flightPrice.toLocaleString()}</span></div>
              <div className="price-row flex justify-between font-mono text-sm text-[var(--muted2)]"><span>Seat Fee</span><span className="text-[var(--text)]">{seatFee ? '+$' + seatFee : '—'}</span></div>
              <div className="price-row flex justify-between font-mono text-sm text-[var(--muted2)]"><span>Taxes & Fees</span><span className="text-[var(--text)]">${taxes}</span></div>
              <div className="price-row total flex justify-between font-mono text-lg text-[var(--text)] pt-4 mt-2 border-t border-dashed border-[var(--border2)]"><span>Total</span><span className="price-amount text-[var(--accent)] font-bold text-xl">${total.toLocaleString()}</span></div>
            </div>

            <button className="book-btn w-full mt-8 bg-[var(--accent)] text-black font-['Syncopate'] text-sm tracking-widest font-bold py-4 hover:shadow-[0_0_20px_rgba(0,255,255,0.6)] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none transition-all" disabled={selectedSeats.length === 0} onClick={() => goToScreen('extras')}>
              CONTINUE &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}