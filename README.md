# V-SONIC Supersonic Booking Prototype

## Project Overview
This project is a modern, single-page application (SPA) prototype for a next-gen supersonic travel airline (V-SONIC). It allows users to search flights, view routes, select seats, add optional extras, enter passenger details, and confirm bookings.

## Current Architecture & Latest Refactoring

### State Management - BookingContext
The application now uses **React Context API** (`src/context/BookingContext.jsx`) for centralized state management:
- **Booking State**: Flight selection, seat selection, cabin class, pricing calculations
- **Passenger Data**: First name, last name, and extras selections
- **Search Filters**: Origin, destination, trip type
- **Extras Management**: WiFi ($50), Priority Boarding ($75), Carbon Offset ($20)
- **Centralized Calculations**: Automatic fare, seat fees, extras, and total pricing
- **Custom Hook**: `useBooking()` provides clean access to state and actions throughout the app

### Componentization
The monolithic `App.jsx` has been refactored into modular components:

#### **SeatMap Component** (`src/components/SeatMap.jsx`)
- Handles all seat selection logic with visual cabin layouts
- Supports Economy, Business, and First-class cabins
- Real-time pricing display and seat occupancy visualization
- Sticky booking summary panel with fare breakdown
- Tailwind CSS styling with futuristic dark mode & neon accents
- Fully responsive layout with grid-based design

#### **ExtrasScreen Component** (`src/components/ExtrasScreen.jsx`) - **NEW FEATURE**
- Appears after seat selection but before passenger details
- Interactive add-ons selection:
  - **Sonic-WiFi**: $50 - Satellite-backed internet at Mach 2.4
  - **Priority Mach-Boarding**: $75 - Skip queues + early lounge access
  - **Carbon Offset**: $20 - Atmospheric scrubbers for net-zero travel
- Real-time extras total calculation
- Glassmorphism styling with dark mode & cyan neon accents
- Toggle buttons with visual feedback

#### **PassengerForm Component** (`src/components/PassengerForm.jsx`)
- Collects passenger information (First Name, Last Name, Passport, Emergency Contact)
- **Form Validation** (HTML5 + Custom Patterns):
  - Passport Number: 6-15 character alphanumeric (required)
  - Emergency Contact: Phone number format (required)
  - All fields prevent empty submissions
- Modern input styling with floating labels
- Tailwind utility classes for consistent futuristic design

### Booking Flow (Updated)
The new booking journey now follows this flow:
1. **Search** - Find flights by route and date
2. **Results** - Browse available flights and select
3. **Seats** - Choose your cabin and seat
4. **Extras** ⭐ **NEW** - Add optional services (WiFi, Priority Boarding, Carbon Offset)
5. **Passenger** - Enter personal information with validation
6. **Confirm** - Review and finalize your booking

### Styling Updates
- **Tailwind CSS v4** integrated throughout new components
- **Hybrid Approach**: Legacy `App.css` maintained for existing screens; new components use Tailwind utilities
- **Design System**: 
  - Dark mode theme with CSS variables (`--surface`, `--accent`, `--text`, etc.)
  - Neon cyan accents (`#00FFFF`)
  - Glassmorphism effects with `backdrop-blur`
  - Smooth transitions and hover states

## Project Structure
```
frontend/
├── src/
│   ├── App.jsx              # Main app wrapper with BookingProvider
│   ├── App.css              # Legacy styles for search/results/confirm screens
│   ├── main.jsx             # React entry point
│   ├── index.css            # Global CSS
│   ├── context/
│   │   └── BookingContext.jsx    # State management & custom hook
│   └── components/
│       ├── SeatMap.jsx           # Seat selection screen
│       ├── ExtrasScreen.jsx       # Add-ons/services screen
│       └── PassengerForm.jsx      # Passenger info + validation
├── index.html               # HTML entry point
├── vite.config.js           # Vite + Tailwind config
└── package.json             # Dependencies

dist/                         # Production build output
```

## Running the Application

### Development
```bash
npm run dev
```
Starts Vite dev server at `http://localhost:5174/` with HMR

### Production Build
```bash
npm run build
```
Creates optimized bundle in `dist/` directory

### Linting
```bash
npm run lint
```
ESLint validation for code quality

## Technology Stack
- **React 19** - UI framework
- **Vite 8** - Lightning-fast build tool
- **Tailwind CSS v4** - Utility-first styling
- **React Context** - State management
- **HTML5 Validation** - Form validation

## Key Features & Enhancements
✅ **Modular Components** - Separated concerns, reusable logic  
✅ **Context API** - No prop-drilling, centralized state  
✅ **New Extras Screen** - Additional revenue stream with toggle interface  
✅ **Form Validation** - Passport & emergency contact validation  
✅ **Tailwind Migration** - Modern utility-based styling  
✅ **Responsive Design** - Mobile-friendly layouts  
✅ **Real-time Calculations** - Instant pricing updates  
✅ **Zero Build Errors** - Clean ESLint validation  

## Refactoring Completed
The following improvements have been successfully implemented:
- ✅ Extracted `SeatMap` component with independent state management via Context
- ✅ Extracted `PassengerForm` component with HTML5 form validation
- ✅ Created `ExtrasScreen` component for new add-ons feature
- ✅ Implemented `BookingContext` to eliminate prop-drilling
- ✅ Migrated new components to Tailwind CSS with glassmorphism effects
- ✅ Added passenger validation (Passport number, emergency contact)
- ✅ Updated progress bar to include Extras step
- ✅ Fixed all ESLint errors and warnings
- ✅ Verified production build passes without issues

## Next Steps for Future Agents
1. **API Integration**: Connect mock data to real backend endpoints
2. **Authentication**: Add user login and booking history
3. **Payment Integration**: Stripe/PayPal for checkout
4. **Email Notifications**: Boarding pass generation & delivery
5. **Advanced Routing**: React Router for deep linking & bookmarks
6. **State Persistence**: Save booking progress to localStorage/session
7. **Analytics**: Track user journey and conversion metrics
8. **Accessibility**: WCAG 2.1 compliance improvements
