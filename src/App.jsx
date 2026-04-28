import React from 'react';
import './App.css';
import { BookingProvider, useBooking } from './context/BookingContext';
import SeatMap from './components/SeatMap';
import ExtrasScreen from './components/ExtrasScreen';
import PassengerForm from './components/PassengerForm';

function AppContent() {
  const { 
    currentScreen, goToScreen, 
    origin, setOrigin, destination, setDestination, tripType, setTripType,
    flightsData, selectedFlightId, setSelectedFlightId,
    selectedFlight, currentCabin, firstName, lastName
  } = useBooking();

  const swapCities = () => {
    setOrigin(destination);
    setDestination(origin);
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
          {['results', 'seats', 'extras', 'passenger', 'confirm'].map((step, idx) => {
            const stepNames = ['Flights', 'Seats', 'Extras', 'Passenger', 'Confirm'];
            const currentIndex = ['results', 'seats', 'extras', 'passenger', 'confirm'].indexOf(currentScreen);
            let cls = 'progress-step';
            if (idx < currentIndex) cls += ' done';
            else if (idx === currentIndex) cls += ' active';
            
            return (
              <React.Fragment key={step}>
                <div className={cls} onClick={() => idx <= currentIndex ? goToScreen(step) : null}>
                  <div className="step-num">{idx + 1}</div>
                  <span className="step-label">{stepNames[idx]}</span>
                </div>
                {idx < 4 && <div className="progress-line"></div>}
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

        {currentScreen === 'seats' && <SeatMap />}
        {currentScreen === 'extras' && <ExtrasScreen />}
        {currentScreen === 'passenger' && <PassengerForm />}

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

export default function App() {
  return (
    <BookingProvider>
      <AppContent />
    </BookingProvider>
  );
}
