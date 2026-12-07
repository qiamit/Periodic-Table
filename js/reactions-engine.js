/* Condition-Aware Chemical Reaction & Algorithmic Compound Prediction Engine
 * Handles:
 *  - Multi-element selection (2, 3, or more elements)
 *  - Multi-compound selection (1, 2, 3, or more compounds, or mixed Element + Compound)
 *  - Temperature-dependent selectivity (e.g. cold vs hot Cl2+NaOH, Fe+O across temps, C+O excess vs limited, CaCO3 decomposition)
 *  - Environmental conditions (Air, Aqueous, Inert, High Pressure, Acidic, Alkaline, Catalyst/UV, Electrolysis)
 *  - Algorithmic valency & stoichiometry predictor for arbitrary element pairs + Acid-Base/Carbonate fallback
 */
(function () {
  window.PTApp = window.PTApp || {};

  const ENVIRONMENTS = [
    { id: "air", en: "Standard Air (O₂, 1 atm)", hi: "सामान्य वायु (O₂, 1 atm)", icon: "🌬️" },
    { id: "aqueous", en: "Aqueous / In Water (aq)", hi: "जलीय विलयन (पानी में)", icon: "💧" },
    { id: "inert", en: "Inert / O₂-Free (Ar/Vacuum)", hi: "निष्क्रिय / निर्वात (O₂ रहित)", icon: "🛡️" },
    { id: "highP", en: "High Pressure (50–250 atm)", hi: "उच्च दाब (High Pressure)", icon: "🗜️" },
    { id: "acidic", en: "Acidic Medium (H⁺)", hi: "अम्लीय माध्यम (H⁺)", icon: "🧪" },
    { id: "alkaline", en: "Alkaline / Basic (OH⁻)", hi: "क्षारीय माध्यम (OH⁻)", icon: "🧼" },
    { id: "catalyst", en: "Catalyst / UV Light / Spark", hi: "उत्प्रेरक / UV प्रकाश / स्पार्क", icon: "⚡" },
    { id: "electrolysis", en: "Electrolysis (Electric Current)", hi: "विद्युत अपघटन (Electrolysis)", icon: "🔋" }
  ];

  // Curated rich condition-dependent reactions
  // reactants: array of element symbols or compound IDs (e.g., ["Na", "H2O"] or ["NaOH", "HCl"])
  // altElementSets: optional arrays of pure elements that can trigger this synthesis if user picks elements instead of compounds
  const REACTIONS = [
    // --- SODIUM & ALKALI REACTIONS ---
    {
      id: "na_h2o",
      reactants: ["Na", "H2O"],
      altElementSets: [["Na", "O", "H"]],
      equation: "2Na(s) + 2H₂O(l) → 2NaOH(aq) + H₂(g)↑",
      products: ["NaOH"],
      type: "Single Displacement / Redox",
      typeHi: "एकल विस्थापन / रेडॉक्स",
      enthalpy: "Exothermic (-368 kJ/mol)",
      isExo: true,
      minT: 273, maxT: 373,
      reqEnvs: ["aqueous"],
      optEnvs: ["air", "alkaline"],
      visual: "Sodium melts into a silvery sphere skimming rapidly on water, fizzing vigorously with H₂ gas and yellow sparks.",
      visualHi: "सोडियम पिघलकर चांदी जैसी गेंद बनकर पानी पर तेज़ी से घूमता है, H₂ गैस के बुलबुले और पीली चिंगारियाँ निकलती हैं।",
      purpose: "Demonstrates alkali metal reactivity and aqueous formation of Caustic Soda (NaOH), used in soap, paper, and chemical industries.",
      purposeHi: "क्षार धातु की उच्च अभिक्रियाशीलता और कास्टिक सोडा (NaOH) के निर्माण को दर्शाता है, जिसका उपयोग साबुन, कागज़ और उद्योगों में होता है।"
    },
    {
      id: "na_o2_oxide",
      reactants: ["Na", "O"],
      equation: "4Na(s) + O₂(g) → 2Na₂O(s)",
      products: ["Na2O"],
      type: "Synthesis (Limited O₂ / Moderate Temp)",
      typeHi: "संयोजन (सीमित ऑक्सीजन / मध्यम ताप)",
      enthalpy: "Exothermic (-828 kJ/mol)",
      isExo: true,
      minT: 280, maxT: 480,
      reqEnvs: ["air", "inert"],
      optEnvs: [],
      visual: "Freshly cut shiny sodium rapidly tarnishes to a white-grey crust of sodium oxide in dry air.",
      visualHi: "ताज़ा कटा सोडियम शुष्क हवा में तुरंत सफेद-भूरे सोडियम ऑक्साइड की परत बना लेता है।",
      purpose: "Produces Na₂O, an essential glass-making flux lowering the melting point of silica sand.",
      purposeHi: "Na₂O बनाता है, जो काँच निर्माण में रेत (सिलिका) का गलनांक कम करने के लिए आवश्यक है।"
    },
    {
      id: "na_o2_peroxide",
      reactants: ["Na", "O"],
      equation: "2Na(l) + O₂(g) → Na₂O₂(s)",
      products: ["Na2O2"],
      type: "High-Temp Oxidation (Excess O₂)",
      typeHi: "उच्च-ताप ऑक्सीकरण (अतिरिक्त O₂)",
      enthalpy: "Exothermic (-511 kJ/mol)",
      isExo: true,
      minT: 450, maxT: 750,
      reqEnvs: ["air"],
      optEnvs: ["catalyst"],
      visual: "Molten sodium burns with an intense golden-yellow 589 nm flame yielding pale-yellow sodium peroxide powder.",
      visualHi: "पिघला सोडियम चमकीली सुनहरी-पीली लौ के साथ जलकर हल्का पीला सोडियम पेरोक्साइड बनाता है।",
      purpose: "Produces Na₂O₂ used in submarine & diving oxygen-regeneration scrubbers and industrial bleaching.",
      purposeHi: "Na₂O₂ बनाता है जिसका उपयोग पनडुब्बियों में CO₂ सोखकर O₂ उत्पन्न करने और ब्लीचिंग में होता है।"
    },
    {
      id: "na_cl2",
      reactants: ["Na", "Cl"],
      equation: "2Na(s) + Cl₂(g) → 2NaCl(s)",
      products: ["NaCl"],
      type: "Direct Ionic Synthesis (Redox)",
      typeHi: "प्रत्यक्ष आयनिक संयोजन (रेडॉक्स)",
      enthalpy: "Strongly Exothermic (-822 kJ/mol)",
      isExo: true,
      minT: 290, maxT: 1200,
      reqEnvs: ["air", "inert"],
      optEnvs: ["catalyst"],
      visual: "Reactive metal and toxic green gas react with blinding yellow light, settling into edible white table salt crystals!",
      visualHi: "विस्फोटक धातु और ज़हरीली हरी गैस तेज पीली चमक के साथ अभिक्रिया करके सफेद साधारण नमक (NaCl) बनाती हैं!",
      purpose: "Classic demonstration of how chemical bonding transforms hazardous elements into life-sustaining table salt.",
      purposeHi: "यह दर्शाता है कि रासायनिक बंधन कैसे खतरनाक तत्वों को जीवनोपयोगी नमक (NaCl) में बदल देता है।"
    },
    {
      id: "na_h2_hydride",
      reactants: ["Na", "H"],
      equation: "2Na(l) + H₂(g) → 2NaH(s)",
      products: ["NaH"],
      type: "Ionic Hydride Synthesis",
      typeHi: "आयनिक हाइड्राइड संश्लेषण",
      enthalpy: "Exothermic (-113 kJ/mol)",
      isExo: true,
      minT: 500, maxT: 680,
      reqEnvs: ["inert", "highP"],
      optEnvs: [],
      visual: "Hydrogen gas passes over molten sodium in an oxygen-free chamber forming silvery-white NaH needles.",
      visualHi: "ऑक्सीजन-रहित कक्ष में पिघले सोडियम पर H₂ गैस प्रवाहित करने पर सफेद NaH बनता है।",
      purpose: "Produces Sodium Hydride, an indispensable pharmaceutical & organic-chemistry superbase.",
      purposeHi: "दवा और कार्बनिक रसायन संश्लेषण में प्रयुक्त शक्तिशाली सुपरबेस सोडियम हाइड्राइड बनाता है।"
    },
    {
      id: "chlor_alkali",
      reactants: ["NaCl", "H2O"],
      altElementSets: [["Na", "Cl", "H", "O"]],
      equation: "2NaCl(aq) + 2H₂O(l) —(Electrolysis)→ 2NaOH(aq) + Cl₂(g)↑ + H₂(g)↑",
      products: ["NaOH"],
      type: "Industrial Electrolysis (Chlor-Alkali)",
      typeHi: "औद्योगिक विद्युत अपघटन (क्लोर-क्षार प्रक्रिया)",
      enthalpy: "Endothermic (Electrical Energy)",
      isExo: false,
      minT: 290, maxT: 370,
      reqEnvs: ["electrolysis", "aqueous"],
      optEnvs: ["alkaline"],
      visual: "Electric current through brine bubbles green Cl₂ at the anode, H₂ at the cathode, and concentrates caustic NaOH!",
      visualHi: "नमक के घोल में विद्युत धारा प्रवाहित करने पर एनोड पर Cl₂, कैथोड पर H₂ और विलयन में NaOH बनता है।",
      purpose: "Backbone of the global chemical industry — supplies virtually all industrial NaOH, Cl₂ (water treatment/PVC), and H₂.",
      purposeHi: "वैश्विक रासायनिक उद्योग की रीढ़ — दुनिया का लगभग पूरा NaOH और Cl₂ इसी विधि से बनता है।"
    },
    {
      id: "naoh_hcl",
      reactants: ["NaOH", "HCl"],
      equation: "NaOH(aq) + HCl(aq) → NaCl(aq) + H₂O(l)",
      products: ["NaCl", "H2O"],
      type: "Acid-Base Neutralization",
      typeHi: "अम्ल-क्षार उदासीनीकरण",
      enthalpy: "Exothermic (-57.3 kJ/mol)",
      isExo: true,
      minT: 273, maxT: 373,
      reqEnvs: ["aqueous", "acidic", "alkaline"],
      optEnvs: ["air"],
      visual: "Clear corrosive acid and caustic base neutralize instantaneously with a noticeable temperature rise to neutral saltwater (pH 7).",
      visualHi: "तीव्र अम्ल और तीव्र क्षार तुरंत उदासीन होकर ऊष्मा छोड़ते हुए साधारण नमक का घोल (pH 7) और जल बनाते हैं।",
      purpose: "Industrial wastewater pH neutralization, analytical acid-base titration, and chemical spill mitigation.",
      purposeHi: "औद्योगिक अपशिष्ट जल का pH संतुलन, प्रयोगशाला टाइट्रेशन और रासायनिक सुरक्षा में उपयोगी।"
    },
    {
      id: "naoh_h2so4",
      reactants: ["NaOH", "H2SO4"],
      equation: "2NaOH(aq) + H₂SO₄(aq) → Na₂SO₄(aq) + 2H₂O(l)",
      products: ["Na2SO4", "H2O"],
      type: "Acid-Base Neutralization",
      typeHi: "अम्ल-क्षार उदासीनीकरण",
      enthalpy: "Strongly Exothermic (-114 kJ/mol)",
      isExo: true,
      minT: 273, maxT: 373,
      reqEnvs: ["aqueous", "acidic", "alkaline"],
      optEnvs: ["air"],
      visual: "Vigorous exothermic neutralization yielding clear aqueous sodium sulfate solution.",
      visualHi: "तीव्र ऊष्माक्षेपी उदासीनीकरण से सोडियम सल्फेट और जल प्राप्त होता है।",
      purpose: "Manufactures Sodium Sulfate used in detergents, glass refining, and Kraft paper mills.",
      purposeHi: "डिटर्जेंट, काँच और कागज़ उद्योग में प्रयुक्त सोडियम सल्फेट के उत्पादन में उपयोगी।"
    },
    {
      id: "naoh_hno3",
      reactants: ["NaOH", "HNO3"],
      equation: "NaOH(aq) + HNO₃(aq) → NaNO₃(aq) + H₂O(l)",
      products: ["NaNO3", "H2O"],
      type: "Acid-Base Neutralization",
      typeHi: "अम्ल-क्षार उदासीनीकरण",
      enthalpy: "Exothermic (-57.3 kJ/mol)",
      isExo: true,
      minT: 273, maxT: 373,
      reqEnvs: ["aqueous", "acidic", "alkaline"],
      optEnvs: ["air"],
      visual: "Clean neutralization forming dissolved sodium nitrate crystals upon evaporation.",
      visualHi: "स्वच्छ उदासीनीकरण से सोडियम नाइट्रेट और जल बनता है।",
      purpose: "Produces NaNO₃ for nitrogen fertilizers and molten-salt solar power thermal storage.",
      purposeHi: "उर्वरकों और सौर तापीय ऊर्जा भंडारण (Solar Salt) के लिए NaNO₃ तैयार करता है।"
    },
    {
      id: "naoh_co2_carb",
      reactants: ["NaOH", "CO2"],
      altElementSets: [["Na", "C", "O", "H"]],
      equation: "2NaOH(aq) + CO₂(g) → Na₂CO₃(aq) + H₂O(l)",
      products: ["Na2CO3", "H2O"],
      type: "Acidic Oxide Capture / Carbonation",
      typeHi: "अम्लीय ऑक्साइड अवशोषण (कार्बनीकरण)",
      enthalpy: "Exothermic (-109 kJ/mol)",
      isExo: true,
      minT: 273, maxT: 380,
      reqEnvs: ["aqueous", "alkaline", "air"],
      optEnvs: ["highP"],
      visual: "CO₂ gas is rapidly absorbed by alkaline NaOH solution forming washing soda (with excess cold CO₂, precipitates NaHCO₃!).",
      visualHi: "क्षारीय NaOH विलयन तेजी से CO₂ को सोखकर धावन सोडा (Na₂CO₃) बनाता है।",
      purpose: "Direct Air Capture (DAC) climate technology removing CO₂ from the atmosphere, and soda-ash manufacture.",
      purposeHi: "वायुमंडल से CO₂ हटाने की डायरेक्ट एयर कैप्चर (DAC) तकनीक और काँच/साबुन उद्योग के लिए Na₂CO₃ निर्माण।"
    },
    {
      id: "cl2_naoh_cold",
      reactants: ["Cl", "NaOH"],
      altElementSets: [["Na", "Cl", "O", "H"]],
      equation: "Cl₂(g) + 2NaOH(aq) —(Cold <305 K)→ NaClO(aq) + NaCl(aq) + H₂O(l)",
      products: ["NaClO", "NaCl", "H2O"],
      type: "Disproportionation (Cold Alkaline)",
      typeHi: "असमानुपातन (ठंडा क्षारीय विलयन)",
      enthalpy: "Exothermic (-103 kJ/mol)",
      isExo: true,
      minT: 273, maxT: 305,
      reqEnvs: ["aqueous", "alkaline"],
      optEnvs: ["air"],
      visual: "Green chlorine dissolves into chilled NaOH yielding pale-yellow liquid household bleach!",
      visualHi: "ठंडे NaOH विलयन में क्लोरीन घुलकर हल्का पीला घरेलू ब्लीच (NaClO) बनाती है।",
      purpose: "Industrial manufacture of Sodium Hypochlorite disinfectant & laundry bleach. Notice how temperature controls the product!",
      purposeHi: "कीटाणुनाशक और लॉन्ड्री ब्लीच (NaClO) का औद्योगिक निर्माण — कम तापमान पर यह उत्पाद बनता है।"
    },
    {
      id: "cl2_naoh_hot",
      reactants: ["Cl", "NaOH"],
      altElementSets: [["Na", "Cl", "O", "H"]],
      equation: "3Cl₂(g) + 6NaOH(aq) —(Hot >340 K)→ NaClO₃(aq) + 5NaCl(aq) + 3H₂O(l)",
      products: ["NaClO3", "NaCl", "H2O"],
      type: "Disproportionation (Hot Alkaline)",
      typeHi: "असमानुपातन (गर्म क्षारीय विलयन)",
      enthalpy: "Exothermic",
      isExo: true,
      minT: 340, maxT: 400,
      reqEnvs: ["aqueous", "alkaline"],
      optEnvs: ["electrolysis"],
      visual: "Same reactants as bleach — but heating above 340 K shifts chlorine oxidation from +1 to +5, forming Sodium Chlorate!",
      visualHi: "वही अभिकारक, पर 340 K से अधिक गर्म करने पर ब्लीच के बजाय सोडियम क्लोरेट (NaClO₃) बनता है!",
      purpose: "Produces NaClO₃ for elemental-chlorine-free paper bleaching and aircraft emergency oxygen candles.",
      purposeHi: "कागज़ ब्लीचिंग और हवाई जहाज की आपातकालीन ऑक्सीजन कैंडल के लिए NaClO₃ का निर्माण।"
    },
    {
      id: "naoh_cuso4_cold",
      reactants: ["NaOH", "CuSO4"],
      equation: "2NaOH(aq) + CuSO₄(aq) —(Cool <345 K)→ Cu(OH)₂(s)↓ + Na₂SO₄(aq)",
      products: ["Cu(OH)2", "Na2SO4"],
      type: "Double Displacement / Precipitation",
      typeHi: "द्विविस्थापन / अवक्षेपण",
      enthalpy: "Mildly Exothermic",
      isExo: true,
      minT: 273, maxT: 345,
      reqEnvs: ["aqueous", "alkaline"],
      optEnvs: ["air"],
      visual: "Instant vivid sky-blue gelatinous clouds of Copper(II) Hydroxide precipitate!",
      visualHi: "तुरंत चमकीले आसमानी-नीले कॉपर हाइड्रॉक्साइड का अवक्षेप नीचे बैठ जाता है!",
      purpose: "Analytical confirmation of Cu²⁺ ions and synthesis of agricultural Bordeaux copper fungicide.",
      purposeHi: "Cu²⁺ आयनों की पहचान और कृषि कवकनाशी (fungicide) बनाने में उपयोगी।"
    },
    {
      id: "naoh_cuso4_hot",
      reactants: ["NaOH", "CuSO4"],
      equation: "2NaOH(aq) + CuSO₄(aq) —(Hot >355 K)→ CuO(s)↓ + Na₂SO₄(aq) + H₂O(l)",
      products: ["CuO", "Na2SO4", "H2O"],
      type: "Thermal Dehydration Precipitation",
      typeHi: "तापीय निर्जलीकरण अवक्षेपण",
      enthalpy: "Endothermic dehydration",
      isExo: false,
      minT: 355, maxT: 420,
      reqEnvs: ["aqueous", "alkaline"],
      optEnvs: ["air"],
      visual: "Blue Cu(OH)₂ instantly dehydrates on boiling into dense jet-black Copper(II) Oxide!",
      visualHi: "गर्म करने पर नीला Cu(OH)₂ पानी छोड़कर काले कॉपर ऑक्साइड (CuO) में बदल जाता है!",
      purpose: "Produces pure black CuO nanoparticles for catalysts, sensors, and superconductors.",
      purposeHi: "उत्प्रेरक, सेंसर और सुपरकंडक्टर के लिए शुद्ध काला CuO बनाता है।"
    },
    {
      id: "naoh_fecl3",
      reactants: ["NaOH", "FeCl3"],
      equation: "3NaOH(aq) + FeCl₃(aq) → Fe(OH)₃(s)↓ + 3NaCl(aq)",
      products: ["Fe(OH)3", "NaCl"],
      type: "Double Displacement / Precipitation",
      typeHi: "द्विविस्थापन / अवक्षेपण",
      enthalpy: "Exothermic",
      isExo: true,
      minT: 273, maxT: 373,
      reqEnvs: ["aqueous", "alkaline"],
      optEnvs: ["air"],
      visual: "Yellow-brown FeCl₃ instantly drops thick reddish-brown rust-colored precipitate of Fe(OH)₃!",
      visualHi: "पीले FeCl₃ में NaOH मिलाते ही लाल-भूरा Fe(OH)₃ अवक्षेप बन जाता है!",
      purpose: "Municipal drinking-water coagulation removing arsenic, phosphates, and turbidity.",
      purposeHi: "पेयजल से आर्सेनिक, फॉस्फेट और गंदगी हटाने में प्रयुक्त।"
    },
    {
      id: "naoh_alcl3",
      reactants: ["NaOH", "AlCl3"],
      equation: "3NaOH(aq) + AlCl₃(aq) → Al(OH)₃(s)↓ + 3NaCl(aq)",
      products: ["Al(OH)3", "NaCl"],
      type: "Precipitation (Amphoteric)",
      typeHi: "अवक्षेपण (उभयधर्मी)",
      enthalpy: "Exothermic",
      isExo: true,
      minT: 273, maxT: 373,
      reqEnvs: ["aqueous", "alkaline"],
      optEnvs: ["air"],
      visual: "White gelatinous Al(OH)₃ forms, which remarkably re-dissolves in excess NaOH to clear sodium aluminate!",
      visualHi: "सफेद जेली जैसा Al(OH)₃ बनता है, जो अतिरिक्त NaOH में फिर घुल जाता है।",
      purpose: "Water purification flocculation, vaccine adjuvants, and antacid gel production.",
      purposeHi: "जल शोधन, वैक्सीन सहायक और एंटासिड दवा निर्माण।"
    },
    {
      id: "k_h2o",
      reactants: ["K", "H2O"],
      altElementSets: [["K", "O", "H"]],
      equation: "2K(s) + 2H₂O(l) → 2KOH(aq) + H₂(g)↑ + Lilac Flame",
      products: ["KOH"],
      type: "Vigorous Alkali Redox",
      typeHi: "तीव्र क्षार धातु अभिक्रिया",
      enthalpy: "Strongly Exothermic (-393 kJ/mol)",
      isExo: true,
      minT: 273, maxT: 373,
      reqEnvs: ["aqueous"],
      optEnvs: ["air", "alkaline"],
      visual: "Potassium ignites immediately on water with a dramatic violet-lilac flame and crackling sparks!",
      visualHi: "पोटैशियम पानी के संपर्क में आते ही बैंगनी-लिलैक लौ और चिंगारियों के साथ जल उठता है!",
      purpose: "Forms Caustic Potash (KOH), key electrolyte in alkaline batteries and liquid soaps.",
      purposeHi: "क्षारीय बैटरी इलेक्ट्रोलाइट और तरल साबुन में प्रयुक्त KOH बनाता है।"
    },
    {
      id: "koh_hcl",
      reactants: ["KOH", "HCl"],
      equation: "KOH(aq) + HCl(aq) → KCl(aq) + H₂O(l)",
      products: ["KCl", "H2O"],
      type: "Acid-Base Neutralization",
      typeHi: "अम्ल-क्षार उदासीनीकरण",
      enthalpy: "Exothermic (-57.3 kJ/mol)",
      isExo: true,
      minT: 273, maxT: 373,
      reqEnvs: ["aqueous", "acidic", "alkaline"],
      optEnvs: ["air"],
      visual: "Clear exothermic neutralization yielding potassium chloride salt solution.",
      visualHi: "ऊष्माक्षेपी उदासीनीकरण से पोटैशियम क्लोराइड और जल बनता है।",
      purpose: "Produces pure KCl for low-sodium salt, medical electrolytes, and agricultural potash.",
      purposeHi: "चिकित्सीय इलेक्ट्रोलाइट और कृषि उर्वरक (KCl) बनाने में उपयोगी।"
    },

    // --- CARBON, HYDROGEN & OXYGEN REACTIONS ---
    {
      id: "h2_o2_water",
      reactants: ["H", "O"],
      equation: "2H₂(g) + O₂(g) —(Spark/Catalyst)→ 2H₂O(l/g)",
      products: ["H2O"],
      type: "Combustion / Fuel Cell Synthesis",
      typeHi: "दहन / फ्यूल सेल संश्लेषण",
      enthalpy: "Strongly Exothermic (-572 kJ/mol)",
      isExo: true,
      minT: 273, maxT: 3000,
      reqEnvs: ["catalyst", "air"],
      optEnvs: ["aqueous", "highP"],
      visual: "Clean blue-invisible flame (or silent electricity inside a PEM fuel cell) producing pure water vapor — zero carbon!",
      visualHi: "स्वच्छ नीली लौ (या फ्यूल सेल में सीधे बिजली) के साथ केवल शुद्ध जल बनता है — शून्य प्रदूषण!",
      purpose: "Powers orbital rockets (NASA SLS / Saturn V) and zero-emission hydrogen fuel-cell vehicles.",
      purposeHi: "रॉकेट इंजन और शून्य-उत्सर्जन हाइड्रोजन फ्यूल-सेल वाहनों को ऊर्जा देता है।"
    },
    {
      id: "h2o_electrolysis",
      reactants: ["H2O"],
      equation: "2H₂O(l) —(Electrolysis)→ 2H₂(g)↑ + O₂(g)↑",
      products: [],
      type: "Electrolytic Decomposition (Water Splitting)",
      typeHi: "विद्युत अपघटन (जल विभाजन)",
      enthalpy: "Endothermic (+572 kJ/mol)",
      isExo: false,
      minT: 275, maxT: 370,
      reqEnvs: ["electrolysis", "aqueous"],
      optEnvs: ["acidic", "alkaline", "catalyst"],
      visual: "Twice as much H₂ gas bubbles off the cathode as O₂ gas at the anode — clean solar/wind energy stored as hydrogen fuel!",
      visualHi: "कैथोड पर दोगुनी मात्रा में H₂ और एनोड पर O₂ गैस के बुलबुले निकलते हैं — ग्रीन हाइड्रोजन निर्माण!",
      purpose: "Green Hydrogen production using renewable electricity to decarbonize steel, aviation, and fertilizer industries.",
      purposeHi: "नवीकरणीय ऊर्जा से 'ग्रीन हाइड्रोजन' ईंधन बनाने की प्रमुख तकनीक।"
    },
    {
      id: "c_o2_co2",
      reactants: ["C", "O"],
      equation: "C(s) + O₂(g) —(Excess O₂, >600 K)→ CO₂(g)",
      products: ["CO2"],
      type: "Complete Combustion",
      typeHi: "पूर्ण दहन",
      enthalpy: "Exothermic (-393.5 kJ/mol)",
      isExo: true,
      minT: 600, maxT: 3000,
      reqEnvs: ["air"],
      optEnvs: ["catalyst"],
      visual: "Glowing red-hot carbon burns cleanly in ample oxygen releasing heat and colorless CO₂ gas.",
      visualHi: "पर्याप्त ऑक्सीजन में लाल-गर्म कार्बन जलकर ऊष्मा और कार्बन डाइऑक्साइड (CO₂) देता है।",
      purpose: "Thermal energy generation and carbon dioxide production for beverages, dry ice, and chemical synthesis.",
      purposeHi: "तापीय ऊर्जा उत्पादन और शीतल पेय/शुष्क बर्फ के लिए CO₂ निर्माण।"
    },
    {
      id: "c_o2_co",
      reactants: ["C", "O"],
      equation: "2C(s) + O₂(g) —(Limited O₂, >900 K)→ 2CO(g)",
      products: ["CO"],
      type: "Incomplete Combustion (O₂-Starved)",
      typeHi: "अपूर्ण दहन (कम ऑक्सीजन)",
      enthalpy: "Exothermic (-221 kJ/mol)",
      isExo: true,
      minT: 850, maxT: 2500,
      reqEnvs: ["inert"],
      optEnvs: ["air"],
      visual: "At high furnace temperatures with restricted oxygen, carbon preferentially forms flammable toxic Carbon Monoxide.",
      visualHi: "उच्च ताप और कम ऑक्सीजन की स्थिति में कार्बन, विषैली कार्बन मोनोऑक्साइड (CO) गैस बनाता है।",
      purpose: "Blast-furnace steel smelting reductant and Syngas (CO + H₂) feedstock for synthetic fuels and methanol.",
      purposeHi: "ब्लास्ट फर्नेस में लौह अयस्क से स्टील बनाने और सिनगैस (Syngas) ईंधन निर्माण में आवश्यक।"
    },
    {
      id: "c_h2_ch4",
      reactants: ["C", "H"],
      equation: "C(s) + 2H₂(g) —(Ni Catalyst, 600–850 K, High P)→ CH₄(g)",
      products: ["CH4"],
      type: "Catalytic Hydrogasification",
      typeHi: "उत्प्रेरकीय हाइड्रोगैसीकरण",
      enthalpy: "Exothermic (-74.8 kJ/mol)",
      isExo: true,
      minT: 550, maxT: 900,
      reqEnvs: ["catalyst", "highP", "inert"],
      optEnvs: [],
      visual: "Carbon reacts with pressurized hydrogen over nickel catalyst to form Methane (synthetic natural gas).",
      visualHi: "उच्च दाब और निकेल उत्प्रेरक पर कार्बन व हाइड्रोजन मिलकर मीथेन (CH₄) बनाते हैं।",
      purpose: "Produces synthetic natural gas (SNG) and clean methane fuel.",
      purposeHi: "कृत्रिम प्राकृतिक गैस (SNG) और स्वच्छ ईंधन मीथेन के उत्पादन में उपयोगी।"
    },
    {
      id: "ch4_o2_combust",
      reactants: ["CH4", "O"],
      altElementSets: [["C", "H", "O"]],
      equation: "CH₄(g) + 2O₂(g) —(>800 K / Spark)→ CO₂(g) + 2H₂O(g)",
      products: ["CO2", "H2O"],
      type: "Hydrocarbon Combustion",
      typeHi: "हाइड्रोकार्बन दहन",
      enthalpy: "Strongly Exothermic (-890 kJ/mol)",
      isExo: true,
      minT: 750, maxT: 2800,
      reqEnvs: ["air"],
      optEnvs: ["catalyst"],
      visual: "Burns with a clean, hot blue flame powering kitchen stoves, turbines, and Methalox orbital rockets!",
      visualHi: "स्वच्छ नीली ज्वाला के साथ जलकर अत्यधिक ऊष्मा, CO₂ और जलवाष्प देता है।",
      purpose: "Home heating, combined-cycle electricity power plants, and reusable Methalox rocket propulsion.",
      purposeHi: "घरेलू ईंधन, विद्युत उत्पादन और आधुनिक रॉकेट प्रोपल्शन में उपयोग।"
    },
    {
      id: "sabatier_co2_h2",
      reactants: ["CO2", "H"],
      altElementSets: [["C", "H", "O"]],
      equation: "CO₂(g) + 4H₂(g) —(Ni/Ru Catalyst, 570–670 K)→ CH₄(g) + 2H₂O(g)",
      products: ["CH4", "H2O"],
      type: "Sabatier Methanation",
      typeHi: "सबाटियर मेथेनेशन अभिक्रिया",
      enthalpy: "Exothermic (-165 kJ/mol)",
      isExo: true,
      minT: 520, maxT: 720,
      reqEnvs: ["catalyst", "highP"],
      optEnvs: ["inert"],
      visual: "Converts waste CO₂ and H₂ into breathable water (via electrolysis) and methane rocket propellant!",
      visualHi: "अपशिष्ट CO₂ और H₂ को जल व मीथेन ईंधन में परिवर्तित करता है!",
      purpose: "Recycles astronauts' exhaled CO₂ aboard the International Space Station and will make return rocket fuel on Mars!",
      purposeHi: "अंतर्राष्ट्रीय अंतरिक्ष स्टेशन (ISS) पर जल पुनर्चक्रण और मंगल ग्रह पर रॉकेट ईंधन बनाने हेतु प्रयुक्त।"
    },
    {
      id: "co_h2_methanol",
      reactants: ["CO", "H"],
      altElementSets: [["C", "H", "O"]],
      equation: "CO(g) + 2H₂(g) —(Cu/ZnO Catalyst, 520 K, 80 atm)→ CH₃OH(g)",
      products: ["CH3OH"],
      type: "Catalytic Syngas Synthesis",
      typeHi: "उत्प्रेरकीय सिनगैस संश्लेषण",
      enthalpy: "Exothermic (-90.7 kJ/mol)",
      isExo: true,
      minT: 480, maxT: 580,
      reqEnvs: ["catalyst", "highP"],
      optEnvs: ["inert"],
      visual: "Pressurized syngas condenses over copper-zinc oxide pellets into liquid Methanol.",
      visualHi: "उच्च दाब पर कॉपर-जिंक ऑक्साइड उत्प्रेरक से तरल मेथनॉल (CH₃OH) बनता है।",
      purpose: "Produces >100 million tons/yr of Methanol for plastics, biodiesel, acetic acid, and clean shipping fuel.",
      purposeHi: "प्लास्टिक, बायोडीज़ल, एसिटिक अम्ल और स्वच्छ समुद्री ईंधन के लिए मेथनॉल का उत्पादन।"
    },
    {
      id: "photosynthesis",
      reactants: ["CO2", "H2O"],
      altElementSets: [["C", "H", "O"]],
      equation: "6CO₂(g) + 6H₂O(l) + Sunlight —(Chlorophyll)→ C₆H₁₂O₆(aq) + 6O₂(g)↑",
      products: ["C6H12O6"],
      type: "Photochemical Biosynthesis",
      typeHi: "प्रकाश संश्लेषण (Photosynthesis)",
      enthalpy: "Endothermic (+2803 kJ/mol, Solar)",
      isExo: false,
      minT: 278, maxT: 325,
      reqEnvs: ["aqueous", "catalyst"],
      optEnvs: ["air"],
      visual: "Sunlight energizes green chlorophyll to convert CO₂ and water into sweet glucose energy and breathable oxygen!",
      visualHi: "सूर्य के प्रकाश और क्लोरोफिल की सहायता से CO₂ व जल से ग्लूकोज़ और प्राणदायी ऑक्सीजन बनती है!",
      purpose: "Sustains almost all food chains and produces Earth's breathable oxygen atmosphere.",
      purposeHi: "पृथ्वी पर संपूर्ण जीवन के लिए भोजन (ग्लूकोज़) और ऑक्सीजन का प्राथमिक स्रोत।"
    },
    {
      id: "co2_h2o_carbonic",
      reactants: ["CO2", "H2O"],
      equation: "CO₂(g) + H₂O(l) ⇌ H₂CO₃(aq)",
      products: ["H2CO3"],
      type: "Reversible Acidic Hydration",
      typeHi: "उत्क्रमणीय जलयोजन",
      enthalpy: "Mildly Exothermic",
      isExo: true,
      minT: 273, maxT: 315,
      reqEnvs: ["aqueous", "highP"],
      optEnvs: ["acidic", "air"],
      visual: "Pressurized CO₂ dissolves in chilled water creating crisp tangy carbonic acid fizz!",
      visualHi: "ठंडे पानी में उच्च दाब पर CO₂ घुलकर फ़िज़ी कार्बोनिक अम्ल बनाती है।",
      purpose: "Carbonated sparkling drinks, human blood pH buffering, and ocean carbon cycle.",
      purposeHi: "सोडा/शीतल पेय निर्माण और मानव रक्त के pH संतुलन में महत्वपूर्ण।"
    },
    {
      id: "nahco3_vinegar",
      reactants: ["NaHCO3", "CH3COOH"],
      equation: "NaHCO₃(s) + CH₃COOH(aq) → CH₃COONa(aq) + H₂O(l) + CO₂(g)↑",
      products: ["H2O", "CO2"],
      type: "Acid-Bicarbonate Effervescence",
      typeHi: "अम्ल-बाइकार्बोनेट बुदबुदाहट अभिक्रिया",
      enthalpy: "Endothermic (feels cold!)",
      isExo: false,
      minT: 273, maxT: 350,
      reqEnvs: ["aqueous", "acidic"],
      optEnvs: ["air"],
      visual: "Instant foaming eruption of CO₂ bubbles while the beaker noticeably chills!",
      visualHi: "तुरंत CO₂ के झाग का विस्फोट होता है और पात्र ठंडा महसूस होता है!",
      purpose: "Baking leavening (fluffy cakes!), eco-friendly drain/surface cleaning, and classic science-fair volcanoes.",
      purposeHi: "बेकिंग में केक फुलाने, घरेलू सफाई और विज्ञान प्रयोगों में लोकप्रिय।"
    },

    // --- NITROGEN REACTIONS ---
    {
      id: "haber_bosch",
      reactants: ["N", "H"],
      equation: "N₂(g) + 3H₂(g) ⇌ 2NH₃(g)   [Fe Catalyst, 670–770 K, 200 atm]",
      products: ["NH3"],
      type: "Haber-Bosch Catalytic Synthesis",
      typeHi: "हैबर-बॉश उत्प्रेरकीय संश्लेषण",
      enthalpy: "Exothermic (-92.4 kJ/mol)",
      isExo: true,
      minT: 620, maxT: 820,
      reqEnvs: ["catalyst", "highP"],
      optEnvs: ["inert"],
      visual: "High pressure forces stubborn N₂ and H₂ onto iron catalyst surfaces where they synthesize liquid ammonia.",
      visualHi: "उच्च दाब और आयरन उत्प्रेरक पर N₂ व H₂ मिलकर अमोनिया (NH₃) गैस बनाते हैं।",
      purpose: "Arguably the most important industrial reaction of the 20th century — produces nitrogen fertilizers feeding ~4 billion people!",
      purposeHi: "20वीं सदी की सबसे महत्वपूर्ण अभिक्रिया — लगभग आधी मानव आबादी के लिए उर्वरक बनाती है!"
    },
    {
      id: "n2_o2_lightning",
      reactants: ["N", "O"],
      equation: "N₂(g) + O₂(g) —(>1800 K / Lightning / Arc)→ 2NO(g)",
      products: ["NO"],
      type: "High-Temperature Plasma Synthesis",
      typeHi: "उच्च-ताप प्लाज़्मा संश्लेषण",
      enthalpy: "Endothermic (+180.5 kJ/mol)",
      isExo: false,
      minT: 1800, maxT: 3500,
      reqEnvs: ["air", "catalyst"],
      optEnvs: ["highP"],
      visual: "Only lightning bolts or scorching furnace/engine arcs (>1800 K) provide enough energy to split N≡N and form Nitric Oxide.",
      visualHi: "केवल आकाशीय बिजली या >1800 K के अत्यंत उच्च ताप पर N₂ और O₂ मिलकर NO बनाते हैं।",
      purpose: "Natural atmospheric nitrogen fixation by thunderstorms (fertilizing soil via rain) and Birkeland-Eyde process.",
      purposeHi: "बिजली चमकने पर प्राकृतिक नाइट्रोजन स्थिरीकरण, जिससे वर्षा जल द्वारा मिट्टी उपजाऊ होती है।"
    },
    {
      id: "no_o2_no2",
      reactants: ["NO", "O"],
      altElementSets: [["N", "O"]],
      equation: "2NO(g) + O₂(g) → 2NO₂(g)",
      products: ["NO2"],
      type: "Spontaneous Oxidation",
      typeHi: "स्वतः ऑक्सीकरण",
      enthalpy: "Exothermic (-114 kJ/mol)",
      isExo: true,
      minT: 260, maxT: 650,
      reqEnvs: ["air"],
      optEnvs: [],
      visual: "Colorless NO instantly blooms into choking reddish-brown clouds of Nitrogen Dioxide upon touching air!",
      visualHi: "रंगहीन NO हवा के संपर्क में आते ही तुरंत लाल-भूरी विषैली NO₂ गैस में बदल जाती है!",
      purpose: "Key intermediate step in the Ostwald Process manufacturing Nitric Acid (HNO₃).",
      purposeHi: "ओस्टवाल्ड विधि द्वारा नाइट्रिक अम्ल (HNO₃) निर्माण का प्रमुख चरण।"
    },
    {
      id: "no2_h2o_hno3",
      reactants: ["NO2", "H2O"],
      altElementSets: [["N", "H", "O"]],
      equation: "3NO₂(g) + H₂O(l) → 2HNO₃(aq) + NO(g)",
      products: ["HNO3", "NO"],
      type: "Ostwald Absorption (Disproportionation)",
      typeHi: "ओस्टवाल्ड अवशोषण",
      enthalpy: "Exothermic",
      isExo: true,
      minT: 273, maxT: 350,
      reqEnvs: ["aqueous", "air"],
      optEnvs: ["acidic", "catalyst"],
      visual: "Reddish-brown NO₂ gas dissolves into water forming potent acidic Nitric Acid.",
      visualHi: "लाल-भूरी NO₂ गैस पानी में घुलकर तीव्र नाइट्रिक अम्ल (HNO₃) बनाती है।",
      purpose: "Final stage of global Nitric Acid production (fertilizers, nylon, mining explosives).",
      purposeHi: "उर्वरकों और नायलॉन के लिए नाइट्रिक अम्ल उत्पादन का अंतिम चरण।"
    },
    {
      id: "nh3_hcl",
      reactants: ["NH3", "HCl"],
      altElementSets: [["N", "H", "Cl"]],
      equation: "NH₃(g) + HCl(g) → NH₄Cl(s)",
      products: ["NH4Cl"],
      type: "Gas-Phase Acid-Base Synthesis",
      typeHi: "गैस-अवस्था अम्ल-क्षार संयोजन",
      enthalpy: "Exothermic (-176 kJ/mol)",
      isExo: true,
      minT: 250, maxT: 580,
      reqEnvs: ["air", "aqueous"],
      optEnvs: ["acidic"],
      visual: "Two invisible gases collide in mid-air erupting into dramatic billowing white smoke of solid NH₄Cl!",
      visualHi: "दो अदृश्य गैसें हवा में मिलते ही ठोस अमोनियम क्लोराइड का घना सफेद धुआँ बना देती हैं!",
      purpose: "Classic diffusion experiment (Graham's Law), dry-cell battery electrolyte, and soldering flux.",
      purposeHi: "बैटरी इलेक्ट्रोलाइट, सोल्डरिंग फ्लक्स और ग्राहम विसरण नियम के प्रदर्शन में प्रयुक्त।"
    },
    {
      id: "nh3_hno3",
      reactants: ["NH3", "HNO3"],
      altElementSets: [["N", "H", "O"]],
      equation: "NH₃(g) + HNO₃(aq) → NH₄NO₃(aq)",
      products: ["NH4NO3"],
      type: "Acid-Base Neutralization",
      typeHi: "अम्ल-क्षार उदासीनीकरण",
      enthalpy: "Exothermic (-146 kJ/mol)",
      isExo: true,
      minT: 273, maxT: 420,
      reqEnvs: ["aqueous", "acidic"],
      optEnvs: ["air"],
      visual: "Highly exothermic neutralization producing concentrated ammonium nitrate solution.",
      visualHi: "ऊष्माक्षेपी उदासीनीकरण से अमोनियम नाइट्रेट प्राप्त होता है।",
      purpose: "High-nitrogen agricultural fertilizers and instant endothermic medical cold packs.",
      purposeHi: "उच्च-नाइट्रोजन उर्वरक और तत्काल चिकित्सा कोल्ड-पैक निर्माण।"
    },
    {
      id: "nh3_co2_urea",
      reactants: ["NH3", "CO2"],
      altElementSets: [["C", "N", "H", "O"]],
      equation: "2NH₃(l) + CO₂(g) —(460 K, 150 atm)→ CO(NH₂)₂(s) + H₂O(l)",
      products: ["CO(NH2)2", "H2O"],
      type: "High-Pressure Industrial Synthesis",
      typeHi: "उच्च-दाब औद्योगिक संश्लेषण",
      enthalpy: "Exothermic",
      isExo: true,
      minT: 430, maxT: 490,
      reqEnvs: ["highP"],
      optEnvs: ["inert", "aqueous"],
      visual: "Under high autoclave pressure and 460 K, ammonia and carbon dioxide dehydrate into pure white Urea prills.",
      visualHi: "150 atm उच्च दाब और 460 K पर अमोनिया व CO₂ से शुद्ध सफेद यूरिया बनता है।",
      purpose: "Produces >180 million tons/year of Urea — the world's premier solid nitrogen fertilizer and AdBlue diesel emissions reducer.",
      purposeHi: "विश्व के सबसे प्रमुख नाइट्रोजन उर्वरक 'यूरिया' और डीज़ल प्रदूषण नियंत्रक AdBlue का उत्पादन।"
    },

    // --- IRON, COPPER, ZINC, ALUMINIUM & METALLURGY ---
    {
      id: "fe_o2_rust",
      reactants: ["Fe", "O"],
      equation: "4Fe(s) + 3O₂(g) —(Moisture / Air <1400 K)→ 2Fe₂O₃(s)",
      products: ["Fe2O3"],
      type: "Oxidation / Corrosion (Rusting)",
      typeHi: "ऑक्सीकरण / संक्षारण (जंग लगना)",
      enthalpy: "Exothermic (-1648 kJ/mol)",
      isExo: true,
      minT: 273, maxT: 1450,
      reqEnvs: ["air", "aqueous"],
      optEnvs: ["acidic"],
      visual: "In moist air, iron slowly flakes into reddish-brown hydrated Iron(III) Oxide (rust); faster in salty or acidic moisture.",
      visualHi: "नमी और हवा में लोहा धीरे-धीरे लाल-भूरी जंग (Fe₂O₃) में बदल जाता है।",
      purpose: "Understanding corrosion saves trillions globally via galvanization, stainless steel, and hematite pigment production.",
      purposeHi: "जंग की रोकथाम (गैल्वनाइजेशन) और लाल पिगमेंट व थर्माइट के लिए Fe₂O₃ निर्माण को समझने हेतु।"
    },
    {
      id: "fe_o2_magnetite",
      reactants: ["Fe", "O"],
      equation: "3Fe(s) + 2O₂(g) —(High Temp >850 K)→ Fe₃O₄(s)",
      products: ["Fe3O4"],
      type: "High-Temp Oxidation",
      typeHi: "उच्च-ताप ऑक्सीकरण",
      enthalpy: "Exothermic (-1118 kJ/mol)",
      isExo: true,
      minT: 800, maxT: 1700,
      reqEnvs: ["air"],
      optEnvs: ["catalyst"],
      visual: "Steel wool or hot iron showers bright orange sparks in oxygen forming black magnetic Fe₃O₄ (Magnetite)!",
      visualHi: "गर्म लोहा ऑक्सीजन में नारंगी चिंगारियाँ बिखेरते हुए काला चुंबकीय मैग्नेटाइट (Fe₃O₄) बनाता है!",
      purpose: "Produces magnetic Fe₃O₄ used in ferrofluids, MRI nanoparticles, and protective black-oxide steel coatings.",
      purposeHi: "फेरोफ्लुइड, MRI नैनोकणों और स्टील की सुरक्षात्मक काली कोटिंग के लिए Fe₃O₄ निर्माण।"
    },
    {
      id: "fe_o2_wustite",
      reactants: ["Fe", "O"],
      equation: "2Fe(s) + O₂(g) —(>840 K, Low O₂ / Inert)→ 2FeO(s)",
      products: ["FeO"],
      type: "Restricted-Oxygen Oxidation",
      typeHi: "सीमित-ऑक्सीजन ऑक्सीकरण",
      enthalpy: "Exothermic (-544 kJ/mol)",
      isExo: true,
      minT: 840, maxT: 1600,
      reqEnvs: ["inert"],
      optEnvs: [],
      visual: "Above 840 K under low oxygen pressure, black non-stoichiometric Wüstite (FeO) stabilizes.",
      visualHi: "840 K से ऊपर कम ऑक्सीजन वातावरण में काला फेरस ऑक्साइड (FeO) बनता है।",
      purpose: "Used in dark heat-absorbing glass, ceramic glazes, and modeling Earth's lower mantle minerals.",
      purposeHi: "ऊष्मा-अवशोषक काँच, सिरेमिक ग्लेज़ और भू-विज्ञान अध्ययन में उपयोगी।"
    },
    {
      id: "fe_steam",
      reactants: ["Fe", "H2O"],
      equation: "3Fe(s) + 4H₂O(g) —(Red-Hot Steam >700 K)→ Fe₃O₄(s) + 4H₂(g)↑",
      products: ["Fe3O4"],
      type: "Steam-Iron Redox",
      typeHi: "भाप-लोहा रेडॉक्स अभिक्रिया",
      enthalpy: "Slightly Exothermic",
      isExo: true,
      minT: 700, maxT: 1200,
      reqEnvs: ["aqueous", "inert"],
      optEnvs: ["air"],
      visual: "Cold water won't react quickly with pure iron — but red-hot iron strips oxygen from steam to release pure H₂ gas!",
      visualHi: "लाल-गर्म लोहा भाप से ऑक्सीजन खींचकर मैग्नेटाइट (Fe₃O₄) और शुद्ध हाइड्रोजन गैस बनाता है!",
      purpose: "Historic steam-iron hydrogen generator (filled early airships!) and modern thermochemical hydrogen storage cycles.",
      purposeHi: "थर्मोकेमिकल हाइड्रोजन उत्पादन और ऊर्जा भंडारण तकनीक में उपयोगी।"
    },
    {
      id: "thermite",
      reactants: ["Al", "Fe2O3"],
      equation: "2Al(s) + Fe₂O₃(s) —(Ignition >1200 K)→ 2Fe(l) + Al₂O₃(s) + Extreme Heat!",
      products: ["Al2O3"],
      type: "Aluminothermic Redox (Thermite)",
      typeHi: "थर्माइट अभिक्रिया (एल्युमिनोथर्मिक)",
      enthalpy: "Massively Exothermic (-852 kJ/mol, >2500°C!)",
      isExo: true,
      minT: 1150, maxT: 3000,
      reqEnvs: ["air", "inert"],
      optEnvs: ["catalyst"],
      visual: "Blinding white-hot shower of sparks melts solid iron ore into white-hot glowing liquid iron (>2500°C) in seconds!",
      visualHi: "अत्यधिक चमकदार चिंगारियों के साथ 2500°C से अधिक ताप उत्पन्न होकर पिघला हुआ शुद्ध लोहा बह निकलता है!",
      purpose: "Continuously welds heavy railway tracks together on-site without needing electricity or giant furnaces!",
      purposeHi: "बिना बिजली के रेलवे की भारी पटरियों को मौके पर ही वेल्ड करने की विश्व-प्रसिद्ध विधि!"
    },
    {
      id: "blast_furnace",
      reactants: ["Fe2O3", "CO"],
      altElementSets: [["Fe", "O", "C"]],
      equation: "Fe₂O₃(s) + 3CO(g) —(Blast Furnace >1000 K)→ 2Fe(l) + 3CO₂(g)↑",
      products: ["CO2"],
      type: "Metallurgical Smelting Reduction",
      typeHi: "धातुकर्म अपचयन (ब्लास्ट फर्नेस)",
      enthalpy: "Exothermic (-25 kJ/mol)",
      isExo: true,
      minT: 1000, maxT: 2100,
      reqEnvs: ["inert", "air"],
      optEnvs: [],
      visual: "Red hematite iron ore is reduced inside a towering blast furnace into rivers of glowing molten pig iron.",
      visualHi: "ब्लास्ट फर्नेस में लाल लौह अयस्क अपचयित होकर पिघले लोहे में बदल जाता है।",
      purpose: "Produces nearly 2 billion tons of steel annually — building Earth's bridges, cities, ships, and wind turbines.",
      purposeHi: "प्रतिवर्ष लगभग 2 अरब टन स्टील उत्पादन का आधार — पुलों, इमारतों और मशीनों का निर्माण।"
    },
    {
      id: "fe_cuso4",
      reactants: ["Fe", "CuSO4"],
      equation: "Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)↓",
      products: ["FeSO4"],
      type: "Single Displacement (Activity Series)",
      typeHi: "एकल विस्थापन अभिक्रिया",
      enthalpy: "Exothermic (-152 kJ/mol)",
      isExo: true,
      minT: 273, maxT: 373,
      reqEnvs: ["aqueous"],
      optEnvs: ["acidic", "air"],
      visual: "Deep sapphire-blue CuSO₄ slowly fades to pale emerald green while reddish-brown pure metallic copper plates onto the iron nail!",
      visualHi: "नीला कॉपर सल्फेट धीरे-धीरे हल्के हरे FeSO₄ में बदल जाता है और लोहे की कील पर तांबे की लाल-भूरी परत चढ़ जाती है!",
      purpose: "Hydrometallurgical cementation recovering metallic copper from mine leach solutions.",
      purposeHi: "खनन विलयनों से शुद्ध तांबा प्राप्त करने और सक्रियता श्रेणी (Reactivity Series) समझने हेतु।"
    },
    {
      id: "zn_h2so4",
      reactants: ["Zn", "H2SO4"],
      equation: "Zn(s) + H₂SO₄(aq) → ZnSO₄(aq) + H₂(g)↑",
      products: ["ZnSO4"],
      type: "Metal-Acid Single Displacement",
      typeHi: "धातु-अम्ल विस्थापन",
      enthalpy: "Exothermic (-153 kJ/mol)",
      isExo: true,
      minT: 273, maxT: 373,
      reqEnvs: ["aqueous", "acidic"],
      optEnvs: ["air"],
      visual: "Brisk effervescence of clean hydrogen bubbles rising off zinc granules (burns with a classic 'pop' test!).",
      visualHi: "जस्ते के टुकड़ों से शुद्ध हाइड्रोजन गैस के बुलबुले निकलते हैं (पॉप ध्वनि के साथ जलते हैं)।",
      purpose: "Standard laboratory hydrogen gas generator and manufacture of medicinal/agricultural Zinc Sulfate.",
      purposeHi: "प्रयोगशाला में हाइड्रोजन गैस और औषधीय जिंक सल्फेट बनाने की प्रमुख विधि।"
    },
    {
      id: "fe_s",
      reactants: ["Fe", "S"],
      equation: "Fe(s) + S(s) —(Heat >550 K)→ FeS(s)",
      products: ["FeS"],
      type: "Exothermic Direct Synthesis",
      typeHi: "ऊष्माक्षेपी प्रत्यक्ष संयोजन",
      enthalpy: "Exothermic (-100 kJ/mol)",
      isExo: true,
      minT: 550, maxT: 1400,
      reqEnvs: ["inert", "air"],
      optEnvs: [],
      visual: "A glowing red wave sweeps spontaneously through the iron-sulfur powder leaving non-magnetic black Iron(II) Sulfide!",
      visualHi: "गर्म करते ही चमकती लाल लहर पूरे मिश्रण में फैलकर काला अचुंबकीय आयरन सल्फाइड (FeS) बना देती है!",
      purpose: "Iconic demonstration distinguishing a physical mixture (magnet-separable) from a true chemical compound!",
      purposeHi: "भौतिक मिश्रण और वास्तविक रासायनिक यौगिक के अंतर को स्पष्ट करने वाला प्रसिद्ध प्रयोग।"
    },
    {
      id: "cu_o2_cuo",
      reactants: ["Cu", "O"],
      equation: "2Cu(s) + O₂(g) —(550–1250 K)→ 2CuO(s)",
      products: ["CuO"],
      type: "Thermal Oxidation",
      typeHi: "तापीय ऑक्सीकरण",
      enthalpy: "Exothermic (-314 kJ/mol)",
      isExo: true,
      minT: 550, maxT: 1250,
      reqEnvs: ["air"],
      optEnvs: [],
      visual: "Shiny reddish-orange copper turns velvet matte black as Copper(II) Oxide coats its surface.",
      visualHi: "चमकदार तांबा हवा में गर्म करने पर मखमली काले कॉपर ऑक्साइड (CuO) में बदल जाता है।",
      purpose: "Produces CuO for ceramic glazes, wood preservatives, and cuprate superconductors.",
      purposeHi: "सिरेमिक रंग, सेंसर और उच्च-ताप सुपरकंडक्टर के लिए CuO उत्पादन।"
    },
    {
      id: "cu_o2_cu2o",
      reactants: ["Cu", "O"],
      equation: "4Cu(s) + O₂(g) —(>1300 K or Low O₂)→ 2Cu₂O(s)",
      products: ["Cu2O"],
      type: "High-Temp Oxidation",
      typeHi: "उच्च-ताप ऑक्सीकरण",
      enthalpy: "Exothermic (-337 kJ/mol)",
      isExo: true,
      minT: 1250, maxT: 1850,
      reqEnvs: ["air", "inert"],
      optEnvs: [],
      visual: "At higher temperatures (>1300 K), black CuO releases oxygen and transforms into vivid brick-red Copper(I) Oxide!",
      visualHi: "1300 K से अधिक ताप पर काला CuO ऑक्सीजन छोड़कर ईंट-लाल क्यूप्रस ऑक्साइड (Cu₂O) बन जाता है!",
      purpose: "Used in marine anti-fouling ship coatings, ruby glass, and solar photocatalysts.",
      purposeHi: "जहाजों के एंटी-फाउलिंग पेंट, रूबी काँच और सौर उत्प्रेरकों में उपयोग।"
    },
    {
      id: "mg_o2",
      reactants: ["Mg", "O"],
      equation: "2Mg(s) + O₂(g) —(>650 K)→ 2MgO(s) + Blinding White Light",
      products: ["MgO"],
      type: "Exothermic Combustion",
      typeHi: "तीव्र दहन अभिक्रिया",
      enthalpy: "Strongly Exothermic (-1203 kJ/mol)",
      isExo: true,
      minT: 650, maxT: 3000,
      reqEnvs: ["air"],
      optEnvs: ["catalyst"],
      visual: "Dazzling ultraviolet-white brilliance (never stare directly!) leaving fluffy white Magnesium Oxide ash.",
      visualHi: "आँखों को चौंधिया देने वाली सफेद रोशनी के साथ जलकर सफेद मैग्नीशियम ऑक्साइड राख बनाता है।",
      purpose: "Emergency distress flares, fireworks, refractory furnace bricks, and antacid MgO.",
      purposeHi: "आपातकालीन फ्लेयर, आतिशबाज़ी, भट्ठी की ईंटों और एंटासिड निर्माण में उपयोगी।"
    },

    // --- CALCIUM, PRECIPITATION, SULFUR & SPECIALTY ---
    {
      id: "caco3_decomp",
      reactants: ["CaCO3"],
      equation: "CaCO₃(s) —(Calcination >1100 K)→ CaO(s) + CO₂(g)↑",
      products: ["CaO", "CO2"],
      type: "Thermal Decomposition (Calcination)",
      typeHi: "तापीय अपघटन (निस्तापन)",
      enthalpy: "Endothermic (+178 kJ/mol)",
      isExo: false,
      minT: 1100, maxT: 2600,
      reqEnvs: ["air", "inert"],
      optEnvs: [],
      visual: "Limestone chunks heated in a rotary kiln above 1100 K drive off CO₂ leaving reactive white Quicklime (CaO).",
      visualHi: "चूना पत्थर को 1100 K से अधिक गर्म करने पर CO₂ निकलती है और बिना बुझा चूना (CaO) प्राप्त होता है।",
      purpose: "Foundation of global Portland cement, concrete architecture, and basic-oxygen steelmaking!",
      purposeHi: "विश्व के पोर्टलैंड सीमेंट, कंक्रीट और स्टील उद्योग की मूलभूत रासायनिक अभिक्रिया।"
    },
    {
      id: "cao_h2o",
      reactants: ["CaO", "H2O"],
      altElementSets: [["Ca", "O", "H"]],
      equation: "CaO(s) + H₂O(l) → Ca(OH)₂(s/aq) + Intense Heat",
      products: ["Ca(OH)2"],
      type: "Exothermic Hydration (Slaking of Lime)",
      typeHi: "ऊष्माक्षेपी जलयोजन (चूना बुझाना)",
      enthalpy: "Exothermic (-65.2 kJ/mol)",
      isExo: true,
      minT: 273, maxT: 400,
      reqEnvs: ["aqueous"],
      optEnvs: ["air", "alkaline"],
      visual: "Quicklime hisses, steams, and swells into smooth white Slaked Lime releasing enough heat to boil water!",
      visualHi: "बिना बुझा चूना पानी में डालते ही सनसनाहट और भाप के साथ अत्यधिक ऊष्मा छोड़कर बुझा चूना बनता है!",
      purpose: "Building mortar & plaster, self-heating instant meal cans, drinking-water softening, and soil treatment.",
      purposeHi: "निर्माण मोर्टार/प्लास्टर, सेल्फ-हीटिंग फूड पैक और जल शोधन में उपयोगी।"
    },
    {
      id: "caoh2_co2",
      reactants: ["Ca(OH)2", "CO2"],
      equation: "Ca(OH)₂(aq) + CO₂(g) → CaCO₃(s)↓ + H₂O(l)",
      products: ["CaCO3", "H2O"],
      type: "Carbonation / Precipitation",
      typeHi: "कार्बनीकरण / अवक्षेपण",
      enthalpy: "Exothermic (-113 kJ/mol)",
      isExo: true,
      minT: 273, maxT: 380,
      reqEnvs: ["aqueous", "air", "alkaline"],
      optEnvs: [],
      visual: "Crystal-clear limewater turns milky white instantly — the classic definitive test for CO₂ gas!",
      visualHi: "स्वच्छ चूने का पानी तुरंत दूधिया सफेद हो जाता है — CO₂ गैस की सबसे प्रसिद्ध पहचान!",
      purpose: "Hardening of traditional lime plaster walls over time, sugar-juice purification, and CO₂ detection.",
      purposeHi: "चूना प्लास्टर के सख्त होने, चीनी शोधन और CO₂ गैस के परीक्षण में उपयोगी।"
    },
    {
      id: "caco3_hcl",
      reactants: ["CaCO3", "HCl"],
      equation: "CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)↑",
      products: ["CaCl2", "H2O", "CO2"],
      type: "Acid-Carbonate Reaction",
      typeHi: "अम्ल-कार्बोनेट अभिक्रिया",
      enthalpy: "Exothermic",
      isExo: true,
      minT: 273, maxT: 373,
      reqEnvs: ["aqueous", "acidic"],
      optEnvs: ["air"],
      visual: "Marble or chalk fizzes briskly dissolving into clear CaCl₂ solution while streaming CO₂ bubbles.",
      visualHi: "संगमरमर या चॉक तीव्र बुदबुदाहट के साथ घुलकर CaCl₂ और CO₂ गैस मुक्त करता है।",
      purpose: "Geological 'acid test' identifying limestone rock, stomach antacid relief (Tums neutralizing HCl!), and lab CO₂ generation.",
      purposeHi: "भू-विज्ञान में चूना पत्थर की पहचान, पेट की एसिडिटी शांत करने और CaCl₂ निर्माण में उपयोगी।"
    },
    {
      id: "agno3_nacl",
      reactants: ["AgNO3", "NaCl"],
      equation: "AgNO₃(aq) + NaCl(aq) → AgCl(s)↓ + NaNO₃(aq)",
      products: ["AgCl", "NaNO3"],
      type: "Double Displacement / Precipitation",
      typeHi: "द्विविस्थापन / अवक्षेपण",
      enthalpy: "Exothermic (-65 kJ/mol)",
      isExo: true,
      minT: 273, maxT: 373,
      reqEnvs: ["aqueous"],
      optEnvs: ["acidic", "air"],
      visual: "Two crystal-clear solutions flash instantly into thick curdy snow-white Silver Chloride (which slowly turns purple in sunlight!).",
      visualHi: "दो पारदर्शी घोल मिलते ही तुरंत दही जैसा सफेद AgCl अवक्षेप बनता है (जो धूप में बैंगनी पड़ जाता है)!",
      purpose: "Quantitative chloride water testing, photochromic sunglasses, and reference biomedical Ag/AgCl electrodes.",
      purposeHi: "जल में क्लोराइड परीक्षण, फोटोक्रोमिक चश्मे और चिकित्सा ECG इलेक्ट्रोड निर्माण।"
    },
    {
      id: "bacl2_na2so4",
      reactants: ["BaCl2", "Na2SO4"],
      equation: "BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s)↓ + 2NaCl(aq)",
      products: ["BaSO4", "NaCl"],
      type: "Double Displacement / Precipitation",
      typeHi: "द्विविस्थापन / अवक्षेपण",
      enthalpy: "Exothermic",
      isExo: true,
      minT: 273, maxT: 373,
      reqEnvs: ["aqueous"],
      optEnvs: ["acidic", "air"],
      visual: "Instant opaque heavy white cloud of virtually insoluble Barium Sulfate precipitates out!",
      visualHi: "तुरंत घना अघुलनशील सफेद बेरियम सल्फेट (BaSO₄) अवक्षेप बन जाता है!",
      purpose: "Definitive test for sulfate ions and production of medical X-ray 'Barium Meal' contrast agent.",
      purposeHi: "सल्फेट आयन की पहचान और चिकित्सा एक्स-रे 'बेरियम मील' निर्माण में प्रयुक्त।"
    },
    {
      id: "pbno3_ki",
      reactants: ["Pb(NO3)2", "KI"],
      equation: "Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s)↓ + 2KNO₃(aq)",
      products: ["PbI2", "KNO3"],
      type: "Golden Rain Precipitation",
      typeHi: "गोल्डन रेन अवक्षेपण अभिक्रिया",
      enthalpy: "Exothermic",
      isExo: true,
      minT: 273, maxT: 373,
      reqEnvs: ["aqueous"],
      optEnvs: ["air"],
      visual: "Instant vibrant canary-yellow PbI₂! Heating & cooling recrystallizes it into glittering hexagonal 'Golden Rain' spangles!",
      visualHi: "चमकीला पीला PbI₂ बनता है — गर्म करके ठंडा करने पर सुनहरे चमकते क्रिस्टलों की 'गोल्डन रेन' बरसती है!",
      purpose: "Synthesizes PbI₂, the critical building block of ultra-efficient next-gen Halide Perovskite solar cells!",
      purposeHi: "अगली पीढ़ी के उच्च-दक्षता वाले पेरोव्स्काइट सोलर सेल के लिए PbI₂ निर्माण।"
    },
    {
      id: "s_o2_so2",
      reactants: ["S", "O"],
      equation: "S(s) + O₂(g) —(>500 K)→ SO₂(g)",
      products: ["SO2"],
      type: "Combustion",
      typeHi: "दहन",
      enthalpy: "Exothermic (-297 kJ/mol)",
      isExo: true,
      minT: 500, maxT: 2000,
      reqEnvs: ["air"],
      optEnvs: [],
      visual: "Sulfur melts into dark red liquid and burns with an eerie electric-blue flame releasing pungent SO₂.",
      visualHi: "गंधक पिघलकर रहस्यमयी नीली लौ के साथ जलता है और तीखी गंध वाली SO₂ गैस बनाता है।",
      purpose: "Step 1 of the Contact Process producing the world's #1 chemical: Sulfuric Acid (H₂SO₄).",
      purposeHi: "सल्फ्यूरिक अम्ल (रसायनों का राजा) निर्माण की कॉन्टैक्ट प्रक्रिया का प्रथम चरण।"
    },
    {
      id: "so2_o2_so3",
      reactants: ["SO2", "O"],
      altElementSets: [["S", "O"]],
      equation: "2SO₂(g) + O₂(g) ⇌ 2SO₃(g)   [V₂O₅ Catalyst, 690–740 K]",
      products: ["SO3"],
      type: "Contact Process Catalytic Oxidation",
      typeHi: "कॉन्टैक्ट प्रक्रिया उत्प्रेरकीय ऑक्सीकरण",
      enthalpy: "Exothermic (-198 kJ/mol)",
      isExo: true,
      minT: 650, maxT: 780,
      reqEnvs: ["catalyst", "air"],
      optEnvs: ["highP"],
      visual: "Over glowing vanadium pentoxide beds at ~720 K, SO₂ converts >99.5% into fuming Sulfur Trioxide.",
      visualHi: "720 K पर V₂O₅ उत्प्रेरक से SO₂ का 99.5% भाग सल्फर ट्राइऑक्साइड (SO₃) में बदल जाता है।",
      purpose: "Crucial catalytic stage feeding global Sulfuric Acid production (fertilizers, car batteries, mining).",
      purposeHi: "उर्वरक और बैटरी हेतु सल्फ्यूरिक अम्ल उत्पादन का मुख्य उत्प्रेरकीय चरण।"
    },
    {
      id: "so3_h2o_h2so4",
      reactants: ["SO3", "H2O"],
      altElementSets: [["H", "S", "O"]],
      equation: "SO₃(g) + H₂O(l) → H₂SO₄(l) + Intense Heat",
      products: ["H2SO4"],
      type: "Acidic Anhydride Hydration",
      typeHi: "अम्लीय एनहाइड्राइड जलयोजन",
      enthalpy: "Strongly Exothermic (-130 kJ/mol)",
      isExo: true,
      minT: 280, maxT: 580,
      reqEnvs: ["aqueous", "acidic"],
      optEnvs: ["catalyst"],
      visual: "Extremely exothermic hydration (industrially absorbed into oleum first to prevent dense acid fog).",
      visualHi: "अत्यधिक ऊष्माक्षेपी जलयोजन द्वारा सांद्र सल्फ्यूरिक अम्ल (H₂SO₄) बनता है।",
      purpose: "Final step producing Sulfuric Acid — the #1 benchmark of global industrial chemistry.",
      purposeHi: "विश्व के सर्वाधिक उत्पादित रसायन सल्फ्यूरिक अम्ल निर्माण का अंतिम चरण।"
    },
    {
      id: "h2o2_decomp",
      reactants: ["H2O2"],
      equation: "2H₂O₂(aq) —(KI / MnO₂ Catalyst)→ 2H₂O(l) + O₂(g)↑",
      products: ["H2O"],
      type: "Catalytic Decomposition (Elephant Toothpaste)",
      typeHi: "उत्प्रेरकीय अपघटन (एलीफेंट टूथपेस्ट)",
      enthalpy: "Exothermic (-196 kJ/mol)",
      isExo: true,
      minT: 275, maxT: 420,
      reqEnvs: ["catalyst", "aqueous"],
      optEnvs: ["alkaline"],
      visual: "Adding KI or MnO₂ catalyst triggers an explosive steaming fountain of oxygen foam ('Elephant Toothpaste')!",
      visualHi: "KI या MnO₂ उत्प्रेरक डालते ही भाप और ऑक्सीजन के झाग का विशाल फव्वारा ('एलीफेंट टूथपेस्ट') निकलता है!",
      purpose: "Monopropellant rocket attitude thrusters, submarine torpedoes, and enzymatic catalase blood-cell protection.",
      purposeHi: "रॉकेट थ्रस्टर्स और जीवों की कोशिकाओं में विषैले पेरोक्साइड को सुरक्षित जल व ऑक्सीजन में तोड़ने हेतु।"
    },
    {
      id: "xe_f2",
      reactants: ["Xe", "F"],
      equation: "Xe(g) + F₂(g) —(UV / 670 K)→ XeF₂(s)   [Excess F₂ + 6 atm → XeF₄(s)]",
      products: ["XeF2", "XeF4"],
      type: "Noble Gas Fluorination",
      typeHi: "अक्रिय गैस फ्लोरीनीकरण",
      enthalpy: "Exothermic (-164 kJ/mol)",
      isExo: true,
      minT: 300, maxT: 750,
      reqEnvs: ["catalyst", "highP", "inert"],
      optEnvs: [],
      visual: "Defying textbook 'inertness', UV light or 670 K pressure forces Xenon & Fluorine into sparkling white XeF₂ / XeF₄ crystals!",
      visualHi: "UV प्रकाश या उच्च ताप-दाब पर अक्रिय गैस ज़ेनॉन भी फ्लोरीन से अभिक्रिया करके सफेद क्रिस्टल (XeF₂/XeF₄) बनाती है!",
      purpose: "Precision etching of silicon MEMS sensors in smartphones and fluorinating anticancer drugs.",
      purposeHi: "स्मार्टफोन MEMS सेंसर की सटीक नक्काशी और कैंसर-रोधी दवाओं के निर्माण में उपयोगी।"
    },
    {
      id: "au_aqua_regia",
      reactants: ["Au", "HNO3", "HCl"],
      equation: "Au(s) + HNO₃(aq) + 4HCl(aq) → HAuCl₄(aq) + NO(g)↑ + 2H₂O(l)",
      products: ["AuCl3", "NO", "H2O"],
      type: "Synergistic Acid Dissolution (Aqua Regia)",
      typeHi: "एक्वा रेजिया (अम्लराज) विलयन",
      enthalpy: "Exothermic",
      isExo: true,
      minT: 285, maxT: 365,
      reqEnvs: ["acidic", "aqueous"],
      optEnvs: ["air"],
      visual: "Fuming orange-red Aqua Regia ('Royal Water') dissolves noble gold completely into golden-yellow chloroauric acid!",
      visualHi: "अम्लराज (1:3 HNO₃ + HCl) सोने को भी पूरी तरह घोलकर सुनहरे-पीले क्लोरोऑरिक अम्ल में बदल देता है!",
      purpose: "Refining 99.999% pure gold, recovering gold from e-waste, and synthesizing medical diagnostic gold nanoparticles (famously hid two Nobel Prize medals during WWII!).",
      purposeHi: "99.999% शुद्ध सोना शोधन, ई-कचरे से सोना निकालने और चिकित्सा टेस्ट स्ट्रिप के गोल्ड नैनोकण बनाने में उपयोगी।"
    },
    {
      id: "nahco3_decomp",
      reactants: ["NaHCO3"],
      equation: "2NaHCO₃(s) —(Heat >355 K)→ Na₂CO₃(s) + H₂O(g) + CO₂(g)↑",
      products: ["Na2CO3", "H2O", "CO2"],
      type: "Thermal Decomposition",
      typeHi: "तापीय अपघटन",
      enthalpy: "Endothermic (+129 kJ/mol)",
      isExo: false,
      minT: 355, maxT: 800,
      reqEnvs: ["air", "inert"],
      optEnvs: [],
      visual: "Baking soda releases puffs of CO₂ and steam above 82°C, smothering flames and lifting baked goods!",
      visualHi: "82°C से ऊपर गर्म करने पर बेकिंग सोडा CO₂ और भाप छोड़कर आग बुझाता है और केक फुलाता है!",
      purpose: "Oven baking leavening, dry-chemical kitchen grease fire extinguishers, and Solvay soda-ash synthesis.",
      purposeHi: "बेकिंग, रसोई अग्निशामक यंत्र (Fire Extinguisher) और धावन सोडा उत्पादन में उपयोगी।"
    },
    {
      id: "cac2_h2o",
      reactants: ["CaC2", "H2O"],
      equation: "CaC₂(s) + 2H₂O(l) → C₂H₂(g)↑ + Ca(OH)₂(aq)",
      products: ["C2H2", "Ca(OH)2"],
      type: "Carbide Hydrolysis",
      typeHi: "कार्बाइड जल-अपघटन",
      enthalpy: "Exothermic (-128 kJ/mol)",
      isExo: true,
      minT: 273, maxT: 373,
      reqEnvs: ["aqueous"],
      optEnvs: ["air"],
      visual: "Dropping water onto grey carbide rocks immediately erupts with flammable Acetylene gas!",
      visualHi: "कैल्शियम कार्बाइड पर पानी डालते ही ज्वलनशील एसिटिलीन गैस तेज़ी से निकलती है!",
      purpose: "On-site generation of oxy-acetylene welding gas (3,300°C flame) and historic caving carbide lamps.",
      purposeHi: "3,300°C की उच्च-ताप वेल्डिंग ज्वाला हेतु एसिटिलीन गैस निर्माण में उपयोगी।"
    },
    {
      id: "kclo3_decomp",
      reactants: ["KClO3"],
      equation: "2KClO₃(s) —(MnO₂ Catalyst >500 K or >640 K)→ 2KCl(s) + 3O₂(g)↑",
      products: ["KCl"],
      type: "Oxidizer Thermal Decomposition",
      typeHi: "ऑक्सीकारक तापीय अपघटन",
      enthalpy: "Exothermic (-89 kJ/mol)",
      isExo: true,
      minT: 500, maxT: 1000,
      reqEnvs: ["catalyst", "air", "inert"],
      optEnvs: [],
      visual: "Melts and bubbles briskly with streams of pure Oxygen gas that relight a glowing wooden splint!",
      visualHi: "पिघलकर शुद्ध ऑक्सीजन गैस छोड़ता है जो बुझी हुई लकड़ी की तीली को फिर से प्रज्वलित कर देती है!",
      purpose: "Classic laboratory O₂ preparation, safety matches, and emergency chemical oxygen generators.",
      purposeHi: "प्रयोगशाला में ऑक्सीजन गैस बनाने, माचिस और आपातकालीन ऑक्सीजन जनरेटर में उपयोगी।"
    },
    {
      id: "h2_cl2",
      reactants: ["H", "Cl"],
      equation: "H₂(g) + Cl₂(g) —(UV Light / Spark)→ 2HCl(g)",
      products: ["HCl"],
      type: "Photochemical Chain Synthesis",
      typeHi: "प्रकाश-रासायनिक श्रृंखला संश्लेषण",
      enthalpy: "Strongly Exothermic (-185 kJ/mol)",
      isExo: true,
      minT: 250, maxT: 1500,
      reqEnvs: ["catalyst", "inert", "air"],
      optEnvs: [],
      visual: "Stable in total darkness, yet a single flash of UV light triggers an instant explosive chain reaction forming HCl!",
      visualHi: "अंधेरे में शांत रहता है, पर UV प्रकाश की एक चमक से ही तुरंत विस्फोटक ढंग से HCl गैस बन जाती है!",
      purpose: "Industrial synthesis of ultra-pure Hydrogen Chloride & Hydrochloric Acid for steel, PVC, and semiconductors.",
      purposeHi: "अत्यधिक शुद्ध हाइड्रोक्लोरिक अम्ल और PVC उद्योग के लिए HCl उत्पादन।"
    }
  ];

  // Utility: Unicode subscripts
  const SUB_MAP = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };
  function toSub(n) {
    if (n <= 1) return "";
    return String(n).split("").map(ch => SUB_MAP[ch] || ch).join("");
  }

  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { const t = b; b = a % b; a = t; }
    return a || 1;
  }

  const DIATOMIC = new Set(["H", "N", "O", "F", "Cl", "Br", "I"]);

  /**
   * Check whether a condition spec {minT, maxT, env/reqEnvs} matches current (tempK, selectedEnvs)
   */
  function evaluateConditions(minT, maxT, reqEnvs, tempK, activeEnvs) {
    const tempOk = (minT == null || tempK >= minT) && (maxT == null || tempK <= maxT);
    const envOk = !reqEnvs || reqEnvs.length === 0 || reqEnvs.some(e => activeEnvs.includes(e));
    let reasonEn = [];
    let reasonHi = [];
    if (!tempOk) {
      if (minT != null && tempK < minT) {
        reasonEn.push(`Needs higher temperature (≥ ${minT} K / ${Math.round(minT - 273.15)}°C)`);
        reasonHi.push(`अधिक तापमान चाहिए (≥ ${minT} K / ${Math.round(minT - 273.15)}°C)`);
      } else if (maxT != null && tempK > maxT) {
        reasonEn.push(`Too hot — stable below ${maxT} K (${Math.round(maxT - 273.15)}°C)`);
        reasonHi.push(`तापमान बहुत अधिक है — ${maxT} K (${Math.round(maxT - 273.15)}°C) से कम रखें`);
      }
    }
    if (!envOk) {
      const envLabels = reqEnvs.map(id => {
        const obj = ENVIRONMENTS.find(x => x.id === id);
        return obj ? obj.en.split(" (")[0] : id;
      }).join(" or ");
      const envLabelsHi = reqEnvs.map(id => {
        const obj = ENVIRONMENTS.find(x => x.id === id);
        return obj ? obj.hi.split(" (")[0] : id;
      }).join(" या ");
      reasonEn.push(`Requires environment: ${envLabels}`);
      reasonHi.push(`आवश्यक परिस्थिति: ${envLabelsHi}`);
    }
    return {
      active: tempOk && envOk,
      tempOk,
      envOk,
      reasonEn: reasonEn.join(" • "),
      reasonHi: reasonHi.join(" • ")
    };
  }

  /**
   * Algorithmic Binary Chemical Feasibility & Valency Predictor
   * Works for ANY two elements selected by the user even if not in curated DB!
   */
  function predictBinaryCompounds(symA, symB, existingIds) {
    const elBySym = window.PTApp.ELEMENT_BY_SYM;
    const a = elBySym[symA];
    const b = elBySym[symB];
    if (!a || !b) return { predictions: [], noteEn: null, noteHi: null };

    // Handle noble gases
    const nobleSet = new Set(["He", "Ne", "Ar", "Kr", "Xe", "Rn", "Og"]);
    if (nobleSet.has(symA) || nobleSet.has(symB)) {
      const noble = nobleSet.has(symA) ? a : b;
      const other = nobleSet.has(symA) ? b : a;
      if (["He", "Ne", "Ar"].includes(noble.sym)) {
        return {
          predictions: [],
          noteEn: `${noble.name} (${noble.sym}) has a completely filled valence shell (${noble.cfg}) and zero electron affinity — it forms no stable neutral chemical compound with ${other.name} under standard or industrial conditions.`,
          noteHi: `${noble.hi} (${noble.sym}) का संयोजकता कोश पूर्णतः भरा हुआ है (${noble.cfg}) — यह सामान्य परिस्थितियों में ${other.hi} के साथ कोई स्थायी रासायनिक यौगिक नहीं बनाता।`
        };
      }
      if (["Kr", "Xe", "Rn"].includes(noble.sym) && !["F", "O"].includes(other.sym)) {
        return {
          predictions: [],
          noteEn: `${noble.name} (${noble.sym}) is a heavy noble gas that only forms stable binary compounds with ultra-electronegative Fluorine (F) or Oxygen (O) under UV/high-pressure conditions, not directly with ${other.name}.`,
          noteHi: `${noble.hi} (${noble.sym}) केवल अत्यधिक विद्युतऋणात्मक फ्लोरीन (F) या ऑक्सीजन (O) के साथ विशेष परिस्थितियों में यौगिक बनाता है, ${other.hi} के साथ नहीं।`
        };
      }
    }

    // Both metals -> Alloy / Intermetallic
    const isMetal = el => ["alkali-metal", "alkaline-earth", "transition-metal", "post-transition", "lanthanide", "actinide"].includes(el.cat);
    if (isMetal(a) && isMetal(b)) {
      return {
        predictions: [{
          id: `ALLOY_${a.sym}_${b.sym}`,
          formula: `${a.sym}–${b.sym} Alloy`,
          name: `${a.name}–${b.name} Metallic Alloy / Intermetallic`,
          common: `${a.sym}-${b.sym} Alloy`,
          hi: `${a.hi}-${b.hi} मिश्रधातु (Alloy)`,
          elements: { [a.sym]: 1, [b.sym]: 1 },
          elementList: [a.sym, b.sym],
          molarMass: Math.round((a.mass + b.mass) * 100) / 100,
          cat: "Metallic Alloy",
          bond: "Metallic Bonding (Delocalized Electron Sea)",
          geometry: "Substitutional / Intermetallic Crystal",
          mp: Math.round(((a.mp || 1200) + (b.mp || 1200)) / 2),
          bp: Math.round(((a.bp || 2500) + (b.bp || 2500)) / 2),
          ph: "Neutral (Metallic)",
          formationEq: `x${a.sym}(l) + y${b.sym}(l) —(Co-melting, Inert)→ ${a.sym}ₓ${b.sym}ᵧ(s)`,
          conditions: {
            minT: Math.max(a.mp || 800, b.mp || 800),
            maxT: 3200,
            env: ["inert", "air"],
            note: `Metals do not form ionic salts with each other; co-melting above ${Math.max(a.mp || 800, b.mp || 800)} K in an inert atmosphere creates a solid-solution alloy or intermetallic phase.`
          },
          uses: `Tailored metallurgical alloy combining mechanical strength, corrosion resistance, conductivity, or thermal stability of ${a.name} and ${b.name}.`,
          safety: "Generally stable solid metal; molten metal requires high-temperature foundry protection.",
          isPredicted: true
        }],
        noteEn: `${a.name} and ${b.name} are both metals (ΔEN = ${Math.abs((a.en || 1.5) - (b.en || 1.5)).toFixed(2)}), so instead of an ionic salt they combine by metallic bonding into Alloys or Intermetallics when co-melted.`,
        noteHi: `${a.hi} और ${b.hi} दोनों धातु हैं, इसलिए वे आयनिक लवण के बजाय पिघलाने पर धात्विक बंधन द्वारा मिश्रधातु (Alloy) बनाते हैं।`
      };
    }

    // Order cation (lower EN) first, anion (higher EN) second
    const enA = a.en || 1.5;
    const enB = b.en || 1.5;
    const catEl = enA <= enB ? a : b;
    const anEl = enA <= enB ? b : a;
    const dEN = Math.abs(enA - enB);
    const bondType = dEN >= 1.7 ? `Ionic (ΔEN = ${dEN.toFixed(2)})` : (dEN >= 0.4 ? `Polar Covalent (ΔEN = ${dEN.toFixed(2)})` : `Covalent (ΔEN = ${dEN.toFixed(2)})`);

    // Pick top positive oxidation states for cation & negative oxidation state for anion
    const posOx = (catEl.ox || [1]).filter(v => v > 0).slice(0, 2);
    const negOx = (anEl.ox || [-1]).filter(v => v < 0).slice(0, 1);
    if (posOx.length === 0 || negOx.length === 0) return { predictions: [], noteEn: null, noteHi: null };

    const ANION_NAMES = {
      O: { en: "Oxide", hi: "ऑक्साइड", use: "ceramics, refractory linings, catalysts, pigments, and metallurgical precursors" },
      F: { en: "Fluoride", hi: "फ्लोराइड", use: "optical coatings, molten-salt fluxes, fluorination chemistry, and specialized glass" },
      Cl: { en: "Chloride", hi: "क्लोराइड", use: "electroplating baths, chemical synthesis catalysts, desiccants, and metallurgical salts" },
      Br: { en: "Bromide", hi: "ब्रोमाइड", use: "heavy drilling fluids, optical crystals, flame retardants, and organic synthesis" },
      I: { en: "Iodide", hi: "आयोडाइड", use: "high-intensity metal-halide lamps, scintillation detectors, and semiconductor synthesis" },
      S: { en: "Sulfide", hi: "सल्फाइड", use: "semiconductors, optical phosphors, dry lubricants, and mineral ore processing" },
      Se: { en: "Selenide", hi: "सेलेनाइड", use: "infrared optics, photovoltaic solar cells, and quantum-dot optoelectronics" },
      Te: { en: "Telluride", hi: "टेल्यूराइड", use: "thermoelectric cooling devices, IR detectors, and thin-film solar cells" },
      N: { en: "Nitride", hi: "नाइट्राइड", use: "ultra-hard ceramic coatings, wide-bandgap LEDs/electronics, and high-temp refractories" },
      P: { en: "Phosphide", hi: "फॉस्फाइड", use: "high-speed III-V optoelectronics, laser diodes, and metallurgical grain refiners" },
      As: { en: "Arsenide", hi: "आर्सेनाइड", use: "high-frequency RF microchips, laser diodes, and specialized solar cells" },
      C: { en: "Carbide", hi: "कार्बाइड", use: "extreme-hardness cutting tools, wear-resistant armor, and high-temp ceramics" },
      H: { en: "Hydride", hi: "हाइड्राइड", use: "chemical reducing agents, solid-state hydrogen storage, and battery anodes" },
      Si: { en: "Silicide", hi: "सिलिसाइड", use: "low-resistance microchip electrical contacts and oxidation-resistant furnace elements" }
    };

    const anInfo = ANION_NAMES[anEl.sym] || { en: anEl.name + "ide", hi: anEl.hi + " यौगिक", use: "specialized materials research and chemical synthesis" };
    const predictions = [];

    posOx.forEach(pVal => {
      const nVal = Math.abs(negOx[0]);
      const g = gcd(pVal, nVal);
      const subCat = nVal / g;
      const subAn = pVal / g;
      const asciiId = `${catEl.sym}${subCat > 1 ? subCat : ""}${anEl.sym}${subAn > 1 ? subAn : ""}`;
      if (existingIds.has(asciiId)) return;

      const prettyFormula = `${catEl.sym}${toSub(subCat)}${anEl.sym}${toSub(subAn)}`;
      // Auto-balance synthesis equation accounting for diatomics
      let coeffAn = subAn;
      let coeffCat = subCat;
      let coeffProd = 1;
      const anDi = DIATOMIC.has(anEl.sym);
      const catDi = DIATOMIC.has(catEl.sym);
      if (anDi && coeffAn % 2 !== 0) { coeffCat *= 2; coeffProd *= 2; }
      else if (anDi) { coeffAn /= 2; }
      if (catDi && coeffCat % 2 !== 0) { coeffProd *= 2; coeffAn = anDi ? subAn : subAn * 2; }
      else if (catDi) { coeffCat /= 2; }
      // Simplify common factor
      const eqG = gcd(gcd(coeffCat, coeffAn), coeffProd);
      coeffCat /= eqG; coeffAn /= eqG; coeffProd /= eqG;

      const eqStr = `${coeffCat > 1 ? coeffCat : ""}${catEl.sym}${catDi ? "₂" : ""} + ${coeffAn > 1 ? coeffAn : ""}${anEl.sym}${anDi ? "₂" : ""} → ${coeffProd > 1 ? coeffProd : ""}${prettyFormula}`;
      const roman = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII"][pVal] || pVal;
      const needsRoman = posOx.length > 1 || catEl.cat === "transition-metal";
      const fullName = `${catEl.name}${needsRoman ? `(${roman})` : ""} ${anInfo.en}`;

      const minT = anEl.sym === "N" || anEl.sym === "C" ? 900 : (anEl.sym === "F" || anEl.sym === "Cl" ? 290 : 450);
      const envReq = anEl.sym === "O" ? ["air"] : (anEl.sym === "H" || anEl.sym === "N" || anEl.sym === "C" ? ["inert", "highP"] : ["inert", "air"]);

      predictions.push({
        id: asciiId,
        formula: prettyFormula,
        name: fullName,
        common: fullName,
        hi: `${catEl.hi} ${anInfo.hi}`,
        elements: { [catEl.sym]: subCat, [anEl.sym]: subAn },
        elementList: [catEl.sym, anEl.sym],
        molarMass: Math.round((catEl.mass * subCat + anEl.mass * subAn) * 100) / 100,
        cat: dEN >= 1.7 ? `Ionic ${anInfo.en}` : `Covalent ${anInfo.en}`,
        bond: bondType,
        geometry: dEN >= 1.7 ? "Ionic Crystal Lattice" : "Covalent Molecular / Network",
        mp: dEN >= 1.7 ? 1150 : 420,
        bp: dEN >= 1.7 ? 1850 : 750,
        ph: anEl.sym === "O" ? (isMetal(catEl) ? "Basic Oxide" : "Acidic Oxide") : "Salt / Neutral",
        formationEq: eqStr,
        conditions: {
          minT,
          maxT: 2200,
          env: envReq,
          note: `Stoichiometrically predicted via oxidation states (${catEl.sym}${pVal > 1 ? pVal : ""}⁺ + ${anEl.sym}${nVal > 1 ? nVal : ""}⁻). Synthesized directly around ${minT} K.`
        },
        uses: `Typically used in ${anInfo.use}.`,
        safety: anEl.sym === "F" || anEl.sym === "Cl" ? "Handle with dry precautions; may react with moisture." : "Standard laboratory safety precautions recommended.",
        isPredicted: true
      });
    });

    return { predictions, noteEn: null, noteHi: null };
  }

  /**
   * Main Lab Solver!
   * Takes:
   *  - selectedItems: array of { kind: 'element' | 'compound', id: string }
   *  - tempK: number (Kelvin)
   *  - activeEnvs: array of environment IDs (e.g. ['air', 'aqueous'])
   *
   * Returns:
   *  - activeReactions: reactions matching current Temp & Env
   *  - otherConditionReactions: valid reactions for these inputs that require DIFFERENT Temp or Env
   *  - exactCompounds: curated + predicted compounds containing ALL selected elements
   *  - partialCompounds: curated compounds formable from subsets of the selected elements (when >=2 elements)
   *  - analysisNotes: helpful chemistry insights (noble gas inertness, alloy note, acid-base fallback, etc.)
   */
  function analyzeLabSelection(selectedItems, tempK, activeEnvs) {
    const compounds = window.PTApp.COMPOUNDS || [];
    const compById = window.PTApp.COMPOUND_BY_ID || {};
    const elBySym = window.PTApp.ELEMENT_BY_SYM || {};

    const selectedElements = selectedItems.filter(i => i.kind === "element").map(i => i.id);
    const selectedCompounds = selectedItems.filter(i => i.kind === "compound").map(i => i.id);
    const allInputIds = new Set(selectedItems.map(i => i.id));

    // Collect every unique chemical element present across all selected elements AND compounds
    const elementPool = new Set(selectedElements);
    selectedCompounds.forEach(cid => {
      const c = compById[cid];
      if (c) c.elementList.forEach(sym => elementPool.add(sym));
    });
    const poolArr = Array.from(elementPool);

    // 1. Match Curated Reactions
    const matchedReactions = [];
    const matchedIds = new Set();

    REACTIONS.forEach(rxn => {
      // Exact or subset match on reactants
      const directMatch = rxn.reactants.every(r => allInputIds.has(r));
      // Also allow matching pure element combinations via altElementSets
      let altMatch = false;
      if (!directMatch && rxn.altElementSets && selectedCompounds.length === 0) {
        altMatch = rxn.altElementSets.some(set => set.every(el => elementPool.has(el)));
      }
      // For single-reactant decomposition/electrolysis, only show if the user selected that specific reactant (alone or with water/catalyst)
      if (rxn.reactants.length === 1 && !allInputIds.has(rxn.reactants[0])) return;

      if (directMatch || altMatch) {
        if (matchedIds.has(rxn.id)) return;
        matchedIds.add(rxn.id);
        const evalRes = evaluateConditions(rxn.minT, rxn.maxT, rxn.reqEnvs, tempK, activeEnvs);
        matchedReactions.push({
          ...rxn,
          matchKind: directMatch ? "direct" : "element-synthesis",
          eval: evalRes
        });
      }
    });

    // 1b. Smart Acid-Base / Carbonate Fallback when user selects 2 compounds not explicitly in REACTIONS
    if (selectedCompounds.length >= 2 && matchedReactions.length === 0) {
      const acids = selectedCompounds.map(id => compById[id]).filter(c => c && /Acid/i.test(c.cat));
      const bases = selectedCompounds.map(id => compById[id]).filter(c => c && (/Base|Basic Oxide/i.test(c.cat)));
      const carbonates = selectedCompounds.map(id => compById[id]).filter(c => c && /Carbonate/i.test(c.cat));

      if (acids.length > 0 && bases.length > 0) {
        const ac = acids[0], ba = bases[0];
        const evalRes = evaluateConditions(273, 373, ["aqueous", "acidic", "alkaline"], tempK, activeEnvs);
        matchedReactions.push({
          id: `auto_neut_${ac.id}_${ba.id}`,
          reactants: [ac.id, ba.id],
          equation: `${ac.formula}(aq) + ${ba.formula}(aq/s) → Salt(aq) + H₂O(l) + Heat`,
          products: ["H2O"],
          type: "Acid-Base Neutralization (Predicted)",
          typeHi: "अम्ल-क्षार उदासीनीकरण (अनुमानित)",
          enthalpy: "Exothermic (~ -57 kJ/mol)",
          isExo: true,
          minT: 273, maxT: 373,
          reqEnvs: ["aqueous", "acidic", "alkaline"],
          visual: `${ac.name} donates H⁺ protons to neutralize ${ba.name}, producing water, dissolved ionic salt, and heat.`,
          visualHi: `${ac.hi} और ${ba.hi} आपस में उदासीन होकर जल, लवण और ऊष्मा उत्पन्न करते हैं।`,
          purpose: "General acid-base neutralization used for pH control, salt synthesis, and industrial effluent treatment.",
          purposeHi: "pH नियंत्रण, लवण निर्माण और रासायनिक उदासीनीकरण में उपयोगी।",
          eval: evalRes
        });
      } else if (acids.length > 0 && carbonates.length > 0) {
        const ac = acids[0], cb = carbonates[0];
        const evalRes = evaluateConditions(273, 373, ["aqueous", "acidic"], tempK, activeEnvs);
        matchedReactions.push({
          id: `auto_carb_${ac.id}_${cb.id}`,
          reactants: [ac.id, cb.id],
          equation: `${ac.formula}(aq) + ${cb.formula}(s/aq) → Salt(aq) + H₂O(l) + CO₂(g)↑`,
          products: ["H2O", "CO2"],
          type: "Acid-Carbonate Effervescence (Predicted)",
          typeHi: "अम्ल-कार्बोनेट अभिक्रिया (अनुमानित)",
          enthalpy: "Mildly Exothermic",
          isExo: true,
          minT: 273, maxT: 373,
          reqEnvs: ["aqueous", "acidic"],
          visual: `${ac.name} reacts briskly with ${cb.name}, fizzing vigorously as CO₂ gas bubbles out!`,
          visualHi: `${ac.hi} और ${cb.hi} की अभिक्रिया से तेज़ी से CO₂ गैस के बुलबुले निकलते हैं!`,
          purpose: "CO₂ gas generation, antacid neutralization, and mineral carbonate testing.",
          purposeHi: "CO₂ गैस निर्माण, एंटासिड क्रिया और कार्बोनेट परीक्षण।" ,
          eval: evalRes
        });
      }
    }

    const activeReactions = matchedReactions.filter(r => r.eval.active);
    const otherConditionReactions = matchedReactions.filter(r => !r.eval.active);

    // 2. Find ALL Formable Curated Compounds from the Element Pool
    const exactCompounds = [];
    const partialCompounds = [];
    const foundIds = new Set();

    if (poolArr.length >= 1) {
      compounds.forEach(c => {
        // Every element of compound c must be inside elementPool
        const canForm = c.elementList.every(sym => elementPool.has(sym));
        if (!canForm) return;
        // Skip returning a compound that was itself the sole selected compound input (unless multiple inputs)
        if (selectedItems.length === 1 && selectedCompounds.includes(c.id)) return;

        foundIds.add(c.id);
        const condEval = evaluateConditions(c.conditions.minT, c.conditions.maxT, c.conditions.env, tempK, activeEnvs);
        const enriched = {
          ...c,
          eval: condEval,
          stateAtTemp: window.PTApp.getCompoundStateAtTemp(c, tempK)
        };

        // Uses ALL selected elements?
        const usesAllPool = poolArr.length > 1 && poolArr.every(sym => c.elementList.includes(sym));
        if (usesAllPool || poolArr.length === 1) {
          exactCompounds.push(enriched);
        } else {
          partialCompounds.push(enriched);
        }
      });
    }

    // 3. Algorithmic Prediction for arbitrary 2+ Element Combinations!
    const analysisNotes = [];
    if (selectedElements.length >= 2) {
      for (let i = 0; i < selectedElements.length; i++) {
        for (let j = i + 1; j < selectedElements.length; j++) {
          const { predictions, noteEn, noteHi } = predictBinaryCompounds(selectedElements[i], selectedElements[j], foundIds);
          if (noteEn) analysisNotes.push({ en: noteEn, hi: noteHi });
          predictions.forEach(p => {
            foundIds.add(p.id);
            const condEval = evaluateConditions(p.conditions.minT, p.conditions.maxT, p.conditions.env, tempK, activeEnvs);
            const enriched = {
              ...p,
              eval: condEval,
              stateAtTemp: window.PTApp.getCompoundStateAtTemp(p, tempK)
            };
            if (selectedElements.length === 2) {
              exactCompounds.push(enriched);
            } else {
              partialCompounds.push(enriched);
            }
          });
        }
      }
    }

    // Sort active compounds first, then curated before predicted
    const sortComp = (a, b) => {
      if (a.eval.active !== b.eval.active) return a.eval.active ? -1 : 1;
      if (!!a.isPredicted !== !!b.isPredicted) return a.isPredicted ? 1 : -1;
      return a.name.localeCompare(b.name);
    };
    exactCompounds.sort(sortComp);
    partialCompounds.sort(sortComp);

    return {
      activeReactions,
      otherConditionReactions,
      exactCompounds,
      partialCompounds,
      elementPool: poolArr,
      totalFormableCount: exactCompounds.length + partialCompounds.length,
      analysisNotes
    };
  }

  // Preset Lab Experiments for instant one-click exploration
  const LAB_PRESETS = [
    {
      labelEn: "Na + O + H (Sodium Compounds)",
      labelHi: "Na + O + H (सोडियम यौगिक)",
      items: [{ kind: "element", id: "Na" }, { kind: "element", id: "O" }, { kind: "element", id: "H" }],
      tempK: 298, envs: ["aqueous", "air"]
    },
    {
      labelEn: "NaOH + HCl (Neutralization)",
      labelHi: "NaOH + HCl (उदासीनीकरण)",
      items: [{ kind: "compound", id: "NaOH" }, { kind: "compound", id: "HCl" }],
      tempK: 298, envs: ["aqueous", "acidic", "alkaline"]
    },
    {
      labelEn: "C + H + O (Carbon World)",
      labelHi: "C + H + O (कार्बन के यौगिक)",
      items: [{ kind: "element", id: "C" }, { kind: "element", id: "H" }, { kind: "element", id: "O" }],
      tempK: 550, envs: ["catalyst", "highP", "air"]
    },
    {
      labelEn: "Fe + O (Rust vs Magnetite vs Wüstite)",
      labelHi: "Fe + O (ताप अनुसार आयरन ऑक्साइड)",
      items: [{ kind: "element", id: "Fe" }, { kind: "element", id: "O" }],
      tempK: 950, envs: ["air"]
    },
    {
      labelEn: "Cl + NaOH (Cold Bleach vs Hot Chlorate)",
      labelHi: "Cl + NaOH (ठंडा ब्लीच बनाम गर्म क्लोरेट)",
      items: [{ kind: "element", id: "Cl" }, { kind: "compound", id: "NaOH" }],
      tempK: 290, envs: ["aqueous", "alkaline"]
    },
    {
      labelEn: "N + H (Haber-Bosch Ammonia)",
      labelHi: "N + H (हैबर-बॉश अमोनिया)",
      items: [{ kind: "element", id: "N" }, { kind: "element", id: "H" }],
      tempK: 720, envs: ["catalyst", "highP"]
    },
    {
      labelEn: "Al + Fe₂O₃ (Thermite 2500°C)",
      labelHi: "Al + Fe₂O₃ (थर्माइट अभिक्रिया)",
      items: [{ kind: "element", id: "Al" }, { kind: "compound", id: "Fe2O3" }],
      tempK: 1300, envs: ["air"]
    },
    {
      labelEn: "CaCO₃ (Lime Kiln Decomposition)",
      labelHi: "CaCO₃ (चूना भट्ठी अपघटन)",
      items: [{ kind: "compound", id: "CaCO3" }],
      tempK: 1200, envs: ["air"]
    },
    {
      labelEn: "Pb(NO₃)₂ + KI (Golden Rain)",
      labelHi: "Pb(NO₃)₂ + KI (गोल्डन रेन)",
      items: [{ kind: "compound", id: "Pb(NO3)2" }, { kind: "compound", id: "KI" }],
      tempK: 298, envs: ["aqueous"]
    },
    {
      labelEn: "Au + HNO₃ + HCl (Aqua Regia)",
      labelHi: "Au + HNO₃ + HCl (अम्लराज)",
      items: [{ kind: "element", id: "Au" }, { kind: "compound", id: "HNO3" }, { kind: "compound", id: "HCl" }],
      tempK: 310, envs: ["acidic", "aqueous"]
    },
    {
      labelEn: "NaCl + H₂O (Electrolysis)",
      labelHi: "NaCl + H₂O (क्लोर-क्षार अपघटन)",
      items: [{ kind: "compound", id: "NaCl" }, { kind: "compound", id: "H2O" }],
      tempK: 330, envs: ["electrolysis", "aqueous"]
    },
    {
      labelEn: "Xe + F (Noble Gas Compound!)",
      labelHi: "Xe + F (अक्रिय गैस यौगिक!)",
      items: [{ kind: "element", id: "Xe" }, { kind: "element", id: "F" }],
      tempK: 670, envs: ["catalyst", "highP", "inert"]
    }
  ];

  window.PTApp.ENVIRONMENTS = ENVIRONMENTS;
  window.PTApp.REACTIONS = REACTIONS;
  window.PTApp.LAB_PRESETS = LAB_PRESETS;
  window.PTApp.analyzeLabSelection = analyzeLabSelection;
  window.PTApp.evaluateConditions = evaluateConditions;
  window.PTApp.predictBinaryCompounds = predictBinaryCompounds;
})();
