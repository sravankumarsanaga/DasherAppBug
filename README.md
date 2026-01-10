<<<<<<< HEAD
# DasherBug
Doordash Dasher App Navigation Bug 

# DoorDash Dasher Navigation Bug Prototype
A React-based interactive prototype demonstrating a navigation bug in the DoorDash Dasher app and its fix. Built to simulate peak zone selection, order acceptance, and route updates using Leaflet for free mapping. Toggle between "Before Fix" (buggy) and "After Fix" (working) modes to see the difference.

# Table of Contents
Overview
Features
Demo
Installation
Usage
Project Structure
Bug & Fix Explanation
Technologies
Contributing
License
Acknowledgments

# Overview
This prototype replicates the DoorDash Dasher app's navigation flow:

Problem: When a dasher heads to a peak pay zone and accepts an off-zone order, the route stays locked on the zone.
Solution: Reactive state updates in React ensure the route pivots to the order location.

 # Live Demo:

# Features
Full-Screen Map: Interactive OpenStreetMap via Leaflet with car animation and route polylines.
Bug Simulation: "Before Fix" mode locks navigation; car ignores orders.
Fix Implementation: "After Fix" mode dynamically redirects to accepted order (e.g., Sunset District).
Live Elements: Animated car movement, timed order modals, ETA countdown.
Responsive UI: Glassmorphism cards; stacks on mobile (tested 320px+).
No API Key Needed: Free mapping; inline SVG car icon.

# Demo
Before Fix (Buggy)

Select zone → Car heads to Downtown Peak.
Accept order → Route stays on peak; car doesn't redirect.

After Fix (Working)

Select zone → Car heads to Downtown Peak.
Accept order → Route updates to Sunset District; car redirects smoothly.

Screenshot (Add your own screenshots here)
Screenshot
Installation

Clone the Repo:textgit clone https://github.com/sravankumarsanaga/doordashBug.git
cd doordashBug
Install Dependencies:textnpm install
Requires: Node.js 14+.
Key deps: react-leaflet, leaflet.

Run Locally:textnpm start
Opens at http://localhost:3000.

Build for Production:textnpm run build

# Usage

Toggle Modes: Use the top-right card to switch "Before Fix" vs. "After Fix".
Select Peak Zone: Click "Select Downtown Peak Area" (left card) to start navigation.
Accept Order: Wait 5s for modal; accept to trigger redirect (or bug).
Observe: Watch car animation and console logs for "En route to...".
Mobile Testing: Resize browser or use DevTools—panels stack vertically.

# Project Structure
textdoordashBug/
├── public/
│   └── index.html          # Entry HTML + fonts/Leaflet CSS
├── src/
│   ├── components/         # UI components
│   │   ├── MapView.js      # Leaflet map with markers/routes/car
│   │   ├── BuggyDasherApp.js # Buggy mode logic
│   │   └── FixedDasherApp.js # Fixed mode logic
│   ├── App.js              # Root with navbar/toggle
│   ├── App.css             # Global styles (glassmorphism, responsive)
│   └── index.js            # React entry
├── package.json            # Dependencies & scripts
└── README.md               # This file

# Bug & Fix Explanation
Bug (Before Fix): acceptOrder updates order state but skips setNavigationTarget. Animation effect deps ignore changes, locking to peak coords.
Fix (After Fix): Explicit setNavigationTarget(order.location) in acceptOrder. Animation uses dynamic getTargetCoords(navigationTarget); deps include navigationTarget for re-run on order.
Console Logs: Monitor for "En route to..." to verify updates.

See Technical Report PDF for detailed analysis (problem, prototype, fullstack recs).
Technologies

Frontend: React 18.3.1, Leaflet 1.9.4 (free maps).
Styling: CSS Modules (App.css) with glassmorphism.
Icons: Inline SVG for car (no external loads).
Build: Create React App.
=======
# DasherAppBug
Doordash Dasher App Navigation Bug 
>>>>>>> ba4547f7f93a01314a9608af728bb64a17aeee63
