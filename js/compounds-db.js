/* Comprehensive Real-World Chemical Compounds Database (140+ Compounds)
 * Powers:
 *  1) Element Inspector -> "Compounds & Uses" tab for every element
 *  2) Compound & Reaction Lab -> Multi-element compound discovery (2, 3, or more elements)
 *  3) Condition-sensitive formation analysis (Temperature + Environment)
 *  4) Dynamic physical state of compounds at any selected temperature
 *
 * Environmental condition tags:
 *  'air'       - Standard Air / O2 atmosphere (1 atm)
 *  'aqueous'   - Aqueous / Water solution (aq)
 *  'inert'     - Inert / Vacuum (O2-free / Ar / N2)
 *  'highP'     - High Pressure
 *  'acidic'    - Acidic Medium (H+)
 *  'alkaline'  - Alkaline / Basic Medium (OH-)
 *  'catalyst'  - Catalyst / UV Light / Electric Spark
 *  'electrolysis' - Electrolysis (Electric Current)
 */
(function () {
  window.PTApp = window.PTApp || {};

  const COMPOUNDS = [
    // ==================== WATER, HYDROGEN & OXYGEN ====================
    {
      id: "H2O", formula: "H₂O", name: "Water (Dihydrogen Monoxide)", common: "Water", hi: "जल (पानी)",
      elements: { H: 2, O: 1 }, cat: "Oxide", bond: "Polar Covalent (H-bonded)", geometry: "Bent (104.5°)",
      mp: 273.15, bp: 373.15, ph: "Neutral (pH 7.0)",
      formationEq: "2H₂(g) + O₂(g) → 2H₂O(l) + Heat",
      conditions: { minT: 250, maxT: 2500, env: ["air", "catalyst", "aqueous"], note: "Spontaneous & exothermic once ignited by spark or Pt catalyst; forms across wide temperature range." },
      uses: "Universal solvent essential for all known life, drinking & agriculture, industrial cooling, hydroelectric power, chemical reaction medium, and steam turbines.",
      safety: "Safe and non-toxic; steam causes severe thermal burns."
    },
    {
      id: "H2O2", formula: "H₂O₂", name: "Hydrogen Peroxide", common: "Peroxide", hi: "हाइड्रोजन पेरोक्साइड",
      elements: { H: 2, O: 2 }, cat: "Peroxide", bond: "Polar Covalent (O–O single bond)", geometry: "Skewed / Open-Book",
      mp: 272.7, bp: 423.4, ph: "Weakly Acidic (pH 6.2)",
      formationEq: "H₂(g) + O₂(g) → H₂O₂(l)  [Anthraquinone / Pd catalyst]",
      conditions: { minT: 270, maxT: 360, env: ["aqueous", "catalyst", "acidic"], note: "Formed industrially via anthraquinone catalytic cycle at mild temp; decomposes rapidly into H₂O + O₂ above 360 K or in alkaline medium." },
      uses: "Antiseptic wound disinfectant (3%), eco-friendly paper & textile bleaching, hair bleaching, semiconductor wafer cleaning, and monopropellant rocket fuel (>85%).",
      safety: "Strong oxidizer; concentrated solutions (>30%) cause severe skin burns and can explode upon contamination."
    },
    {
      id: "O3", formula: "O₃", name: "Ozone", common: "Trioxygen", hi: "ओज़ोन",
      elements: { O: 3 }, cat: "Allotrope / Oxidizer", bond: "Resonant Polar Covalent", geometry: "Bent (116.8°)",
      mp: 80.7, bp: 161.3, ph: "Neutral",
      formationEq: "3O₂(g) + UV / Electric Discharge → 2O₃(g)",
      conditions: { minT: 150, maxT: 400, env: ["air", "catalyst"], note: "Requires UV radiation (<240 nm) or silent electric discharge; thermally decomposes back to O₂ above ~450 K." },
      uses: "Stratospheric UV radiation shield protecting Earth's biosphere, municipal drinking-water sterilization, odor removal, and organic ozonolysis synthesis.",
      safety: "Toxic respiratory irritant at ground level and powerful oxidizer."
    },

    // ==================== SODIUM COMPOUNDS (Na + O, H, Cl, C, S, N...) ====================
    {
      id: "NaOH", formula: "NaOH", name: "Sodium Hydroxide", common: "Caustic Soda / Lye", hi: "सोडियम हाइड्रॉक्साइड (कास्टिक सोडा)",
      elements: { Na: 1, O: 1, H: 1 }, cat: "Strong Base", bond: "Ionic (Na⁺ OH⁻)", geometry: "Orthorhombic Ionic Lattice",
      mp: 596, bp: 1661, ph: "Strongly Basic (pH 13–14)",
      formationEq: "2Na(s) + 2H₂O(l) → 2NaOH(aq) + H₂(g)↑   |   2NaCl + 2H₂O —(elec.)→ 2NaOH + Cl₂ + H₂",
      conditions: { minT: 273, maxT: 600, env: ["aqueous", "alkaline", "electrolysis"], note: "Forms immediately when metallic Na contacts water, or industrially via Chlor-Alkali electrolysis of brine." },
      uses: "Soap & detergent saponification, wood-pulp & paper manufacturing, Bayer process for extracting aluminum from bauxite, drain unclogger, textile mercerization, biodiesel production, and pH regulation.",
      safety: "Highly corrosive! Causes deep chemical burns to skin and permanent blindness on eye contact; dissolves exothermically in water."
    },
    {
      id: "NaCl", formula: "NaCl", name: "Sodium Chloride", common: "Table Salt / Halite", hi: "सोडियम क्लोराइड (साधारण नमक)",
      elements: { Na: 1, Cl: 1 }, cat: "Salt", bond: "Ionic (Na⁺ Cl⁻)", geometry: "Face-Centered Cubic (Rock Salt)",
      mp: 1074, bp: 1738, ph: "Neutral (pH 7.0)",
      formationEq: "2Na(s) + Cl₂(g) → 2NaCl(s)   |   NaOH(aq) + HCl(aq) → NaCl(aq) + H₂O(l)",
      conditions: { minT: 250, maxT: 1500, env: ["air", "aqueous", "inert"], note: "Highly exothermic synthesis between Na and Cl₂, or instant acid-base neutralization in water." },
      uses: "Essential human dietary electrolyte & food preservative, industrial feedstock for NaOH/Cl₂/Na₂CO₃, winter highway de-icing, IV medical saline solution (0.9%), and water softening.",
      safety: "Safe in normal dietary amounts; excessive intake raises blood pressure."
    },
    {
      id: "Na2O", formula: "Na₂O", name: "Sodium Oxide", common: "Soda", hi: "सोडियम ऑक्साइड",
      elements: { Na: 2, O: 1 }, cat: "Basic Oxide", bond: "Ionic", geometry: "Antifluorite Cubic Lattice",
      mp: 1405, bp: 2223, ph: "Strongly Basic (reacts with water → NaOH)",
      formationEq: "4Na(s) + O₂(g) → 2Na₂O(s)  [limited O₂, moderate temp]",
      conditions: { minT: 280, maxT: 480, env: ["air", "inert"], note: "Forms when sodium reacts with limited/dry oxygen below ~480 K; excess oxygen at higher temp yields Na₂O₂. Reacts violently with moisture to form NaOH." },
      uses: "Essential flux lowering melting point of silica in soda-lime glass manufacture (windows, bottles) and ceramic glazes.",
      safety: "Corrosive; reacts violently with water generating heat and caustic NaOH."
    },
    {
      id: "Na2O2", formula: "Na₂O₂", name: "Sodium Peroxide", common: "Solozone", hi: "सोडियम पेरोक्साइड",
      elements: { Na: 2, O: 2 }, cat: "Peroxide", bond: "Ionic (2Na⁺ O₂²⁻)", geometry: "Hexagonal Ionic Lattice",
      mp: 733, bp: 930, ph: "Strongly Basic Oxidizer",
      formationEq: "2Na(l) + O₂(g) → Na₂O₂(s)  [excess O₂, 450–650 K]",
      conditions: { minT: 450, maxT: 700, env: ["air"], note: "Primary product when molten sodium burns in excess dry air/oxygen between 450–700 K." },
      uses: "Oxygen regeneration in submarines & scuba rebreathers (absorbs CO₂ and releases O₂!), wood-pulp bleaching, and mineral ore fusion analysis.",
      safety: "Powerful oxidizer; ignites organic matter and reacts explosively with water."
    },
    {
      id: "NaH", formula: "NaH", name: "Sodium Hydride", common: "Sodium Hydride", hi: "सोडियम हाइड्राइड",
      elements: { Na: 1, H: 1 }, cat: "Ionic Hydride", bond: "Ionic (Na⁺ H⁻)", geometry: "Face-Centered Cubic",
      mp: 698, bp: 700, ph: "Superbase (reacts with H₂O → NaOH + H₂)",
      formationEq: "2Na(l) + H₂(g) → 2NaH(s)  [500–650 K, O₂-free]",
      conditions: { minT: 500, maxT: 680, env: ["inert", "highP"], note: "Requires anhydrous, oxygen-free inert atmosphere and heating liquid sodium in H₂ gas." },
      uses: "Powerful non-nucleophilic superbase in organic pharmaceutical synthesis (Williamson ether synthesis), desiccant, and hydrogen-storage research.",
      safety: "Pyrophoric; ignites vigorously upon contact with air or moisture."
    },
    {
      id: "Na2CO3", formula: "Na₂CO₃", name: "Sodium Carbonate", common: "Washing Soda / Soda Ash", hi: "सोडियम कार्बोनेट (धावन सोडा)",
      elements: { Na: 2, C: 1, O: 3 }, cat: "Carbonate Salt", bond: "Ionic + Covalent CO₃²⁻", geometry: "Monoclinic Crystal",
      mp: 1124, bp: 1873, ph: "Moderately Basic (pH 11.5)",
      formationEq: "2NaOH(aq) + CO₂(g) → Na₂CO₃(aq) + H₂O(l)   |   2NaHCO₃ —(Δ)→ Na₂CO₃ + H₂O + CO₂",
      conditions: { minT: 280, maxT: 1100, env: ["aqueous", "alkaline", "air"], note: "Forms by absorbing CO₂ into NaOH or thermally decomposing NaHCO₃ above 355 K (Solvay process)." },
      uses: "Glass manufacturing (~50% of global output), laundry detergents & water softening (precipitates Ca²⁺/Mg²⁺), paper pulp processing, and swimming pool pH elevation.",
      safety: "Eye and respiratory irritant; milder than NaOH."
    },
    {
      id: "NaHCO3", formula: "NaHCO₃", name: "Sodium Bicarbonate", common: "Baking Soda", hi: "सोडियम बाइकार्बोनेट (बेकिंग सोडा)",
      elements: { Na: 1, H: 1, C: 1, O: 3 }, cat: "Hydrogen Carbonate", bond: "Ionic + Covalent HCO₃⁻", geometry: "Monoclinic",
      mp: 323, bp: 355, ph: "Weakly Basic (pH 8.3)",
      formationEq: "Na₂CO₃(aq) + H₂O(l) + CO₂(g) → 2NaHCO₃(s)  [cool aqueous, <330 K]",
      conditions: { minT: 273, maxT: 335, env: ["aqueous", "air"], note: "Precipitates in cool CO₂-saturated alkaline brine; decomposes above 355 K (82°C) back into Na₂CO₃ + H₂O + CO₂." },
      uses: "Baking leavening agent (releases CO₂ bubbles), stomach antacid for acid reflux, dry-chemical Class B/C fire extinguishers, gentle household cleaner & odor absorber, and medical acidosis treatment.",
      safety: "Very safe and food-grade."
    },
    {
      id: "Na2SO4", formula: "Na₂SO₄", name: "Sodium Sulfate", common: "Glauber's Salt", hi: "सोडियम सल्फेट",
      elements: { Na: 2, S: 1, O: 4 }, cat: "Sulfate Salt", bond: "Ionic + Tetrahedral SO₄²⁻", geometry: "Orthorhombic",
      mp: 1157, bp: 1702, ph: "Neutral (pH 7.0)",
      formationEq: "2NaOH(aq) + H₂SO₄(aq) → Na₂SO₄(aq) + 2H₂O(l)",
      conditions: { minT: 273, maxT: 1000, env: ["aqueous", "acidic", "alkaline"], note: "Forms smoothly via neutralization of sulfuric acid with NaOH or Na₂CO₃." },
      uses: "Powdered laundry detergent filler, Kraft paper pulping process, glass fining agent (removes air bubbles), textile dyeing leveler, and laboratory drying agent for organic solvents.",
      safety: "Generally non-toxic and environmentally benign."
    },
    {
      id: "NaNO3", formula: "NaNO₃", name: "Sodium Nitrate", common: "Chile Saltpeter", hi: "सोडियम नाइट्रेट (चिली साल्टपीटर)",
      elements: { Na: 1, N: 1, O: 3 }, cat: "Nitrate Salt", bond: "Ionic + Trigonal Planar NO₃⁻", geometry: "Trigonal / Rhombohedral",
      mp: 581, bp: 653, ph: "Neutral (pH 7.0)",
      formationEq: "NaOH(aq) + HNO₃(aq) → NaNO₃(aq) + H₂O(l)",
      conditions: { minT: 273, maxT: 570, env: ["aqueous", "acidic", "alkaline"], note: "Forms by neutralizing nitric acid; decomposes above 653 K into NaNO₂ + O₂." },
      uses: "Nitrogen agricultural fertilizer, molten-salt thermal energy storage in concentrated solar power plants (Solar Salt), glass refining, cured meat preservative, and pyrotechnics.",
      safety: "Strong oxidizer when heated; keep away from combustible materials."
    },
    {
      id: "NaClO", formula: "NaClO", name: "Sodium Hypochlorite", common: "Liquid Bleach", hi: "सोडियम हाइपोक्लोराइट (ब्लीच)",
      elements: { Na: 1, Cl: 1, O: 1 }, cat: "Hypochlorite Oxidizer", bond: "Ionic + Linear ClO⁻", geometry: "Ionic",
      mp: 291, bp: 374, ph: "Strongly Basic (pH 11–13)",
      formationEq: "Cl₂(g) + 2NaOH(aq) → NaClO(aq) + NaCl(aq) + H₂O(l)  [Cold <300 K]",
      conditions: { minT: 273, maxT: 305, env: ["aqueous", "alkaline"], note: "MUST be cold (<305 K)! Heating Cl₂ + NaOH above 340 K instead produces sodium chlorate (NaClO₃)." },
      uses: "Household laundry bleach, hospital surface & drinking-water disinfection, dental root-canal irrigation, and wastewater treatment.",
      safety: "Corrosive oxidizer! NEVER mix with acids (releases deadly Cl₂ gas) or ammonia (releases toxic chloramine vapors)."
    },
    {
      id: "Na2S", formula: "Na₂S", name: "Sodium Sulfide", common: "Sodium Sulfide", hi: "सोडियम सल्फाइड",
      elements: { Na: 2, S: 1 }, cat: "Sulfide Salt", bond: "Ionic", geometry: "Antifluorite Cubic",
      mp: 1449, bp: 1700, ph: "Strongly Basic",
      formationEq: "2Na(l) + S(l) → Na₂S(s)   |   Na₂SO₄ + 2C —(1100 K)→ Na₂S + 2CO₂",
      conditions: { minT: 380, maxT: 1300, env: ["inert", "air"], note: "Direct fusion of sodium and sulfur or carbothermal reduction of Na₂SO₄ at high furnace temp." },
      uses: "Kraft paper industry, leather dehairing in tanneries, sulfur dye production, ore flotation, and heavy-metal precipitation in wastewater.",
      safety: "Corrosive; reacts with acids to release lethally toxic rotten-egg H₂S gas."
    },

    // ==================== POTASSIUM & LITHIUM COMPOUNDS ====================
    {
      id: "KOH", formula: "KOH", name: "Potassium Hydroxide", common: "Caustic Potash", hi: "पोटैशियम हाइड्रॉक्साइड (कास्टिक पोटाश)",
      elements: { K: 1, O: 1, H: 1 }, cat: "Strong Base", bond: "Ionic", geometry: "Monoclinic Ionic",
      mp: 633, bp: 1600, ph: "Strongly Basic (pH 14)",
      formationEq: "2K(s) + 2H₂O(l) → 2KOH(aq) + H₂(g)↑",
      conditions: { minT: 273, maxT: 600, env: ["aqueous", "alkaline", "electrolysis"], note: "Forms explosively with lilac flame when potassium hits water, or cleanly by KCl brine electrolysis." },
      uses: "Electrolyte inside alkaline AA/AAA batteries, liquid soaps & shaving creams, biodiesel transesterification catalyst, CO₂ scrubbers, and potassium fertilizers.",
      safety: "Extremely corrosive to skin and eyes."
    },
    {
      id: "KCl", formula: "KCl", name: "Potassium Chloride", common: "Muriate of Potash", hi: "पोटैशियम क्लोराइड",
      elements: { K: 1, Cl: 1 }, cat: "Salt", bond: "Ionic", geometry: "Face-Centered Cubic",
      mp: 1043, bp: 1693, ph: "Neutral (pH 7.0)",
      formationEq: "2K(s) + Cl₂(g) → 2KCl(s)   |   KOH(aq) + HCl(aq) → KCl(aq) + H₂O(l)",
      conditions: { minT: 250, maxT: 1400, env: ["air", "aqueous"], note: "Readily formed via acid-base neutralization or direct elemental combination." },
      uses: "Primary potassium fertilizer worldwide (>90% of supply), low-sodium dietary salt substitute, medical hypokalemia electrolyte replacement, and pH meter reference electrolyte.",
      safety: "Safe orally in prescribed doses; high intravenous doses cause cardiac arrest."
    },
    {
      id: "KNO3", formula: "KNO₃", name: "Potassium Nitrate", common: "Saltpeter / Niter", hi: "पोटैशियम नाइट्रेट (शोरा)",
      elements: { K: 1, N: 1, O: 3 }, cat: "Nitrate Oxidizer", bond: "Ionic", geometry: "Orthorhombic",
      mp: 607, bp: 673, ph: "Neutral",
      formationEq: "KOH(aq) + HNO₃(aq) → KNO₃(aq) + H₂O(l)",
      conditions: { minT: 273, maxT: 600, env: ["aqueous", "acidic", "alkaline"], note: "Crystalizes easily on cooling aqueous solution; decomposes into KNO₂ + O₂ above 673 K." },
      uses: "High-value chloride-free agricultural fertilizer, sensitive-teeth toothpaste (desensitizes dental nerves), black-powder/fireworks oxidizer, rocket candy propellant, and solar thermal salt.",
      safety: "Strong oxidizer; accelerates combustion vigorously."
    },
    {
      id: "KMnO4", formula: "KMnO₄", name: "Potassium Permanganate", common: "Condy's Crystals", hi: "पोटैशियम परमैंगनेट (लाल दवा)",
      elements: { K: 1, Mn: 1, O: 4 }, cat: "Strong Oxidizer", bond: "Ionic + Tetrahedral MnO₄⁻", geometry: "Orthorhombic",
      mp: 513, bp: 513, ph: "Neutral (deep purple solution)",
      formationEq: "2MnO₂ + 4KOH + O₂ → 2K₂MnO₄ + 2H₂O  —(elec.)→  KMnO₄",
      conditions: { minT: 280, maxT: 500, env: ["aqueous", "alkaline", "electrolysis"], note: "Industrial two-step alkaline oxidation + electrolysis of MnO₂; decomposes above 513 K releasing pure O₂." },
      uses: "Well-water & drinking-water iron/H₂S purification, antiseptic foot/skin washes, analytical redox titrations, fruit-ripening ethylene absorbers, and emergency fire-starting (with glycerin).",
      safety: "Powerful oxidizer; ignites spontaneously with glycerol/organic liquids and stains skin dark brown."
    },
    {
      id: "KI", formula: "KI", name: "Potassium Iodide", common: "Potassium Iodide", hi: "पोटैशियम आयोडाइड",
      elements: { K: 1, I: 1 }, cat: "Halide Salt", bond: "Ionic", geometry: "Face-Centered Cubic",
      mp: 954, bp: 1603, ph: "Neutral",
      formationEq: "2K(s) + I₂(s) → 2KI(s)   |   KOH + HI → KI + H₂O",
      conditions: { minT: 273, maxT: 900, env: ["aqueous", "air"], note: "Stable white ionic salt; catalyst for dramatic H₂O₂ 'Elephant Toothpaste' decomposition." },
      uses: "Emergency thyroid-blocking pills protecting against radioactive ¹³¹I fallout, iodized table salt additive, Lugol's iodine reagent, and starch-iodine testing.",
      safety: "Generally safe; take radiation-blocking doses only under medical guidance."
    },
    {
      id: "K2CO3", formula: "K₂CO₃", name: "Potassium Carbonate", common: "Potash / Pearl Ash", hi: "पोटैशियम कार्बोनेट (पोटाश)",
      elements: { K: 2, C: 1, O: 3 }, cat: "Carbonate Salt", bond: "Ionic", geometry: "Monoclinic",
      mp: 1164, bp: 1800, ph: "Strongly Basic (pH 11.6)",
      formationEq: "2KOH(aq) + CO₂(g) → K₂CO₃(aq) + H₂O(l)",
      conditions: { minT: 273, maxT: 1100, env: ["aqueous", "alkaline"], note: "Readily absorbs atmospheric CO₂ into KOH solution." },
      uses: "Specialty optical & crystal glass manufacture, Dutch-process cocoa alkalization, soft potassium soap, laboratory drying agent, and Class K kitchen fire extinguishers.",
      safety: "Alkaline irritant to skin and eyes."
    },
    {
      id: "Li2CO3", formula: "Li₂CO₃", name: "Lithium Carbonate", common: "Lithium Carbonate", hi: "लिथियम कार्बोनेट",
      elements: { Li: 2, C: 1, O: 3 }, cat: "Carbonate Salt", bond: "Ionic", geometry: "Monoclinic",
      mp: 996, bp: 1583, ph: "Basic (pH 10.5)",
      formationEq: "2LiOH(aq) + CO₂(g) → Li₂CO₃(s)↓ + H₂O(l)",
      conditions: { minT: 280, maxT: 950, env: ["aqueous", "alkaline"], note: "Uniquely less soluble in hot water than cold water; decomposes to Li₂O + CO₂ above 1580 K." },
      uses: "Primary precursor for EV lithium-ion battery cathodes (LCO, LFP, NMC), gold-standard psychiatric medicine for bipolar disorder, thermal-shock-resistant glass cooktops, and fast-setting cement.",
      safety: "Therapeutic window is narrow; keep out of reach of children."
    },
    {
      id: "LiOH", formula: "LiOH", name: "Lithium Hydroxide", common: "Lithium Hydroxide", hi: "लिथियम हाइड्रॉक्साइड",
      elements: { Li: 1, O: 1, H: 1 }, cat: "Strong Base", bond: "Ionic", geometry: "Tetragonal",
      mp: 735, bp: 1197, ph: "Strongly Basic",
      formationEq: "2Li(s) + 2H₂O(l) → 2LiOH(aq) + H₂(g)↑",
      conditions: { minT: 273, maxT: 700, env: ["aqueous", "alkaline"], note: "Forms steadily when lithium reacts with water (calmer than Na/K)." },
      uses: "Lightweight CO₂ scrubbers aboard spacecraft (Apollo 13 lifesaver!) & submarines, high-nickel EV battery cathode synthesis, and water-resistant lithium lubricating greases.",
      safety: "Corrosive alkali; handle with gloves and eye protection."
    },

    // ==================== ACIDS (HCl, H2SO4, HNO3, H3PO4, HF, H2CO3, CH3COOH) ====================
    {
      id: "HCl", formula: "HCl", name: "Hydrochloric Acid / Hydrogen Chloride", common: "Muriatic Acid / Stomach Acid", hi: "हाइड्रोक्लोरिक अम्ल",
      elements: { H: 1, Cl: 1 }, cat: "Strong Acid", bond: "Polar Covalent (ionizes fully in H₂O)", geometry: "Linear",
      mp: 158.97, bp: 188.15, ph: "Strongly Acidic (pH 0–1)",
      formationEq: "H₂(g) + Cl₂(g) —(UV/Heat)→ 2HCl(g)  →  HCl(aq)",
      conditions: { minT: 200, maxT: 1500, env: ["catalyst", "aqueous", "acidic", "air"], note: "Reacts explosively in UV sunlight or via controlled burner; dissolves voraciously in water to form hydrochloric acid." },
      uses: "Steel pickling (removing rust scale), PVC plastic precursor, human stomach acid digesting proteins & killing pathogens, oil-well acidizing, swimming pool pH lowering, and leather processing.",
      safety: "Strongly corrosive; pungent fuming vapor damages lungs and eyes."
    },
    {
      id: "H2SO4", formula: "H₂SO₄", name: "Sulfuric Acid", common: "Oil of Vitriol / King of Chemicals", hi: "सल्फ्यूरिक अम्ल (गंधकाम्ल)",
      elements: { H: 2, S: 1, O: 4 }, cat: "Strong Acid", bond: "Polar Covalent (diprotic)", geometry: "Tetrahedral around S",
      mp: 283.46, bp: 610, ph: "Strongly Acidic (pH < 1)",
      formationEq: "SO₃(g) + H₂O(l) → H₂SO₄(l)  [Contact Process, V₂O₅ catalyst]",
      conditions: { minT: 280, maxT: 600, env: ["aqueous", "acidic", "catalyst"], note: "Produced industrially via Contact Process (SO₂ + ½O₂ → SO₃ at 720 K with V₂O₅ catalyst, then absorbed into water/oleum)." },
      uses: "#1 most-produced industrial chemical on Earth (~260 million tons/yr): phosphate fertilizers (~60%), car lead-acid battery electrolyte, copper/uranium ore leaching, petroleum refining, detergents, and explosives.",
      safety: "Extremely corrosive & violent dehydrating agent (chars sugar/skin black)! Always add Acid TO Water, never Water to Acid."
    },
    {
      id: "HNO3", formula: "HNO₃", name: "Nitric Acid", common: "Aqua Fortis", hi: "नाइट्रिक अम्ल",
      elements: { H: 1, N: 1, O: 3 }, cat: "Strong Oxidizing Acid", bond: "Polar Covalent", geometry: "Trigonal Planar around N",
      mp: 231.5, bp: 356, ph: "Strongly Acidic (pH < 1)",
      formationEq: "3NO₂(g) + H₂O(l) → 2HNO₃(aq) + NO(g)  [Ostwald Process]",
      conditions: { minT: 273, maxT: 350, env: ["aqueous", "acidic", "catalyst", "air"], note: "Made via Ostwald catalytic oxidation of NH₃ over Pt-Rh gauze at 1100 K followed by absorption of NO₂ in water." },
      uses: "Ammonium nitrate agricultural fertilizers (~80%), nylon & polyurethane precursors, rocket oxidizer, metal etching, and mixed 1:3 with HCl to form Aqua Regia (dissolves gold & platinum!).",
      safety: "Corrosive strong oxidizer; turns skin yellow (xanthoproteic reaction) and emits toxic brown NO₂ fumes."
    },
    {
      id: "H3PO4", formula: "H₃PO₄", name: "Phosphoric Acid", common: "Orthophosphoric Acid", hi: "फॉस्फोरिक अम्ल",
      elements: { H: 3, P: 1, O: 4 }, cat: "Weak/Moderate Acid", bond: "Polar Covalent (triprotic)", geometry: "Tetrahedral",
      mp: 315.5, bp: 431, ph: "Acidic (pH 1.5–2.1)",
      formationEq: "P₄O₁₀(s) + 6H₂O(l) → 4H₃PO₄(aq)",
      conditions: { minT: 280, maxT: 420, env: ["aqueous", "acidic"], note: "Vigorous hydration of phosphorus pentoxide or wet acidulation of phosphate rock with H₂SO₄." },
      uses: "NPK phosphate fertilizers (~90%), tangy acidulant in cola soft drinks, rust converter (turns iron rust into protective black iron phosphate), dental enamel etching, and food-grade buffers.",
      safety: "Concentrated acid causes skin/eye burns; dilute food-grade is safe."
    },
    {
      id: "HF", formula: "HF", name: "Hydrofluoric Acid / Hydrogen Fluoride", common: "Glass-Etching Acid", hi: "हाइड्रोफ्लोरिक अम्ल",
      elements: { H: 1, F: 1 }, cat: "Weak Acid (Hyper-Corrosive)", bond: "Strongly Polar Covalent (H-bonded)", geometry: "Linear",
      mp: 189.6, bp: 292.7, ph: "Weak Acid (pKa 3.17) but Extreme Tissue Hazard",
      formationEq: "H₂(g) + F₂(g) → 2HF(g)   |   CaF₂ + H₂SO₄ → CaSO₄ + 2HF",
      conditions: { minT: 190, maxT: 600, env: ["air", "acidic", "aqueous"], note: "H₂ and F₂ explode even in total darkness at cryogenic temperatures!" },
      uses: "Semiconductor silicon-wafer oxide etching (making every microchip!), glass frosting, Teflon/fluoropolymer synthesis, oil alkylation catalyst, and uranium fuel processing.",
      safety: "EXTREME HAZARD! Penetrates skin painlessly then destroys bones and triggers fatal cardiac arrest by binding blood Ca²⁺. Must be stored in plastic (dissolves glass!)."
    },
    {
      id: "H2CO3", formula: "H₂CO₃", name: "Carbonic Acid", common: "Soda Water Acid", hi: "कार्बोनिक अम्ल",
      elements: { H: 2, C: 1, O: 3 }, cat: "Weak Acid", bond: "Polar Covalent", geometry: "Trigonal Planar",
      mp: 273, bp: 310, ph: "Weakly Acidic (pH 4.0–5.6)",
      formationEq: "CO₂(g) + H₂O(l) ⇌ H₂CO₃(aq)",
      conditions: { minT: 273, maxT: 320, env: ["aqueous", "highP", "acidic"], note: "Equilibrium favored by cold water and high CO₂ pressure; heating drives CO₂ out of solution." },
      uses: "Carbonated sparkling water & fizzy sodas, human blood bicarbonate pH buffer system, natural rainwater weathering of limestone caves (stalactites/stalagmites).",
      safety: "Completely safe and naturally present in human blood."
    },
    {
      id: "H2S", formula: "H₂S", name: "Hydrogen Sulfide", common: "Sewer Gas / Rotten-Egg Gas", hi: "हाइड्रोजन सल्फाइड",
      elements: { H: 2, S: 1 }, cat: "Weak Acidic Gas", bond: "Polar Covalent", geometry: "Bent (92.1°)",
      mp: 187.7, bp: 212.8, ph: "Weakly Acidic in Water",
      formationEq: "H₂(g) + S(l) —(600 K)→ H₂S(g)   |   FeS + 2HCl → FeCl₂ + H₂S↑",
      conditions: { minT: 273, maxT: 700, env: ["acidic", "inert", "aqueous"], note: "Evolves immediately when metal sulfides meet acids, or directly from H₂ + molten sulfur around 600 K." },
      uses: "Analytical qualitative precipitation of metal sulfides, Claus process sulfur recovery, heavy-water (D₂O) nuclear isotope separation (Girdler sulfide process), and biological signaling molecule at trace levels.",
      safety: "LETHALLY TOXIC & flammable! Deadens the sense of smell above 100 ppm — as rapidly fatal as hydrogen cyanide."
    },

    // ==================== CALCIUM, MAGNESIUM & BARIUM COMPOUNDS ====================
    {
      id: "CaO", formula: "CaO", name: "Calcium Oxide", common: "Quicklime / Burnt Lime", hi: "कैल्शियम ऑक्साइड (बिना बुझा चूना)",
      elements: { Ca: 1, O: 1 }, cat: "Basic Oxide", bond: "Ionic", geometry: "Face-Centered Cubic",
      mp: 2845, bp: 3123, ph: "Strongly Basic (slakes in water)",
      formationEq: "CaCO₃(s) —(>1100 K)→ CaO(s) + CO₂(g)↑   |   2Ca + O₂ → 2CaO",
      conditions: { minT: 1100, maxT: 2800, env: ["air", "inert"], note: "Produced industrially in lime kilns by calcining limestone above 1100 K (825°C)." },
      uses: "Basic oxygen steelmaking (removes Si/P/S impurities as slag), Portland cement, flue-gas desulfurization, self-heating food cans, and historic theater 'limelight' illumination.",
      safety: "Reacts violently and exothermically with water (can boil water and ignite wood!); caustic to skin/eyes."
    },
    {
      id: "Ca(OH)2", formula: "Ca(OH)₂", name: "Calcium Hydroxide", common: "Slaked Lime / Limewater", hi: "कैल्शियम हाइड्रॉक्साइड (बुझा हुआ चूना)",
      elements: { Ca: 1, O: 2, H: 2 }, cat: "Strong Base (sparingly soluble)", bond: "Ionic", geometry: "Hexagonal Layered Lattice",
      mp: 853, bp: 853, ph: "Strongly Basic (pH 12.4)",
      formationEq: "CaO(s) + H₂O(l) → Ca(OH)₂(s/aq) + Heat",
      conditions: { minT: 273, maxT: 750, env: ["aqueous", "alkaline"], note: "Exothermic 'slaking' of quicklime with water; dehydrates back to CaO above 850 K." },
      uses: "Construction mortar & traditional plaster, drinking-water flocculation & softening, neutralizing acidic agricultural soils, classic CO₂ limewater cloudiness test, and corn nixtamalization (tortillas!).",
      safety: "Alkaline irritant; protect eyes from lime dust and splashes."
    },
    {
      id: "CaCO3", formula: "CaCO₃", name: "Calcium Carbonate", common: "Limestone / Marble / Chalk", hi: "कैल्शियम कार्बोनेट (चूना पत्थर / संगमरमर)",
      elements: { Ca: 1, C: 1, O: 3 }, cat: "Carbonate Mineral", bond: "Ionic + Covalent CO₃²⁻", geometry: "Trigonal (Calcite) / Orthorhombic (Aragonite)",
      mp: 1098, bp: 1170, ph: "Weakly Basic (Insoluble)",
      formationEq: "Ca(OH)₂(aq) + CO₂(g) → CaCO₃(s)↓ + H₂O(l)",
      conditions: { minT: 273, maxT: 1050, env: ["aqueous", "air", "alkaline"], note: "Forms readily at ambient temp when CO₂ bubbles into limewater; thermally decomposes to CaO + CO₂ above 1100 K!" },
      uses: "Cement, marble architecture (Taj Mahal!), chalkboard chalk, calcium dietary supplements & antacids (Tums), glossy paper coating, white paint filler, and seashells/coral reefs.",
      safety: "Non-toxic and safe."
    },
    {
      id: "CaCl2", formula: "CaCl₂", name: "Calcium Chloride", common: "Road Salt / Desiccant", hi: "कैल्शियम क्लोराइड",
      elements: { Ca: 1, Cl: 2 }, cat: "Halide Salt", bond: "Ionic", geometry: "Orthorhombic",
      mp: 1045, bp: 2208, ph: "Neutral",
      formationEq: "CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)↑",
      conditions: { minT: 273, maxT: 1000, env: ["aqueous", "acidic"], note: "Strongly exothermic dissolution in water; intensely hygroscopic (pulls moisture out of air!)." },
      uses: "Sub-zero road de-icing (works down to -25°C, colder than NaCl), moisture-absorbing desiccant packs, concrete setting accelerator, firming canned vegetables & cheese curds, and medical hypocalcemia.",
      safety: "Low toxicity; anhydrous solid generates heat when wet and irritates eyes."
    },
    {
      id: "CaSO4", formula: "CaSO₄", name: "Calcium Sulfate", common: "Gypsum / Plaster of Paris", hi: "कैल्शियम सल्फेट (जिप्सम / प्लास्टर ऑफ पेरिस)",
      elements: { Ca: 1, S: 1, O: 4 }, cat: "Sulfate Mineral", bond: "Ionic", geometry: "Orthorhombic (Anhydrite)",
      mp: 1733, bp: 1733, ph: "Neutral",
      formationEq: "Ca(OH)₂(aq) + H₂SO₄(aq) → CaSO₄(s)↓ + 2H₂O(l)",
      conditions: { minT: 273, maxT: 1500, env: ["aqueous", "acidic"], note: "Heating gypsum (CaSO₄·2H₂O) at 420 K yields Plaster of Paris (CaSO₄·½H₂O)." },
      uses: "Drywall/sheetrock panels, orthopedic bone casts & sculpture Plaster of Paris, cement setting regulator, tofu coagulant, and soil structure conditioner.",
      safety: "Non-toxic; avoid inhaling fine plaster dust."
    },
    {
      id: "CaC2", formula: "CaC₂", name: "Calcium Carbide", common: "Carbide", hi: "कैल्शियम कार्बाइड",
      elements: { Ca: 1, C: 2 }, cat: "Carbide", bond: "Ionic (Ca²⁺ C₂²⁻)", geometry: "Tetragonal",
      mp: 2433, bp: 2573, ph: "Reacts with H₂O → C₂H₂ + Ca(OH)₂",
      formationEq: "CaO(s) + 3C(s) —(2300 K Electric Arc)→ CaC₂(s) + CO(g)",
      conditions: { minT: 2100, maxT: 2700, env: ["inert"], note: "Requires extreme electric-arc furnace temperature (~2300 K) in absence of water." },
      uses: "On-demand generation of acetylene (C₂H₂) gas for oxy-acetylene welding torches, historic miner carbide lamps, steel desulfurization, and calcium cyanamide fertilizer.",
      safety: "Reacts violently with water releasing explosive acetylene gas; banned for artificial fruit ripening due to trace arsenic/phosphorus."
    },
    {
      id: "MgO", formula: "MgO", name: "Magnesium Oxide", common: "Magnesia", hi: "मैग्नीशियम ऑक्साइड (मैग्नीशिया)",
      elements: { Mg: 1, O: 1 }, cat: "Basic Oxide", bond: "Ionic", geometry: "Face-Centered Cubic",
      mp: 3125, bp: 3873, ph: "Basic",
      formationEq: "2Mg(s) + O₂(g) → 2MgO(s) + Brilliant White Light",
      conditions: { minT: 600, maxT: 3000, env: ["air"], note: "Ignites around 740 K in air burning with an intense ultraviolet-white flame (~3100°C)." },
      uses: "Ultra-high-temperature refractory bricks lining steel furnaces, electrical heating-element insulation, heartburn antacid & magnesium supplement, and fireproof construction boards.",
      safety: "Non-toxic; blinding UV light emitted during magnesium combustion."
    },
    {
      id: "Mg(OH)2", formula: "Mg(OH)₂", name: "Magnesium Hydroxide", common: "Milk of Magnesia", hi: "मैग्नीशियम हाइड्रॉक्साइड (मिल्क ऑफ मैग्नीशिया)",
      elements: { Mg: 1, O: 2, H: 2 }, cat: "Weak Base", bond: "Ionic", geometry: "Hexagonal Brucite",
      mp: 623, bp: 623, ph: "Mildly Basic (pH 10.3)",
      formationEq: "MgO(s) + H₂O(l) → Mg(OH)₂(s)   |   MgCl₂ + 2NaOH → Mg(OH)₂↓ + 2NaCl",
      conditions: { minT: 273, maxT: 580, env: ["aqueous", "alkaline"], note: "Decomposes endothermically into MgO + H₂O at 623 K — making it a safe halogen-free flame retardant!" },
      uses: "Gentle over-the-counter antacid & laxative (Milk of Magnesia), eco-friendly smoke-suppressing flame retardant in cables/plastics, and acidic wastewater neutralization.",
      safety: "Safe and pharmaceutical-grade."
    },
    {
      id: "MgCl2", formula: "MgCl₂", name: "Magnesium Chloride", common: "Nigari", hi: "मैग्नीशियम क्लोराइड",
      elements: { Mg: 1, Cl: 2 }, cat: "Halide Salt", bond: "Ionic", geometry: "Layered Rhombohedral",
      mp: 987, bp: 1685, ph: "Neutral",
      formationEq: "Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g)↑",
      conditions: { minT: 273, maxT: 950, env: ["aqueous", "acidic", "air"], note: "Forms rapidly from Mg + acid or direct synthesis with Cl₂." },
      uses: "Feedstock electrolyzed to produce pure magnesium metal, eco-friendly winter road anti-icer, Japanese nigari tofu coagulant, dust control on unpaved roads, and Ziegler-Natta polypropylene catalyst support.",
      safety: "Low toxicity."
    },
    {
      id: "MgSO4", formula: "MgSO₄", name: "Magnesium Sulfate", common: "Epsom Salt", hi: "मैग्नीशियम सल्फेट (एप्सम सॉल्ट)",
      elements: { Mg: 1, S: 1, O: 4 }, cat: "Sulfate Salt", bond: "Ionic", geometry: "Orthorhombic",
      mp: 1397, bp: 1397, ph: "Neutral",
      formationEq: "MgO(s) + H₂SO₄(aq) → MgSO₄(aq) + H₂O(l)",
      conditions: { minT: 273, maxT: 1100, env: ["aqueous", "acidic"], note: "Forms cleanly from Mg, MgO, or MgCO₃ with sulfuric acid." },
      uses: "Life-saving IV medicine preventing seizures in pregnancy (eclampsia), soothing bath soak (Epsom salt), agricultural magnesium crop fertilizer, brewery water tuning, and lab organic-solvent desiccant.",
      safety: "Very safe externally and as prescribed medicine."
    },
    {
      id: "BaSO4", formula: "BaSO₄", name: "Barium Sulfate", common: "Barite / Barium Meal", hi: "बेरियम सल्फेट",
      elements: { Ba: 1, S: 1, O: 4 }, cat: "Insoluble Salt", bond: "Ionic", geometry: "Orthorhombic",
      mp: 1853, bp: 1873, ph: "Neutral (Virtually Insoluble)",
      formationEq: "BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s)↓ + 2NaCl(aq)",
      conditions: { minT: 273, maxT: 1600, env: ["aqueous", "acidic", "alkaline"], note: "Classic instant dense white precipitate confirming sulfate ions (insoluble even in strong HCl!)." },
      uses: "Safe radiopaque X-ray & CT contrast drink for gastrointestinal imaging, dense oil-drilling mud preventing high-pressure blowouts (~80% of barite), and bright white paint/paper pigment.",
      safety: "Non-toxic because it is completely insoluble (unlike poisonous soluble barium salts!)."
    },
    {
      id: "BaCl2", formula: "BaCl₂", name: "Barium Chloride", common: "Barium Chloride", hi: "बेरियम क्लोराइड",
      elements: { Ba: 1, Cl: 2 }, cat: "Halide Salt", bond: "Ionic", geometry: "Orthorhombic",
      mp: 1235, bp: 1833, ph: "Neutral",
      formationEq: "BaCO₃(s) + 2HCl(aq) → BaCl₂(aq) + H₂O(l) + CO₂(g)↑",
      conditions: { minT: 273, maxT: 1200, env: ["aqueous", "acidic"], note: "Highly water-soluble salt; classic analytical reagent detecting sulfate ions." },
      uses: "Analytical laboratory reagent for sulfate detection, brine purification in chlor-alkali plants, heat-treatment salt baths for hardening steel, and brilliant green fireworks.",
      safety: "TOXIC if ingested (soluble Ba²⁺ blocks cellular potassium channels)."
    },

    // ==================== CARBON & ORGANIC COMPOUNDS (C + H, O, N, Cl...) ====================
    {
      id: "CO2", formula: "CO₂", name: "Carbon Dioxide", common: "Dry Ice (solid) / Carbonic Gas", hi: "कार्बन डाइऑक्साइड (शुष्क बर्फ)",
      elements: { C: 1, O: 2 }, cat: "Acidic Oxide", bond: "Double Covalent (O=C=O)", geometry: "Linear (180°)",
      mp: 194.65, bp: 194.65, ph: "Weakly Acidic in Water",
      formationEq: "C(s) + O₂(g) → CO₂(g)  [Complete Combustion, Excess O₂]",
      conditions: { minT: 600, maxT: 3000, env: ["air"], note: "Formed by complete combustion of carbon/hydrocarbons in ample O₂, respiration, fermentation, or acid + carbonate. Sublimes at 194.65 K (-78.5°C)." },
      uses: "Photosynthesis feedstock for all plant life, carbonated beverages, Class B/C electrical fire extinguishers, dry-ice cold-chain vaccine shipping, supercritical decaffeination of coffee, and urea fertilizer synthesis.",
      safety: "Non-flammable, but high concentrations (>5%) cause suffocation; primary greenhouse gas driving climate change."
    },
    {
      id: "CO", formula: "CO", name: "Carbon Monoxide", common: "Carbon Monoxide", hi: "कार्बन मोनोऑक्साइड",
      elements: { C: 1, O: 1 }, cat: "Neutral Oxide / Reductant", bond: "Triple Covalent (C≡O)", geometry: "Linear",
      mp: 68.13, bp: 81.65, ph: "Neutral",
      formationEq: "2C(s) + O₂(g) → 2CO(g)  [Limited O₂, High Temp >900 K]   |   C + CO₂ → 2CO",
      conditions: { minT: 850, maxT: 2500, env: ["inert", "air"], note: "Favored over CO₂ in oxygen-starved combustion or Boudouard equilibrium (C + CO₂ ⇌ 2CO) above 950 K!" },
      uses: "Primary blast-furnace reducing agent turning iron ore into metallic iron/steel, syngas (CO + H₂) feedstock for methanol & synthetic fuels (Fischer-Tropsch), and acetic acid manufacture.",
      safety: "SILENT KILLER! Colorless, odorless gas binding hemoglobin 240× stronger than O₂, causing lethal hypoxia."
    },
    {
      id: "CH4", formula: "CH₄", name: "Methane", common: "Natural Gas / Marsh Gas", hi: "मीथेन (प्राकृतिक गैस)",
      elements: { C: 1, H: 4 }, cat: "Alkane Hydrocarbon", bond: "Nonpolar Covalent", geometry: "Tetrahedral (109.5°)",
      mp: 90.7, bp: 111.65, ph: "Neutral",
      formationEq: "C(s) + 2H₂(g) → CH₄(g)  [Ni catalyst, 600–800 K]   |   CO₂ + 4H₂ → CH₄ + 2H₂O (Sabatier)",
      conditions: { minT: 550, maxT: 900, env: ["catalyst", "highP", "inert"], note: "Sabatier catalytic methanation occurs at 570–670 K over Ni/Ru catalyst (used on ISS and planned for Mars rocket fuel!)." },
      uses: "Primary component of natural gas & biogas for electricity/heating, industrial hydrogen production (steam reforming), SpaceX Raptor Methalox rocket propellant, and chemical feedstock.",
      safety: "Highly flammable and explosive in air (5–15%); potent greenhouse gas."
    },
    {
      id: "C2H4", formula: "C₂H₄", name: "Ethylene (Ethene)", common: "Ethylene", hi: "एथिलीन (एथीन)",
      elements: { C: 2, H: 4 }, cat: "Alkene", bond: "C=C Double Covalent", geometry: "Trigonal Planar",
      mp: 104, bp: 169.4, ph: "Neutral",
      formationEq: "C₂H₅OH —(H₂SO₄ / Al₂O₃, 443 K)→ C₂H₄(g) + H₂O",
      conditions: { minT: 440, maxT: 1100, env: ["catalyst", "acidic", "inert"], note: "Produced industrially by steam cracking hydrocarbons at 1050 K or dehydrating ethanol at 443 K." },
      uses: "#1 most-produced organic compound worldwide: polymerized into polyethylene plastics (bags, pipes, bottles), ethylene glycol antifreeze, PVC, and natural plant hormone ripening bananas/fruits!",
      safety: "Extremely flammable gas."
    },
    {
      id: "C2H2", formula: "C₂H₂", name: "Acetylene (Ethyne)", common: "Welding Gas", hi: "एसिटिलीन (एथाइन)",
      elements: { C: 2, H: 2 }, cat: "Alkyne", bond: "C≡C Triple Covalent", geometry: "Linear (180°)",
      mp: 192.4, bp: 189.3, ph: "Very Weakly Acidic",
      formationEq: "CaC₂(s) + 2H₂O(l) → C₂H₂(g)↑ + Ca(OH)₂(aq)",
      conditions: { minT: 273, maxT: 1800, env: ["aqueous", "inert"], note: "Generated immediately from calcium carbide + water, or by ultra-high-temp (>1500 K) methane pyrolysis." },
      uses: "Oxy-acetylene metal cutting & welding torches (burns at 3,300°C — hottest common fuel-oxygen flame!), and feedstock for acrylic plastics and synthetic rubber.",
      safety: "Extremely flammable and shock-sensitive/explosive when compressed pure above 2 atm."
    },
    {
      id: "CH3OH", formula: "CH₃OH", name: "Methanol", common: "Wood Alcohol", hi: "मेथनॉल (वुड अल्कोहल)",
      elements: { C: 1, H: 4, O: 1 }, cat: "Alcohol", bond: "Polar Covalent", geometry: "Tetrahedral C / Bent O",
      mp: 175.6, bp: 337.8, ph: "Neutral",
      formationEq: "CO(g) + 2H₂(g) —(Cu/ZnO, 520 K, 50–100 atm)→ CH₃OH(g)",
      conditions: { minT: 480, maxT: 580, env: ["catalyst", "highP", "inert"], note: "Catalytic synthesis from syngas (or green CO₂ + 3H₂) requires elevated pressure (50–100 atm) and Cu/ZnO/Al₂O₃ catalyst at ~520 K." },
      uses: "Formaldehyde & acetic acid production, biodiesel transesterification, clean marine/racing fuel, windshield washer antifreeze, and Direct Methanol Fuel Cells.",
      safety: "HIGHLY TOXIC if ingested (metabolizes to formic acid causing blindness and death!) and burns with an almost invisible flame."
    },
    {
      id: "C2H5OH", formula: "C₂H₅OH", name: "Ethanol", common: "Ethyl Alcohol / Grain Alcohol", hi: "एथेनॉल (एथिल अल्कोहल)",
      elements: { C: 2, H: 6, O: 1 }, cat: "Alcohol", bond: "Polar Covalent", geometry: "Tetrahedral",
      mp: 159.05, bp: 351.4, ph: "Neutral",
      formationEq: "C₂H₄(g) + H₂O(g) —(H₃PO₄, 570 K, 60 atm)→ C₂H₅OH   |   C₆H₁₂O₆ —(Yeast)→ 2C₂H₅OH + 2CO₂",
      conditions: { minT: 290, maxT: 590, env: ["aqueous", "catalyst", "highP"], note: "Biological fermentation at 295–310 K or catalytic ethylene hydration at 570 K & 60 atm." },
      uses: "Renewable E10/E85 automotive biofuel, 70% medical hand sanitizers & disinfectants, universal pharmaceutical/perfume solvent, chemical synthesis, and beverages.",
      safety: "Flammable liquid; intoxicating CNS depressant."
    },
    {
      id: "CH3COOH", formula: "CH₃COOH", name: "Acetic Acid (Ethanoic Acid)", common: "Vinegar (5% solution)", hi: "एसिटिक अम्ल (सिरका)",
      elements: { C: 2, H: 4, O: 2 }, cat: "Carboxylic Acid", bond: "Polar Covalent", geometry: "Trigonal Planar COOH",
      mp: 289.8, bp: 391.2, ph: "Weak Acid (pH ~2.4)",
      formationEq: "CH₃OH + CO —(Rh/Ir Catalyst, 450 K, 30 atm)→ CH₃COOH   |   C₂H₅OH + O₂ → CH₃COOH + H₂O",
      conditions: { minT: 295, maxT: 480, env: ["catalyst", "highP", "aqueous", "acidic"], note: "Industrial Monsanto/Cativa carbonylation of methanol at 450 K, or aerobic Acetobacter fermentation of ethanol." },
      uses: "Culinary vinegar & food preservation, vinyl acetate monomer (PVA wood glue & paints), PET plastic bottle precursor (PTA solvent), aspirin synthesis, and eco-friendly descaling cleaner.",
      safety: "Dilute vinegar is safe; pure glacial acetic acid (>99%) is corrosive and flammable."
    },
    {
      id: "C6H12O6", formula: "C₆H₁₂O₆", name: "Glucose (D-Glucose)", common: "Blood Sugar / Dextrose", hi: "ग्लूकोज़ (शर्करा)",
      elements: { C: 6, H: 12, O: 6 }, cat: "Carbohydrate (Monosaccharide)", bond: "Polar Covalent", geometry: "6-Membered Pyranose Ring",
      mp: 419, bp: 450, ph: "Neutral",
      formationEq: "6CO₂(g) + 6H₂O(l) + Sunlight —(Chlorophyll)→ C₆H₁₂O₆(aq) + 6O₂(g)",
      conditions: { minT: 280, maxT: 325, env: ["aqueous", "catalyst"], note: "Synthesized via photosynthesis using solar photons and chlorophyll enzymes at ambient biological temperatures." },
      uses: "Primary cellular energy fuel for almost all living organisms (cellular respiration → ATP), hospital IV dextrose therapy for hypoglycemia/dehydration, fermentation feedstock for bioethanol, and food industry.",
      safety: "Essential nutrient; chronic elevated blood glucose leads to diabetes."
    },
    {
      id: "CO(NH2)2", formula: "CO(NH₂)₂", name: "Urea (Carbamide)", common: "Urea", hi: "यूरिया",
      elements: { C: 1, O: 1, N: 2, H: 4 }, cat: "Organic Amide", bond: "Polar Covalent", geometry: "Planar",
      mp: 406, bp: 420, ph: "Neutral",
      formationEq: "2NH₃(l) + CO₂(g) —(460 K, 150 atm)→ CO(NH₂)₂ + H₂O",
      conditions: { minT: 430, maxT: 485, env: ["highP"], note: "Bosch-Meiser industrial synthesis at ~460 K and 140–200 atm. First organic molecule ever synthesized from inorganic matter (Wöhler, 1828)!" },
      uses: "World's #1 solid nitrogen fertilizer (46% N by weight!), Diesel Exhaust Fluid (AdBlue/DEF reducing NOₓ smog), moisturizing dermatology creams, and urea-formaldehyde wood-panel resins.",
      safety: "Very low toxicity and safe to handle."
    },
    {
      id: "CCl4", formula: "CCl₄", name: "Carbon Tetrachloride", common: "Tetrachloromethane", hi: "कार्बन टेट्राक्लोराइड",
      elements: { C: 1, Cl: 4 }, cat: "Halocarbon", bond: "Polar Bonds / Nonpolar Molecule", geometry: "Symmetric Tetrahedral",
      mp: 250.2, bp: 349.9, ph: "Neutral",
      formationEq: "CH₄(g) + 4Cl₂(g) —(UV/600 K)→ CCl₄(l) + 4HCl(g)",
      conditions: { minT: 350, maxT: 700, env: ["catalyst", "inert"], note: "Free-radical chlorination of methane under UV light or heat." },
      uses: "Historically used in fire extinguishers and dry cleaning; now strictly controlled as a specialized non-proton NMR solvent and chemical intermediate.",
      safety: "Severe liver/kidney toxin, probable carcinogen, and ozone-depleting substance (Montreal Protocol restricted)."
    },

    // ==================== NITROGEN COMPOUNDS (N + H, O, Cl, S...) ====================
    {
      id: "NH3", formula: "NH₃", name: "Ammonia", common: "Ammonia", hi: "अमोनिया",
      elements: { N: 1, H: 3 }, cat: "Weak Base / Hydride", bond: "Polar Covalent (H-bonded)", geometry: "Trigonal Pyramidal (107°)",
      mp: 195.4, bp: 239.8, ph: "Basic (pH 11.6 in aq)",
      formationEq: "N₂(g) + 3H₂(g) ⇌ 2NH₃(g)  [Haber-Bosch: Fe Catalyst, 670–770 K, 150–250 atm]",
      conditions: { minT: 620, maxT: 820, env: ["catalyst", "highP", "inert"], note: "Haber-Bosch requires high pressure (150–250 atm) and promoted Iron catalyst at ~700 K to crack the ultra-strong N≡N triple bond!" },
      uses: "Feeds ~50% of humanity via nitrogen fertilizers (~80% of output), industrial cold-storage refrigerant (R-717), nitric acid feedstock, carbon-free green maritime fuel, and glass cleaners.",
      safety: "Pungent, corrosive gas irritating eyes and lungs; never mix with bleach."
    },
    {
      id: "NH4Cl", formula: "NH₄Cl", name: "Ammonium Chloride", common: "Sal Ammoniac / Nausadar", hi: "अमोनियम क्लोराइड (नौसादर)",
      elements: { N: 1, H: 4, Cl: 1 }, cat: "Acidic Salt", bond: "Ionic + Covalent NH₄⁺", geometry: "Cubic (CsCl type)",
      mp: 611, bp: 611, ph: "Weakly Acidic (pH 5.1)",
      formationEq: "NH₃(g) + HCl(g) → NH₄Cl(s)  [Dense White Smoke!]",
      conditions: { minT: 250, maxT: 580, env: ["air", "aqueous", "acidic"], note: "Instant white cloud when NH₃ and HCl vapors meet; reversibly dissociates back to NH₃ + HCl above 611 K!" },
      uses: "Zinc-carbon dry-cell battery electrolyte, soldering-iron metal-cleaning flux, nitrogen fertilizer for rice paddies, expectorant in cough syrups, and Nordic salty licorice candy.",
      safety: "Mild eye/respiratory irritant."
    },
    {
      id: "NH4NO3", formula: "NH₄NO₃", name: "Ammonium Nitrate", common: "Ammonium Nitrate", hi: "अमोनियम नाइट्रेट",
      elements: { N: 2, H: 4, O: 3 }, cat: "Nitrate Salt", bond: "Ionic", geometry: "Orthorhombic",
      mp: 442.8, bp: 483, ph: "Weakly Acidic (pH 5.4)",
      formationEq: "NH₃(g) + HNO₃(aq) → NH₄NO₃(aq)",
      conditions: { minT: 273, maxT: 430, env: ["aqueous", "acidic"], note: "Dissolves strongly endothermically in water (instant cold packs!); decomposes into N₂O + 2H₂O above 480 K and can detonate under shock/confinement." },
      uses: "High-nitrogen agricultural fertilizer, instant medical cold packs (endothermic dissolution), and commercial mining/quarrying blasting agents (ANFO).",
      safety: "Strong oxidizer with catastrophic explosion hazard if heated/contaminated in bulk storage."
    },
    {
      id: "NO", formula: "NO", name: "Nitric Oxide (Nitrogen Monoxide)", common: "Nitric Oxide", hi: "नाइट्रिक ऑक्साइड",
      elements: { N: 1, O: 1 }, cat: "Neutral Oxide (Free Radical)", bond: "Double+Half Covalent (Bond Order 2.5)", geometry: "Linear",
      mp: 109.5, bp: 121.4, ph: "Neutral",
      formationEq: "N₂(g) + O₂(g) —(>2000 K / Lightning / Engine)→ 2NO(g)",
      conditions: { minT: 1800, maxT: 3500, env: ["air", "catalyst"], note: "Endothermic! Forms naturally inside lightning bolts and hot internal-combustion engines (>2000 K), or catalytically from NH₃ + O₂." },
      uses: "Vital biological vasodilator (1998 Nobel Prize in Medicine — relaxes blood vessels & lowers blood pressure!), neonatal pulmonary hypertension therapy, and intermediate for nitric acid.",
      safety: "Oxidizes rapidly in air to toxic brown NO₂."
    },
    {
      id: "NO2", formula: "NO₂", name: "Nitrogen Dioxide", common: "Red-Brown Smog Gas", hi: "नाइट्रोजन डाइऑक्साइड",
      elements: { N: 1, O: 2 }, cat: "Acidic Oxide", bond: "Resonant Covalent (Radical)", geometry: "Bent (134°)",
      mp: 261.9, bp: 294.3, ph: "Acidic in Water (forms HNO₃ + HNO₂)",
      formationEq: "2NO(g) + O₂(g) → 2NO₂(g)  [Spontaneous at room temp]",
      conditions: { minT: 260, maxT: 650, env: ["air"], note: "Dimerizes reversibly into colorless N₂O₄ when cooled below 294 K; dissociates back to NO + O₂ above 800 K." },
      uses: "Industrial intermediate producing millions of tons of nitric acid (Ostwald process), liquid rocket propellant oxidizer (N₂O₄/NTO), and nitrating reagent.",
      safety: "Highly toxic lung irritant; major contributor to urban photochemical smog and acid rain."
    },
    {
      id: "N2O", formula: "N₂O", name: "Nitrous Oxide", common: "Laughing Gas", hi: "नाइट्रस ऑक्साइड (लाफिंग गैस)",
      elements: { N: 2, O: 1 }, cat: "Neutral Oxide", bond: "Resonant Covalent", geometry: "Linear (N=N=O)",
      mp: 182.3, bp: 184.7, ph: "Neutral",
      formationEq: "NH₄NO₃(s) —(470–510 K)→ N₂O(g) + 2H₂O(g)",
      conditions: { minT: 460, maxT: 530, env: ["inert", "air"], note: "Controlled thermal decomposition of ammonium nitrate around 485 K." },
      uses: "Dental & surgical mild anesthetic/analgesic ('laughing gas'), food-grade whipped-cream aerosol propellant, hybrid rocket oxidizer, and motorsport engine power booster.",
      safety: "Non-flammable oxidizer; chronic abuse depletes Vitamin B₁₂ causing nerve damage; potent greenhouse gas."
    },
    {
      id: "N2H4", formula: "N₂H₄", name: "Hydrazine", common: "Rocket Fuel", hi: "हाइड्राज़ीन",
      elements: { N: 2, H: 4 }, cat: "Weak Base / Reductant", bond: "Polar Covalent (N–N single bond)", geometry: "Gauche Pyramidal",
      mp: 275, bp: 386.7, ph: "Basic",
      formationEq: "2NH₃ + NaClO → N₂H₄ + NaCl + H₂O  [Olin-Raschig Process]",
      conditions: { minT: 280, maxT: 390, env: ["aqueous", "alkaline", "catalyst"], note: "Synthesized via oxidation of ammonia in alkaline solution; decomposes exothermically over Ir catalyst." },
      uses: "Satellite attitude-control & spacecraft landing thrusters (Curiosity/Perseverance!), power-plant boiler oxygen scavenger preventing pipe corrosion, and foaming agent for polymers.",
      safety: "Extremely toxic, carcinogenic, and hypergolic (ignites instantly on contact with N₂O₄/oxidizers)."
    },

    // ==================== SULFUR & PHOSPHORUS COMPOUNDS ====================
    {
      id: "SO2", formula: "SO₂", name: "Sulfur Dioxide", common: "Sulfurous Anhydride", hi: "सल्फर डाइऑक्साइड",
      elements: { S: 1, O: 2 }, cat: "Acidic Oxide", bond: "Polar Covalent", geometry: "Bent (119°)",
      mp: 200.5, bp: 263.1, ph: "Acidic in Water (H₂SO₃)",
      formationEq: "S(s) + O₂(g) → SO₂(g)  [Blue flame >520 K]",
      conditions: { minT: 500, maxT: 2000, env: ["air"], note: "Spontaneous combustion of sulfur or roasting sulfide ores (FeS₂, Cu₂S) in air." },
      uses: "Primary precursor to sulfuric acid (~90%), winemaking & dried-fruit antioxidant preservative (E220), paper-pulp bleaching, and sugar refining.",
      safety: "Pungent choking toxic gas causing bronchospasm and acid rain."
    },
    {
      id: "SO3", formula: "SO₃", name: "Sulfur Trioxide", common: "Sulfuric Anhydride", hi: "सल्फर ट्राइऑक्साइड",
      elements: { S: 1, O: 3 }, cat: "Acidic Oxide", bond: "Polar Bonds / Nonpolar", geometry: "Trigonal Planar (gas)",
      mp: 290, bp: 318, ph: "Violently Acidic (forms H₂SO₄)",
      formationEq: "2SO₂(g) + O₂(g) ⇌ 2SO₃(g)  [V₂O₅ Catalyst, 690–730 K]",
      conditions: { minT: 650, maxT: 780, env: ["air", "catalyst"], note: "Requires V₂O₅ catalyst at ~720 K; above 900 K equilibrium shifts back to SO₂ + O₂." },
      uses: "Direct industrial precursor to sulfuric acid and oleum, plus sulfonation reagent producing household anionic laundry detergents (LAS).",
      safety: "Fumes violently in humid air producing choking H₂SO₄ mist; causes severe chemical burns."
    },
    {
      id: "SF6", formula: "SF₆", name: "Sulfur Hexafluoride", common: "Dense Electrical Insulator Gas", hi: "सल्फर हेक्साफ्लोराइड",
      elements: { S: 1, F: 6 }, cat: "Hypervalent Halide", bond: "Covalent (Octahedral)", geometry: "Octahedral (90°)",
      mp: 209.1, bp: 209.1, ph: "Chemically Inert",
      formationEq: "S₈(s) + 24F₂(g) → 8SF₆(g)",
      conditions: { minT: 280, maxT: 600, env: ["air", "inert"], note: "Spontaneous fluorination of sulfur; sterically shielded S atom makes SF₆ extraordinarily inert even in boiling KOH!" },
      uses: "High-voltage electrical substation circuit-breaker arc quencher & insulator, retinal-detachment eye surgery gas tamponade, magnesium casting cover gas, and semiconductor plasma etching.",
      safety: "Non-toxic (5× denser than air — deepens voice!), but the MOST potent greenhouse gas known (23,500× CO₂ warming potential)."
    },
    {
      id: "P4O10", formula: "P₄O₁₀", name: "Phosphorus Pentoxide", common: "Tetraphosphorus Decoxide", hi: "फॉस्फोरस पेंटॉक्साइड",
      elements: { P: 4, O: 10 }, cat: "Acidic Oxide", bond: "Covalent Cage", geometry: "Adamantane Cage",
      mp: 613, bp: 633, ph: "Strongly Acidic in Water",
      formationEq: "P₄(s) + 5O₂(g) → P₄O₁₀(s)  [Excess O₂]",
      conditions: { minT: 305, maxT: 1200, env: ["air"], note: "White phosphorus ignites spontaneously in air at 303 K producing thick white snow of P₄O₁₀." },
      uses: "One of chemistry's most powerful laboratory desiccants/dehydrating agents (even dehydrates HNO₃ into N₂O₅!), phosphoric acid manufacture, and specialty phosphate optical glass.",
      safety: "Corrosive; reacts with sizzling violence upon touching water."
    },
    {
      id: "PH3", formula: "PH₃", name: "Phosphine", common: "Phosphorus Trihydride", hi: "फॉस्फीन",
      elements: { P: 1, H: 3 }, cat: "Hydride", bond: "Covalent", geometry: "Trigonal Pyramidal (93.5°)",
      mp: 139.4, bp: 185.4, ph: "Very Weakly Basic",
      formationEq: "P₄ + 3NaOH + 3H₂O —(Heat, Inert)→ PH₃(g) + 3NaH₂PO₂",
      conditions: { minT: 330, maxT: 450, env: ["alkaline", "inert", "aqueous"], note: "Disproportionation of white phosphorus in hot alkali under inert atmosphere." },
      uses: "Essential n-type dopant gas for silicon & InP microchips, grain-silo fumigant protecting stored crops from pests, and organophosphine catalyst ligand synthesis.",
      safety: "EXTREMELY TOXIC, pyrophoric gas with a garlic/rotting-fish odor."
    },

    // ==================== IRON, COPPER, ZINC, ALUMINIUM & TRANSITION METAL COMPOUNDS ====================
    {
      id: "Fe2O3", formula: "Fe₂O₃", name: "Iron(III) Oxide", common: "Hematite / Red Rust", hi: "फेरिक ऑक्साइड (जंग / हेमेटाइट)",
      elements: { Fe: 2, O: 3 }, cat: "Metal Oxide", bond: "Ionic / Partially Covalent", geometry: "Corundum Rhombohedral",
      mp: 1838, bp: 2260, ph: "Weakly Basic / Amphoteric",
      formationEq: "4Fe(s) + 3O₂(g) —(Moisture / Air)→ 2Fe₂O₃(s)  [hydrated rust Fe₂O₃·xH₂O]",
      conditions: { minT: 273, maxT: 1500, env: ["air", "aqueous"], note: "Forms as red rust in humid air (accelerated by salt/acid), or by roasting iron in abundant O₂ below 1500 K." },
      uses: "Earth's #1 iron ore smelted to make steel, Thermite rail-welding fuel (with Al powder), durable red-ochre paint & concrete pigment, magnetic tape/hard-drive coatings, and jeweler's rouge glass polish.",
      safety: "Non-toxic; gives Mars its iconic red color!"
    },
    {
      id: "Fe3O4", formula: "Fe₃O₄", name: "Iron(II,III) Oxide", common: "Magnetite / Lodestone", hi: "मैग्नेटाइट (चुंबकीय आयरन ऑक्साइड)",
      elements: { Fe: 3, O: 4 }, cat: "Mixed-Valence Oxide", bond: "Ionic (Fe²⁺ Fe³⁺₂ O₄)", geometry: "Inverse Spinel Cubic",
      mp: 1870, bp: 2896, ph: "Insoluble Neutral",
      formationEq: "3Fe(s) + 4H₂O(g) —(700–1100 K Steam)→ Fe₃O₄(s) + 4H₂(g)   |   3Fe + 2O₂ —(>900 K)→ Fe₃O₄",
      conditions: { minT: 700, maxT: 1700, env: ["air", "inert"], note: "Forms when red-hot iron reacts with steam or burns in oxygen (mill scale / sparks from grinding steel!)." },
      uses: "Natural magnetic compass lodestone, ferrofluids (liquid magnetic seals in speakers/hard drives), MRI superparamagnetic nanoparticles, protective black-oxide bluing on steel tools, and Haber-Bosch catalyst precursor.",
      safety: "Non-toxic and biologically used by migrating birds & magnetotactic bacteria!"
    },
    {
      id: "FeO", formula: "FeO", name: "Iron(II) Oxide", common: "Wüstite", hi: "फेरस ऑक्साइड (वुस्टाइट)",
      elements: { Fe: 1, O: 1 }, cat: "Basic Oxide", bond: "Ionic (non-stoichiometric Fe₀.₉₅O)", geometry: "Rock Salt Cubic",
      mp: 1650, bp: 3687, ph: "Basic",
      formationEq: "2Fe(s) + O₂(g) —(>840 K, Low O₂)→ 2FeO(s)   |   FeC₂O₄ —(Δ, Inert)→ FeO + CO + CO₂",
      conditions: { minT: 840, maxT: 1600, env: ["inert"], note: "Thermodynamically stable ONLY above 840 K (567°C) under low oxygen partial pressure; slowly disproportionates to Fe + Fe₃O₄ below 840 K!" },
      uses: "Dark green-black heat-absorbing glass tinting, ceramic glazes, steelmaking slag chemistry, and major component of Earth's lower mantle!",
      safety: "Finely divided FeO is pyrophoric in air."
    },
    {
      id: "FeS", formula: "FeS", name: "Iron(II) Sulfide", common: "Troilite", hi: "आयरन सल्फाइड",
      elements: { Fe: 1, S: 1 }, cat: "Sulfide", bond: "Ionic/Metallic", geometry: "Hexagonal NiAs structure",
      mp: 1467, bp: 1500, ph: "Insoluble (evolves H₂S in acid)",
      formationEq: "Fe(s) + S(s) —(Heat >550 K)→ FeS(s) + Heat",
      conditions: { minT: 550, maxT: 1400, env: ["inert", "air"], note: "Classic classroom synthesis: heating iron filings and yellow sulfur powder triggers an exothermic glow forming non-magnetic black FeS!" },
      uses: "Laboratory Kipp's apparatus generator for H₂S gas, ceramic coloring, steel free-machining additive, and hydrothermal vent origin-of-life chemistry.",
      safety: "Reacts with acids to release toxic H₂S gas."
    },
    {
      id: "FeS2", formula: "FeS₂", name: "Iron Disulfide", common: "Pyrite / Fool's Gold", hi: "आयरन पाइराइट (मूर्खों का सोना)",
      elements: { Fe: 1, S: 2 }, cat: "Disulfide Mineral", bond: "Ionic (Fe²⁺ S₂²⁻)", geometry: "Cubic Pyrite",
      mp: 1450, bp: 1450, ph: "Insoluble",
      formationEq: "FeS(s) + S(s) —(Hydrothermal / Inert, 400–700 K)→ FeS₂(s)",
      conditions: { minT: 350, maxT: 750, env: ["inert", "aqueous", "highP"], note: "Forms naturally in oxygen-free hydrothermal veins; roasting in air burns it to Fe₂O₃ + SO₂." },
      uses: "Cathode material in Energizer Ultimate Lithium (Li/FeS₂) AA batteries, historical sulfuric acid source, spark-generating wheel-lock mechanisms, and next-gen earth-abundant solar photovoltaic research.",
      safety: "Stable; weathering in coal mines produces acid mine drainage."
    },
    {
      id: "FeSO4", formula: "FeSO₄", name: "Iron(II) Sulfate", common: "Green Vitriol / Copperas", hi: "फेरस सल्फेट (हरा कसीस)",
      elements: { Fe: 1, S: 1, O: 4 }, cat: "Sulfate Salt", bond: "Ionic", geometry: "Monoclinic (Heptahydrate)",
      mp: 337, bp: 573, ph: "Weakly Acidic",
      formationEq: "Fe(s) + H₂SO₄(aq) → FeSO₄(aq) + H₂(g)↑   |   Fe + CuSO₄ → FeSO₄ + Cu",
      conditions: { minT: 273, maxT: 370, env: ["aqueous", "acidic"], note: "Forms pale-green crystals from iron + dilute sulfuric acid or displacement of copper sulfate." },
      uses: "Most widely prescribed oral iron supplement treating iron-deficiency anemia, lawn moss killer & chlorosis plant fertilizer, municipal water phosphate flocculant, and historic iron-gall ink!",
      safety: "Keep iron pills away from children (accidental overdose is dangerous)."
    },
    {
      id: "FeCl3", formula: "FeCl₃", name: "Iron(III) Chloride", common: "Ferric Chloride", hi: "फेरिक क्लोराइड",
      elements: { Fe: 1, Cl: 3 }, cat: "Halide / Lewis Acid", bond: "Partially Covalent (dimer Fe₂Cl₆)", geometry: "Hexagonal Layered",
      mp: 579, bp: 588, ph: "Strongly Acidic in Water",
      formationEq: "2Fe(s) + 3Cl₂(g) —(500–700 K)→ 2FeCl₃(s)",
      conditions: { minT: 480, maxT: 750, env: ["air", "inert"], note: "Direct chlorination of hot iron wire produces iridescent dark-green/purple FeCl₃ scales." },
      uses: "Copper etching for printed circuit boards (PCBs), municipal sewage & drinking-water coagulant, Lewis-acid catalyst in Friedel-Crafts organic chemistry, and artistic intaglio metal etching.",
      safety: "Corrosive and leaves stubborn rusty stains."
    },
    {
      id: "CuSO4", formula: "CuSO₄", name: "Copper(II) Sulfate", common: "Blue Vitriol / Bluestone", hi: "कॉपर सल्फेट (नीला थोथा)",
      elements: { Cu: 1, S: 1, O: 4 }, cat: "Sulfate Salt", bond: "Ionic + Hydrated Complex", geometry: "Triclinic (Pentahydrate)",
      mp: 383, bp: 923, ph: "Weakly Acidic (pH 4.0)",
      formationEq: "CuO(s) + H₂SO₄(aq) → CuSO₄(aq) + H₂O(l)   |   Cu + 2H₂SO₄(hot) → CuSO₄ + SO₂ + 2H₂O",
      conditions: { minT: 273, maxT: 500, env: ["aqueous", "acidic"], note: "Anhydrous CuSO₄ is white powder that turns vivid sapphire blue upon touching even a drop of water!" },
      uses: "Agricultural Bordeaux fungicide protecting vineyards/potatoes, copper electroplating & refining baths, Fehling's & Benedict's blood-sugar test reagents, swimming pool algaecide, and classic crystal-growing labs.",
      safety: "Harmful if swallowed; highly toxic to fish and aquatic invertebrates."
    },
    {
      id: "CuO", formula: "CuO", name: "Copper(II) Oxide", common: "Tenorite / Black Copper Oxide", hi: "कॉपर ऑक्साइड (काला)",
      elements: { Cu: 1, O: 1 }, cat: "Basic Oxide", bond: "Ionic / Covalent", geometry: "Monoclinic (Square-Planar Cu)",
      mp: 1599, bp: 2273, ph: "Basic (Insoluble)",
      formationEq: "2Cu(s) + O₂(g) —(600–1100 K)→ 2CuO(s)",
      conditions: { minT: 550, maxT: 1250, env: ["air"], note: "Forms black coating on heated copper in air; above 1300 K decomposes into red Cu₂O + O₂!" },
      uses: "Key building block of high-temperature cuprate superconductors (YBCO), blue/green ceramic & glass glazes, wood preservative, animal-feed trace mineral, and p-type semiconductor gas sensors.",
      safety: "Irritant dust; toxic to marine organisms."
    },
    {
      id: "Cu2O", formula: "Cu₂O", name: "Copper(I) Oxide", common: "Cuprite / Red Copper Oxide", hi: "क्यूप्रस ऑक्साइड (लाल)",
      elements: { Cu: 2, O: 1 }, cat: "Metal Oxide", bond: "Covalent / Ionic", geometry: "Cubic Cuprite",
      mp: 1508, bp: 2073, ph: "Insoluble",
      formationEq: "4Cu(s) + O₂(g) —(>1300 K or Low O₂)→ 2Cu₂O(s)",
      conditions: { minT: 1250, maxT: 1800, env: ["air", "inert"], note: "Favored over black CuO at high temperatures (>1300 K), low oxygen, or as brick-red precipitate in Benedict's/Fehling's reducing-sugar test!" },
      uses: "Marine anti-fouling ship-hull paint (prevents barnacles), early solid-state rectifier diodes (1924!), ruby-red glass coloring, and photocatalytic water-splitting research.",
      safety: "Toxic to aquatic organisms."
    },
    {
      id: "CuCO3", formula: "Cu₂(OH)₂CO₃", name: "Basic Copper(II) Carbonate", common: "Malachite / Copper Patina", hi: "मैलाकाइट (कॉपर कार्बोनेट)",
      elements: { Cu: 2, C: 1, O: 5, H: 2 }, cat: "Basic Carbonate", bond: "Ionic", geometry: "Monoclinic",
      mp: 473, bp: 473, ph: "Insoluble",
      formationEq: "2Cu(s) + H₂O(g) + CO₂(g) + O₂(g) → Cu₂(OH)₂CO₃(s)  [Ambient Weathering]",
      conditions: { minT: 273, maxT: 420, env: ["air", "aqueous"], note: "Slowly forms the iconic green patina protecting copper roofs and the Statue of Liberty; decomposes to black CuO + CO₂ + H₂O above 473 K." },
      uses: "Protective architectural green patina, ancient malachite gemstone & green artist pigment, blue-green fireworks colorant, and wood preservative.",
      safety: "Harmful if swallowed."
    },
    {
      id: "ZnO", formula: "ZnO", name: "Zinc Oxide", common: "Zinc White / Calamine", hi: "जिंक ऑक्साइड",
      elements: { Zn: 1, O: 1 }, cat: "Amphoteric Oxide", bond: "Covalent / Ionic", geometry: "Hexagonal Wurtzite",
      mp: 2248, bp: 2633, ph: "Amphoteric",
      formationEq: "2Zn(s) + O₂(g) —(>700 K)→ 2ZnO(s)",
      conditions: { minT: 650, maxT: 2200, env: ["air"], note: "Reversibly thermochromic: white at room temperature, turns bright yellow when heated above 600 K, and turns white again on cooling!" },
      uses: "Broad-spectrum physical UV sunscreen & soothing calamine/diaper-rash ointments, rubber tire vulcanization activator (~50% of global use!), varistor surge protectors, white paint pigment, and transparent semiconductors.",
      safety: "Skin-safe and widely used in dermatology; avoid inhaling hot fumes."
    },
    {
      id: "ZnSO4", formula: "ZnSO₄", name: "Zinc Sulfate", common: "White Vitriol", hi: "जिंक सल्फेट (सफेद थोथा)",
      elements: { Zn: 1, S: 1, O: 4 }, cat: "Sulfate Salt", bond: "Ionic", geometry: "Orthorhombic",
      mp: 373, bp: 953, ph: "Weakly Acidic",
      formationEq: "Zn(s) + H₂SO₄(aq) → ZnSO₄(aq) + H₂(g)↑",
      conditions: { minT: 273, maxT: 400, env: ["aqueous", "acidic"], note: "Classic lab hydrogen gas generation reaction." },
      uses: "WHO Essential Medicine reducing childhood diarrhea mortality, agricultural zinc soil supplement, rayon textile coagulation bath, zinc electroplating, and animal feed.",
      safety: "Eye irritant; safe in medical supplement doses."
    },
    {
      id: "ZnS", formula: "ZnS", name: "Zinc Sulfide", common: "Sphalerite / Glow Phosphor", hi: "जिंक सल्फाइड",
      elements: { Zn: 1, S: 1 }, cat: "Sulfide Semiconductor", bond: "Covalent / Ionic", geometry: "Zinc Blende (Cubic) / Wurtzite",
      mp: 2123, bp: 2123, ph: "Insoluble",
      formationEq: "Zn(s) + S(s) —(Heat >600 K)→ ZnS(s)   |   Zn²⁺ + H₂S → ZnS↓",
      conditions: { minT: 280, maxT: 1500, env: ["inert", "aqueous", "alkaline"], note: "Exothermic direct reaction of Zn + S powder (even used as amateur rocket candy!) or precipitation in alkaline sulfide." },
      uses: "Glow-in-the-dark luminescent phosphors (doped with Cu/Ag), X-ray scintillation screens (Rutherford discovered the atomic nucleus using a ZnS screen!), infrared thermal camera windows, and white lithopone pigment.",
      safety: "Low toxicity; avoid mixing with strong acids (releases H₂S)."
    },
    {
      id: "Al2O3", formula: "Al₂O₃", name: "Aluminium Oxide", common: "Alumina / Corundum / Sapphire / Ruby", hi: "एल्युमिनियम ऑक्साइड (एल्यूमिना / नीलम / माणिक)",
      elements: { Al: 2, O: 3 }, cat: "Amphoteric Oxide", bond: "Ionic / Covalent Network", geometry: "Trigonal Corundum",
      mp: 2345, bp: 3250, ph: "Amphoteric (Insoluble)",
      formationEq: "4Al(s) + 3O₂(g) → 2Al₂O₃(s)   |   Fe₂O₃ + 2Al —(Thermite)→ 2Fe + Al₂O₃",
      conditions: { minT: 250, maxT: 2500, env: ["air"], note: "Instantly passivates exposed aluminum at room temp; releases huge energy (-1676 kJ/mol) in thermite combustion!" },
      uses: "Feedstock electrolyzed into pure aluminum metal, sandpaper & grinding abrasives (Mohs 9 hardness — second only to diamond!), synthetic sapphire scratch-proof watch/phone screens & ruby lasers, catalyst support, and bulletproof ceramic armor.",
      safety: "Chemically inert and non-toxic."
    },
    {
      id: "AlCl3", formula: "AlCl₃", name: "Aluminium Chloride", common: "Aluminium Trichloride", hi: "एल्युमिनियम क्लोराइड",
      elements: { Al: 1, Cl: 3 }, cat: "Lewis Acid Halide", bond: "Covalent Dimer (Al₂Cl₆)", geometry: "Octahedral (solid) / Dimeric (liquid/gas)",
      mp: 465.7, bp: 453, ph: "Strongly Acidic in Water",
      formationEq: "2Al(s) + 3Cl₂(g) —(500–900 K)→ 2AlCl₃(s)",
      conditions: { minT: 450, maxT: 900, env: ["inert", "air"], note: "Anhydrous AlCl₃ fumes in humid air and reacts violently with water; sublimes at 453 K." },
      uses: "Workhorse Lewis-acid catalyst for Friedel-Crafts petrochemical & pharmaceutical synthesis, antiperspirant active ingredient (hydrated/chlorohydrate), and synthetic rubber production.",
      safety: "Anhydrous solid is violently moisture-reactive and corrosive."
    },
    {
      id: "Al(OH)3", formula: "Al(OH)₃", name: "Aluminium Hydroxide", common: "Gibbsite / Antacid Gel", hi: "एल्युमिनियम हाइड्रॉक्साइड",
      elements: { Al: 1, O: 3, H: 3 }, cat: "Amphoteric Hydroxide", bond: "Ionic / Layered H-bonded", geometry: "Monoclinic Layered",
      mp: 573, bp: 573, ph: "Amphoteric (dissolves in acid AND strong base)",
      formationEq: "AlCl₃(aq) + 3NaOH(aq) → Al(OH)₃(s)↓ + 3NaCl(aq)",
      conditions: { minT: 273, maxT: 480, env: ["aqueous", "alkaline"], note: "Gelatinous white precipitate that re-dissolves in excess NaOH to form sodium aluminate Na[Al(OH)₄]; dehydrates to Al₂O₃ above 573 K." },
      uses: "Over-the-counter stomach antacids, vaccine adjuvant boosting immune response, world's #1 halogen-free flame retardant for plastics/carpets (releases cooling water vapor at 200°C), and water purification flocculant.",
      safety: "Very low toxicity."
    },

    // ==================== SILVER, GOLD, LEAD, MERCURY, SILICON, BORON, TITANIUM, NOBLE GAS ====================
    {
      id: "AgNO3", formula: "AgNO₃", name: "Silver Nitrate", common: "Lunar Caustic", hi: "सिल्वर नाइट्रेट",
      elements: { Ag: 1, N: 1, O: 3 }, cat: "Nitrate Salt", bond: "Ionic", geometry: "Orthorhombic",
      mp: 485, bp: 713, ph: "Neutral",
      formationEq: "3Ag(s) + 4HNO₃(aq) → 3AgNO₃(aq) + NO(g) + 2H₂O(l)",
      conditions: { minT: 273, maxT: 450, env: ["aqueous", "acidic"], note: "Light-sensitive white crystals; classic halide-ion test reagent." },
      uses: "Indelible voter-ink marking fingers during democratic elections (especially in India!), medical cauterizing sticks for wounds/warts, silver mirror making (Tollens' reagent), halide chemical analysis, and photographic emulsion precursor.",
      safety: "Corrosive oxidizer; turns skin dark purple-black upon UV sunlight exposure."
    },
    {
      id: "AgCl", formula: "AgCl", name: "Silver Chloride", common: "Chlorargyrite / Horn Silver", hi: "सिल्वर क्लोराइड",
      elements: { Ag: 1, Cl: 1 }, cat: "Photosensitive Halide", bond: "Ionic", geometry: "Face-Centered Cubic",
      mp: 728, bp: 1820, ph: "Insoluble",
      formationEq: "AgNO₃(aq) + NaCl(aq) → AgCl(s)↓ + NaNO₃(aq)",
      conditions: { minT: 273, maxT: 700, env: ["aqueous", "acidic"], note: "Forms instant curdy white precipitate; darkens into metallic silver + Cl₂ when exposed to UV light!" },
      uses: "Photochromic eyeglasses (darkens automatically in sunlight, clears indoors!), reference Ag/AgCl pH & ECG medical electrodes, traditional photographic paper, and antimicrobial wound bandages.",
      safety: "Low toxicity."
    },
    {
      id: "AgBr", formula: "AgBr", name: "Silver Bromide", common: "Bromyrite", hi: "सिल्वर ब्रोमाइड",
      elements: { Ag: 1, Br: 1 }, cat: "Photosensitive Halide", bond: "Ionic", geometry: "Face-Centered Cubic",
      mp: 705, bp: 1775, ph: "Insoluble",
      formationEq: "AgNO₃(aq) + KBr(aq) → AgBr(s)↓ + KNO₃(aq)",
      conditions: { minT: 273, maxT: 680, env: ["aqueous"], note: "Pale yellow light-sensitive precipitate — extraordinarily sensitive to visible photons!" },
      uses: "Core light-capturing crystal in black-and-white & color cinema photographic film and X-ray films, plus infrared optical components.",
      safety: "Low toxicity."
    },
    {
      id: "PbI2", formula: "PbI₂", name: "Lead(II) Iodide", common: "Golden Rain Crystals", hi: "लेड आयोडाइड (गोल्डन रेन)",
      elements: { Pb: 1, I: 2 }, cat: "Halide Semiconductor", bond: "Layered Ionic/Covalent", geometry: "Hexagonal Layered",
      mp: 675, bp: 1145, ph: "Sparingly Soluble",
      formationEq: "Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s)↓ + 2KNO₃(aq)",
      conditions: { minT: 273, maxT: 400, env: ["aqueous"], note: "Famous 'Golden Rain' experiment: dissolves in hot water and recrystallizes on cooling into shimmering hexagonal gold spangles!" },
      uses: "Precursor for record-breaking next-generation Halide Perovskite solar cells (>26% efficiency!), high-energy X-ray & gamma-ray photon detectors, and gold-leaf mosaic pigment.",
      safety: "Toxic heavy-metal lead compound; handle with gloves and dispose safely."
    },
    {
      id: "Pb(NO3)2", formula: "Pb(NO₃)₂", name: "Lead(II) Nitrate", common: "Lead Nitrate", hi: "लेड नाइट्रेट",
      elements: { Pb: 1, N: 2, O: 6 }, cat: "Nitrate Salt", bond: "Ionic", geometry: "Cubic",
      mp: 743, bp: 743, ph: "Weakly Acidic",
      formationEq: "PbO(s) + 2HNO₃(aq) → Pb(NO₃)₂(aq) + H₂O(l)",
      conditions: { minT: 273, maxT: 650, env: ["aqueous", "acidic"], note: "Thermally decomposes with crackling noise (decrepitation) at 743 K into yellow PbO + brown NO₂ + O₂!" },
      uses: "Gold cyanidation ore-leaching booster, laboratory reagent for Golden Rain precipitation, and specialty heat stabilizer.",
      safety: "Toxic heavy metal and oxidizer."
    },
    {
      id: "PbO2", formula: "PbO₂", name: "Lead(IV) Dioxide", common: "Plattnerite", hi: "लेड डाइऑक्साइड",
      elements: { Pb: 1, O: 2 }, cat: "Amphoteric Oxidizer", bond: "Covalent / Ionic", geometry: "Tetragonal Rutile",
      mp: 563, bp: 563, ph: "Insoluble Oxidizer",
      formationEq: "PbSO₄ + 2H₂O —(Electrolysis Charge)→ PbO₂ + H₂SO₄ + Pb",
      conditions: { minT: 250, maxT: 540, env: ["electrolysis", "acidic", "aqueous"], note: "Formed on the positive cathode plate when charging every automotive lead-acid battery!" },
      uses: "Positive electrode active material inside billions of car/UPS lead-acid batteries, sulfide rubber curing agent, and electrochemical wastewater oxidation anodes.",
      safety: "Toxic lead compound & strong oxidizer."
    },
    {
      id: "SiO2", formula: "SiO₂", name: "Silicon Dioxide", common: "Silica / Quartz / Sand", hi: "सिलिकॉन डाइऑक्साइड (क्वार्ट्ज़ / रेत)",
      elements: { Si: 1, O: 2 }, cat: "Covalent Network Oxide", bond: "3D Covalent Network", geometry: "Tetrahedral SiO₄ Network",
      mp: 1986, bp: 3223, ph: "Weakly Acidic (reacts with HF & molten NaOH)",
      formationEq: "Si(s) + O₂(g) —(>1000 K)→ SiO₂(s)",
      conditions: { minT: 800, maxT: 2500, env: ["air"], note: "Thermally grown ultra-thin SiO₂ on silicon wafers forms the insulating gate layer of microelectronics; makes up ~59% of Earth's crust!" },
      uses: "Window/bottle/laboratory glass, concrete sand, ultra-transparent fiber-optic cables spanning oceans, piezoelectric quartz watch oscillators, silica-gel desiccant packets, and toothpaste abrasives.",
      safety: "Inert solid; chronic inhalation of fine crystalline quartz dust causes silicosis."
    },
    {
      id: "SiC", formula: "SiC", name: "Silicon Carbide", common: "Carborundum / Moissanite", hi: "सिलिकॉन कार्बाइड (कार्बोरंडम)",
      elements: { Si: 1, C: 1 }, cat: "Ceramic Carbide", bond: "3D Covalent Network", geometry: "Tetrahedral (Diamond-like)",
      mp: 3003, bp: 3003, ph: "Chemically Inert",
      formationEq: "SiO₂(s) + 3C(s) —(2300–2700 K Acheson Furnace)→ SiC(s) + 2CO(g)",
      conditions: { minT: 2000, maxT: 2800, env: ["inert"], note: "Requires extreme electric resistance furnace temperatures (>2000 K) in reducing atmosphere." },
      uses: "High-efficiency EV inverter power semiconductors (Tesla/modern EVs!), diamond-like Moissanite jewelry (Mohs 9.25), supercar carbon-ceramic brake discs, industrial grinding wheels, and space telescope mirrors.",
      safety: "Inert and non-toxic."
    },
    {
      id: "TiO2", formula: "TiO₂", name: "Titanium Dioxide", common: "Titania / Titanium White", hi: "टाइटेनियम डाइऑक्साइड",
      elements: { Ti: 1, O: 2 }, cat: "Photocatalytic Oxide", bond: "Ionic / Covalent", geometry: "Tetragonal (Rutile / Anatase)",
      mp: 2116, bp: 3245, ph: "Inert Amphoteric",
      formationEq: "Ti(s) + O₂(g) —(>800 K)→ TiO₂(s)   |   TiCl₄ + O₂ → TiO₂ + 2Cl₂",
      conditions: { minT: 700, maxT: 2000, env: ["air"], note: "Ultra-high refractive index (2.7, higher than diamond!) scatters visible light with brilliant whiteness." },
      uses: "World's premier brilliant white pigment in paints, paper, plastics & toothpaste, physical UV-blocking sunscreen, self-cleaning photocatalytic architectural glass (destroys grime under sunlight!), and water splitting.",
      safety: "Chemically inert; avoid inhaling ultra-fine nanoparticle dust."
    },
    {
      id: "H3BO3", formula: "H₃BO₃", name: "Boric Acid", common: "Hydrogen Borate / Carrom Powder", hi: "बोरिक अम्ल",
      elements: { H: 3, B: 1, O: 3 }, cat: "Lewis Weak Acid", bond: "Planar H-Bonded Sheets", geometry: "Trigonal Planar",
      mp: 444, bp: 573, ph: "Weakly Acidic (pH 5.1)",
      formationEq: "Na₂B₄O₇·10H₂O + H₂SO₄ → 4H₃BO₃ + Na₂SO₄ + 5H₂O",
      conditions: { minT: 273, maxT: 420, env: ["aqueous", "acidic"], note: "Slippery layered sheets feel soapy — classic smooth carrom-board powder!" },
      uses: "Pressurized-water nuclear reactor neutron absorber (controls fission rate!), mild antiseptic eyewash, cockroach/ant pest control, borosilicate fiberglass manufacture, green-flame pyrotechnics, and carrom-board dry lubricant.",
      safety: "Low acute toxicity externally; toxic if ingested in significant amounts."
    },
    {
      id: "Na2B4O7", formula: "Na₂B₄O₇", name: "Sodium Tetraborate", common: "Borax / Suhaga", hi: "बोरेक्स (सुहागा)",
      elements: { Na: 2, B: 4, O: 7 }, cat: "Borate Salt", bond: "Ionic + Polyborate Cage", geometry: "Monoclinic (Decahydrate)",
      mp: 1016, bp: 1848, ph: "Mildly Basic (pH 9.2)",
      formationEq: "2NaOH + 4H₃BO₃ → Na₂B₄O₇ + 7H₂O",
      conditions: { minT: 280, maxT: 950, env: ["aqueous", "alkaline"], note: "Classic borax-bead test identifies transition metals by vivid glass colors in a flame!" },
      uses: "Laundry booster & water softener, metallurgical flux for gold smelting & blacksmith forge-welding, fiberglass & Pyrex enamel, DIY PVA slime cross-linker, and pH calibration buffer.",
      safety: "Keep out of reach of children; irritant if ingested."
    },
    {
      id: "Cr2O3", formula: "Cr₂O₃", name: "Chromium(III) Oxide", common: "Chrome Green / Eskolaite", hi: "क्रोमियम ऑक्साइड (हरा)",
      elements: { Cr: 2, O: 3 }, cat: "Amphoteric Oxide", bond: "Ionic / Covalent", geometry: "Corundum Trigonal",
      mp: 2708, bp: 4273, ph: "Inert Amphoteric",
      formationEq: "(NH₄)₂Cr₂O₇(s) —(Ignite >450 K)→ Cr₂O₃(s) + N₂(g) + 4H₂O(g)  ['Chemical Volcano'!]",
      conditions: { minT: 450, maxT: 2200, env: ["air"], note: "Spontaneously passivates stainless steel; famous 'ammonium dichromate volcano' erupts glowing sparks leaving fluffy green Cr₂O₃ ash!" },
      uses: "Ultra-permanent green pigment in US dollar currency ink & military camouflage, razor-stropping green polishing compound, stainless-steel anti-rust passive film, and ceramic refractories.",
      safety: "Cr(III) oxide is low-toxicity (unlike hazardous Cr(VI) chromates)."
    },
    {
      id: "MnO2", formula: "MnO₂", name: "Manganese Dioxide", common: "Pyrolusite", hi: "मैंगनीज डाइऑक्साइड",
      elements: { Mn: 1, O: 2 }, cat: "Oxide / Catalyst / Oxidizer", bond: "Ionic / Covalent", geometry: "Tetragonal Rutile",
      mp: 808, bp: 808, ph: "Insoluble",
      formationEq: "Mn(s) + O₂(g) → MnO₂(s)   |   2KMnO₄ —(Δ)→ K₂MnO₄ + MnO₂ + O₂",
      conditions: { minT: 300, maxT: 780, env: ["air", "aqueous"], note: "Potent heterogeneous catalyst decomposing H₂O₂ instantaneously into O₂ + H₂O; loses O₂ to form Mn₂O₃ above 808 K." },
      uses: "Positive cathode in billions of alkaline & zinc-carbon dry-cell batteries, decolorizing green iron tints in clear glass, laboratory O₂-generation catalyst, and brick/ceramic dark pigments.",
      safety: "Oxidizer; avoid inhaling fine MnO₂ dust."
    },
    {
      id: "HgS", formula: "HgS", name: "Mercury(II) Sulfide", common: "Cinnabar / Vermilion", hi: "मरक्यूरिक सल्फाइड (सिंदूर / हिंगुल)",
      elements: { Hg: 1, S: 1 }, cat: "Sulfide Mineral", bond: "Covalent", geometry: "Trigonal (Red) / Cubic (Black)",
      mp: 853, bp: 853, ph: "Virtually Insoluble",
      formationEq: "Hg(l) + S(s) → HgS(s)",
      conditions: { minT: 280, maxT: 750, env: ["air", "inert"], note: "Primary natural ore of mercury; sublimes at 853 K and roasts in air to yield liquid Hg + SO₂." },
      uses: "Primary mined ore of elemental mercury, historic bright scarlet 'Vermilion' artist pigment used in Renaissance paintings and ancient lacquerware.",
      safety: "Insoluble so far less absorbed than soluble Hg salts, yet still a hazardous mercury compound (modern vermilion uses non-toxic substitutes)."
    },
    {
      id: "XeF2", formula: "XeF₂", name: "Xenon Difluoride", common: "Xenon Difluoride", hi: "ज़ेनॉन डाइफ्लोराइड",
      elements: { Xe: 1, F: 2 }, cat: "Noble Gas Compound", bond: "3c-4e Hypervalent Covalent", geometry: "Linear (180°)",
      mp: 402, bp: 387.5, ph: "Hydrolyzes in Water",
      formationEq: "Xe(g) + F₂(g) —(UV Light / 670 K, Excess Xe)→ XeF₂(s)",
      conditions: { minT: 300, maxT: 700, env: ["catalyst", "highP", "inert"], note: "Proves noble gases CAN react under strong fluorinating & UV/thermal conditions! Excess F₂ at 670 K yields XeF₄ and at 50 atm yields XeF₆." },
      uses: "Precision isotropic dry-etching of silicon MEMS micro-machines (microphones, accelerometers in smartphones!) and selective organic fluorinating reagent (synthesizing anticancer drug 5-fluorouracil).",
      safety: "Powerful oxidizer; reacts with moisture releasing toxic HF."
    },
    {
      id: "XeF4", formula: "XeF₄", name: "Xenon Tetrafluoride", common: "Xenon Tetrafluoride", hi: "ज़ेनॉन टेट्राफ्लोराइड",
      elements: { Xe: 1, F: 4 }, cat: "Noble Gas Compound", bond: "3c-4e Hypervalent Covalent", geometry: "Square Planar",
      mp: 390, bp: 389, ph: "Reacts violently with water",
      formationEq: "Xe(g) + 2F₂(g) —(670 K, 6 atm, Ni vessel)→ XeF₄(s)",
      conditions: { minT: 600, maxT: 750, env: ["highP", "inert"], note: "First binary noble-gas compound ever discovered (1962, Argonne National Lab) — requires 1:5 Xe:F₂ at 673 K and 6 atm!" },
      uses: "Degrading silicone rubber impurities in trace metal analysis and fundamental hypervalent quantum-bonding research.",
      safety: "Violent fluorinating oxidizer; hydrolysis produces explosive XeO₃!"
    },
    {
      id: "WC", formula: "WC", name: "Tungsten Carbide", common: "Cemented Carbide / Widia", hi: "टंगस्टन कार्बाइड",
      elements: { W: 1, C: 1 }, cat: "Interstitial Carbide", bond: "Metallic + Covalent", geometry: "Hexagonal",
      mp: 3143, bp: 6273, ph: "Chemically Inert",
      formationEq: "W(s) + C(s) —(1700–1900 K, H₂/Inert)→ WC(s)",
      conditions: { minT: 1650, maxT: 2300, env: ["inert"], note: "Direct carburization of tungsten powder with carbon in hydrogen/vacuum furnace at 1800 K." },
      uses: "Ultra-hard CNC machining inserts, tunnel-boring & oil-drill bits, ballpoint pen rolling balls, scratch-proof wedding bands, and surgical instruments (Mohs 9–9.5!).",
      safety: "Inert solid; cobalt-binder dust is an inhalation hazard during grinding."
    },
    {
      id: "GaN", formula: "GaN", name: "Gallium Nitride", common: "Blue LED Semiconductor", hi: "गैलियम नाइट्राइड",
      elements: { Ga: 1, N: 1 }, cat: "III-V Semiconductor", bond: "Polar Covalent", geometry: "Hexagonal Wurtzite",
      mp: 2773, bp: 2773, ph: "Chemically Inert",
      formationEq: "2Ga(l) + 2NH₃(g) —(1250–1350 K, MOCVD)→ 2GaN(s) + 3H₂(g)",
      conditions: { minT: 1150, maxT: 1500, env: ["inert", "catalyst"], note: "Grown epitaxially at ~1300 K; Akasaki, Amano & Nakamura won the 2014 Physics Nobel Prize for GaN blue LEDs!" },
      uses: "Energy-saving white/blue LED lighting transforming global electricity usage, ultra-compact fast USB-C phone/laptop chargers, 5G telecom amplifiers, and Blu-ray violet lasers.",
      safety: "Chemically inert solid."
    },
    {
      id: "GaAs", formula: "GaAs", name: "Gallium Arsenide", common: "High-Speed RF Semiconductor", hi: "गैलियम आर्सेनाइड",
      elements: { Ga: 1, As: 1 }, cat: "III-V Semiconductor", bond: "Polar Covalent", geometry: "Zinc Blende Cubic",
      mp: 1511, bp: 1511, ph: "Insoluble",
      formationEq: "Ga(l) + As(g) —(1520 K, Inert)→ GaAs(s)",
      conditions: { minT: 1200, maxT: 1600, env: ["inert", "highP"], note: "Synthesized at ~1520 K under controlled arsenic vapor pressure; electrons move 6× faster than in silicon!" },
      uses: "Smartphone 5G/Wi-Fi radio-frequency power chips, world-record efficiency spacecraft/satellite solar panels (Mars Ingenuity helicopter!), infrared LEDs, and laser diodes.",
      safety: "Solid chips are safe; arsenic dust during manufacturing is strictly regulated."
    },
    {
      id: "UF6", formula: "UF₆", name: "Uranium Hexafluoride", common: "Hex", hi: "यूरेनियम हेक्साफ्लोराइड",
      elements: { U: 1, F: 6 }, cat: "Actinide Halide", bond: "Covalent Octahedral", geometry: "Octahedral",
      mp: 337.2, bp: 329.7, ph: "Reacts vigorously with H₂O",
      formationEq: "UF₄(s) + F₂(g) —(600 K)→ UF₆(g)",
      conditions: { minT: 500, maxT: 750, env: ["inert"], note: "Sublimes directly into a heavy gas at just 56.5°C (329.7 K) — enabling gas-centrifuge separation of fissile ²³⁵U from ²³⁸U!" },
      uses: "Global nuclear fuel cycle enrichment feedstock powering low-carbon nuclear electricity reactors.",
      safety: "Radioactive AND severely chemically toxic/corrosive (reacts with moisture to release HF + toxic UO₂F₂)."
    },
    {
      id: "NaClO3", formula: "NaClO₃", name: "Sodium Chlorate", common: "Chlorate Oxidizer", hi: "सोडियम क्लोरेट",
      elements: { Na: 1, Cl: 1, O: 3 }, cat: "Chlorate Oxidizer", bond: "Ionic + Pyramidal ClO₃⁻", geometry: "Cubic",
      mp: 521, bp: 573, ph: "Neutral",
      formationEq: "3Cl₂(g) + 6NaOH(aq) —(Hot >345 K)→ NaClO₃(aq) + 5NaCl(aq) + 3H₂O",
      conditions: { minT: 340, maxT: 400, env: ["aqueous", "alkaline", "electrolysis"], note: "Temperature-controlled selectivity! Cold NaOH + Cl₂ makes bleach (NaClO), whereas HOT NaOH + Cl₂ (>345 K) yields NaClO₃!" },
      uses: "Generates chlorine dioxide (ClO₂) for elemental-chlorine-free white paper bleaching, emergency commercial-aircraft passenger oxygen candles (decomposes to release breathable O₂!), and non-selective herbicide.",
      safety: "Powerful oxidizer; explosive when mixed with organic dust or sugar."
    },
    {
      id: "Ca(ClO)2", formula: "Ca(ClO)₂", name: "Calcium Hypochlorite", common: "Bleaching Powder", hi: "कैल्शियम हाइपोक्लोराइट (ब्लीचिंग पाउडर)",
      elements: { Ca: 1, Cl: 2, O: 2 }, cat: "Oxidizing Disinfectant", bond: "Ionic", geometry: "Tetragonal",
      mp: 373, bp: 448, ph: "Basic Oxidizer",
      formationEq: "2Ca(OH)₂(s) + 2Cl₂(g) → Ca(ClO)₂(s) + CaCl₂(s) + 2H₂O(l)",
      conditions: { minT: 280, maxT: 325, env: ["air", "alkaline"], note: "Passing chlorine gas over dry slaked lime at ~310 K." },
      uses: "Drinking-water emergency sanitation, swimming pool chlorine tablets (higher available chlorine than liquid bleach), municipal sewage disinfection, and cotton/linen bleaching.",
      safety: "Strong oxidizer & corrosive; keep dry and away from acids/organics."
    },
    {
      id: "Fe(OH)3", formula: "Fe(OH)₃", name: "Iron(III) Hydroxide", common: "Ferric Hydroxide / Ochre", hi: "फेरिक हाइड्रॉक्साइड",
      elements: { Fe: 1, O: 3, H: 3 }, cat: "Insoluble Hydroxide", bond: "Ionic", geometry: "Amorphous / Goethite",
      mp: 408, bp: 408, ph: "Weakly Basic (Insoluble)",
      formationEq: "FeCl₃(aq) + 3NaOH(aq) → Fe(OH)₃(s)↓ + 3NaCl(aq)",
      conditions: { minT: 273, maxT: 380, env: ["aqueous", "alkaline"], note: "Instant reddish-brown gelatinous precipitate; dehydrates upon heating to red Fe₂O₃." },
      uses: "Arsenic & phosphate adsorbent filter media purifying contaminated rural drinking water, yellow-brown earth pigments, and aquarium phosphate remover.",
      safety: "Non-toxic."
    },
    {
      id: "Cu(OH)2", formula: "Cu(OH)₂", name: "Copper(II) Hydroxide", common: "Blue Copper Hydroxide", hi: "कॉपर हाइड्रॉक्साइड",
      elements: { Cu: 1, O: 2, H: 2 }, cat: "Weak Base", bond: "Ionic", geometry: "Orthorhombic",
      mp: 353, bp: 353, ph: "Insoluble Base",
      formationEq: "CuSO₄(aq) + 2NaOH(aq) → Cu(OH)₂(s)↓ + Na₂SO₄(aq)",
      conditions: { minT: 273, maxT: 345, env: ["aqueous", "alkaline"], note: "Vivid sky-blue precipitate at cool temperatures; gentle warming (>353 K) dehydrates it directly into black CuO + H₂O!" },
      uses: "Organic-approved agricultural fungicide/bactericide, Schweizer's reagent (with NH₃) dissolving cellulose to spin rayon fibers, and blue ceramic pigment.",
      safety: "Harmful if ingested; toxic to aquatic life."
    },
    {
      id: "Na2S2O3", formula: "Na₂S₂O₃", name: "Sodium Thiosulfate", common: "Hypo (Photographic Fixer)", hi: "सोडियम थायोसल्फेट (हाइपो)",
      elements: { Na: 2, S: 2, O: 3 }, cat: "Thiosulfate Salt", bond: "Ionic + Tetrahedral S₂O₃²⁻", geometry: "Monoclinic",
      mp: 321.4, bp: 373, ph: "Neutral / Slightly Basic",
      formationEq: "Na₂SO₃(aq) + S(s) —(Boil 370 K)→ Na₂S₂O₃(aq)",
      conditions: { minT: 340, maxT: 380, env: ["aqueous", "alkaline"], note: "Boiling aqueous sodium sulfite with elemental sulfur." },
      uses: "Life-saving medical antidote for cyanide poisoning, aquarium water dechlorinator (instantly neutralizes Cl₂/chloramine!), analog photographic film fixer, and iodometric titration standard.",
      safety: "Very low toxicity; WHO Essential Medicine."
    },
    {
      id: "KClO3", formula: "KClO₃", name: "Potassium Chlorate", common: "Berthollet's Salt", hi: "पोटैशियम क्लोरेट",
      elements: { K: 1, Cl: 1, O: 3 }, cat: "Strong Oxidizer", bond: "Ionic", geometry: "Monoclinic",
      mp: 629, bp: 673, ph: "Neutral",
      formationEq: "3Cl₂ + 6KOH —(Hot >345 K)→ KClO₃ + 5KCl + 3H₂O",
      conditions: { minT: 340, maxT: 420, env: ["aqueous", "alkaline"], note: "Decomposes rapidly above 640 K (or 500 K with MnO₂ catalyst) releasing pure oxygen gas — classic lab O₂ preparation!" },
      uses: "Safety match heads (oxidizer igniting on red-phosphorus striker strip), laboratory oxygen generation, fireworks & smoke grenades, and disinfectant mouthwashes.",
      safety: "Powerful oxidizer — forms friction-sensitive explosive mixtures with sugar, sulfur, or phosphorus!"
    },
    {
      id: "NH4OH", formula: "NH₄OH", name: "Ammonium Hydroxide", common: "Aqueous Ammonia / Liquor Ammonia", hi: "अमोनियम हाइड्रॉक्साइड",
      elements: { N: 1, H: 5, O: 1 }, cat: "Weak Base", bond: "Equilibrium NH₃(aq) + H₂O", geometry: "Aqueous Ion Pair",
      mp: 215, bp: 310, ph: "Basic (pH 11.6)",
      formationEq: "NH₃(g) + H₂O(l) ⇌ NH₄⁺(aq) + OH⁻(aq)",
      conditions: { minT: 260, maxT: 320, env: ["aqueous", "alkaline"], note: "Extremely soluble in cold water; heating drives out pungent NH₃ gas." },
      uses: "Streak-free household glass & surface cleaners, analytical qualitative metal-ion separation (forms royal-blue [Cu(NH₃)₄]²⁺!), textile/dye pH adjuster, and food leavening.",
      safety: "Corrosive to eyes and emits choking ammonia vapor; NEVER mix with bleach."
    },
    {
      id: "SiH4", formula: "SiH₄", name: "Silane", common: "Silicon Tetrahydride", hi: "सिलेन",
      elements: { Si: 1, H: 4 }, cat: "Covalent Hydride", bond: "Covalent", geometry: "Tetrahedral",
      mp: 88, bp: 161.2, ph: "Neutral",
      formationEq: "Mg₂Si(s) + 4HCl(aq) → SiH₄(g) + 2MgCl₂(aq)",
      conditions: { minT: 250, maxT: 700, env: ["inert", "acidic"], note: "Unlike stable methane (CH₄), SiH₄ is violently pyrophoric — ignites spontaneously upon touching air!" },
      uses: "Chemical Vapor Deposition (CVD) depositing ultrapure polycrystalline silicon for solar cells & microchips, and hydrophobic glass/stone water-repellent coatings.",
      safety: "Spontaneously flammable/explosive pyrophoric gas in air."
    },
    {
      id: "NaF", formula: "NaF", name: "Sodium Fluoride", common: "Dental Fluoride", hi: "सोडियम फ्लोराइड",
      elements: { Na: 1, F: 1 }, cat: "Halide Salt", bond: "Ionic", geometry: "Face-Centered Cubic",
      mp: 1266, bp: 1977, ph: "Weakly Basic",
      formationEq: "NaOH(aq) + HF(aq) → NaF(aq) + H₂O(l)",
      conditions: { minT: 273, maxT: 1200, env: ["aqueous", "acidic", "alkaline"], note: "Forms high-lattice-energy ionic crystal." },
      uses: "Toothpaste & municipal water fluoridation (converts tooth hydroxyapatite into acid-resistant fluorapatite preventing cavities!), steel/aluminum metallurgy flux, and optical UV lenses.",
      safety: "Safe in trace dental levels; toxic if swallowed in gram quantities."
    },
    {
      id: "CaF2", formula: "CaF₂", name: "Calcium Fluoride", common: "Fluorite / Fluorspar", hi: "कैल्शियम फ्लोराइड (फ्लोराइट)",
      elements: { Ca: 1, F: 2 }, cat: "Halide Mineral", bond: "Ionic", geometry: "Cubic Fluorite",
      mp: 1691, bp: 2806, ph: "Insoluble",
      formationEq: "Ca(OH)₂ + 2HF → CaF₂(s)↓ + 2H₂O",
      conditions: { minT: 273, maxT: 1600, env: ["aqueous", "air"], note: "Gives the phenomenon 'fluorescence' its very name — glows vividly violet under UV light!" },
      uses: "Primary industrial source of HF and fluorine chemicals, apochromatic high-end camera/telescope & UV excimer lithography lenses, and steelmaking slag flux.",
      safety: "Insoluble and low toxicity."
    },
    {
      id: "SnO2", formula: "SnO₂", name: "Tin(IV) Oxide", common: "Cassiterite", hi: "टिन ऑक्साइड",
      elements: { Sn: 1, O: 2 }, cat: "Amphoteric Semiconductor Oxide", bond: "Covalent / Ionic", geometry: "Tetragonal Rutile",
      mp: 1903, bp: 2173, ph: "Insoluble",
      formationEq: "Sn(l) + O₂(g) —(>800 K)→ SnO₂(s)",
      conditions: { minT: 700, maxT: 1800, env: ["air"], note: "Wide-bandgap transparent n-type semiconductor." },
      uses: "Transparent conducting ITO touchscreens (with In₂O₃) & defogging airplane windshields, carbon-monoxide & combustible gas alarm sensors, opaque white ceramic glazes, and marble polishing putty.",
      safety: "Low toxicity."
    },
    {
      id: "AuCl3", formula: "HAuCl₄", name: "Chloroauric Acid", common: "Gold Chloride in Aqua Regia", hi: "क्लोरोऑरिक अम्ल (एक्वा रेजिया में सोना)",
      elements: { H: 1, Au: 1, Cl: 4 }, cat: "Coordination Acid", bond: "Coordinate Covalent", geometry: "Square Planar [AuCl₄]⁻",
      mp: 303, bp: 527, ph: "Strongly Acidic",
      formationEq: "Au(s) + HNO₃ + 4HCl —(Aqua Regia)→ HAuCl₄(aq) + NO(g)↑ + 2H₂O",
      conditions: { minT: 290, maxT: 360, env: ["acidic", "aqueous"], note: "Neither HNO₃ nor HCl alone can dissolve gold — ONLY their 1:3 synergistic mixture (Aqua Regia) succeeds!" },
      uses: "Electrolytic Wohlwill gold refining to 99.999% purity, synthesizing gold nanoparticles for rapid lateral-flow COVID/pregnancy diagnostic strips, and gold electroplating.",
      safety: "Corrosive; stains skin purple via reduction to colloidal gold."
    },
    {
      id: "PtCl2(NH3)2", formula: "cis-Pt(NH₃)₂Cl₂", name: "Cisplatin", common: "Cisplatin Chemotherapy", hi: "सिस्प्लैटिन (कैंसर औषधि)",
      elements: { Pt: 1, N: 2, H: 6, Cl: 2 }, cat: "Coordination Medicine", bond: "Coordinate Covalent", geometry: "Square Planar (cis-isomer)",
      mp: 543, bp: 543, ph: "Neutral",
      formationEq: "K₂[PtCl₄] + 2NH₃ —(via KI, AgNO₃)→ cis-[Pt(NH₃)₂Cl₂]",
      conditions: { minT: 280, maxT: 330, env: ["aqueous"], note: "Only the CIS-isomer cures cancer (the trans-isomer is biologically inactive!) — classic demonstration of stereochemistry." },
      uses: "Revolutionary WHO Essential chemotherapy drug curing >90% of testicular cancers and treating ovarian, bladder, lung & head-and-neck tumors by cross-linking cancer DNA.",
      safety: "Potent cytotoxic chemotherapy medicine administered strictly by oncologists."
    },
    // --- CHROMIUM, TITANIUM, NICKEL, COBALT, PHOSPHATE, BORON, LEAD & EXTRA INDUSTRIAL COMPOUNDS ---
    {
      id: "K2Cr2O7", formula: "K₂Cr₂O₇", name: "Potassium Dichromate", common: "Dichromate Oxidizer", hi: "पोटैशियम डाइक्रोमेट",
      elements: { K: 2, Cr: 2, O: 7 }, cat: "Strong Oxidizer", bond: "Ionic + Cr₂O₇²⁻", geometry: "Corner-Sharing Tetrahedra",
      mp: 671, bp: 773, ph: "Acidic (pH 4 in aq)",
      formationEq: "2K₂CrO₄(aq) + H₂SO₄(aq) → K₂Cr₂O₇(aq) + K₂SO₄ + H₂O",
      conditions: { minT: 273, maxT: 550, env: ["aqueous", "acidic"], note: "Shifts reversibly between bright orange dichromate (acidic) and lemon-yellow chromate K₂CrO₄ (alkaline)!" },
      uses: "Classic breathalyzer alcohol oxidation test (orange Cr⁶⁺ turns emerald-green Cr³⁺!), analytical redox titrations, chrome leather tanning, wood staining, and photographic screen-printing sensitizer.",
      safety: "TOXIC & CARCINOGENIC hexavalent chromium Cr(VI); powerful oxidizer requiring gloves and eye protection."
    },
    {
      id: "CrO3", formula: "CrO₃", name: "Chromium(VI) Trioxide", common: "Chromic Acid Anhydride", hi: "क्रोमियम ट्राइऑक्साइड",
      elements: { Cr: 1, O: 3 }, cat: "Acidic Oxide / Oxidizer", bond: "Polymeric Covalent Chains", geometry: "Tetrahedral Chains",
      mp: 470, bp: 523, ph: "Strongly Acidic in Water (H₂CrO₄)",
      formationEq: "Na₂Cr₂O₇ + H₂SO₄(conc.) → 2CrO₃(s)↓ + Na₂SO₄ + H₂O",
      conditions: { minT: 273, maxT: 460, env: ["acidic", "aqueous"], note: "Dark-red hygroscopic needles; decomposes above 470 K releasing O₂ to leave green Cr₂O₃." },
      uses: "Hard decorative & wear-resistant industrial chrome electroplating (car bumpers, hydraulic pistons, aerospace shafts), anodized aluminum coloring, and Jones oxidation reagent in organic chemistry.",
      safety: "Highly corrosive, carcinogenic Cr(VI) oxidizer — ignites ethanol on contact!"
    },
    {
      id: "CrCl3", formula: "CrCl₃", name: "Chromium(III) Chloride", common: "Chromic Chloride", hi: "क्रोमियम क्लोराइड",
      elements: { Cr: 1, Cl: 3 }, cat: "Transition Halide", bond: "Layered Covalent / Ionic", geometry: "Octahedral Layered",
      mp: 1425, bp: 1573, ph: "Weakly Acidic in Water",
      formationEq: "2Cr(s) + 3Cl₂(g) —(900 K)→ 2CrCl₃(s)",
      conditions: { minT: 750, maxT: 1350, env: ["inert", "air"], note: "Famous hydration isomerism: anhydrous CrCl₃ is violet, while hydrated [Cr(H₂O)₆]Cl₃ shifts from violet to pale-green to dark-green!" },
      uses: "Precursor to organochromium catalysts (ethylene polymerization), wool mordant dyeing, chromizing steel surfaces against corrosion, and coordination chemistry studies.",
      safety: "Cr(III) is far less toxic than Cr(VI); irritant to eyes and skin."
    },
    {
      id: "TiCl4", formula: "TiCl₄", name: "Titanium Tetrachloride", common: "Tickle / Smoke-Screen Liquid", hi: "टाइटेनियम टेट्राक्लोराइड",
      elements: { Ti: 1, Cl: 4 }, cat: "Covalent Metal Halide", bond: "Covalent (Molecular Liquid)", geometry: "Tetrahedral",
      mp: 249, bp: 409.6, ph: "Violently Acidic in Moist Air",
      formationEq: "TiO₂(s) + 2C(s) + 2Cl₂(g) —(1170 K)→ TiCl₄(g) + 2CO(g)",
      conditions: { minT: 900, maxT: 1400, env: ["inert"], note: "Kroll Process chlorination; colorless dense liquid that bursts into thick white TiO₂ + HCl smoke on touching humid air!" },
      uses: "Essential intermediate producing metallic aerospace titanium (Kroll process) & pure white TiO₂ pigment, Ziegler-Natta polypropylene plastic catalyst, and dramatic naval/skywriting white smoke screens.",
      safety: "Corrosive fuming liquid reacting violently with water to emit HCl gas."
    },
    {
      id: "ZnCl2", formula: "ZnCl₂", name: "Zinc Chloride", common: "Butter of Zinc", hi: "जिंक क्लोराइड",
      elements: { Zn: 1, Cl: 2 }, cat: "Lewis Acid Halide", bond: "Ionic / Polar Covalent", geometry: "Tetrahedral Network",
      mp: 563, bp: 1005, ph: "Acidic in Water (pH ~4)",
      formationEq: "Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g)↑",
      conditions: { minT: 273, maxT: 550, env: ["aqueous", "acidic"], note: "Intensely hygroscopic & deliquescent — melts into a puddle just by absorbing air humidity!" },
      uses: "Soldering flux dissolving metal oxides on copper/brass, dry-cell battery electrolyte, Lucas reagent distinguishing alcohols, textile fireproofing, and activated-carbon pore etching.",
      safety: "Corrosive to skin and eyes."
    },
    {
      id: "CoCl2", formula: "CoCl₂", name: "Cobalt(II) Chloride", common: "Humidity Indicator Salt", hi: "कोबाल्ट क्लोराइड",
      elements: { Co: 1, Cl: 2 }, cat: "Hygroscopic Halide", bond: "Ionic / Coordination", geometry: "Octahedral (Hydrated) / Tetrahedral (Anhydrous)",
      mp: 1008, bp: 1322, ph: "Weakly Acidic",
      formationEq: "Co(s) + Cl₂(g) —(600 K)→ CoCl₂(s)   |   CoCO₃ + 2HCl → CoCl₂ + H₂O + CO₂",
      conditions: { minT: 273, maxT: 900, env: ["aqueous", "acidic", "air"], note: "Color-changing hygrometer: sky-BLUE when dry (anhydrous) and vivid PINK when hydrated (CoCl₂·6H₂O)!" },
      uses: "Moisture-indicating silica-gel desiccant beads, classic 'invisible ink' (appears blue when warmed!), cobalt electroplating, and Vitamin B₁₂ chemistry research.",
      safety: "Toxic and suspected carcinogen; handle with gloves."
    },
    {
      id: "BN", formula: "BN", name: "Boron Nitride", common: "White Graphite (h-BN) / Borazon (c-BN)", hi: "बोरॉन नाइट्राइड",
      elements: { B: 1, N: 1 }, cat: "Isoelectronic Ceramic", bond: "Covalent Network", geometry: "Hexagonal Sheets (h-BN) / Cubic Diamond (c-BN)",
      mp: 3246, bp: 3246, ph: "Chemically Inert",
      formationEq: "B₂O₃ + 2NH₃ —(1200 K, Inert)→ 2BN(s) + 3H₂O",
      conditions: { minT: 1150, maxT: 2500, env: ["inert", "highP"], note: "Isoelectronic with Carbon! Hexagonal BN is a slippery white electrical insulator; high pressure (>5 GPa) converts it into Cubic BN — the 2nd hardest material after diamond!" },
      uses: "High-temperature aerospace dry lubricants, thermal-conducting electrically insulating CPU heat pads, ultra-hard c-BN steel machining tools (works where diamond burns!), cosmetics silky powder, and 2D graphene device substrates.",
      safety: "Non-toxic and chemically inert."
    },
    {
      id: "Ca3(PO4)2", formula: "Ca₃(PO₄)₂", name: "Calcium Phosphate", common: "Bone Mineral / Tricalcium Phosphate", hi: "कैल्शियम फॉस्फेट",
      elements: { Ca: 3, P: 2, O: 8 }, cat: "Phosphate Mineral", bond: "Ionic", geometry: "Trigonal / Monoclinic",
      mp: 1943, bp: 2000, ph: "Insoluble / Weakly Basic",
      formationEq: "3Ca(OH)₂(aq) + 2H₃PO₄(aq) → Ca₃(PO₄)₂(s)↓ + 6H₂O",
      conditions: { minT: 273, maxT: 1600, env: ["aqueous", "alkaline"], note: "Primary mineral basis of human bones, tooth enamel (hydroxyapatite), and phosphate rock ore." },
      uses: "Biocompatible orthopedic bone-graft implants & dental remineralization, calcium-fortified foods & anti-caking spice powder, agricultural superphosphate fertilizers, and fine bone-china porcelain.",
      safety: "Completely biocompatible and food-safe."
    },
    {
      id: "K2SO4", formula: "K₂SO₄", name: "Potassium Sulfate", common: "Sulfate of Potash (SOP)", hi: "पोटैशियम सल्फेट",
      elements: { K: 2, S: 1, O: 4 }, cat: "Sulfate Salt", bond: "Ionic", geometry: "Orthorhombic",
      mp: 1342, bp: 1962, ph: "Neutral (pH 7.0)",
      formationEq: "2KOH(aq) + H₂SO₄(aq) → K₂SO₄(aq) + 2H₂O(l)",
      conditions: { minT: 273, maxT: 1200, env: ["aqueous", "acidic", "alkaline"], note: "Non-hygroscopic high-purity potassium salt." },
      uses: "Premium chloride-free agricultural fertilizer for sensitive crops (fruits, potatoes, tobacco, coffee), glass manufacture, artillery flash suppressor, and analytical Kjeldahl nitrogen digestion.",
      safety: "Non-toxic and safe."
    },
    {
      id: "PbSO4", formula: "PbSO₄", name: "Lead(II) Sulfate", common: "Anglesite", hi: "लेड सल्फेट",
      elements: { Pb: 1, S: 1, O: 4 }, cat: "Insoluble Sulfate", bond: "Ionic", geometry: "Orthorhombic",
      mp: 1360, bp: 1443, ph: "Insoluble",
      formationEq: "Pb(s) + PbO₂(s) + 2H₂SO₄(aq) —(Battery Discharge)→ 2PbSO₄(s) + 2H₂O(l)",
      conditions: { minT: 240, maxT: 350, env: ["aqueous", "acidic", "electrolysis"], note: "Forms reversibly on BOTH plates when a car lead-acid battery discharges, and converts back to Pb + PbO₂ when recharging!" },
      uses: "Reversible energy-storage chemistry powering automotive starter batteries and backup UPS power banks worldwide.",
      safety: "Toxic lead compound; recycle spent batteries properly."
    },
    {
      id: "Ag2S", formula: "Ag₂S", name: "Silver Sulfide", common: "Silver Tarnish / Acanthite", hi: "सिल्वर सल्फाइड",
      elements: { Ag: 2, S: 1 }, cat: "Sulfide Semiconductor", bond: "Covalent / Ionic", geometry: "Monoclinic",
      mp: 1109, bp: 1200, ph: "Insoluble",
      formationEq: "4Ag(s) + 2H₂S(g) + O₂(g) → 2Ag₂S(s) + 2H₂O(l)",
      conditions: { minT: 273, maxT: 900, env: ["air", "aqueous"], note: "The black tarnish coating antique silverware (removable electrochemically with Al foil + hot NaHCO₃ solution!)." },
      uses: "Photosensitive infrared detectors, ductile room-temperature inorganic semiconductors (surprisingly bends like metal!), and antique niello jewelry inlay.",
      safety: "Virtually insoluble and low toxicity."
    },
    {
      id: "Na2O2_dummy_placeholder_skip", skip: true
    }
  ].filter(c => !c.skip);

  // Compute exact molar mass from ELEMENTS table
  const elBySym = window.PTApp.ELEMENT_BY_SYM || {};
  COMPOUNDS.forEach(c => {
    let mm = 0;
    Object.keys(c.elements).forEach(sym => {
      const el = elBySym[sym];
      if (el) mm += el.mass * c.elements[sym];
    });
    c.molarMass = Math.round(mm * 100) / 100;
    c.elementList = Object.keys(c.elements);
  });

  const COMPOUND_BY_ID = {};
  COMPOUNDS.forEach(c => { COMPOUND_BY_ID[c.id] = c; });

  function getCompoundStateAtTemp(comp, tempK) {
    if (comp.mp == null && comp.bp == null) return 'unknown';
    if (comp.mp === comp.bp && comp.mp != null) {
      return tempK >= comp.bp ? 'gas' : 'solid';
    }
    if (comp.mp != null && tempK < comp.mp) return 'solid';
    if (comp.bp != null && tempK >= comp.bp) return 'gas';
    return 'liquid';
  }

  window.PTApp.COMPOUNDS = COMPOUNDS;
  window.PTApp.COMPOUND_BY_ID = COMPOUND_BY_ID;
  window.PTApp.getCompoundStateAtTemp = getCompoundStateAtTemp;
})();
