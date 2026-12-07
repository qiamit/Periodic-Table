/* Deep Discovery History, Etymology, Molecular & Allotropic Structure History,
 * Isotopes, Real-World Uses & Safety Notes for all 118 Elements.
 */
(function () {
  window.PTApp = window.PTApp || {};

  // Specific rich encyclopedia profiles for all 118 elements
  const PROFILES = {
    H: {
      etymology: "Greek 'hydro' (water) + 'genes' (forming) — named by Antoine Lavoisier in 1783 because burning it produces water.",
      history: "First produced in the 16th century by Paracelsus reacting metals with acids. In 1766, Henry Cavendish recognized it as a discrete substance ('inflammable air') and proved in 1781 that burning it yields pure water. Later it became the cornerstone of quantum mechanics via the Bohr model and Schrödinger equation.",
      molecular: "Naturally forms diatomic H₂ held by a strong single covalent bond (436 kJ/mol). Exists in ortho-hydrogen (parallel nuclear spins) and para-hydrogen (antiparallel spins). Under extreme pressures (>400 GPa, as in Jupiter's core), it transitions into metallic hydrogen. Its single 1s¹ electron allows it to act both as H⁺ (proton/acid) and H⁻ (hydride).",
      isotopes: "¹H (Protium, 99.98%), ²H (Deuterium, heavy water), ³H (Tritium, radioactive, t½ = 12.3 yr).",
      uses: ["Ammonia synthesis (Haber-Bosch fertilizers)", "Petroleum hydrocracking & refining", "Green hydrogen fuel cells & clean energy", "Liquid H₂ rocket propellant", "Hydrogenation of vegetable oils & methanol production"],
      bioSafety: "Essential component of water and all organic biomolecules. H₂ gas is non-toxic but extremely flammable and explosive in air (4–75% vol)."
    },
    He: {
      etymology: "Greek 'helios' (Sun) — discovered first in the Sun's chromosphere spectrum before being found on Earth.",
      history: "During the 1868 solar eclipse in India, Pierre Janssen observed a bright yellow spectral line (587.49 nm), which Norman Lockyer attributed to a new solar element. In 1895, William Ramsay isolated terrestrial helium by treating uranium mineral cleveite with acid.",
      molecular: "Monatomic noble gas with a completely filled 1s² shell, giving it the highest first ionization energy of all elements (2372 kJ/mol). At 1 atm it never freezes even at 0 K due to quantum zero-point energy; below 2.17 K (lambda point), ⁴He becomes a frictionless superfluid (He-II) capable of climbing container walls.",
      isotopes: "⁴He (99.9998%, alpha particle nucleus), ³He (0.0002%, used in cryogenics & neutron detectors).",
      uses: ["Cooling superconducting magnets in MRI scanners & LHC", "Deep-sea heliox diving gas (prevents nitrogen narcosis)", "Airships, weather balloons & leak detection", "Inert shielding gas for arc welding & silicon crystal growth"],
      bioSafety: "Chemically inert and non-toxic; inhaling pure helium displaces oxygen and causes rapid asphyxiation."
    },
    Li: {
      etymology: "Greek 'lithos' (stone) — discovered in mineral petalite rather than plant ash like Na and K.",
      history: "Johan August Arfwedson identified lithium in 1817 in Stockholm while analyzing petalite ore. William Thomas Brande and Humphry Davy independently isolated metallic lithium in 1821 by electrolyzing molten lithium oxide.",
      molecular: "Lightest of all metals (density 0.534 g/cm³, floats on water & oil). Its small Li⁺ ion has high charge density, giving its compounds notable covalent character and strong hydration enthalpy. Forms Li₂ dimers in the vapor phase and intercalates smoothly into graphite layers.",
      isotopes: "⁷Li (92.41%), ⁶Li (7.59%, used to breed tritium in fusion reactors).",
      uses: ["Rechargeable Li-ion & solid-state EV/smartphone batteries", "Mood-stabilizing psychiatric medication (Li₂CO₃)", "High-temperature lubricating greases (lithium stearate)", "Lightweight aerospace Al-Li alloys & heat-resistant glass-ceramics"],
      bioSafety: "Reacts vigorously with water releasing H₂ and corrosive LiOH. High therapeutic doses require blood-level monitoring."
    },
    Be: {
      etymology: "From the mineral beryl (emerald & aquamarine), derived from Greek 'beryllos'.",
      history: "Louis Nicolas Vauquelin discovered the oxide in 1798 in beryl and emerald, originally naming it 'glucinium' for its sweet-tasting salts. Friedrich Wöhler and Antoine Bussy isolated the free metal independently in 1828 by reducing BeCl₂ with potassium.",
      molecular: "Very small atomic radius and high ionization energy make beryllium form predominantly covalent bonds (e.g., polymeric BeCl₂ chains) rather than free Be²⁺ ions. Transparent to X-rays due to low electron density (Z=4) and forms a tough protective BeO passivation film.",
      isotopes: "⁹Be (100% stable); ¹⁰Be (cosmogenic isotope used in geology).",
      uses: ["X-ray tube windows & synchrotron beamlines", "Non-sparking copper-beryllium aerospace & oil-rig tools", "Neutron reflectors and moderators in nuclear reactors", "Lightweight gold-coated mirrors on the James Webb Space Telescope"],
      bioSafety: "Highly toxic! Inhaling beryllium dust causes chronic beryllium disease (berylliosis) and is carcinogenic."
    },
    B: {
      etymology: "From Arabic 'buraq' / Persian 'burah' (borax), combined with '-on' from carbon.",
      history: "Borax glazes were traded along the Silk Road for centuries. In 1808, Humphry Davy in London and Gay-Lussac & Thénard in Paris independently isolated impure boron by reducing boric acid with potassium; pure crystalline boron was achieved in 1909 by Ezekiel Weintraub.",
      molecular: "Electron-deficient metalloid (2s² 2p¹) that builds extraordinary three-center two-electron (3c-2e) bonds, forming B₁₂ icosahedral clusters in crystalline allotropes and borane cages (B₂H₆ diborane). Exhibits semiconductor properties and extreme hardness (9.5 Mohs).",
      isotopes: "¹¹B (80.1%), ¹⁰B (19.9%, massive thermal neutron capture cross-section).",
      uses: ["Borosilicate lab glassware (Pyrex) & fiberglass insulation", "Neodymium supermagnets (Nd₂Fe₁₄B)", "Nuclear reactor control rods & neutron shielding (¹⁰B)", "Boron carbide body armor & agricultural micronutrients"],
      bioSafety: "Essential trace nutrient for plants. Elemental boron has low toxicity; boric acid is mildly toxic if ingested in large quantities."
    },
    C: {
      etymology: "Latin 'carbo' meaning charcoal or coal.",
      history: "Known since prehistoric times as soot, charcoal, and diamond. Antoine Lavoisier demonstrated in 1772 that burning diamond in oxygen produces solely CO₂, proving diamond is pure carbon. Modern nanochemistry exploded with the discovery of C₆₀ fullerenes (1985), carbon nanotubes (1991), and graphene (2004).",
      molecular: "Master of catenation — forms single, double, and triple covalent bonds (sp³, sp², sp hybridization) yielding over 10 million known organic compounds. Iconic allotropes: Diamond (3D sp³ tetrahedral lattice, hardest natural material), Graphite (layered sp² hexagonal sheets, electrical conductor), Graphene (single atomic layer), Fullerenes (C₆₀ buckyballs), and Carbon Nanotubes.",
      isotopes: "¹²C (98.93%, atomic mass standard), ¹³C (1.07%, NMR spectroscopy), ¹⁴C (radioactive, t½ = 5730 yr, radiocarbon dating).",
      uses: ["Backbone of all biological life, pharmaceuticals & polymers", "Steel manufacturing & metallurgical smelting (coke)", "Carbon fiber composites in aircraft & racing cars", "Diamonds for cutting/drilling & graphite electrodes/batteries", "Activated carbon water & air filtration"],
      bioSafety: "Foundation of life. Elemental carbon is benign, though fine coal/nanotube dust harms lungs; CO is lethally toxic."
    },
    N: {
      etymology: "Greek 'nitron' (niter/saltpeter) + 'genes' (forming); French 'azote' (without life).",
      history: "Discovered in 1772 by Scottish physician Daniel Rutherford, who removed oxygen and CO₂ from air and found a residual 'noxious air' that supported neither combustion nor life. In 1909–1913, Fritz Haber and Carl Bosch revolutionized human civilization by converting atmospheric N₂ into ammonia.",
      molecular: "Exists as diatomic N₂ joined by one of chemistry's strongest triple covalent bonds (N≡N, 945 kJ/mol), making atmospheric N₂ remarkably inert at room temperature. Spans oxidation states from -3 (NH₃) to +5 (HNO₃), enabling rich acid-base, redox, and biological chemistry (amino acids, DNA bases).",
      isotopes: "¹⁴N (99.63%), ¹⁵N (0.37%, used in metabolic tracing).",
      uses: ["Ammonia & nitrate fertilizers feeding half the global population", "Cryogenic liquid nitrogen (-196°C) for biological preservation & cooling", "Inert atmosphere for electronics manufacturing & food packaging", "Nitric acid, explosives, nylon, and pharmaceutical synthesis"],
      bioSafety: "Makes up 78% of Earth's atmosphere and is vital in DNA/proteins. Liquid N₂ causes severe frostbite and oxygen-displacement asphyxiation."
    },
    O: {
      etymology: "Greek 'oxys' (acid/sharp) + 'genes' (forming) — Lavoisier mistakenly thought all acids contained oxygen.",
      history: "First isolated by Carl Wilhelm Scheele (~1772, 'fire air') and independently by Joseph Priestley in 1774 by focusing sunlight onto mercuric oxide. Antoine Lavoisier recognized its role in combustion and respiration, overturning the centuries-old phlogiston theory.",
      molecular: "Standard O₂ is a paramagnetic diradical (two unpaired electrons in π* antibonding orbitals, explained by Molecular Orbital Theory — liquid O₂ is pale blue and sticks between magnet poles!). Also forms triatomic Ozone (O₃), a bent polar allotrope that shields Earth from UV radiation, and red O₈ clusters under high pressure.",
      isotopes: "¹⁶O (99.76%), ¹⁷O (0.04%), ¹⁸O (0.20%, paleoclimate ice-core thermometer).",
      uses: ["Medical oxygen therapy & life-support systems", "Basic oxygen steelmaking (removing carbon impurities)", "Liquid oxygen (LOX) rocket oxidizer", "Water purification & industrial oxidation (ozone/peroxides)"],
      bioSafety: "Essential for aerobic respiration (21% of air). Pure O₂ drastically accelerates fire hazards; hyperbaric O₂ can cause oxygen toxicity."
    },
    F: {
      etymology: "Latin 'fluere' (to flow) — from the mineral fluorspar (CaF₂) used as a metallurgical flux.",
      history: "Its extreme reactivity injured or killed several early 'fluorine martyrs' attempting isolation. Henri Moissan finally isolated pale-yellow F₂ gas in 1886 by electrolyzing KF dissolved in anhydrous HF inside a cooled platinum apparatus, earning the 1906 Nobel Prize.",
      molecular: "Most electronegative element on the periodic table (3.98 Pauling). Diatomic F₂ has a surprisingly weak single bond (158 kJ/mol) due to lone-pair repulsion on tiny atoms, making F₂ react explosively with nearly all elements — even forming compounds with noble gases (XeF₂, KrF₂) and glass!",
      isotopes: "¹⁹F (100% monoisotopic; ¹⁸F radioactive positron emitter for PET medical scans).",
      uses: ["Dental fluoride (NaF/SnF₂) strengthening tooth enamel", "PTFE (Teflon) non-stick coatings & chemically resistant polymers", "UF₆ gas for nuclear fuel enrichment & SF₆ electrical insulators", "Pharmaceuticals (~20% of modern drugs contain fluorine atoms)"],
      bioSafety: "Elemental F₂ and HF are extraordinarily corrosive and deadly; HF penetrates skin and depletes blood calcium."
    },
    Ne: {
      etymology: "Greek 'neos' meaning 'new'.",
      history: "Discovered in June 1898 in London by William Ramsay and Morris Travers via fractional distillation of liquid air. When electrified in a discharge tube, its brilliant crimson-orange glow stunned them instantly.",
      molecular: "Monatomic noble gas (1s² 2s² 2p⁶) with closed octet shell and zero confirmed neutral chemical compounds. Highest discharge-tube brightness per unit voltage among noble gases.",
      isotopes: "²⁰Ne (90.48%), ²¹Ne (0.27%), ²²Ne (9.25%).",
      uses: ["Iconic glowing red-orange neon advertising signs", "Excimer lasers (ArF/KrF/Ne) for semiconductor photolithography", "High-voltage surge indicators & vacuum tubes", "Cryogenic refrigeration (40× higher cooling capacity per volume than liquid He)"],
      bioSafety: "Completely non-toxic and chemically inert; asphyxiant in enclosed spaces if oxygen is displaced."
    },
    Na: {
      etymology: "English 'soda' (Na₂CO₃); symbol Na comes from Latin 'natrium' (from Egyptian 'natron').",
      history: "Sodium compounds (salt, natron) were vital to ancient trade and Egyptian mummification. In October 1807, Humphry Davy isolated silvery metallic sodium for the first time by passing electric current through molten caustic soda (NaOH).",
      molecular: "Soft alkali metal with a single loosely held 3s¹ valence electron (low ionization energy 496 kJ/mol). Forms body-centered cubic metallic lattice with low melting point (97.8°C). Readily loses 1 electron to form stable Na⁺ ions in ionic salts, hydroxides (NaOH), and aqueous electrolytes. Emits intense yellow 589 nm D-line doublet light.",
      isotopes: "²³Na (100% stable); ²²Na & ²⁴Na radioactive tracers.",
      uses: ["Table salt (NaCl) & caustic soda (NaOH) for soap, paper & textiles", "Baking soda (NaHCO₃) & washing soda (Na₂CO₃) glass manufacture", "Liquid sodium coolant in fast breeder nuclear reactors", "Sodium-ion batteries & high-efficiency sodium-vapor street lamps"],
      bioSafety: "Na⁺ ions are essential for nerve impulses and fluid balance. Metallic sodium reacts violently/explosively with water producing flammable H₂ and corrosive NaOH."
    },
    Mg: {
      etymology: "From Magnesia, a district in Thessaly, Greece, rich in magnesium minerals (magnesite, talc).",
      history: "Joseph Black recognized magnesia as a distinct earth in 1755. Humphry Davy isolated impure magnesium metal in 1808 via electrolysis of moist magnesia and mercuric oxide; Antoine Bussy obtained pure metal in 1831.",
      molecular: "Lightweight alkaline-earth metal (1.74 g/cm³) forming divalent Mg²⁺ ions. Central coordinating metal atom in every chlorophyll molecule, enabling photosynthesis across Earth! Forms organometallic Grignard reagents (RMgX) essential for carbon-carbon bond synthesis.",
      isotopes: "²⁴Mg (78.99%), ²⁵Mg (10.00%), ²⁶Mg (11.01%).",
      uses: ["Ultralight automotive, laptop & aerospace alloys", "Chlorophyll center in plants & essential human enzyme cofactor", "Flares, fireworks & flash photography (blinding white MgO flame)", "Antacids & laxatives (Mg(OH)₂ Milk of Magnesia, MgSO₄ Epsom salt)"],
      bioSafety: "Biologically essential. Burning magnesium ribbon cannot be extinguished with water or CO₂ (it strips oxygen from them!)."
    },
    Al: {
      etymology: "Latin 'alumen' (alum, potassium aluminium sulfate).",
      history: "Though the most abundant metal in Earth's crust (8.2%), it was once more precious than gold due to its tight oxygen bond! Hans Christian Ørsted produced tiny specks in 1825, Friedrich Wöhler refined it in 1827, and the 1886 Hall-Héroult electrolytic process made it affordable worldwide.",
      molecular: "Forms a tough, self-healing 4 nm passivation layer of Al₂O₃ (corundum/sapphire) instantaneously in air, granting remarkable corrosion resistance. Amphoteric chemistry: dissolves in both strong acids (Al³⁺) and strong bases ([Al(OH)₄]⁻). Forms dimeric Al₂Cl₆ in vapor phase.",
      isotopes: "²⁷Al (100% stable); ²⁶Al (radioactive, early Solar System chronometer).",
      uses: ["Aircraft fuselages, spacecraft & lightweight EV frames", "High-voltage electrical transmission lines & heat sinks", "Beverage cans, food foil & architectural window frames", "Thermite welding (Fe₂O₃ + 2Al → 2Fe + Al₂O₃) & ruby/sapphire lasers"],
      bioSafety: "Low toxicity in everyday use; highly recyclable (uses only 5% of primary smelting energy)."
    },
    Si: {
      etymology: "Latin 'silex' / 'silicis' meaning flint or hard stone.",
      history: "Jöns Jacob Berzelius isolated amorphous silicon in 1824 by heating potassium fluorosilicate with potassium. Henri Étienne Sainte-Claire Deville prepared crystalline silicon in 1854. The 1947–1954 semiconductor revolution turned ultrapure silicon into the foundation of the Information Age.",
      molecular: "Diamond-cubic covalent network metalloid with 4 valence electrons (sp³ tetrahedral bonding). Unlike carbon, silicon rarely forms stable double bonds with itself, instead forming exceptionally strong Si–O–Si siloxane backbones (quartz, silicates making up >90% of Earth's crust, and flexible silicone polymers). Indirect band gap of 1.12 eV ideal for transistors and solar cells.",
      isotopes: "²⁸Si (92.23%), ²⁹Si (4.68%), ³⁰Si (3.09%).",
      uses: ["Microchips, CPUs, GPUs & integrated circuits (99.9999999% pure)", "Photovoltaic solar panels", "Glass, concrete, ceramics & optical fibers (SiO₂)", "Medical & industrial silicone rubbers, sealants & lubricants"],
      bioSafety: "Elemental silicon is benign; chronic inhalation of fine crystalline silica (SiO₂) dust causes silicosis."
    },
    P: {
      etymology: "Greek 'phosphoros' meaning 'light-bearer' (morning star), because white phosphorus glows in the dark.",
      history: "First element with a documented discoverer! In 1669, German alchemist Hennig Brand boiled down thousands of liters of fermented urine searching for the Philosopher's Stone and distilled a waxy, glowing substance.",
      molecular: "Rich allotropy: White phosphorus consists of strained tetrahedral P₄ molecules (pyrophoric, ignites spontaneously in air at 30°C); Red phosphorus is an amorphous polymeric Pₙ chain (stable, used on matchboxes); Black phosphorus forms puckered 2D graphene-like sheets (phosphorene semiconductor). Essential phosphate (PO₄³⁻) backbone of DNA, RNA, and ATP energy molecules.",
      isotopes: "³¹P (100% stable); ³²P (beta emitter used in molecular biology).",
      uses: ["Phosphate fertilizers essential for global agriculture", "Safety matches (red phosphorus striker strip)", "DNA/RNA/ATP biochemistry & bone mineral (hydroxyapatite)", "Steel deoxidizers, flame retardants & LiFePO₄ battery cathodes"],
      bioSafety: "Essential to life as phosphate. White phosphorus is violently pyrophoric and lethally toxic; red phosphorus is much safer."
    },
    S: {
      etymology: "Latin 'sulpur' / Sanskrit 'sulvari' (enemy of copper); historically called brimstone ('burning stone').",
      history: "Mined near volcanoes since antiquity for fumigation, medicine, and gunpowder. Antoine Lavoisier convinced chemists in 1777 that sulfur is a true chemical element rather than a compound.",
      molecular: "Over 30 solid allotropes — more than any other element! Standard yellow orthorhombic sulfur consists of crown-shaped S₈ rings. Heating molten sulfur above 159°C snaps S₈ rings into tangled polymeric chains, causing viscosity to jump 10,000-fold! Forms disulfide bridges (-S-S-) stabilizing protein folding and vulcanized rubber.",
      isotopes: "³²S (94.99%), ³³S (0.75%), ³⁴S (4.25%), ³⁶S (0.01%).",
      uses: ["Sulfuric acid (H₂SO₄) — #1 industrial chemical worldwide", "Vulcanization of natural rubber for vehicle tires", "Fungicides, pesticides, gunpowder & matches", "Sulfonamide antibiotics & amino acids (cysteine, methionine)"],
      bioSafety: "Elemental sulfur is low-toxicity, but H₂S gas is as lethal as cyanide and SO₂ causes acid rain and respiratory distress."
    },
    Cl: {
      etymology: "Greek 'chloros' meaning pale green-yellow.",
      history: "Carl Wilhelm Scheele generated greenish chlorine gas in 1774 by reacting MnO₂ with hydrochloric acid, believing it contained oxygen. In 1810, Humphry Davy proved it was an element and named it chlorine.",
      molecular: "Reactive diatomic halogen (Cl₂) with high electron affinity (highest of all elements: 349 kJ/mol). Strong oxidizer forming Cl⁻ chloride ions as well as oxyanions spanning +1 (hypochlorite ClO⁻) to +7 (perchlorate ClO₄⁻).",
      isotopes: "³⁵Cl (75.76%), ³⁷Cl (24.24%).",
      uses: ["Drinking water disinfection & swimming pool sanitation", "PVC plastics, solvents & pharmaceutical synthesis", "Household bleach (NaClO) & paper/textile bleaching", "Hydrochloric acid (HCl) & stomach acid digestion"],
      bioSafety: "Cl⁻ is an essential human electrolyte, but Cl₂ gas is severely toxic and pulmonary irritant (used as a WWI chemical weapon)."
    },
    Ar: {
      etymology: "Greek 'argos' meaning 'lazy' or 'inactive', referencing its extreme chemical inertness.",
      history: "In 1894, Lord Rayleigh noticed nitrogen extracted from air was slightly heavier than chemically prepared nitrogen. Together with William Ramsay, he isolated the missing 0.93% component of Earth's atmosphere — the very first noble gas discovered on Earth!",
      molecular: "Monatomic noble gas with closed 3s² 3p⁶ valence shell. Only one fleeting compound (HArF, argon fluorohydride) has ever been observed — stabilized below 17 K in a frozen matrix.",
      isotopes: "⁴⁰Ar (99.60%, produced by radioactive decay of ⁴⁰K in Earth's crust), ³⁶Ar, ³⁸Ar.",
      uses: ["TIG/MIG inert shielding gas for welding reactive metals", "Thermal insulation filler between double-glazed windows", "Protecting historical documents & museum artifacts from oxidation", "Incandescent light bulbs & plasma spectroscopy (ICP-MS)"],
      bioSafety: "Non-toxic and completely non-flammable; heavier than air so it can pool in basements/pits and cause asphyxiation."
    },
    K: {
      etymology: "English 'potash' (wood ash boiled in pots); symbol K from Latin 'kalium' (Arabic 'al-qalyah', plant ashes).",
      history: "Isolated by Humphry Davy in October 1807 just days before sodium, by electrolyzing moistened solid caustic potash (KOH) with a voltaic battery — the first metal ever isolated by electrolysis!",
      molecular: "Extremely soft, low-density alkali metal (0.89 g/cm³) with a very low first ionization energy (419 kJ/mol). Ignites instantaneously on water with a signature lilac/violet flame (766 nm). Forms KO₂ (potassium superoxide) directly when burned in air.",
      isotopes: "³⁹K (93.26%), ⁴¹K (6.73%), ⁴⁰K (0.012%, natural radioactivity in bananas & potassium-argon geological dating).",
      uses: ["NPK agricultural fertilizers (KCl, K₂SO₄, KNO₃)", "Essential human electrolyte for heartbeat & nerve signaling", "Liquid soap manufacture (KOH) & oxygen-generating KO₂ respirators", "Low-melting NaK liquid metal coolant alloy"],
      bioSafety: "Vital nutrient, though excess intravenous K⁺ stops the heart. Metallic potassium reacts explosively with water and moisture."
    },
    Ca: {
      etymology: "Latin 'calx' meaning lime (calcium oxide).",
      history: "Romans manufactured lime mortar (CaO/Ca(OH)₂) over 2000 years ago. Humphry Davy isolated elemental calcium in 1808 by electrolyzing a lime-mercuric oxide paste.",
      molecular: "Reactive silvery alkaline-earth metal forming Ca²⁺ ions. Readily forms insoluble carbonates (CaCO₃: limestone, chalk, marble, seashells), sulfates (gypsum CaSO₄·2H₂O), and hydroxyapatite Ca₁₀(PO₄)₆(OH)₂ that builds vertebrate bones and teeth.",
      isotopes: "⁴⁰Ca (96.94%), ⁴⁴Ca (2.09%), plus 4 other stable/primordial isotopes.",
      uses: ["Portland cement, concrete, mortar & plaster of Paris", "Steelmaking slag desulfurization & metallurgical reducing agent", "Bone/teeth structure, muscle contraction & cellular signaling", "Soil pH neutralization (agricultural lime) & cheese coagulation"],
      bioSafety: "Essential macro-mineral for human health. Metallic calcium reacts vigorously with water to release H₂ gas and Ca(OH)₂."
    },
    Sc: {
      etymology: "Latin 'Scandia' (Scandinavia), where its source minerals euxenite and gadolinite were found.",
      history: "Predicted by Dmitri Mendeleev in 1869 as 'eka-boron' with astonishing accuracy. Discovered ten years later in 1879 by Lars Fredrik Nilson in Uppsala, Sweden.",
      molecular: "First d-block transition metal ([Ar] 3d¹ 4s²), chemically resembling rare-earth lanthanides with an almost exclusive +3 oxidation state.",
      isotopes: "⁴⁵Sc (100% stable).",
      uses: ["Ultra-strong, weldable Al-Sc alloys for fighter jets, bicycle frames & baseball bats", "High-intensity stadium metal-halide lamps (sunlight-like spectrum)", "Solid-oxide fuel cell electrolytes (scandia-stabilized zirconia)"],
      bioSafety: "Non-essential with low biological toxicity."
    },
    Ti: {
      etymology: "Named after the Titans of Greek mythology for its extraordinary strength.",
      history: "Discovered in 1791 by amateur geologist Reverend William Gregor in black magnetic sand in Cornwall, England, and named independently by Martin Heinrich Klaproth in 1795. Pure ductile metal was only produced commercially after William Kroll's 1940 process.",
      molecular: "Transition metal with highest strength-to-weight ratio of any structural metal. Spontaneously grows an inert TiO₂ oxide skin making it virtually immune to seawater and human body fluids. Exhibits +4, +3, and +2 oxidation states; TiCl₄ is a fuming covalent liquid used in Ziegler-Natta polymerization catalysts.",
      isotopes: "⁴⁸Ti (73.72%) plus ⁴⁶Ti, ⁴⁷Ti, ⁴⁹Ti, ⁵⁰Ti.",
      uses: ["Jet engines, spacecraft, submarines & supersonic airframes", "Biocompatible bone implants, hip replacements & dental screws", "Brilliant white TiO₂ pigment in paint, paper, toothpaste & UV sunscreen", "Corrosion-proof chemical desalination heat exchangers"],
      bioSafety: "Highly biocompatible and non-toxic; fine titanium powder is flammable."
    },
    V: {
      etymology: "Named after Vanadís (Freyja), the Norse goddess of beauty, for its dazzling multicolored compounds.",
      history: "First discovered in 1801 in Mexico by Andrés Manuel del Río ('erythronium'), mistakenly retracted as chromium, then rediscovered in 1830 by Nils Gabriel Sefström in Swedish iron ore.",
      molecular: "Iconic redox chameleon! In aqueous solution, vanadium shifts visibly across four colors by oxidation state: V⁵⁺ (yellow VO₂⁺), V⁴⁺ (blue VO²⁺), V³⁺ (green), and V²⁺ (violet). V₂O₅ is the industrial catalyst for sulfuric acid production.",
      isotopes: "⁵¹V (99.75%), ⁵⁰V (0.25%, t½ > 10¹⁷ yr).",
      uses: ["High-strength chrome-vanadium tool steel & rebar (85% of output)", "Grid-scale Vanadium Redox Flow Batteries (VRFBs) for renewable storage", "V₂O₅ catalyst in the Contact Process for H₂SO₄ manufacture", "Ti-6Al-4V aerospace alloy"],
      bioSafety: "Trace element in some marine organisms; V₂O₅ dust is toxic upon inhalation."
    },
    Cr: {
      etymology: "Greek 'chroma' meaning color — its compounds span emerald green, ruby red, bright yellow, and deep orange.",
      history: "Louis Nicolas Vauquelin discovered chromium in 1797 from Siberian red lead ore (crocoite, PbCrO₄) and isolated the metal the next year by heating its oxide with charcoal.",
      molecular: "Anomalous [Ar] 3d⁵ 4s¹ half-filled d-subshell stability. Forms an ultra-thin, self-repairing Cr₂O₃ passive layer that gives stainless steel its rust-proof shine. Trace Cr³⁺ ions replacing Al³⁺ in corundum create rubies and emeralds!",
      isotopes: "⁵²Cr (83.79%), ⁵³Cr, ⁵⁰Cr, ⁵⁴Cr.",
      uses: ["Stainless steel (>10.5% Cr) & corrosion-resistant chrome plating", "Leather tanning (Cr³⁺ salts) & green/yellow ceramic pigments", "Ruby solid-state lasers & magnetic recording tapes (CrO₂)", "Superalloys for jet turbine blades"],
      bioSafety: "Cr(III) is benign, whereas hexavalent Cr(VI) compounds (chromates) are strongly carcinogenic and toxic."
    },
    Mn: {
      etymology: "Latin 'magnes' (magnet), from pyrolusite (MnO₂) found in Magnesia, Greece.",
      history: "Used in Paleolithic cave art (Lascaux) 17,000 years ago and to decolorize glass since Roman times. Carl Wilhelm Scheele recognized it as an element, and Johan Gottlieb Gahn isolated the metal in 1774.",
      molecular: "Exhibits the widest common oxidation state span of the 3d row, from +2 (pale pink Mn²⁺) to +7 (intense purple permanganate MnO₄⁻). A Mn₄CaO₅ cluster in Photosystem II is nature's catalyst for splitting water into oxygen during photosynthesis!",
      isotopes: "⁵⁵Mn (100% stable).",
      uses: ["Essential steel deoxidizer & toughener (~90% of global use; Hadfield steel)", "Alkaline & lithium-ion NMC/LMO battery cathodes (MnO₂)", "Aluminum beverage can alloys & purple KMnO₄ water disinfectant", "Key enzyme cofactor for photosynthesis and bone formation"],
      bioSafety: "Essential trace nutrient; chronic inhalation of welding fumes causes neurological 'manganism'."
    },
    Fe: {
      etymology: "Old English 'īren'; symbol Fe from Latin 'ferrum'.",
      history: "Humans hammered meteoritic iron over 5,000 years ago before mastering iron smelting around 1200 BCE, ushering in the Iron Age. Modern civilization's skyscrapers, railways, and bridges are built on iron-carbon alloys (steel).",
      molecular: "End-product of exothermic stellar fusion (highest nuclear binding energy per nucleon near ⁵⁶Fe). Ferromagnetic BCC α-iron (ferrite) transforms to FCC γ-iron (austenite) at 912°C, enabling heat-treated steels. Shifts smoothly between Fe²⁺ (ferrous) and Fe³⁺ (ferric) — driving oxygen transport in hemoglobin and catalytic Haber-Bosch ammonia synthesis.",
      isotopes: "⁵⁶Fe (91.75%), ⁵⁴Fe, ⁵⁷Fe (Mössbauer spectroscopy), ⁵⁸Fe.",
      uses: ["Steel & cast iron for infrastructure, vehicles, machinery & ships", "Hemoglobin oxygen transport in blood & myoglobin in muscles", "Magnetic cores for electric motors, generators & transformers", "Catalyst for ammonia production & iron oxide pigments"],
      bioSafety: "Indispensable biological element (deficiency causes anemia); excess free iron is toxic if overdosed."
    },
    Co: {
      etymology: "German 'Kobold' (goblin) — medieval miners cursed cobalt ores that released toxic arsenic fumes instead of silver.",
      history: "Cobalt blue glazes colored ancient Egyptian glass and Chinese Ming porcelain. Swedish chemist Georg Brandt isolated cobalt around 1735, proving the blue color came from a new metal rather than bismuth.",
      molecular: "Ferromagnetic transition metal with the highest Curie temperature of any element (1115°C). Forms rich octahedral coordination complexes (Alfred Werner won the 1913 Nobel Prize studying cobalt-ammine complexes!). Central atom of Vitamin B₁₂ (cobalamin).",
      isotopes: "⁵⁹Co (100% stable); ⁶⁰Co (synthetic gamma source for cancer radiotherapy).",
      uses: ["Lithium-ion battery cathodes (LCO, NMC, NCA)", "High-temperature jet engine superalloys & cemented carbide cutting tools", "Samarium-cobalt & Alnico permanent magnets", "Cobalt blue pigments & Vitamin B₁₂ biochemistry"],
      bioSafety: "Essential in trace Vitamin B₁₂; high exposure to cobalt dust can cause lung/heart toxicity."
    },
    Ni: {
      etymology: "German 'Kupfernickel' ('Old Nick's copper' / devil's copper) — ore looked like copper but yielded none.",
      history: "Used in ancient Chinese cupronickel coins ('paktong') and iron-nickel meteorites. Axel Fredrik Cronstedt isolated metallic nickel in 1751 from niccolite ore in Sweden.",
      molecular: "Ductile, corrosion-resistant ferromagnetic FCC metal forming predominantly Ni²⁺ compounds (characteristic emerald-green aqueous solutions). Readily forms volatile nickel tetracarbonyl Ni(CO)₄ (Mond purification process) and active hydrogenation catalysts (Raney nickel).",
      isotopes: "⁵⁸Ni (68.08%), ⁶⁰Ni (26.22%), ⁶²Ni (highest nuclear binding energy per nucleon of any nuclide!).",
      uses: ["Austenitic stainless steel (304/316) & Inconel turbine superalloys", "Nickel-rich EV batteries (NMC 811, NiMH) & electroplating", "Coinage alloys & shape-memory Nitinol (Ni-Ti) medical stents", "Hydrogenation catalyst in food & petrochemical industries"],
      bioSafety: "Common contact allergen (skin dermatitis); Ni(CO)₄ vapor is extremely toxic."
    },
    Cu: {
      etymology: "Latin 'cuprum' from 'aes Cyprium' (metal of Cyprus, the ancient Mediterranean copper hub).",
      history: "One of humanity's very first worked metals (~9000 BCE). Alloying copper with tin ~3300 BCE launched the Bronze Age. Its supreme electrical conductivity later enabled the entire modern electric grid.",
      molecular: "Anomalous [Ar] 3d¹⁰ 4s¹ configuration gives it a distinctive reddish-orange color via d-to-s band transitions and second-highest electrical conductivity (after silver). Develops a protective turquoise-green patina of basic copper carbonate (like the Statue of Liberty). Shifts between Cu⁺ (cuprous) and Cu²⁺ (blue cupric).",
      isotopes: "⁶³Cu (69.15%), ⁶⁵Cu (30.85%).",
      uses: ["Electrical wiring, PCB traces, motors & renewable energy grids", "Plumbing pipes, heat exchangers & antimicrobial hospital surfaces", "Bronze (Cu-Sn) & Brass (Cu-Zn) alloys & architectural roofing", "Fungicides (Bordeaux mixture CuSO₄) & essential biological enzyme cofactor"],
      bioSafety: "Essential trace nutrient; naturally antimicrobial. High excess intake is toxic to liver and aquatic life."
    },
    Zn: {
      etymology: "German 'Zink' (possibly from 'Zinke', jagged prong/tooth, describing furnace deposits).",
      history: "Metallic zinc was distilled at industrial scale in Zawar, Rajasthan, India by the 12th century (and brass made since ~1000 BCE). Andreas Sigismund Marggraf independently isolated pure zinc in Europe in 1746.",
      molecular: "Filled 3d¹⁰ subshell means Zn²⁺ compounds are colorless and non-magnetic. Amphoteric metal forming protective ZnCO₃/ZnO films and acting as a sacrificial anode (galvanization) because it oxidizes preferentially over iron.",
      isotopes: "⁶⁴Zn (49.17%), ⁶⁶Zn, ⁶⁸Zn, ⁶⁷Zn, ⁷⁰Zn.",
      uses: ["Hot-dip galvanizing steel against rust (>50% of global zinc)", "Brass & die-cast precision hardware alloys", "Zinc-carbon, alkaline & zinc-air batteries", "Sunscreen (ZnO), immune health & over 300 human zinc-finger enzymes"],
      bioSafety: "Vital human nutrient; inhaling fresh ZnO welding fumes causes temporary 'metal fume fever'."
    },
    Ga: {
      etymology: "Latin 'Gallia' (France) — also a playful pun on discoverer Lecoq ('le coq' = rooster = Latin 'gallus').",
      history: "Predicted by Mendeleev in 1871 as 'eka-aluminium' (he predicted density 5.9 and low melting point!). Discovered spectroscopically in 1875 by Paul-Émile Lecoq de Boisbaudran.",
      molecular: "Forms covalent Ga₂ dimers in its unusual orthorhombic crystal, giving it an astonishingly low melting point of 29.76°C (melts right in your palm!) yet a huge liquid range up to 2204°C. Expands by 3.1% upon freezing like water. Compound semiconductors GaAs and GaN power LEDs and 5G chips.",
      isotopes: "⁶⁹Ga (60.11%), ⁷¹Ga (39.89%).",
      uses: ["Blue/white LEDs & fast chargers (Gallium Nitride, GaN)", "5G smartphones, satellites & high-speed solar cells (GaAs)", "Non-toxic Galinstan medical thermometers (replaces mercury)", "Neutrino detectors & liquid-metal thermal interfaces"],
      bioSafety: "Low toxicity to humans; rapidly embrittles aluminum structures by infiltrating grain boundaries (banned on airplanes!)."
    },
    Ge: {
      etymology: "Latin 'Germania' (Germany), homeland of its discoverer.",
      history: "Predicted by Mendeleev in 1871 as 'eka-silicon'. Clemens Winkler isolated it in 1886 from silver ore argyrodite, matching Mendeleev's predictions to decimal places. The world's very first transistor (Bell Labs, 1947) was built from germanium!",
      molecular: "Diamond-cubic semiconductor (0.67 eV band gap) transparent to infrared light. Expands upon solidification and forms stable GeO₂ and organogermanium compounds.",
      isotopes: "⁷⁴Ge (36.50%) plus ⁷⁰Ge, ⁷²Ge, ⁷³Ge, ⁷⁶Ge.",
      uses: ["Fiber-optic core dopants (GeO₂ increases refractive index)", "Thermal-imaging infrared camera lenses & night vision", "High-efficiency multi-junction spacecraft solar cells", "High-speed SiGe radio-frequency microchips & PET catalyst"],
      bioSafety: "Low toxicity; not biologically essential."
    },
    As: {
      etymology: "Greek 'arsenikon' / Persian 'zarnikh' (yellow orpiment mineral).",
      history: "Orpiment and realgar pigments were known in antiquity; Albertus Magnus is credited with isolating elemental arsenic around 1250 by heating orpiment with soap. Infamous historically as the 'inheritance powder' until James Marsh invented the forensic Marsh test in 1836.",
      molecular: "Grey metallic arsenic (rhombohedral layered sheets) is the most stable allotrope; yellow arsenic consists of tetrahedral As₄ molecules. Sublimes directly from solid to gas at 614°C at 1 atm. Mimics phosphate chemically, which explains its cellular toxicity.",
      isotopes: "⁷⁵As (100% stable).",
      uses: ["Gallium arsenide (GaAs) microwave & optoelectronic semiconductors", "Lead-acid battery grid hardening alloys", "Targeted leukemia therapy (arsenic trioxide As₂O₃)", "Historical wood preservatives & specialized glass fining"],
      bioSafety: "Notoriously toxic and carcinogenic (disrupts ATP cellular respiration); groundwater contamination is a major global health concern."
    },
    Se: {
      etymology: "Greek 'selene' (Moon), paired with tellurium ('tellus' = Earth).",
      history: "Discovered in 1817 by Jöns Jacob Berzelius in reddish sludge inside a Swedish sulfuric acid plant. In 1873 Willoughby Smith discovered its electrical conductivity jumps dramatically in sunlight — sparking early photocells and television!",
      molecular: "Exhibits photoconductivity (resistance drops up to 1000× under illumination). Grey metallic selenium consists of helical Seₙ chains; red allotropes contain Se₈ rings. Incorporated directly into the 21st amino acid, selenocysteine.",
      isotopes: "⁸⁰Se (49.61%) plus 5 other primordial isotopes.",
      uses: ["Decolorizing green iron tints in clear glass & making ruby-red glass", "Photocopier drums, solar cells (CIGS) & X-ray flat-panel detectors", "Anti-dandruff shampoos (SeS₂) & essential antioxidant micronutrient", "Manganese metallurgy & vulcanized rubber additive"],
      bioSafety: "Essential trace nutrient (antioxidant enzymes), but toxic above ~400 µg/day (selenosis)."
    },
    Br: {
      etymology: "Greek 'bromos' meaning stench, for its pungent irritating vapor.",
      history: "Independently discovered in 1825–1826 by Carl Jacob Löwig (from mineral springs) and Antoine Jérôme Balard (from Mediterranean sea-salt marshes). Tyrian purple dye of ancient royalty was unknowingly a brominated indigo from murex snails!",
      molecular: "One of only two elements liquid at room temperature (dark reddish-brown fuming Br₂). Intermediate halogen oxidizer — displaces iodine from iodides, but is displaced by chlorine.",
      isotopes: "⁷⁹Br (50.69%), ⁸¹Br (49.31%).",
      uses: ["Brominated flame retardants in electronics & textiles", "High-density CaBr₂/ZnBr₂ oil-well drilling fluids", "Traditional silver bromide (AgBr) photographic film", "Pharmaceutical synthesis & water sanitation"],
      bioSafety: "Corrosive liquid causing severe chemical burns; dense reddish vapor intensely irritates eyes and lungs."
    },
    Kr: {
      etymology: "Greek 'kryptos' meaning 'the hidden one'.",
      history: "Discovered in May 1898 by William Ramsay and Morris Travers in the residue left after evaporating nearly all liquid air. From 1960 to 1983, the orange spectral line of ⁸⁶Kr officially defined the length of the meter!",
      molecular: "Heavy noble gas capable of forming covalent fluorides (KrF₂) under UV irradiation or electric discharge at cryogenic temperatures, making KrF₂ an even stronger fluorinator than F₂ itself.",
      isotopes: "⁸⁴Kr (56.99%), ⁸⁶Kr, ⁸²Kr, ⁸³Kr, ⁸⁰Kr, ⁷⁸Kr; ⁸⁵Kr (fission tracer).",
      uses: ["High-speed flash photography & airport runway strobe lights", "KrF deep-UV excimer lasers for semiconductor lithography", "Energy-efficient triple-pane insulating windows", "Ion thrusters for Starlink satellites"],
      bioSafety: "Chemically inert; mild narcotic under high pressure and simple asphyxiant."
    },
    Rb: {
      etymology: "Latin 'rubidus' (deepest red), from two prominent dark-red spectral emission lines.",
      history: "Discovered in 1861 by Robert Bunsen and Gustav Kirchhoff using their newly invented flame spectroscope on the mineral lepidolite. In 1995, Eric Cornell and Carl Wieman cooled ⁸⁷Rb atoms to 170 nK to create the first Bose-Einstein Condensate (2001 Nobel Prize).",
      molecular: "Extremely reactive, soft silvery alkali metal (melts at 39.3°C). Ignites spontaneously in dry air and explodes in water, producing a reddish-violet flame.",
      isotopes: "⁸⁵Rb (72.17% stable), ⁸⁷Rb (27.83%, t½ = 49.2 billion yr, geological dating).",
      uses: ["GPS & telecom Rubidium atomic clocks", "Quantum computing, cold-atom interferometry & Bose-Einstein condensates", "Specialty purple glass, fireworks & vacuum-tube getters", "PET myocardial blood-flow imaging (⁸²Rb)"],
      bioSafety: "Reacts explosively with water/air; ions have low toxicity and mimic potassium."
    },
    Sr: {
      etymology: "Named after Strontian, a Scottish village where strontianite mineral was mined.",
      history: "Adair Crawford & William Cruickshank distinguished strontia from baryta in 1790; Humphry Davy isolated metallic strontium in 1808 by electrolysis.",
      molecular: "Soft alkaline-earth metal forming Sr²⁺ ions chemically similar to Ca²⁺. Burns with an unmistakable brilliant crimson-red flame (606–688 nm).",
      isotopes: "⁸⁸Sr (82.58%), ⁸⁶Sr, ⁸⁷Sr, ⁸⁴Sr; radioactive ⁹⁰Sr is a dangerous nuclear fallout isotope.",
      uses: ["Brilliant red fireworks & marine distress flares", "Optical lattice atomic clocks (most precise clocks ever built — 1 second error in 40 billion years!)", "Glow-in-the-dark strontium aluminate phosphors (SrAl₂O₄)", "Desensitizing toothpaste (SrCl₂) & ferrite ceramic magnets"],
      bioSafety: "Stable strontium is low-toxicity; radioactive ⁹⁰Sr accumulates in bone tissue."
    },
    Y: {
      etymology: "Named after Ytterby, Sweden — a tiny quarry village that inspired four element names (Y, Yb, Tb, Er)!",
      history: "Johan Gadolin discovered yttria in 1794 in a black mineral from Ytterby; Friedrich Wöhler isolated impure yttrium in 1828.",
      molecular: "Transition metal with +3 oxidation state mimicking heavy lanthanides (yttrium-group rare earth). Forms high-temperature ceramic superconductors like YBCO (YBa₂Cu₃O₇, superconducting at 93 K above liquid nitrogen!).",
      isotopes: "⁸⁹Y (100% stable); ⁹⁰Y used in targeted liver-cancer radiotherapy.",
      uses: ["Nd:YAG industrial & surgical solid-state lasers", "Yttria-stabilized zirconia (YSZ) oxygen sensors, dental crowns & thermal coatings", "YBCO high-temperature superconductors & white LED phosphors", "Spark plug electrodes & camera lenses"],
      bioSafety: "Low toxicity; dust can irritate eyes and lungs."
    },
    Zr: {
      etymology: "Persian 'zargun' meaning gold-colored (referring to the gemstone zircon).",
      history: "Zircon gems have been treasured since ancient times. Martin Heinrich Klaproth identified zirconia in 1789; Jöns Jacob Berzelius isolated metallic zirconium in 1824.",
      molecular: "Highly corrosion-resistant metal protected by a dense ZrO₂ barrier. Transparent to thermal neutrons, making Zircaloy ideal for nuclear fuel cladding. Zircon crystals (ZrSiO₄) are Earth's oldest surviving minerals (4.4 billion years old!).",
      isotopes: "⁹⁰Zr (51.45%), ⁹⁴Zr, ⁹²Zr, ⁹¹Zr, ⁹⁶Zr.",
      uses: ["Nuclear reactor fuel rod cladding (low neutron absorption)", "Cubic zirconia diamond simulants & ultra-hard ceramic knives", "Biocompatible dental crowns & surgical implants", "Corrosion-proof chemical pipes & furnace refractories"],
      bioSafety: "Highly biocompatible and low toxicity; fine metal powder is pyrophoric."
    },
    Nb: {
      etymology: "Named after Niobe, daughter of Tantalus in Greek mythology, because niobium always hides alongside tantalum.",
      history: "Charles Hatchett discovered it in 1801 in an American mineral sample ('columbium'). Heinrich Rose rediscovered it in 1844 and named it niobium; IUPAC standardized 'niobium' in 1949.",
      molecular: "Refractory superconductor (Tc = 9.25 K, highest of any pure element at 1 atm!). Anodizing niobium creates interference-colored oxide films for jewelry.",
      isotopes: "⁹³Nb (100% stable).",
      uses: ["Superconducting MRI & LHC particle accelerator magnets (NbTi, Nb₃Sn)", "High-strength HSLA micro-alloyed pipeline & automotive steels", "Rocket engine nozzles & jet superalloys", "Hypoallergenic medical implants & coins"],
      bioSafety: "Biologically inert and hypoallergenic."
    },
    Mo: {
      etymology: "Greek 'molybdos' (lead) — molybdenite ore looked identical to lead ore galena and graphite.",
      history: "Carl Wilhelm Scheele proved in 1778 that molybdenite contained a unique new metal; Peter Jacob Hjelm isolated molybdenum in 1781 by reducing its oxide with carbon.",
      molecular: "High-melting refractory metal (2623°C) spanning +2 to +6 oxidation states. Layered MoS₂ sheets slide with near-zero friction (dry lubricant & 2D semiconductor). Essential active-site metal in nitrogenase enzymes that fix atmospheric N₂ in soil bacteria!",
      isotopes: "⁹⁸Mo (24.13%) plus 6 other primordial isotopes; ⁹⁹Mo generates medical ⁹⁹ᵐTc.",
      uses: ["High-strength chromoly steels for oil rigs, armor & aerospace", "MoS₂ dry high-pressure lubricants & petroleum hydrodesulfurization catalysts", "Essential biological trace enzyme cofactor (nitrogen fixation)", "Thin-film solar cell back contacts & furnace heating elements"],
      bioSafety: "Essential trace micronutrient; low toxicity in humans."
    },
    Tc: {
      etymology: "Greek 'technetos' meaning 'artificial' — the very first element created artificially!",
      history: "Predicted by Mendeleev as 'eka-manganese'. In 1937, Carlo Perrier and Emilio Segrè discovered it in a molybdenum strip bombarded with deuterons in Ernest Lawrence's Berkeley cyclotron.",
      molecular: "Lightest element with no stable isotopes (all radioactive). Chemically sits between Mn and Re, forming pertechnetate (TcO₄⁻) which inhibits steel corrosion remarkably well.",
      isotopes: "⁹⁸Tc (t½ = 4.2 Myr), ⁹⁹Tc (t½ = 211,000 yr), ⁹⁹ᵐTc (t½ = 6 hr, medical imaging workhorse).",
      uses: ["Over 40 million nuclear medicine diagnostic scans yearly (⁹⁹ᵐTc)", "Radiopharmaceutical heart, bone & brain imaging", "Corrosion inhibition in closed-loop steel systems (non-public)"],
      bioSafety: "Radioactive; ⁹⁹ᵐTc has short 6-hour half-life making medical doses safe and fast-clearing."
    },
    Ru: {
      etymology: "Latin 'Ruthenia' (historical name for Russia/Eastern Europe).",
      history: "Isolated in 1844 by Baltic-German chemist Karl Ernst Claus in Kazan from crude platinum ore residues from the Ural Mountains.",
      molecular: "Platinum-group metal exhibiting oxidation states from -2 all the way to +8 (RuO₄). Powers Robert Grubbs's Nobel Prize-winning olefin metathesis catalysts and dye-sensitized solar cells.",
      isotopes: "¹⁰²Ru (31.55%) plus 6 other stable isotopes.",
      uses: ["Wear-resistant electrical contacts & thick-film chip resistors", "High-density hard disk drive perpendicular magnetic layers", "Catalysts for ammonia synthesis, olefin metathesis & water splitting", "Hardening agent for platinum & palladium jewelry alloys"],
      bioSafety: "Elemental metal is inert; volatile RuO₄ is toxic and a powerful oxidizer."
    },
    Rh: {
      etymology: "Greek 'rhodon' (rose), for the rose-red color of its aqueous chloride salts.",
      history: "Discovered in 1803 by William Hyde Wollaston in London by dissolving crude South American platinum ore in aqua regia and selectively precipitating salts.",
      molecular: "Ultra-reflective, corrosion-proof noble transition metal untouched even by aqua regia! Exceptional catalytic selectivity for reducing nitrogen oxides (NOₓ) to harmless N₂.",
      isotopes: "¹⁰³Rh (100% stable).",
      uses: ["Three-way automotive catalytic converters (~80% of global demand)", "Scratch-resistant mirror-white rhodium plating on white gold jewelry", "Industrial catalysts for acetic acid (Monsanto process) & nitric acid", "High-temperature Pt-Rh thermocouples & optical mirrors"],
      bioSafety: "Metallic rhodium is inert and non-toxic; soluble rhodium salts can irritate skin."
    },
    Pd: {
      etymology: "Named after the asteroid Pallas (discovered 1802), itself named after Greek goddess Pallas Athena.",
      history: "Discovered in 1803 by William Hyde Wollaston, who initially sold it anonymously in a London shop as 'new silver' before revealing its identity in 1805.",
      molecular: "Unique ground-state [Kr] 4d¹⁰ (zero 5s electrons!). Absorbs up to 900 times its own volume of hydrogen gas like a metallic sponge (forming PdHₓ), enabling ultra-pure H₂ filtration membranes. Powers Nobel Prize-winning Suzuki, Heck & Negishi C–C cross-coupling reactions!",
      isotopes: "¹⁰⁶Pd (27.33%), ¹⁰⁸Pd, ¹⁰⁵Pd, ¹¹⁰Pd, ¹⁰⁴Pd, ¹⁰²Pd.",
      uses: ["Gasoline car catalytic converters", "Hydrogen purification membranes & fuel cell electrodes", "Cross-coupling catalysts for pharmaceuticals & OLED synthesis", "Multilayer ceramic capacitors (MLCCs), dental crowns & white gold"],
      bioSafety: "Low toxicity and generally biocompatible."
    },
    Ag: {
      etymology: "Old English 'seolfor'; symbol Ag from Latin 'argentum' (shining/white).",
      history: "Refined since ~3000 BCE in Anatolia and Greece (Laurion silver mines funded classical Athens). Its light-sensitive halides birthed photography in the 1830s.",
      molecular: "Highest electrical conductivity, highest thermal conductivity, and highest visible-light optical reflectivity of ANY element! Tarnishes in air only when reacting with trace H₂S gas to form black Ag₂S. Ag⁺ ions disrupt bacterial membranes strongly.",
      isotopes: "¹⁰⁷Ag (51.84%), ¹⁰⁹Ag (48.16%).",
      uses: ["Solar panel photovoltaic conductive pastes & high-end electronics", "Antimicrobial wound dressings, water filters & medical coatings", "Mirrors, sterling silverware, jewelry & bullion", "Ethylene oxide industrial catalyst & brazing alloys"],
      bioSafety: "Low toxicity to humans; chronic massive ingestion causes permanent bluish-grey skin pigmentation (argyria)."
    },
    Cd: {
      etymology: "Latin 'cadmia' (calamine zinc ore), named after mythological founder Cadmus.",
      history: "Discovered simultaneously in 1817 in Germany by Friedrich Stromeyer and Karl Samuel Leberecht Hermann as a yellow impurity in pharmaceutical zinc carbonate.",
      molecular: "Soft bluish-white metal chemically similar to zinc (d¹⁰ s²). Forms direct-bandgap semiconductor CdTe and quantum-dot CdSe nanocrystals whose fluorescent color tunes precisely by particle size!",
      isotopes: "¹¹⁴Cd (28.73%) plus 7 other isotopes; ¹¹³Cd is an intense thermal neutron absorber.",
      uses: ["Thin-film CdTe utility-scale solar panels", "Quantum-dot QLED displays (CdSe) & nuclear control rods", "NiCd specialty rechargeable batteries (largely phased out)", "Brilliant cadmium red/yellow artist pigments (restricted)"],
      bioSafety: "Highly toxic heavy metal & carcinogen; bioaccumulates in kidneys (caused Japan's 'Itai-itai' disease)."
    },
    In: {
      etymology: "Named for its vivid indigo-blue spectral emission line.",
      history: "Ferdinand Reich (who was color-blind!) asked his assistant Hieronymus Richter to inspect a zinc ore spectrum in 1863; Richter saw a dazzling new indigo line.",
      molecular: "So soft you can chew it or cut it with a knife; bending pure indium emits a high-pitched 'tin cry' from crystal twinning! Wets glass effortlessly and forms transparent conducting Indium Tin Oxide (ITO).",
      isotopes: "¹¹⁵In (95.71%, weakly radioactive t½ = 4.4×10¹⁴ yr), ¹¹³In (4.29%).",
      uses: ["Transparent touchscreens, LCDs, OLEDs & smartphones (ITO coating)", "Low-melting lead-free solders & cryogenic vacuum seals", "InP & InGaAs high-speed fiber-optic lasers & photodetectors", "CIGS thin-film solar cells"],
      bioSafety: "Low acute toxicity; inhaling ITO dust in factories can cause lung disease."
    },
    Sn: {
      etymology: "Old English 'tin'; symbol Sn from Latin 'stannum'.",
      history: "Smelted since ~3500 BCE to alloy with copper into hard bronze — transforming human warfare, agriculture, and tools across the Bronze Age.",
      molecular: "Famous for 'tin pest': below 13.2°C, malleable metallic β-tin (white tin) slowly transforms into brittle diamond-cubic α-tin (grey tin) powder, crumbling cold tin organ pipes! Exhibits +2 and +4 oxidation states.",
      isotopes: "10 stable isotopes — the MOST of any element in the periodic table! (Magic proton number Z=50).",
      uses: ["Lead-free electronics solder (Sn-Ag-Cu) joining modern circuit boards", "Tin-plated steel food cans (non-toxic corrosion barrier)", "Float-glass manufacturing (molten tin bed makes perfectly flat windows!)", "Bronze alloys, pewter & toothpaste (SnF₂)"],
      bioSafety: "Inorganic tin and tin cans are non-toxic; organotin compounds (like tributyltin) are highly toxic."
    },
    Sb: {
      etymology: "Greek 'anti-monos' (not alone); symbol Sb from Latin 'stibium' (kohl cosmetic stibnite Sb₂S₃).",
      history: "Ancient Egyptians used black stibnite (Sb₂S₃) as eye kohl over 5,000 years ago; metallurgists cast pure antimony vases in Mesopotamia ~3000 BCE.",
      molecular: "Brittle silvery metalloid that expands on freezing, giving razor-sharp detail in cast type metal (critical to Gutenberg's printing press!).",
      isotopes: "¹²¹Sb (57.21%), ¹²³Sb (42.79%).",
      uses: ["Flame-retardant synergist (Sb₂O₃) in plastics, textiles & aircraft seats", "Hardening lead plates in automotive lead-acid batteries", "Infrared detectors (InSb) & phase-change optical memory", "Bullets, pewter & historical printing type metal"],
      bioSafety: "Toxic similarly to arsenic at high doses; Sb₂O₃ is a suspected carcinogen."
    },
    Te: {
      etymology: "Latin 'tellus' meaning Earth.",
      history: "Discovered in 1782 in Transylvanian gold ore by Franz-Joseph Müller von Reichenstein and named by Martin Heinrich Klaproth in 1798.",
      molecular: "Silvery-white semiconductor metalloid forming spiral Teₙ chains. One of the rarest stable solid elements in Earth's crust (rarer than platinum!), yet vital for solar and thermoelectric energy.",
      isotopes: "¹³⁰Te (34.08%), ¹²⁸Te (31.74%, longest measured half-life in nature: 2.2×10²⁴ yr!) plus 6 others.",
      uses: ["Cadmium telluride (CdTe) utility solar panels", "Bismuth telluride (Bi₂Te₃) Peltier thermoelectric coolers", "Rewritable DVD/Blu-ray & phase-change memory alloys (GeSbTe)", "Free-machining steel & vulcanizing rubber"],
      bioSafety: "Mildly toxic; absorbing even tiny traces causes days of unmistakable 'tellurium garlic breath' ((CH₃)₂Te)."
    },
    I: {
      etymology: "Greek 'ioeides' meaning violet-colored, for its striking purple vapor.",
      history: "Discovered accidentally in 1811 by French saltpeter maker Bernard Courtois when he added excess sulfuric acid to seaweed ash, producing clouds of violet vapor that condensed into glittering dark crystals.",
      molecular: "Heavy halogen existing as lustrous violet-black I₂ plates that sublime readily into purple vapor. Forms classic deep-blue inclusion complexes inside helical starch molecules and is essential for thyroid hormones (T₃ and T₄).",
      isotopes: "¹²⁷I (100% stable); ¹³¹I used in thyroid cancer treatment.",
      uses: ["Iodized table salt preventing thyroid goiter & developmental disorders", "Povidone-iodine (Betadine) surgical antiseptic", "CT scan & X-ray radiocontrast media", "LCD polarizing films, halogen lamps & acetic acid catalysts"],
      bioSafety: "Essential nutrient (150 µg/day); concentrated elemental I₂ stains skin and is toxic if swallowed."
    },
    Xe: {
      etymology: "Greek 'xenos' meaning 'stranger' or 'foreigner'.",
      history: "Isolated in July 1898 by William Ramsay and Morris Travers from liquid krypton residue. In 1962, Neil Bartlett shattered chemistry dogma forever by synthesizing XePtF₆ — the very first noble gas compound!",
      molecular: "Heavy polarizable noble gas that forms a rich family of real chemical compounds with fluorine and oxygen (XeF₂, XeF₄, XeF₆, XeO₃, perxenates) via hypervalent 3-center-4-electron bonding.",
      isotopes: "¹³²Xe (26.91%) plus 8 other stable/primordial isotopes.",
      uses: ["Deep-space Hall-effect ion thrusters (NASA Dawn, Psyche, satellites)", "Ultra-bright IMAX cinema projectors & automotive HID headlights", "General surgical anesthetic & MRI lung imaging (hyperpolarized ¹²⁹Xe)", "Dark-matter particle detectors (XENONnT, LZ)"],
      bioSafety: "Non-toxic; acts as a potent anesthetic when inhaled at high concentration. XeO₃ is violently explosive."
    },
    Cs: {
      etymology: "Latin 'caesius' meaning sky-blue, for its two brilliant blue spectral lines.",
      history: "Very first element discovered spectroscopically! Robert Bunsen and Gustav Kirchhoff spotted its sky-blue lines in 1860 while analyzing mineral water from Bad Dürkheim, Germany.",
      molecular: "Most electropositive stable element (lowest electronegativity 0.79, lowest ionization energy 376 kJ/mol). Pale gold-tinted metal melting at just 28.5°C. The hyperfine transition of ¹³³Cs (9,192,631,770 Hz) officially defines the SI second!",
      isotopes: "¹³³Cs (100% stable); ¹³⁷Cs is a major nuclear fission product.",
      uses: ["Primary SI Cesium Atomic Clocks defining global time & GPS", "High-density cesium formate fluids for ultra-deep oil drilling", "Photoelectric cells, infrared flares & vacuum-tube getters", "Catalyst promoter in sulfuric acid manufacture"],
      bioSafety: "Pyrophoric in air and explodes violently even on ice at -116°C!"
    },
    Ba: {
      etymology: "Greek 'barys' meaning heavy, from dense mineral barite (BaSO₄).",
      history: "Early alchemists marveled at 'Bologna stone' (impure BaS) that glowed in the dark after sunlight exposure. Carl Wilhelm Scheele identified baryta in 1774; Humphry Davy isolated metallic barium in 1808.",
      molecular: "Soft reactive alkaline-earth metal forming Ba²⁺ ions. While soluble Ba²⁺ salts are poisonous, barium sulfate (BaSO₄) is so completely insoluble in water and stomach acid that patients safely drink it for X-ray imaging!",
      isotopes: "¹³⁸Ba (71.70%) plus 6 other primordial isotopes.",
      uses: ["Barium meal (BaSO₄) digestive-tract X-ray contrast imaging", "Heavy barite drilling mud preventing oil-well blowouts", "Brilliant emerald-green fireworks (Ba(NO₃)₂, BaCl₂)", "High-dielectric BaTiO₃ ceramic capacitors & YBCO superconductors"],
      bioSafety: "Soluble barium compounds (BaCl₂, BaCO₃) are lethally toxic (block K⁺ channels); insoluble BaSO₄ is safe."
    },
    La: {
      etymology: "Greek 'lanthanein' meaning 'to lie hidden', as it was concealed inside cerium oxide.",
      history: "Carl Gustaf Mosander discovered lanthanum in 1839 in Stockholm by partially decomposing cerium nitrate and extracting a new earth with dilute nitric acid.",
      molecular: "Prototype of the 15 Lanthanide rare earths (4f-block). Malleable silvery metal that tarnishes rapidly in air and reacts slowly with cold water. Forms La₂O₃ with extraordinarily high refractive index.",
      isotopes: "¹³⁹La (99.91%), ¹³⁸La (0.09%, radioactive).",
      uses: ["High-refractive-index camera, microscope & telescope glass lenses", "Fluid catalytic cracking (FCC) catalysts converting crude oil to gasoline", "LaNi₅ hydrogen-storage alloy in hybrid car NiMH batteries", "Carbon-arc studio lighting & lighter flints (mischmetal)"],
      bioSafety: "Low to moderate toxicity; lanthanum carbonate is used medically to bind excess phosphate in kidney patients."
    },
    Ce: {
      etymology: "Named after the dwarf planet Ceres (discovered 1801), Roman goddess of agriculture.",
      history: "Independently discovered in 1803 by Berzelius & Hisinger in Sweden and Martin Heinrich Klaproth in Germany.",
      molecular: "Most abundant rare-earth element (more abundant in Earth's crust than copper!). Uniquely stable in both Ce³⁺ and Ce⁴⁺ states, enabling CeO₂ (ceria) to store and release oxygen like a rechargeable oxygen sponge in catalytic converters.",
      isotopes: "¹⁴⁰Ce (88.45%), ¹⁴²Ce, ¹³⁸Ce, ¹³⁶Ce.",
      uses: ["Ferrocerium spark-producing lighter flints & survival firestarters", "Precision glass polishing powder (CeO₂) & self-cleaning oven walls", "Automotive catalytic converter oxygen-storage buffers", "UV-blocking glass & yellow LED phosphors"],
      bioSafety: "Low toxicity; metallic cerium shavings ignite easily with bright sparks."
    },
    Pr: {
      etymology: "Greek 'prasios' (leek-green) + 'didymos' (twin), split from 'didymium' alongside neodymium.",
      history: "In 1885, Austrian chemist Carl Auer von Welsbach separated Mosander's 'didymium' into two distinct elements: green praseodymium and rose-colored neodymium.",
      molecular: "Soft silvery lanthanide forming pale-green Pr³⁺ salts that selectively absorb yellow sodium glare.",
      isotopes: "¹⁴¹Pr (100% stable).",
      uses: ["Glassblower & welder protective didymium goggles (blocks 589 nm glare)", "High-strength aircraft engine magnesium alloys & Nd-Pr supermagnets", "Vibrant yellow-green praseodymium ceramic glazes", "Fiber-optic signal amplifiers & studio arc lights"],
      bioSafety: "Low toxicity; pyrophoric as fine powder."
    },
    Nd: {
      etymology: "Greek 'neos' (new) + 'didymos' (twin).",
      history: "Separated from didymium by Carl Auer von Welsbach in Vienna in 1885. The 1982 discovery of Nd₂Fe₁₄B revolutionized modern motors, audio, and wind turbines.",
      molecular: "Unpaired 4f⁴ electrons give neodymium intense magnetic anisotropy when alloyed with iron and boron (Nd₂Fe₁₄B), forming the strongest permanent magnets known to science!",
      isotopes: "¹⁴²Nd (27.15%) plus 6 other primordial isotopes.",
      uses: ["Strongest permanent magnets (EV traction motors, wind turbines, earbuds, hard drives)", "Nd:YAG industrial cutting, welding & eye-surgery lasers", "Violet-purple artistic glass & astronomical light-pollution filters", "High-temperature ceramic capacitors"],
      bioSafety: "Low chemical toxicity; large Nd magnets pose serious physical pinch hazards and damage electronics/pacemakers."
    },
    Pm: {
      etymology: "Named after Prometheus, the Greek Titan who stole fire from the gods — symbolizing nuclear fire.",
      history: "Confirmed in 1945 at Oak Ridge National Laboratory by Marinsky, Glendenin & Coryell via ion-exchange separation of uranium fission products.",
      molecular: "The ONLY exclusively radioactive lanthanide (no stable isotopes exist). Emits pure beta particles without harmful gamma rays, making it compact for nuclear micro-batteries.",
      isotopes: "¹⁴⁵Pm (longest-lived, t½ = 17.7 yr), ¹⁴⁷Pm (t½ = 2.62 yr).",
      uses: ["Betavoltaic nuclear micro-batteries for space probes & pacemakers", "Self-luminous emergency signs & watch dials", "Precision industrial thickness gauges"],
      bioSafety: "Radioactive beta emitter requiring sealed containment."
    },
    Sm: {
      etymology: "From the mineral samarskite, named after Russian mining official Vasili Samarsky-Bykhovets (first element named after a person, indirectly).",
      history: "Spectroscopically identified by Paul-Émile Lecoq de Boisbaudran in 1879 in Paris.",
      molecular: "Moderately hard silvery lanthanide whose SmCo₅ and Sm₂Co₁₇ alloys maintain extreme magnetic strength even at scorching 300–500°C where neodymium magnets demagnetize.",
      isotopes: "¹⁵²Sm (26.75%) plus 6 other isotopes; ¹⁴⁹Sm is a huge neutron absorber.",
      uses: ["High-temperature SmCo permanent magnets (aerospace, military, electric guitar pickups)", "Nuclear reactor neutron absorbers", "Targeted bone-cancer pain relief (¹⁵³Sm-EDTMP)", "Organic chemistry SmI₂ single-electron reducing reagent"],
      bioSafety: "Low toxicity."
    },
    Eu: {
      etymology: "Named after the continent of Europe.",
      history: "Isolated in 1901 by French chemist Eugène-Anatole Demarçay after years of painstaking fractional crystallization.",
      molecular: "Most reactive and softest lanthanide (density only 5.26 g/cm³, behaves chemically like barium/calcium with a stable Eu²⁺ state). Under UV light, Eu³⁺ glows intense crimson red while Eu²⁺ glows vivid blue!",
      isotopes: "¹⁵¹Eu (47.81%), ¹⁵³Eu (52.19%).",
      uses: ["Anti-counterfeiting fluorescent ink in Euro banknotes", "Red & blue phosphors in LEDs, CFLs & historical CRT color TVs", "Nuclear reactor control rods (high neutron capture)", "Quantum memory & laser materials"],
      bioSafety: "Low toxicity; reactive metal ignites readily in air."
    },
    Gd: {
      etymology: "Named after Finnish chemist Johan Gadolin, pioneer of rare-earth chemistry.",
      history: "Jean Charles Galissard de Marignac detected its spectral lines in 1880; Lecoq de Boisbaudran isolated the oxide in 1886.",
      molecular: "Half-filled 4f⁷ shell gives Gd³⁺ seven unpaired electrons — the highest spin magnetic moment of any ion! Ferromagnetic below 20°C (Curie point right near room temperature!) and exhibits a giant magnetocaloric effect. Has the highest thermal neutron capture cross-section of any stable element (¹⁵⁷Gd).",
      isotopes: "¹⁵⁸Gd (24.84%), ¹⁵⁷Gd (15.65%, 254,000 barns neutron capture) plus 5 others.",
      uses: ["Intravenous MRI contrast agents (chelated Gd³⁺ enhances brain/tumor scans)", "Nuclear reactor burnable neutron poisons & emergency shutdown", "Magnetic refrigeration (magnetocaloric effect near room temp)", "X-ray scintillator screens & magneto-optical discs"],
      bioSafety: "Free Gd³⁺ is toxic, so medical MRI uses tightly chelated complexes safe for healthy kidneys."
    },
    Tb: {
      etymology: "Named after Ytterby, Sweden.",
      history: "Discovered in 1843 by Carl Gustaf Mosander while fractionating yttrium oxide.",
      molecular: "Silvery-grey malleable lanthanide. Terfenol-D (Tb-Dy-Fe alloy) exhibits giant magnetostriction — dramatically expanding/contracting in a magnetic field!",
      isotopes: "¹⁵⁹Tb (100% stable).",
      uses: ["Brilliant emerald-green phosphors in LEDs, Euro banknotes & X-ray screens", "Terfenol-D sonar transducers & acoustic flat-panel speakers", "High-temperature stabilizers in EV neodymium magnets", "Solid-state fuel cell stabilizers"],
      bioSafety: "Low toxicity."
    },
    Dy: {
      etymology: "Greek 'dysprositos' meaning 'hard to get', reflecting over 30 grueling purification steps.",
      history: "Isolated in 1886 in Paris by Paul-Émile Lecoq de Boisbaudran.",
      molecular: "Possesses one of the highest magnetic susceptibilities of all elements (4f¹⁰ shell). Adding 2–5% Dy to Nd₂Fe₁₄B magnets prevents demagnetization inside hot electric-vehicle motors.",
      isotopes: "¹⁶⁴Dy (28.26%) plus 6 other stable isotopes.",
      uses: ["Essential thermal stabilizer in EV & wind-turbine permanent magnets", "Terfenol-D magnetostrictive actuators & sonar", "Nuclear reactor control rods (absorbs neutrons without swelling)", "High-intensity halide lamps & dosimeters"],
      bioSafety: "Low toxicity; metal dust is flammable."
    },
    Ho: {
      etymology: "Latin 'Holmia' (Stockholm), birthplace of Per Teodor Cleve.",
      history: "Spectroscopically spotted by Delafontaine & Soret in 1878 and isolated by Per Teodor Cleve in 1879.",
      molecular: "Holds the HIGHEST magnetic moment (10.6 Bohr magnetons) of any naturally occurring element! Concentrates magnetic flux lines inside ultra-high-field MRI/research magnets.",
      isotopes: "¹⁶⁵Ho (100% stable).",
      uses: ["Magnetic flux concentrators for the world's strongest magnets", "Ho:YAG medical lasers for kidney-stone lithotripsy & eye surgery", "Spectrophotometer wavelength calibration standards", "Yellow/red cubic zirconia coloration"],
      bioSafety: "Low toxicity."
    },
    Er: {
      etymology: "Named after Ytterby, Sweden.",
      history: "Discovered by Carl Gustaf Mosander in 1843.",
      molecular: "Er³⁺ ions emit clean 1550 nm infrared photons — matching the exact minimum-loss transmission window of silica glass fiber optics, powering the global internet!",
      isotopes: "¹⁶⁶Er (33.50%) plus 5 other stable isotopes.",
      uses: ["Erbium-Doped Fiber Amplifiers (EDFAs) boosting global internet cables", "Er:YAG dermatology & painless dental lasers", "Delicate rose-pink tint in sunglasses & decorative glassware", "Vanadium metallurgical grain refiner"],
      bioSafety: "Low toxicity."
    },
    Tm: {
      etymology: "Named after Thule, the mythical ancient name for far-northern Scandinavia.",
      history: "Isolated in 1879 by Swedish chemist Per Teodor Cleve.",
      molecular: "Second rarest non-radioactive lanthanide. When bombarded with neutrons, ¹⁶⁹Tm becomes ¹⁷⁰Tm, a compact portable X-ray source requiring no electricity!",
      isotopes: "¹⁶⁹Tm (100% stable).",
      uses: ["Portable battery-free medical & dental X-ray sources (¹⁷⁰Tm)", "Surgical Tm-fiber lasers & meteorological LIDAR", "Blue-fluorescing anti-counterfeit banknote pigments", "High-temperature ceramic superconductors"],
      bioSafety: "Low toxicity (stable ¹⁶⁹Tm)."
    },
    Yb: {
      etymology: "Named after Ytterby, Sweden.",
      history: "Discovered in 1878 by Swiss chemist Jean Charles Galissard de Marignac.",
      molecular: "Closed 4f¹⁴ subshell gives it unusually low melting/boiling points for a lanthanide and a stable Yb²⁺ state alongside Yb³⁺. Electrical resistance increases sharply under stress (piezoresistive).",
      isotopes: "¹⁷⁴Yb (31.83%) plus 6 other stable isotopes.",
      uses: ["Ultra-precise Ytterbium optical lattice atomic clocks", "High-power industrial fiber lasers for precision metal cutting", "Earthquake & blast stress-gauge sensors", "Stainless steel grain refiner & portable X-ray sources"],
      bioSafety: "Low toxicity; eye/skin irritant as salt."
    },
    Lu: {
      etymology: "Latin 'Lutetia' (ancient Roman name for Paris).",
      history: "Independently isolated in 1907 by Georges Urbain (Paris), Carl Auer von Welsbach (Vienna), and Charles James (USA).",
      molecular: "Densest, hardest, and highest-melting of all lanthanides (due to lanthanide contraction). Formally marks the completion of the 4f subshell.",
      isotopes: "¹⁷⁵Lu (97.41%), ¹⁷⁶Lu (2.59%, t½ = 37.8 Gyr, meteorite age dating).",
      uses: ["PET medical scanner scintillator crystals (LSO: Lu₂SiO₅)", "Targeted cancer radiotherapy (¹⁷⁷Lu-PSMA)", "Petroleum cracking catalysts & high-refractive-index lithography lenses", "Meteorite & geological Lu-Hf radiometric dating"],
      bioSafety: "Low toxicity."
    },
    Hf: {
      etymology: "Latin 'Hafnia' (Copenhagen), where Niels Bohr's quantum theory predicted its chemistry.",
      history: "Predicted by Henry Moseley's X-ray law and Niels Bohr's atomic model to resemble zirconium rather than lanthanides. Discovered in 1923 in Copenhagen by Dirk Coster and George de Hevesy.",
      molecular: "Chemical twin of zirconium (nearly identical ionic radius from lanthanide contraction), yet has the OPPOSITE nuclear property: avidly absorbs thermal neutrons! HfC (hafnium carbide) has one of the highest melting points of any known binary compound (~3900°C).",
      isotopes: "¹⁸⁰Hf (35.08%) plus 5 other isotopes.",
      uses: ["High-k dielectric gate oxide (HfO₂) inside every modern CPU/smartphone chip!", "Nuclear submarine reactor control rods", "Plasma arc-cutting torch tips & rocket thruster nozzles", "Nickel superalloys for jet turbines"],
      bioSafety: "Inert metal; fine powder is pyrophoric."
    },
    Ta: {
      etymology: "Named after King Tantalus of Greek myth (condemned to stand in water unable to drink — mirroring tantalum's refusal to dissolve in acids!).",
      history: "Discovered in 1802 by Swedish chemist Anders Gustaf Ekeberg; pure ductile metal was first produced in 1903 by Werner von Bolton.",
      molecular: "Dense refractory metal (MP 3017°C) practically immune to corrosion by acids below 150°C (even aqua regia!) due to an ultra-stable Ta₂O₅ dielectric film. Completely biocompatible inside the human body.",
      isotopes: "¹⁸¹Ta (99.988%), ¹⁸⁰ᵐTa (0.012%, nature's only naturally occurring nuclear isomer!).",
      uses: ["Miniature high-capacitance tantalum capacitors in smartphones & laptops", "Surgical cranial plates, bone screws & vascular stents", "Corrosion-proof chemical reactor linings & jet superalloys", "High-refractive camera lenses"],
      bioSafety: "Completely biocompatible and non-toxic."
    },
    W: {
      etymology: "Swedish 'tung sten' (heavy stone); symbol W from German 'Wolfram' ('wolf's foam' — wolframite 'devoured' tin during smelting).",
      history: "Isolated in 1783 by Spanish brothers Juan José and Fausto Elhuyar by reducing tungstic acid with charcoal.",
      molecular: "Holds the HIGHEST melting point of all pure metals (3422°C / 3695 K), lowest vapor pressure, and highest tensile strength at extreme heat! Forms ultra-hard tungsten carbide (WC, Mohs 9.5) and is the heaviest element used biologically (in extremophile archaea enzymes).",
      isotopes: "¹⁸⁴W (30.64%), ¹⁸⁶W, ¹⁸²W, ¹⁸³W, ¹⁸⁰W.",
      uses: ["Tungsten carbide (WC) mining drills, CNC cutting tools & wear-proof rings", "Incandescent filaments, X-ray tube targets & TIG welding electrodes", "Fusion reactor divertor armor (ITER) & rocket nozzles", "High-density radiation shielding, darts & aerospace counterweights"],
      bioSafety: "Generally low toxicity; cobalt-bound WC dust requires respiratory protection."
    },
    Re: {
      etymology: "Latin 'Rhenus' (the Rhine River in Germany).",
      history: "Last stable element ever discovered! Predicted by Mendeleev ('dvi-manganese') and isolated in 1925 in Berlin by Ida Tacke, Walter Noddack, and Otto Berg.",
      molecular: "Third-highest melting point of any element (3186°C) and fourth-densest metal (21.02 g/cm³). Exhibits the 'rhenium effect' — adding it to W or Mo dramatically improves ductility. Forms metal-metal quadruple bonds in [Re₂Cl₈]²⁻!",
      isotopes: "¹⁸⁷Re (62.60%, t½ = 41.2 Gyr), ¹⁸⁵Re (37.40%).",
      uses: ["Single-crystal nickel superalloy turbine blades in jet engines (~70% of supply)", "Platinum-rhenium catalysts producing lead-free high-octane gasoline", "Ultra-high-temperature thermocouples (up to 2200°C)", "Mass spectrometer filaments & X-ray anodes"],
      bioSafety: "Very low toxicity."
    },
    Os: {
      etymology: "Greek 'osme' meaning smell — from the pungent chlorine-like odor of volatile osmium tetroxide (OsO₄).",
      history: "Discovered in 1803 in London by Smithson Tennant alongside iridium in the black insoluble residue left after dissolving crude platinum in aqua regia.",
      molecular: "THE DENSEST naturally occurring element on Earth (22.59 g/cm³ — slightly denser than iridium, twice as dense as lead!). Reaches the rare +8 oxidation state in OsO₄.",
      isotopes: "¹⁹²Os (40.78%) plus 6 other primordial isotopes.",
      uses: ["Ultra-hard wear-resistant fountain pen nib tips & instrument pivots", "OsO₄ biological tissue stain for electron microscopy & organic dihydroxylation", "Forensic latent fingerprint staining", "Electrical contacts & specialty alloys"],
      bioSafety: "Metallic osmium is safe, but volatile OsO₄ is intensely toxic and rapidly damages corneas (causes blindness)."
    },
    Ir: {
      etymology: "Greek goddess Iris (rainbow), because its dissolved salts span every color of the rainbow.",
      history: "Discovered in 1803 by Smithson Tennant. In 1980, Luis & Walter Alvarez discovered a worldwide iridium-rich clay layer from 66 million years ago — proving an asteroid impact wiped out the non-avian dinosaurs!",
      molecular: "THE MOST CORROSION-RESISTANT metal known — impervious even to molten salts and boiling aqua regia up to 2000°C! Second-densest element (22.56 g/cm³). Forms the international prototype kilogram alloy (90% Pt, 10% Ir).",
      isotopes: "¹⁹³Ir (62.7%), ¹⁹¹Ir (37.3%).",
      uses: ["Long-life iridium automotive spark plugs", "High-temperature crucibles growing sapphire & oxide single crystals", "Phosphorescent green/red OLED smartphone display emitters", "Proton-exchange membrane (PEM) green-hydrogen electrolyzer catalysts"],
      bioSafety: "Bulk metal is completely inert and non-toxic."
    },
    Pt: {
      etymology: "Spanish 'platina' meaning 'little silver' — conquistadors initially discarded it as a nuisance impurity in gold!",
      history: "Worked by pre-Columbian South American artisans 2,000 years ago; described scientifically by Antonio de Ulloa in 1748. Michael Faraday and Johann Döbereiner uncovered its extraordinary catalytic powers in the 1820s.",
      molecular: "Noble FCC transition metal that activates H₂, O₂, and CO on its crystal faces with near-ideal Sabatier binding energy. Square-planar Pt(II) complexes like cisplatin (cis-[Pt(NH₃)₂Cl₂]) cross-link tumor DNA to cure cancers!",
      isotopes: "¹⁹⁵Pt (33.78%), ¹⁹⁴Pt, ¹⁹⁶Pt, ¹⁹⁸Pt, ¹⁹²Pt, ¹⁹⁰Pt.",
      uses: ["Automotive catalytic converters & hydrogen fuel-cell catalysts", "Lifesaving cancer chemotherapy drugs (cisplatin, carboplatin, oxaliplatin)", "Fine jewelry, laboratory crucibles & resistance thermometers (Pt100)", "Hard-disk magnetic alloys & glass-fiber spinnerets"],
      bioSafety: "Metallic platinum is inert and biocompatible; some soluble platinum salts cause allergic reactions."
    },
    Au: {
      etymology: "Old English 'geolu' (yellow); symbol Au from Latin 'aurum' (shining dawn).",
      history: "Humanity's oldest prized precious metal (~6000 BCE). Because it occurs natively as gleaming nuggets, it shaped currencies, empires, and alchemy across every civilization.",
      molecular: "Relativistic quantum effects contract its 6s orbital and expand its 5d orbitals, narrowing the gap so gold absorbs blue light and shines warm yellow — and making gold extraordinarily noble! Most malleable and ductile element: 1 gram can be beaten into a 1 m² translucent sheet or drawn into a 2 km wire. Dissolves in aqua regia (HCl + HNO₃) to form HAuCl₄.",
      isotopes: "¹⁹⁷Au (100% stable).",
      uses: ["Corrosion-proof microelectronic wire bonding & PCB edge connectors", "Gold-coated thermal/infrared shields on spacecraft & astronaut visors", "Jewelry, bullion reserves & medical gold nanoparticles (rapid lateral-flow tests!)", "Infrared-reflecting architectural glass & dental restorations"],
      bioSafety: "Biologically inert, non-toxic and edible (gold leaf)."
    },
    Hg: {
      etymology: "Roman messenger god Mercury (for its swift liquid motion); symbol Hg from Greek 'hydrargyrum' (liquid silver / quicksilver).",
      history: "Known in ancient China, India (Rasashastra), and Egypt (~1500 BCE). In 1911, Heike Kamerlingh Onnes cooled solid mercury to 4.15 K and discovered SUPERCONDUCTIVITY!",
      molecular: "The ONLY metal that is liquid at standard room temperature (-38.8°C MP)! Relativistic contraction pulls its 6s² electrons so tightly to the nucleus that Hg atoms bond weakly to each other, behaving almost like a metallic noble gas. Forms amalgams with gold, silver, and tin (but not iron).",
      isotopes: "²⁰²Hg (29.86%) plus 6 other stable isotopes.",
      uses: ["Fluorescent lamps & UV sterilization tubes (being phased out for LEDs)", "Historical barometers, thermometers & dental amalgams", "Chlor-alkali electrochemical cells (largely replaced by membranes)", "Gold extraction (artisanal mining — hazardous)"],
      bioSafety: "Severe neurotoxin! Vapor and especially organic methylmercury (CH₃Hg⁺) bioaccumulate in seafood and damage the nervous system."
    },
    Tl: {
      etymology: "Greek 'thallos' (green shoot/twig), for its bright emerald-green spectral emission line.",
      history: "Discovered spectroscopically in 1861 by Sir William Crookes in London while examining selenium-plant flue dust.",
      molecular: "Heavy post-transition metal favoring the +1 state (inert-pair effect). Its Tl⁺ ion has almost the exact same ionic radius as K⁺, allowing it to hijack cellular potassium pumps — causing notorious lethality.",
      isotopes: "²⁰⁵Tl (70.48%), ²⁰³Tl (29.52%); ²⁰¹Tl used in cardiac stress imaging.",
      uses: ["Infrared optical windows (KRS-5, TlBr-TlI) & photocells", "Cardiac stress-test nuclear medicine imaging (²⁰¹Tl)", "High-temperature superconductors & low-melting mercury-thallium switches", "High-refractive-index specialty glass"],
      bioSafety: "EXTREMELY TOXIC ('the poisoner's poison') — odorless, tasteless, absorbed through skin, causes hair loss & organ failure."
    },
    Pb: {
      etymology: "Old English 'lead'; symbol Pb from Latin 'plumbum' (origin of the word 'plumbing'!).",
      history: "Smelted since ~7000 BCE in Anatolia. Romans built vast aqueduct plumbing and wine vessels with lead; tetraethyllead boosted 20th-century gasoline until Clair Patterson's geochemistry exposed global lead poisoning and led to its worldwide ban.",
      molecular: "Dense, ultra-soft, corrosion-resistant metal forming a protective PbCO₃/PbO coat. Heavy nuclear stability: ²⁰⁸Pb is doubly magic (82 protons, 126 neutrons) — the heaviest stable nucleus in the universe and the final stop of uranium/thorium decay chains!",
      isotopes: "²⁰⁸Pb (52.4%), ²⁰⁶Pb (24.1%), ²⁰⁷Pb (22.1%), ²⁰⁴Pb (1.4%).",
      uses: ["Automotive & backup Lead-Acid rechargeable batteries (~85% of global use)", "X-ray, gamma & nuclear radiation shielding aprons and rooms", "Acoustic soundproofing, ballast keels & architectural roofing", "Piezoelectric PZT ceramics (lead zirconate titanate)"],
      bioSafety: "Cumulative neurotoxin especially harmful to children's developing brains; phased out of paint, solder, and fuel."
    },
    Bi: {
      etymology: "German 'Wismut' ('white mass' or 'meadow ore').",
      history: "Long confused with tin and lead until Claude François Geoffroy proved in 1753 that bismuth is a distinct element.",
      molecular: "Most strongly DIAMAGNETIC natural element (repels magnets strongly enough to levitate magnets!). Expands 3.3% when freezing and crystallizes into stunning rainbow-iridescent stepped hopper crystals. Technically faintly radioactive (²⁰⁹Bi t½ = 2×10¹⁹ yr — a billion times older than the universe!).",
      isotopes: "²⁰⁹Bi (100% primordial, ultra-long half-life).",
      uses: ["Pepto-Bismol (bismuth subsalicylate) stomach & nausea medicine", "Non-toxic lead replacement in plumbing brass, fishing sinkers & shotgun shot", "Low-melting fusible fire-sprinkler plugs (Wood's & Field's metal)", "Pearly iridescent pigments in cosmetics & Bi₂Te₃ thermoelectrics"],
      bioSafety: "Remarkably non-toxic compared to its heavy neighbors Pb, Tl, and Po!"
    },
    Po: {
      etymology: "Named after Poland, homeland of Marie Skłodowska Curie.",
      history: "First element discovered through its radioactivity! In July 1898, Marie and Pierre Curie isolated it from tons of pitchblende uranium ore.",
      molecular: "Unique crystal structure: the ONLY element adopting a Simple Cubic lattice at room temperature! Intense alpha-decay heat makes a single gram glow blue and heat itself to 500°C.",
      isotopes: "²⁰⁹Po (t½ = 125 yr), ²¹⁰Po (t½ = 138 days, natural uranium decay product).",
      uses: ["Anti-static brushes neutralizing dust in textile/photography mills", "Compact radioisotope thermoelectric heat sources (Soviet Lunokhod moon rovers)", "Neutron triggers when paired with beryllium (α + ⁹Be → ¹²C + n)"],
      bioSafety: "Catastrophically radiotoxic — microgram ingestion of ²¹⁰Po is lethal due to intense localized alpha radiation."
    },
    At: {
      etymology: "Greek 'astatos' meaning 'unstable'.",
      history: "Synthesized in 1940 at UC Berkeley by Corson, MacKenzie, and Segrè by bombarding bismuth-209 with alpha particles in a cyclotron.",
      molecular: "THE RAREST naturally occurring element on Earth — less than 25 grams exist across the entire Earth's crust at any instant! Relativistic spin-orbit coupling likely makes bulk solid astatine a shiny monatomic metal rather than a diatomic At₂ halogen.",
      isotopes: "²¹⁰At (longest-lived, t½ = 8.1 hr), ²¹¹At (t½ = 7.2 hr, targeted alpha cancer therapy).",
      uses: ["Experimental targeted alpha-particle cancer therapy (²¹¹At destroys micrometastases with minimal collateral damage)", "Fundamental relativistic heavy-element chemistry research"],
      bioSafety: "Intensely radioactive; concentrates in the thyroid gland like iodine."
    },
    Rn: {
      etymology: "Derived from 'radium emanation', as it decays directly out of radium.",
      history: "Discovered in 1900 by Friedrich Ernst Dorn in Halle, Germany, as a radioactive gas emitted by radium compounds.",
      molecular: "Heaviest natural noble gas (density 9.73 g/L — 8 times denser than air!). Luminesces brilliant yellow when cooled below freezing, turning fiery orange-red at liquid-air temperature.",
      isotopes: "²²²Rn (t½ = 3.82 days, from ²³⁸U decay chain).",
      uses: ["Earthquake & volcanic geochemical precursors monitoring", "Hydrological groundwater tracing", "Historical cancer brachytherapy seeds (replaced by safer isotopes)"],
      bioSafety: "Major health hazard! Seeps from granite/soil into basements and is the #2 leading cause of lung cancer worldwide (after smoking)."
    },
    Fr: {
      etymology: "Named after France by its discoverer Marguerite Perey.",
      history: "Last element first discovered in nature (rather than solely synthesized)! In 1939, Marguerite Perey (Marie Curie's former student in Paris) detected it as a 1.4% alpha-decay branch of actinium-227.",
      molecular: "Second rarest natural element (~30 g on Earth at once). Relativistic effects pull its 7s¹ electron slightly closer, making francium slightly LESS electropositive than cesium despite sitting below it!",
      isotopes: "²²³Fr (longest-lived, t½ = 22 minutes).",
      uses: ["Laser-trapped atomic parity violation & fundamental physics tests", "No commercial uses due to 22-minute half-life"],
      bioSafety: "Intensely radioactive; any macroscopic lump would instantly vaporize from its own decay heat."
    },
    Ra: {
      etymology: "Latin 'radius' meaning 'ray', for its dazzling luminous radiation.",
      history: "Discovered in December 1898 by Marie & Pierre Curie (and isolated as metal by Marie Curie & André Debierne in 1910), earning Marie Curie her second Nobel Prize (Chemistry, 1911).",
      molecular: "Silvery-white alkaline-earth metal glowing faint blue in the dark from alpha-excited air fluorescence. Chemically mimics calcium, causing it to incorporate into bone.",
      isotopes: "²²⁶Ra (t½ = 1600 yr), ²²³Ra (t½ = 11.4 days, bone-metastasis medicine).",
      uses: ["FDA-approved ²²³Ra (Xofigo) targeted radiotherapy for bone-metastatic prostate cancer", "Historical glow-in-the-dark watch dials & instrument panels (now banned)", "Historical neutron sources (Ra-Be)"],
      bioSafety: "Highly radioactive carcinogen; tragically poisoned early luminous-dial painters ('Radium Girls')."
    },
    Ac: {
      etymology: "Greek 'aktis' meaning beam or ray.",
      history: "Discovered in 1899 by French chemist André-Louis Debierne in pitchblende uranium residues.",
      molecular: "Prototype of the 15 Actinides (5f-block). Silvery metal 150 times more radioactive than radium, glowing pale blue in dark rooms.",
      isotopes: "²²⁷Ac (t½ = 21.8 yr), ²²⁵Ac (t½ = 10 days, targeted alpha oncology).",
      uses: ["²²⁵Ac targeted alpha-therapy ('atomic scalpel' for advanced cancers)", "High-flux neutron sources & deep-space RTG research"],
      bioSafety: "Extremely radiotoxic alpha/beta emitter."
    },
    Th: {
      etymology: "Named after Thor, the Norse god of thunder.",
      history: "Discovered in 1828 by Jöns Jacob Berzelius in a black Norwegian mineral (thorite).",
      molecular: "Weakly radioactive silvery actinide ~3–4 times more abundant in Earth's crust than uranium. ThO₂ (thoria) has the highest melting point of any oxide (~3390°C) and glows dazzling white when heated (Welsbach gas lantern mantles).",
      isotopes: "²³²Th (99.98%, t½ = 14.05 billion years — older than the universe!).",
      uses: ["Next-generation Molten Salt Thorium Nuclear Reactors (breeds fissile ²³³U)", "High-temperature TIG welding tungsten electrodes & aerospace Mg-Th alloys", "High-refractive-index scientific optics & historical camping lantern mantles"],
      bioSafety: "Alpha emitter; low external hazard, but inhaling thorium dust is carcinogenic."
    },
    Pa: {
      etymology: "Greek 'protos' (first/before) + actinium — because it radioactively decays into actinium.",
      history: "Predicted by Mendeleev in 1871; short-lived ²³⁴ᵐPa was spotted by Fajans & Göhring in 1913, and long-lived ²³¹Pa was discovered in 1918 by Lise Meitner & Otto Hahn (and independently Soddy & Cranston).",
      molecular: "Dense silvery superconducting actinide (Tc = 1.4 K) where 5f orbital bonding first enters actinide chemistry strongly.",
      isotopes: "²³¹Pa (t½ = 32,760 yr).",
      uses: ["Paleoceanography & marine sediment dating (²³¹Pa/²³⁰Th ratio)", "Fundamental nuclear physics research"],
      bioSafety: "Extremely toxic, scarce, and strongly radioactive."
    },
    U: {
      etymology: "Named after the planet Uranus (discovered just 8 years earlier in 1781).",
      history: "Martin Heinrich Klaproth isolated uranium oxide in 1789 from pitchblende; Eugène-Melchior Péligot isolated the metal in 1841. In 1896 Henri Becquerel discovered radioactivity via uranium salts, and in 1938 Otto Hahn, Fritz Strassmann, Lise Meitner & Otto Frisch uncovered nuclear fission!",
      molecular: "Very dense metal (19.1 g/cm³) with rich +3 to +6 redox chemistry; uranyl ions (UO₂²⁺) fluoresce bright neon green under UV light (famous Vaseline uranium glass!). Fissioning 1 kg of ²³⁵U releases as much energy as burning ~3 million kg of coal.",
      isotopes: "²³⁸U (99.27%, t½ = 4.47 Gyr), ²³⁵U (0.72%, fissile nuclear fuel), ²³⁴U (0.005%).",
      uses: ["Low-carbon nuclear fission power plants (~10% of world electricity)", "Uranium-lead geological dating (established Earth's 4.54 billion-year age!)", "Depleted uranium radiation shielding & ship/aircraft counterweights", "Medical isotope production & glowing vintage uranium glass"],
      bioSafety: "Chemically toxic heavy metal (kidneys) AND radioactive alpha emitter; criticality hazards for enriched ²³⁵U."
    },
    Np: {
      etymology: "Named after planet Neptune, the next planet beyond Uranus.",
      history: "FIRST synthetic transuranium element! Created in 1940 at UC Berkeley by Edwin McMillan and Philip Abelson by bombarding uranium with neutrons (1951 Nobel Prize).",
      molecular: "Silvery actinide showing the richest redox spectrum of the actinides: Np³⁺ (violet), Np⁴⁺ (yellow-green), Np⁵⁺ (emerald green), Np⁶⁺ (pink), Np⁷⁺ (dark green).",
      isotopes: "²³⁷Np (t½ = 2.14 Myr).",
      uses: ["Precursor irradiated to produce ²³⁸Pu for NASA deep-space RTG batteries (Voyager, Perseverance)", "High-energy neutron detectors"],
      bioSafety: "Highly radiotoxic alpha emitter; fissile nuclear material."
    },
    Pu: {
      etymology: "Named after dwarf planet Pluto (continuing the Uranus → Neptune → Pluto sequence).",
      history: "Synthesized in December 1940 by Glenn Seaborg, Edwin McMillan, Joseph Kennedy & Arthur Wahl at Berkeley by bombarding uranium with deuterons.",
      molecular: "Metallurgically astonishing — exhibits SIX different solid crystal allotropes (α, β, γ, δ, δ', ε) between room temperature and melting point! Contracts when melting (like ice) and feels warm to the touch from alpha decay.",
      isotopes: "²³⁹Pu (t½ = 24,110 yr, fissile), ²³⁸Pu (t½ = 87.7 yr, intense heat source), ²⁴⁴Pu (t½ = 80 Myr).",
      uses: ["²³⁸Pu Radioisotope Thermoelectric Generators powering Voyager 1 & 2, New Horizons, Curiosity & Perseverance Mars rovers!", "Mixed-Oxide (MOX) nuclear reactor fuel", "Nuclear weapons (²³⁹Pu)"],
      bioSafety: "Extremely radiotoxic if inhaled and poses nuclear criticality risks."
    },
    Am: {
      etymology: "Named after the Americas (mirroring Europium directly above it in the periodic table).",
      history: "Synthesized in 1944 at the University of Chicago Metallurgical Laboratory by Glenn Seaborg, Ralph James, Leon Morgan & Albert Ghiorso; Seaborg first announced it live on the children's radio quiz show 'Quiz Kids'!",
      molecular: "Silvery radioactive actinide exhibiting stable +3 oxidation state (like lanthanides) along with +4, +5, and +6 states.",
      isotopes: "²⁴¹Am (t½ = 432.2 yr), ²⁴³Am (t½ = 7,370 yr).",
      uses: ["Household ionization smoke detectors (~0.29 µg of ²⁴¹AmO₂ saves thousands of lives!)", "Industrial thickness gauges & well-logging neutron sources (Am-Be)", "Future European Space Agency space RTG batteries"],
      bioSafety: "Alpha/gamma emitter; safely sealed inside smoke detectors (never open the metal chamber)."
    },
    Cm: {
      etymology: "Named after radioactivity pioneers Marie and Pierre Curie.",
      history: "Synthesized in 1944 by Seaborg, James & Ghiorso by bombarding ²³⁹Pu with alpha particles in Berkeley's 60-inch cyclotron.",
      molecular: "Hard silvery actinide that glows purple-red in the dark from self-irradiation. Half-filled 5f⁷ shell stabilizes the +3 oxidation state.",
      isotopes: "²⁴⁴Cm (t½ = 18.1 yr), ²⁴⁷Cm (t½ = 15.6 Myr).",
      uses: ["Alpha-Particle X-Ray Spectrometers (APXS) aboard Mars rovers Sojourner, Spirit, Opportunity & Curiosity!", "Compact high-density radioisotope heat sources", "Target material for synthesizing heavier transuranium elements"],
      bioSafety: "Intensely radioactive; accumulates in bones if ingested."
    },
    Bk: {
      etymology: "Named after Berkeley, California, home of Lawrence Berkeley National Laboratory.",
      history: "Synthesized in December 1949 by Thompson, Ghiorso & Seaborg by bombarding milligram amounts of americium-241 with alpha particles.",
      molecular: "Soft silvery actinide whose chemistry alternates between +3 and +4 states. A 22 mg sample of ²⁴⁹Bk was the crucial target used to discover Element 117 (Tennessine)!",
      isotopes: "²⁴⁷Bk (t½ = 1,380 yr), ²⁴⁹Bk (t½ = 330 days).",
      uses: ["Essential target material for synthesizing superheavy elements (especially Tennessine, Z=117)", "Fundamental actinide electronic-structure research"],
      bioSafety: "Highly radioactive; produced only in milligram quantities."
    },
    Cf: {
      etymology: "Named after the state and University of California.",
      history: "Synthesized in 1950 at Berkeley by Thompson, Street, Ghiorso & Seaborg by bombarding curium-242 with alpha particles.",
      molecular: "One microgram of ²⁵²Cf emits 2.3 MILLION neutrons every single second via spontaneous fission — making it one of the most potent compact neutron sources on Earth!",
      isotopes: "²⁵¹Cf (t½ = 898 yr), ²⁵²Cf (t½ = 2.645 yr, intense neutron emitter).",
      uses: ["Nuclear reactor startup neutron triggers", "Online coal/cement elemental analyzers & airport luggage explosive detectors", "Aircraft metal-fatigue neutron radiography & cervical/brain cancer brachytherapy", "Target used to create Oganesson (Element 118)"],
      bioSafety: "Extreme neutron & alpha radiation hazard; costs ~$27 million per gram!"
    },
    Es: {
      etymology: "Named in honor of physicist Albert Einstein.",
      history: "Discovered unexpectedly in November 1952 in radioactive coral debris from the 'Ivy Mike' first hydrogen bomb test in the South Pacific by Albert Ghiorso's Berkeley team (kept classified until 1955).",
      molecular: "Soft silvery paramagnetic metal glowing visibly blue in the dark. Its intense decay heat rapidly damages its own crystal lattice.",
      isotopes: "²⁵²Es (t½ = 472 days), ²⁵³Es (t½ = 20.5 days), ²⁵⁴Es (t½ = 276 days).",
      uses: ["Target for synthesizing Mendelevium (Z=101) and heavier elements", "Fundamental relativistic 5f bonding studies (first Es bond length measured in 2021!)"],
      bioSafety: "Intensely radioactive; microgram quantities only."
    },
    Fm: {
      etymology: "Named in honor of nuclear physics pioneer Enrico Fermi.",
      history: "Co-discovered alongside einsteinium in 1952 from the Ivy Mike thermonuclear test fallout by Albert Ghiorso and collaborators.",
      molecular: "Heaviest element that can be formed by neutron bombardment of lighter elements — marking the upper limit of macroscopic reactor synthesis (never weighed in bulk).",
      isotopes: "²⁵⁷Fm (longest-lived, t½ = 100.5 days).",
      uses: ["Purely scientific nuclear structure & fission research"],
      bioSafety: "Extremely radioactive; produced only in picogram to femtogram traces."
    },
    Md: {
      etymology: "Named in honor of Dmitri Mendeleev, creator of the Periodic Table.",
      history: "Synthesized in 1955 at UC Berkeley by Ghiorso, Harvey, Choppin, Thompson & Seaborg — atom by atom (only 17 atoms produced!) by bombarding einsteinium-253 with alpha particles.",
      molecular: "Exhibits an unexpectedly stable +2 oxidation state alongside +3 in aqueous solution as the 5f shell approaches completion.",
      isotopes: "²⁵⁸Md (t½ = 51.5 days).",
      uses: ["Scientific research into heavy-actinide chemistry and nuclear fission"],
      bioSafety: "Radioactive; synthesized only in tiny atomic counts."
    },
    No: {
      etymology: "Named in honor of Alfred Nobel, inventor of dynamite and founder of the Nobel Prizes.",
      history: "After an early disputed 1957 Stockholm claim, confirmed definitively in 1966 by Flerov's team at JINR Dubna (Russia) and Ghiorso's team at Berkeley.",
      molecular: "Filled 5f¹⁴ subshell makes the divalent No²⁺ state MORE stable than No³⁺ in solution — unique among all actinides!",
      isotopes: "²⁵⁹No (t½ = 58 minutes).",
      uses: ["Fundamental nuclear & relativistic chemistry experiments"],
      bioSafety: "Short-lived synthetic radioactive element."
    },
    Lr: {
      etymology: "Named after Ernest O. Lawrence, inventor of the cyclotron particle accelerator.",
      history: "Synthesized in 1961 at Lawrence Berkeley Laboratory by Albert Ghiorso, Torbjørn Sikkeland, Almon Larsh & Robert Latimer.",
      molecular: "Final actinide! Relativistic calculations and 2015 first-ionization-potential measurements proved its outer electron occupies 7p¹ rather than 6d¹ ([Rn] 5f¹⁴ 7s² 7p¹), making it a fascinating test of quantum relativity.",
      isotopes: "²⁶⁶Lr (longest-lived, t½ = 11 hours).",
      uses: ["Experimental verification of relativistic quantum mechanics & periodic table structure"],
      bioSafety: "Short-lived synthetic radioactive element."
    },
    Rf: {
      etymology: "Named after Ernest Rutherford, father of nuclear physics.",
      history: "First transactinide (superheavy) element! Jointly credited to JINR Dubna (1964) and Lawrence Berkeley Lab (1969) after decades of the 'Transfermium Wars'.",
      molecular: "Behaves chemically as a heavier homolog of hafnium (Group 4, +4 oxidation state), forming volatile tetrachlorides (RfCl₄) studied one atom at a time!",
      isotopes: "²⁶⁷Rf (t½ = 1.3 hours).",
      uses: ["Superheavy element nuclear shell & single-atom gas-phase chemistry research"],
      bioSafety: "Synthetic, intensely radioactive."
    },
    Db: {
      etymology: "Named after Dubna, Russia — home of the Joint Institute for Nuclear Research (JINR).",
      history: "Jointly credited to JINR Dubna (1968) and Lawrence Berkeley Lab (1970).",
      molecular: "Group 5 superheavy metal (+5 state) showing relativistic deviations that sometimes make its aqueous halide complexes resemble niobium or protactinium more than tantalum.",
      isotopes: "²⁶⁸Db (t½ = 28 hours).",
      uses: ["Nuclear & relativistic single-atom chemistry research"],
      bioSafety: "Synthetic radioactive element."
    },
    Sg: {
      etymology: "Named after Glenn T. Seaborg — the first element ever named after a living person while IUPAC approved it!",
      history: "Synthesized in 1974 by Lawrence Berkeley Lab (Albert Ghiorso et al.) and JINR Dubna.",
      molecular: "Group 6 superheavy homolog of tungsten. In 2014, chemists achieved the historic synthesis of seaborgium hexacarbonyl, Sg(CO)₆ — proving superheavy metals form classic organometallic carbon bonds!",
      isotopes: "²⁶⁹Sg (t½ = 14 minutes).",
      uses: ["Cutting-edge organometallic & relativistic periodic-law verification"],
      bioSafety: "Synthetic radioactive element."
    },
    Bh: {
      etymology: "Named after Niels Bohr, pioneer of atomic structure and quantum mechanics.",
      history: "Synthesized in 1981 at GSI Darmstadt, Germany by Peter Armbruster and Gottfried Münzenberg using 'cold fusion' of ²⁰⁹Bi with ⁵⁴Cr.",
      molecular: "Group 7 superheavy metal; gas-chromatography of single molecules confirmed volatile oxychloride BhO₃Cl, mirroring rhenium.",
      isotopes: "²⁷⁰Bh (t½ = 61 seconds).",
      uses: ["Fundamental nuclear & superheavy chemistry research"],
      bioSafety: "Short-lived synthetic radioactive element."
    },
    Hs: {
      etymology: "Latin 'Hassia' (Hesse, the German state housing GSI Darmstadt).",
      history: "Synthesized in 1984 at GSI Darmstadt by Armbruster, Münzenberg & collaborators (²⁰⁸Pb + ⁵⁸Fe).",
      molecular: "Group 8 superheavy metal! Single-atom experiments successfully synthesized volatile hassium tetroxide (HsO₄) and sodium hassate Na₂[HsO₄(OH)₂], confirming its +8 state like osmium.",
      isotopes: "²⁷⁷Hs (t½ = 11 minutes), ²⁷⁰Hs (doubly magic deformed nucleus!).",
      uses: ["Fundamental research probing the 'Island of Stability'"],
      bioSafety: "Short-lived synthetic radioactive element."
    },
    Mt: {
      etymology: "Named after Lise Meitner, co-discoverer of nuclear fission.",
      history: "Synthesized in 1982 at GSI Darmstadt by fusing ²⁰⁹Bi and ⁵⁸Fe — only a single atom was observed initially!",
      molecular: "Group 9 superheavy transition metal predicted to behave as a noble metal similar to iridium.",
      isotopes: "²⁷⁸Mt (t½ = 4.5 seconds).",
      uses: ["Nuclear physics research"],
      bioSafety: "Short-lived synthetic radioactive element."
    },
    Ds: {
      etymology: "Named after Darmstadt, Germany, site of the GSI research center.",
      history: "Synthesized in November 1994 at GSI Darmstadt by Sigurd Hofmann's team fusing ²⁰⁸Pb with ⁶²Ni.",
      molecular: "Group 10 superheavy homolog of platinum, predicted to be an ultra-dense noble metal (~35 g/cm³).",
      isotopes: "²⁸¹Ds (t½ = 12.7 seconds).",
      uses: ["Nuclear physics & superheavy stability research"],
      bioSafety: "Short-lived synthetic radioactive element."
    },
    Rg: {
      etymology: "Named after Wilhelm Conrad Röntgen, discoverer of X-rays (first Physics Nobel Laureate).",
      history: "Synthesized in December 1994 at GSI Darmstadt by Sigurd Hofmann et al. (²⁰⁹Bi + ⁶⁴Ni).",
      molecular: "Group 11 superheavy homolog of gold! Relativistic effects are predicted to make it silvery rather than golden, stabilizing the +3 oxidation state.",
      isotopes: "²⁸²Rg (t½ = 100 seconds).",
      uses: ["Fundamental nuclear & relativistic chemistry research"],
      bioSafety: "Short-lived synthetic radioactive element."
    },
    Cn: {
      etymology: "Named after astronomer Nicolaus Copernicus, who placed the Sun at the center of the Solar System.",
      history: "Synthesized in February 1996 at GSI Darmstadt by Sigurd Hofmann et al. (²⁰⁸Pb + ⁷⁰Zn).",
      molecular: "Group 12 superheavy homolog of mercury. Intense relativistic contraction of its 7s² shell makes copernicium extraordinarily volatile — experiments show it acts almost like a noble gas or volatile liquid near room temperature!",
      isotopes: "²⁸⁵Cn (t½ = 28 seconds).",
      uses: ["Testing extreme relativistic effects on chemical bonding"],
      bioSafety: "Short-lived synthetic radioactive element."
    },
    Nh: {
      etymology: "Japanese 'Nihon' (Land of the Rising Sun / Japan) — first element discovered in Asia!",
      history: "Synthesized in 2004 (and confirmed 2005–2012) by Kosuke Morita's team at RIKEN, Japan, bombarding ²⁰⁹Bi with ⁷⁰Zn.",
      molecular: "Group 13 superheavy element predicted to be far less reactive than thallium due to relativistic stabilization of its 7p₁/₂ orbital.",
      isotopes: "²⁸⁶Nh (t½ = 9.5 seconds).",
      uses: ["Nuclear & relativistic periodic table research"],
      bioSafety: "Short-lived synthetic radioactive element."
    },
    Fl: {
      etymology: "Named after the Flerov Laboratory of Nuclear Reactions (and physicist Georgy Flyorov) in Dubna.",
      history: "Synthesized in December 1998 by Yuri Oganessian's team at JINR Dubna collaborating with Lawrence Livermore National Lab (²⁴⁴Pu + ⁴⁸Ca).",
      molecular: "Predicted to sit near a relativistic shell closure (Z=114), giving it weak interatomic bonding — possibly a volatile metal or semi-noble gas at room temperature!",
      isotopes: "²⁸⁹Fl (t½ = 1.9 seconds).",
      uses: ["Probing the predicted 'Island of Stability' around Z=114, N=184"],
      bioSafety: "Short-lived synthetic radioactive element."
    },
    Mc: {
      etymology: "Named after the Moscow Oblast region housing JINR Dubna.",
      history: "Synthesized in 2003 by the Dubna–Livermore collaboration bombarding ²⁴³Am with ⁴⁸Ca.",
      molecular: "Group 15 superheavy homolog of bismuth, predicted to favor the +1 oxidation state strongly due to relativistic 7p₁/₂ inert-pair stabilization.",
      isotopes: "²⁹⁰Mc (t½ = 0.65 seconds).",
      uses: ["Superheavy nuclear decay-chain research"],
      bioSafety: "Short-lived synthetic radioactive element."
    },
    Lv: {
      etymology: "Named after Lawrence Livermore National Laboratory (Livermore, California).",
      history: "Synthesized in July 2000 by the JINR Dubna & LLNL collaboration firing ⁴⁸Ca ions at a ²⁴⁸Cm target.",
      molecular: "Group 16 superheavy homolog of polonium, predicted to be a metallic solid favoring the +2 oxidation state.",
      isotopes: "²⁹³Lv (t½ = 57 milliseconds).",
      uses: ["Superheavy element physics research"],
      bioSafety: "Short-lived synthetic radioactive element."
    },
    Ts: {
      etymology: "Named after the US state of Tennessee (home to Oak Ridge National Laboratory, Vanderbilt & UT Knoxville).",
      history: "Synthesized in 2010 by a US–Russian collaboration (JINR Dubna, ORNL, Vanderbilt, LLNL) firing ⁴⁸Ca at a ²⁴⁹Bk target manufactured at Oak Ridge.",
      molecular: "Group 17 superheavy element! Strong relativistic spin-orbit splitting is predicted to strip away classic halogen behavior, turning Tennessine into a weakly metallic post-transition solid rather than a volatile halogen!",
      isotopes: "²⁹⁴Ts (t½ = 51 milliseconds).",
      uses: ["Fundamental nuclear & superheavy physics research"],
      bioSafety: "Ultra-short-lived synthetic radioactive element."
    },
    Og: {
      etymology: "Named in honor of nuclear physicist Yuri Oganessian — the second element named after a living scientist!",
      history: "Synthesized in 2002 (announced 2006) by JINR Dubna & LLNL firing ⁴⁸Ca beams at ²⁴⁹Cf. Formally completes the 7th period of the Periodic Table!",
      molecular: "Extreme relativistic spin-orbit coupling blurs its electron shells into a smeared 'Fermi gas' rather than sharp shells! Unlike every other noble gas, Oganesson is predicted to be a polarizable, semiconducting SOLID at room temperature capable of forming +2 and +4 compounds!",
      isotopes: "²⁹⁴Og (t½ = 0.7 milliseconds — only ~5 atoms ever observed!).",
      uses: ["Pushing the limits of human knowledge of atomic nuclei & quantum relativity"],
      bioSafety: "Ultra-short-lived synthetic element decaying in less than a millisecond."
    }
  };

  window.PTApp.ELEMENT_PROFILES = PROFILES;
})();
