import React, { useState } from 'react';
import './App.css';

const flightsData = [
  {id:'VS001',airline:'VS',name:'V-SONIC',depart:'08:45',arrive:'12:15',duration:'3h 30m',stops:'Direct',price:1299,flightClass:'Economy',mach:'2.4',features:['Wi-Fi','Power','Meal']},
  {id:'AX202',airline:'AX',name:'AeroX',depart:'10:20',arrive:'14:05',duration:'3h 45m',stops:'Direct',price:989,flightClass:'Economy',mach:'2.1',features:['Wi-Fi','Power']},
  {id:'VS011',airline:'VS',name:'V-SONIC',depart:'14:30',arrive:'18:00',duration:'3h 30m',stops:'Direct',price:2799,flightClass:'Business',mach:'2.4',features:['Wi-Fi','Flat Bed','Champagne','Lounge']},
  {id:'CA301',airline:'CA',name:'Concord Air',depart:'06:15',arrive:'13:50',duration:'7h 35m',stops:'1 Stop · FRA',price:742,flightClass:'Economy',mach:'0.85',features:['Wi-Fi']},
 {id:'VJ408',airline:'VJ',name:'VeloJet',depart:'22:00',arrive:'09:30+1',duration:'11h 30m',stops:'1 Stop · AMS',price:618,flightClass:'Economy',mach:'0.82',features:[]},
  {id:'VS021',airline:'VS',name:'V-SONIC',depart:'20:15',arrive:'23:45',duration:'3h 30m',stops:'Direct',price:4899,flightClass:'First',mach:'2.4',features:['Private Suite','Butler','Michelin Dining','Spa']},
];

const occupiedSeats = [
  '2A','2C','3B','4A','4D','4F','5C','6B','6E','7A','7F',
  '10B','10C','11A','11E','12D','13B','13C','13F','14A','15D',
  '20A','20B','21C','21F','22A','22D','23E','24B','25A',
  '30C','31B','31D','32A','33E'
];

const cabinConfigs = {
  economy: {rows:Array.from({length:25},(_,i)=>i+12), cols:['A','B','C','','D','E','F'], label:'ECONOMY', start:12},
  business: {rows:Array.from({length:8},(_,i)=>i+4), cols:['A','B','','C','D'], label:'BUSINESS', start:4},
  first: {rows:[1,2,3], cols:['A','','B'], label:'FIRST CLASS', start:1}
};

