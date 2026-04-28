/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';

const BookingContext = createContext();

export const useBooking = () => useContext(BookingContext);

export const BookingProvider = ({ children }) => {
  const [currentScreen, setCurrentScreen] = useState('search');
  const [selectedFlightId, setSelectedFlightId] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [currentCabin, setCurrentCabin] = useState('economy');
  const [origin, setOrigin] = useState('New York');
  const [destination, setDestination] = useState('London');
  const [tripType, setTripType] = useState('oneway');
  const [firstName, setFirstName] = useState('John');
  const [lastName, setLastName] = useState('Doe');
  
  // New Feature: Extras
  const [extras, setExtras] = useState({
    wifi: false,
    priority: false,
    carbon: false
  });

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

  const selectedFlight = flightsData.find(f => f.id === selectedFlightId);
  const flightPrice = selectedFlight ? selectedFlight.price : 0;
  const seatFee = selectedSeats.length ? (currentCabin === 'first' ? 199 : currentCabin === 'business' ? 89 : 0) : 0;
  
  // Calculate extras total
  const extrasCost = (extras.wifi ? 50 : 0) + (extras.priority ? 75 : 0) + (extras.carbon ? 20 : 0);
  
  const taxes = 187;
  const total = flightPrice + seatFee + extrasCost + taxes;

  const goToScreen = (screen) => {
    setCurrentScreen(screen);
    window.scrollTo(0, 0);
  };

  const toggleExtra = (extraKey) => {
    setExtras(prev => ({ ...prev, [extraKey]: !prev[extraKey] }));
  };

  const value = {
    currentScreen, goToScreen,
    selectedFlightId, setSelectedFlightId,
    selectedSeats, setSelectedSeats,
    currentCabin, setCurrentCabin,
    origin, setOrigin,
    destination, setDestination,
    tripType, setTripType,
    firstName, setFirstName,
    lastName, setLastName,
    extras, toggleExtra, extrasCost,
    flightsData, occupiedSeats, cabinConfigs,
    selectedFlight, flightPrice, seatFee, taxes, total
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};