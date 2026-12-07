# QI Periodic Table

An interactive, offline-ready **Periodic Table & Chemical Reaction Simulator** with bilingual **English / हिन्दी** support and Dark / Light themes.

## Features

- **Complete 118-Element IUPAC Periodic Table** with category filters, global search (by name, Hindi name, symbol, atomic number, or compound formula like `NaOH`, `H2SO4`), and side-by-side **Compare Elements** view.
- **Live Temperature Simulation (0 K – 6000 K):** Switch between `K`, `°C`, and `°F`, choose from 12 thermal presets (Room Temp default `298 K`), toggle **Thermal State Heatmap**, and filter elements live via the **States** dropdown (`Solid`, `Liquid`, `Gas`, `Unknown`).
- **Deep Element Encyclopedia:** Click any element for:
  - **Overview & Thermal State:** Interactive 1 atm Phase Ruler, physical/chemical properties, real-world uses, and safety notes.
  - **Atomic & Molecular History:** Animated Bohr atom electron-shell visualizer, electron configuration, allotropes/molecular bonding history, isotopes, and cosmic origin.
  - **Discovery & Etymology:** Discoverer, year, name/symbol etymology, and discovery narrative.
  - **Compounds & Uses:** Major compounds of the element with equations, purpose of use, and one-click launch into the Reaction Lab.
- **Compound & Reaction Lab:** Select 2, 3, or multiple elements and/or compounds, tune temperature and 8 environmental conditions (*Standard Air, Aqueous, Inert/Vacuum, High Pressure, Acidic, Alkaline, Catalyst/UV, Electrolysis*), and explore condition-dependent balanced equations, formable compounds, purpose of use, and algorithmic valency predictions.

## Run Locally

Open `index.html` directly in any modern browser, or serve locally:

```bash
python3 -m http.server 8080
```