function App() {
  const [currentScreen, setCurrentScreen] = useState('search');
  const [selectedFlightId, setSelectedFlightId] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [currentCabin, setCurrentCabin] = useState('economy');
  const [origin, setOrigin] = useState('New York');
  const [destination, setDestination] = useState('London');
  const [tripType, setTripType] = useState('oneway');
  const [firstName, setFirstName] = useState('John');
  const [lastName, setLastName] = useState('Doe');

  const selectedFlight = flightsData.find(f => f.id === selectedFlightId);
  const flightPrice = selectedFlight ? selectedFlight.price : 0;
  const seatFee = selectedSeats.length ? (currentCabin === 'first' ? 199 : currentCabin === 'business' ? 89 : 0) : 0;
  const taxes = 187;
  const total = flightPrice + seatFee + taxes;

  const goToScreen = (screen) => {
    setCurrentScreen(screen);
    window.scrollTo(0, 0);
  };

  const swapCities = () => {
    setOrigin(destination);
    setDestination(origin);
  };

  const toggleSeat = (id) => {
    if (occupiedSeats.includes(id)) return;
    if (selectedSeats.includes(id)) {
      setSelectedSeats(selectedSeats.filter(s => s !== id));
    } else {
      setSelectedSeats([id]); // Only 1 passenger for this flow
    }
  };

  return (
    <>
      <header>
        <a href="#!" className="logo" onClick={(e) => { e.preventDefault(); goToScreen('search'); }}>
          <div className="logo-icon"></div>
          <span className="logo-text">V<span>-</span>SONIC</span>
        </a>
        <nav>
          <a href="#!" onClick={(e) => { e.preventDefault(); goToScreen('search'); }} className={currentScreen === 'search' ? 'active' : ''}>Search</a>
          <a href="#!" className="nav-disabled" style={{pointerEvents: 'none'}}>Manage Booking</a>
          <a href="#!" className="nav-disabled" style={{pointerEvents: 'none'}}>Fleet</a>
        </nav>
        <div className="nav-status"><div className="status-dot"></div>SYSTEMS NOMINAL</div>
      </header>

      {currentScreen !== 'search' && (
        <div className="booking-progress" id="progress-bar">
          {['results', 'seats', 'passenger', 'confirm'].map((step, idx) => {
            const stepNames = ['Flights', 'Seats', 'Passenger', 'Confirm'];
            const currentIndex = ['results', 'seats', 'passenger', 'confirm'].indexOf(currentScreen);
            let cls = 'progress-step';
            if (idx < currentIndex) cls += ' done';
            else if (idx === currentIndex) cls += ' active';
            
            return (
              <React.Fragment key={step}>
                <div className={cls} onClick={() => idx <= currentIndex ? goToScreen(step) : null}>
                  <div className="step-num">{idx + 1}</div>
                  <span className="step-label">{stepNames[idx]}</span>
                </div>
                {idx < 3 && <div className="progress-line"></div>}
              </React.Fragment>
            );
          })}
        </div>
      )}

      <main>
        {currentScreen === 'search' && (
          <div id="screen-search" className="screen active">
            <section id="screen-search-inner">
              <div className="hero-bg">
                <div className="hero-grid"></div>
                <div className="hero-plane">&#x2708;</div>
              </div>
              <div className="hero-content">
                <div className="hero-tag">Next-Gen Supersonic Travel</div>
                <h1 className="hero-title">FLY<em>BEYOND</em>LIMITS</h1>
                <p className="hero-sub">Experience Mach 2.4 travel with V-SONIC. Book your supersonic flight in under 60 seconds.</p>

                <div className="search-card">
                  <div className="search-tabs">
                    <button className={`search-tab ${tripType==='oneway'?'active':''}`} onClick={() => setTripType('oneway')}>One Way</button>
                    <button className={`search-tab ${tripType==='return'?'active':''}`} onClick={() => setTripType('return')}>Return</button>
                    <button className={`search-tab ${tripType==='multi'?'active':''}`} onClick={() => setTripType('multi')}>Multi-City</button>
                  </div>
                  <div className="search-form">
                    <div className="form-field">
                      <label>Departure</label>
                      <input type="text" placeholder="New York" value={origin} onChange={e => setOrigin(e.target.value)} />
                      <div className="field-sub">JFK - John F. Kennedy</div>
                    </div>
                    <div className="swap-btn">
                      <div className="swap-icon" onClick={swapCities}>
                        <span className="material-symbols-outlined" style={{fontSize: 18}}>sync_alt</span>
                      </div>
                    </div>
                    <div className="form-field">
                      <label>Destination</label>
                      <input type="text" placeholder="London" value={destination} onChange={e => setDestination(e.target.value)} />
                      <div className="field-sub">LHR - Heathrow</div>
                    </div>
                    <div className="form-field">
                      <label>Depart</label>
                      <input type="date" defaultValue="2025-06-15" style={{fontSize: 18}} />
                    </div>
                    <button className="search-btn" onClick={() => goToScreen('results')}>
                      <span className="material-symbols-outlined" style={{fontSize: 18, display: 'block', margin: '0 auto 4px'}}>search</span>
                      SEARCH
                    </button>
                  </div>
                  <div className="filter-row">
                    <label className="filter-chip"><input type="checkbox" /> DIRECT ONLY</label>
                    <label className="filter-chip"><input type="checkbox" defaultChecked /> SUPERSONIC</label>
                    <label className="filter-chip"><input type="checkbox" /> FLEXIBLE DATES</label>
                    <label className="filter-chip"><input type="checkbox" /> CARBON OFFSET</label>
                    <div style={{marginLeft: 'auto', display: 'flex', gap: '1rem', alignItems: 'center'}}>
                      <div className="form-field" style={{border: 'none', padding: 0}}>
                        <label style={{fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--muted)', display: 'block', marginBottom: 4}}>Passengers</label>
                        <select style={{background: 'transparent', border: 'none', outline: 'none', color: 'var(--text)', fontFamily: 'var(--body)', fontSize: 16, cursor: 'pointer'}}>
                          <option>1 Adult</option>
                          <option>2 Adults</option>
                          <option>3 Adults</option>
                        </select>
                      </div>
                      <div className="form-field" style={{border: 'none', padding: 0}}>
                        <label style={{fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--muted)', display: 'block', marginBottom: 4}}>Class</label>
                        <select style={{background: 'transparent', border: 'none', outline: 'none', color: 'var(--text)', fontFamily: 'var(--body)', fontSize: 16, cursor: 'pointer'}}>
                          <option>Economy</option>
                          <option>Business</option>
                          <option>First</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className="stats-row">
                    <div className="stat"><div className="stat-num">147</div><div className="stat-label">Routes</div></div>
                    <div className="stat"><div className="stat-num">2.4</div><div className="stat-label">Avg Mach</div></div>
                    <div className="stat"><div className="stat-num">3.5H</div><div className="stat-label">NYC &#x2192; LHR</div></div>
                    <div className="stat"><div className="stat-num">98.2%</div><div className="stat-label">On Time</div></div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {currentScreen === 'results' && (
          <div id="screen-results" className="screen active">
            <div style={{padding: '1.5rem 2rem 0', maxWidth: 1100, margin: '0 auto'}}>
              <button className="back-btn" onClick={() => goToScreen('search')}>
                <span className="material-symbols-outlined" style={{fontSize: 16}}>arrow_back</span>MODIFY SEARCH
              </button>
              <div className="results-header">
                <div>
                  <div className="route-display">
                    <span className="route-city">JFK</span>
                    <span className="route-arrow">&#x2192;</span>
                    <span className="route-city">LHR</span>
                  </div>
                  <div className="route-meta">MON 15 JUN &middot; 1 PASSENGER &middot; ECONOMY &middot; 6 RESULTS</div>
                </div>
                <div className="results-filters">
                  <button className="filter-pill active">Best Match</button>
                  <button className="filter-pill">Cheapest</button>
                  <button className="filter-pill">Fastest</button>
                  <button className="filter-pill">Earliest</button>
                </div>
              </div>
            </div>

            <div className="results-grid" style={{padding: '0 2rem 2rem', maxWidth: 1100, margin: '0 auto'}}>
              <aside className="sidebar">
                <div className="sidebar-card">
                  <div className="sidebar-title">Price Range</div>
                  <div className="price-range">
                    <input type="range" min="500" max="5000" defaultValue="3000" />
                    <div className="price-labels"><span>$500</span><span>Up to $3,000</span></div>
                  </div>
                </div>
                <div className="sidebar-card">
                  <div className="sidebar-title">Stops</div>
                  <div className="airline-list">
                    <label className="airline-item"><input type="checkbox" defaultChecked/> Direct only</label>
                    <label className="airline-item"><input type="checkbox" defaultChecked/> 1 Stop</label>
                  </div>
                </div>
              </aside>

              <div className="flights-list">
                {flightsData.map(f => (
                  <div key={f.id} className={`flight-card ${selectedFlightId===f.id?'selected':''}`} onClick={() => setSelectedFlightId(f.id)}>
                    <div className="flight-card-inner">
                      <div className="airline-badge">
                        <span className="airline-code">{f.airline}</span>
                        <span style={{fontFamily: 'var(--mono)', fontSize: 8, color: 'var(--muted)'}}>{f.id}</span>
                      </div>
                      <div className="flight-route">
                        <div className="flight-time">
                          <div className="flight-time-val">{f.depart}</div>
                          <div className="flight-time-airport">JFK</div>
                        </div>
                        <div className="flight-duration">
                          <div className="duration-val" style={{marginBottom: 4}}>{f.mach !== '-' ? `MACH ${f.mach}` : `mach ${f.mach}`}</div>
                          <div className="duration-line"></div>
                          <div className="duration-val">{f.duration}</div>
                          <div className={`flight-stops ${f.stops==='Direct'?'stop-direct':'stop-layover'}`}>{f.stops}</div>
                        </div>
                        <div className="flight-time">
                          <div className="flight-time-val">{f.arrive}</div>
                          <div className="flight-time-airport">LHR</div>
                        </div>
                      </div>
                      <div className="flight-meta">
                        <div className={`flight-class-badge ${f.flightClass==='Business'?'business':f.flightClass==='First'?'first':''}`}>{f.flightClass}</div>
                        <div className="flight-price">
                          <div className="price-val">${f.price.toLocaleString()}</div>
                          <div className="price-per">per person</div>
                        </div>
                        <button className="select-btn" onClick={(e) => { e.stopPropagation(); setSelectedFlightId(f.id); goToScreen('seats'); }}>SELECT</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {currentScreen === 'seats' && (
          <div id="screen-seats" className="screen active">
            <div style={{padding: '1.5rem 2rem 0', maxWidth: 1100, margin: '0 auto'}}>
              <button className="back-btn" onClick={() => goToScreen('results')}>
                <span className="material-symbols-outlined" style={{fontSize: 16}}>arrow_back</span>BACK TO RESULTS
              </button>
            </div>
            <div className="seat-layout" style={{padding: '0 2rem 2rem', maxWidth: 1100, margin: '0 auto'}}>
              <div>
                <div className="seat-map-container">
                  <div className="cabin-header">
                    <span className="cabin-label">SELECT YOUR SEAT</span>
                    <div className="cabin-class-tabs">
                      <button className={`cabin-tab ${currentCabin==='economy'?'active':''}`} onClick={() => setCurrentCabin('economy')}>Economy</button>
                      <button className={`cabin-tab ${currentCabin==='business'?'active':''}`} onClick={() => setCurrentCabin('business')}>Business</button>
                      <button className={`cabin-tab ${currentCabin==='first'?'active':''}`} onClick={() => setCurrentCabin('first')}>First</button>
                    </div>
                  </div>
                  <div className="plane-visual">
                    <div className="plane-nose"></div>
                    <div className="cabin-zone">
                      <div className={`zone-label ${currentCabin}`}>{cabinConfigs[currentCabin].label}</div>
                      <div style={{display: 'flex', justifyContent: 'center', gap: '.35rem', marginBottom: '.75rem', paddingLeft: 28}}>
                        {cabinConfigs[currentCabin].cols.map((c, i) => (
                           c === '' ? <div key={i} style={{width:28}}></div> : <div key={i} style={{width:32, textAlign:'center', fontFamily:'var(--mono)', fontSize:10, color:'var(--muted)'}}>{c}</div>
                        ))}
                      </div>
                      {cabinConfigs[currentCabin].rows.map(row => (
                        <div key={row} className="seat-row">
                          <span className="row-num">{row}</span>
                          <div className="seat-group">
                            {cabinConfigs[currentCabin].cols.map((col, i) => {
                              if (col === '') return <div key={i} className="aisle-gap"></div>;
                              const id = `${row}${col}`;
                              const isOcc = occupiedSeats.includes(id);
                              const isSel = selectedSeats.includes(id);
                              const isExit = (row === 15 || row === 25);
                              let cls = `seat ${isOcc?'occupied':''} ${isSel?'selected':''} ${currentCabin==='first'?'first-class':currentCabin==='business'?'business':''} ${isExit&&!isOcc?'exit':''}`;
                              return <div key={id} className={cls} onClick={() => toggleSeat(id)} title={id}>{id}</div>;
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="seat-legend" style={{padding: '0 1.5rem 1.5rem'}}>
                    <div className="legend-item"><div className="legend-seat" style={{background: 'var(--surface2)', borderColor: 'var(--border2)'}}></div>Available</div>
                    <div className="legend-item"><div className="legend-seat" style={{background: 'var(--accent)', borderColor: 'var(--accent)'}}></div>Selected</div>
                    <div className="legend-item"><div className="legend-seat" style={{background: 'var(--surface3)', borderColor: 'var(--border)', opacity: .4}}></div>Occupied</div>
                  </div>
                </div>
              </div>

              <div className="booking-summary">
                <div className="summary-header">
                  <div className="summary-title">BOOKING SUMMARY</div>
                </div>
                <div className="summary-flight">
                  <div className="sum-route">
                    <span className="sum-city">JFK</span>
                    <span className="sum-arrow material-symbols-outlined" style={{fontSize: 20}}>flight_takeoff</span>
                    <span className="sum-city">LHR</span>
                  </div>
                  <div className="sum-details">
                    V-SONIC {selectedFlight?.id}<br/>
                    Depart: {selectedFlight?.depart} &rarr; Arrive: {selectedFlight?.arrive}<br/>
                    Duration: {selectedFlight?.duration}
                  </div>
                </div>
                <div className="summary-seats">
                  <div style={{fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '.75rem'}}>
Selected Seats
                  </div>
                  <div className="selected-seat-list">
                    {selectedSeats.length === 0 ? 
                      <span className="no-seat">No seat selected</span> : 
                      (
                        selectedSeats.map(s => (
                          <div key={s} className="seat-item">
                            <span>{currentCabin.charAt(0).toUpperCase() + currentCabin.slice(1)} &middot; Seat</span>
                            <span className="seat-tag">{s}</span>
                          </div>
                        ))
                      )
                    }
                  </div>
                </div>
                <div className="summary-pricing">
                  <div className="price-row"><span>Base Fare</span><span>${flightPrice.toLocaleString()}</span></div>
                  <div className="price-row"><span>Seat Fee</span><span>{seatFee ? '+$' + seatFee : '—'}</span></div>
                  <div className="price-row"><span>Taxes & Fees</span><span>${taxes}</span></div>
                  <div className="price-row total"><span>Total</span><span className="price-amount">${total.toLocaleString()}</span></div>
                </div>
                <button className="book-btn" disabled={selectedSeats.length === 0} onClick={() => goToScreen('passenger')}>
                  CONTINUE &rarr;
                </button>
              </div>
            </div>
          </div>
        )}

        {currentScreen === 'passenger' && (
          <div id="screen-passenger" className="screen active">
            <button className="back-btn" onClick={() => goToScreen('seats')} style={{padding: '0 2rem 0', margin: '1.5rem 0 0 2rem'}}>
              <span className="material-symbols-outlined" style={{fontSize: 16}}>arrow_back</span>BACK TO SEATS
            </button>
            <div className="passenger-section" style={{maxWidth: 800, margin: '1.5rem auto', marginLeft: '2rem', marginRight: '2rem'}}>
              <div className="passenger-section-title">PASSENGER DETAILS</div>
              <div className="form-grid">
                <div className="input-field">
                  <label>First Name</label>
                  <input type="text" placeholder="John" value={firstName} onChange={e => setFirstName(e.target.value)} />
                </div>
                <div className="input-field">
                  <label>Last Name</label>
                  <input type="text" placeholder="Doe" value={lastName} onChange={e => setLastName(e.target.value)} />
                </div>
              </div>
            </div>
            <div style={{maxWidth: 800, margin: '0 auto 3rem', marginLeft: '2rem', marginRight: '2rem'}}>
              <button className="continue-btn" onClick={() => goToScreen('confirm')}>COMPLETE BOOKING &rarr;</button>
            </div>
          </div>
        )}

        {currentScreen === 'confirm' && (
          <div id="screen-confirm" className="screen active">
            <div className="confirm-icon">&#10003;</div>
            <div className="confirm-title">BOOKED!</div>
            <p className="confirm-sub">Your supersonic journey is confirmed. Boarding pass sent to your email.<br/>Prepare for Mach 2.4 — you'll land before you finish your coffee.</p>

            <div className="boarding-pass">
              <div className="bp-header">
                <span className="bp-airline">V-SONIC</span>
                <span className="bp-class">{currentCabin.toUpperCase()} CLASS</span>
              </div>
              <div className="bp-body">
                <div>
                  <div className="bp-city">JFK</div>
                  <div className="bp-name">New York</div>
                  <div style={{fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--muted2)', marginTop: '.5rem'}}>{selectedFlight?.depart} AM</div>
                </div>
                <div className="bp-mid">
                  <div className="bp-plane">&#x2708;</div>
                  <div style={{fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '.15em', marginTop: '.5rem'}}>{selectedFlight?.duration}</div>
                  <div style={{fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--accent)', letterSpacing: '.1em'}}>MACH 2.4</div>
                </div>
                <div style={{textAlign: 'right'}}>
                  <div className="bp-city">LHR</div>
                  <div className="bp-name">London</div>
                  <div style={{fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--muted2)', marginTop: '.5rem'}}>{selectedFlight?.arrive} PM</div>
                </div>
              </div>
              <div className="bp-divider">
                <div className="bp-notch"></div>
                <div style={{flex: 1, height: 1, borderTop: '1px dashed var(--border2)'}}></div>
                <div className="bp-notch"></div>
              </div>
              <div className="bp-details">
                <div className="bp-detail">
                  <div className="bp-detail-label">Passenger</div>
                  <div className="bp-detail-val">{(firstName  + ' ' + lastName).toUpperCase()}</div>
                </div>
                <div className="bp-detail">
                  <div className="bp-detail-label">Flight</div>
                  <div className="bp-detail-val">{selectedFlight?.id}</div>
                </div>
                <div className="bp-detail">
                  <div className="bp-detail-label">Seat</div>
                  <div className="bp-detail-val">14C</div>
                </div>
                <div className="bp-detail">
                  <div className="bp-detail-label">Gate</div>
                  <div className="bp-detail-val">A7</div>
                </div>
              </div>
            </div>

            <button className="continue-btn" style={{maxWidth: 560, margin: '2rem auto 0', display: 'block'}} onClick={() => goToScreen('search')}>BOOK ANOTHER FLIGHT</button>
          </div>
        )}
      </main>
    </>
  );
}

export default App;
