/* Bilingual English / Hindi UI Strings & Temperature Formatting Helpers */
(function () {
  window.PTApp = window.PTApp || {};

  const DICT = {
    en: {
      appTitle: "QI Periodic Table",
      tabTable: "Periodic Table",
      tabLab: "Compound & Reaction Lab",
      tabCompare: "Compare Elements",
      signInBtn: "Sign In",
      searchPlaceholder: "Search element, symbol, #, or compound (NaOH, Fe)...",
      tempControl: "Temp",
      viewCategory: "Category",
      viewHeatmap: "Heatmap",
      statesBtn: "States",
      allStates: "All States",
      customTemp: "Custom",
      solid: "Solid",
      liquid: "Liquid",
      gas: "Gas",
      unknown: "Unknown",
      allCategories: "All Categories",
      lanthanides: "Lanthanides (57–71)",
      actinides: "Actinides (89–103)",
      addToLab: "Add to Reaction Lab",
      inLab: "In Lab ✓",
      compareBtn: "Compare",
      tabOverview: "Overview & Thermal State",
      tabMolecular: "Atomic & Molecular History",
      tabHistory: "Discovery & Etymology",
      tabCompounds: "Compounds & Uses",
      tabReactivity: "Reactivity & Conditions",
      valenceElectrons: "Valence Electrons",
      liquidRange: "Liquid Phase Span",
      phaseAtSTP: "Phase at Room Temp (298 K)",
      metallicNature: "Chemical Nature",
      quickCombine: "Quick-Combine in Lab",
      verifiedCompounds: "Verified Real-World Compounds",
      predictedCompounds: "Additional Stoichiometric Compounds",
      elementReactions: "Key Reactions Involving",
      groupSiblings: "Same-Group Family Elements",
      phaseRuler: "Thermal Phase Scale (1 atm)",
      meltingPoint: "Melting Point",
      boilingPoint: "Boiling Point",
      sublimationPoint: "Sublimation Point",
      currentTemp: "Current T",
      atomicMass: "Atomic Mass",
      density: "Density",
      electronegativity: "Electronegativity",
      ionizationEnergy: "1st Ionization Energy",
      atomicRadius: "Atomic Radius",
      oxidationStates: "Oxidation States",
      crystalStructure: "Crystal Structure",
      cosmicOrigin: "Cosmic Origin",
      blockGroupPeriod: "Block / Group / Period",
      electronConfig: "Electron Configuration",
      electronShells: "Electron Shells",
      realWorldUses: "Purpose of Use & Applications",
      bioSafety: "Biological Role & Safety",
      molecularHistory: "Molecular Structure, Allotropes & Bonding History",
      isotopes: "Notable Isotopes",
      etymology: "Name & Symbol Etymology",
      discoveryStory: "Discovery & Historical Narrative",
      discoveredBy: "Discovered By",
      discoveryYear: "Year",
      pauseAnim: "Pause Orbits",
      playAnim: "Play Orbits",
      compoundsForEl: "Major Compounds Containing",
      openInLab: "React in Lab →",
      noCuratedCompounds: "No curated compounds listed yet — combine this element in the Compound & Reaction Lab to predict stoichiometric compounds!",
      // Reaction Lab
      labHeading: "Compound & Reaction Lab",
      labSubheading: "Select 2, 3, or multiple Elements or Compounds — then tune Temperature & Environmental Conditions to discover balanced equations, formed compounds, and their Purpose of Use!",
      chamberTitle: "Reaction Chamber (Selected Inputs)",
      chamberEmpty: "Click elements or compounds below (or pick a Quick Experiment) to load the reaction chamber.",
      clearChamber: "Clear All",
      quickExperiments: "Quick Lab Experiments",
      pickElements: "Add Elements (2, 3 or more)",
      pickCompounds: "Add Compounds (e.g. NaOH, HCl, H₂O...)",
      filterPicker: "Filter elements or compounds...",
      labTempTitle: "Reaction Temperature",
      labEnvTitle: "Environmental Conditions (Select 1 or more)",
      activeReactionsTitle: "Active Chemical Reactions (Matching Current Temp & Conditions)",
      otherReactionsTitle: "Possible Reactions Under Different Temperature / Conditions",
      applyConditions: "Apply These Conditions ⚡",
      exactCompoundsTitle: "Compounds Combining ALL Selected Elements",
      partialCompoundsTitle: "Additional Binary / Subset Compounds Formable",
      possibleCount: "Total Formable Compounds Found",
      activeNow: "Active Now ✅",
      diffCond: "Needs Different Temp/Env ⚡",
      predictedBadge: "Stoichiometric Prediction",
      curatedBadge: "Verified Compound",
      molarMass: "Molar Mass",
      bondType: "Bonding",
      geometry: "Geometry",
      acidBase: "Acid-Base / pH",
      stateAtT: "State at Current T",
      formationEq: "Formation Equation",
      condRequired: "Optimal Conditions",
      purposeOfUse: "Purpose of Use",
      safetyNotes: "Safety & Handling",
      visualObs: "Observable Change",
      noActiveRxn: "No curated reaction triggers at this exact temperature & environment. Check 'Possible Reactions Under Different Conditions' below or inspect all formable compounds!",
      // Compare
      compareHeading: "Side-by-Side Element Comparison",
      compareDesc: "Select up to 4 elements to compare atomic properties, melting/boiling ranges, electronegativity, and live state at current temperature.",
      addComparePlaceholder: "Add element to compare...",
      clearCompare: "Reset"
    },
    hi: {
      appTitle: "QI आवर्त सारणी",
      tabTable: "आवर्त सारणी",
      tabLab: "यौगिक व अभिक्रिया लैब",
      tabCompare: "तत्व तुलना",
      signInBtn: "लॉगिन",
      searchPlaceholder: "तत्व, प्रतीक, क्रमांक या यौगिक खोजें (NaOH, Fe, सोना)...",
      tempControl: "तापमान",
      viewCategory: "श्रेणी",
      viewHeatmap: "हीटमैप",
      statesBtn: "अवस्थाएँ",
      allStates: "सभी अवस्थाएँ",
      customTemp: "कस्टम",
      solid: "ठोस (Solid)",
      liquid: "द्रव (Liquid)",
      gas: "गैस (Gas)",
      unknown: "अज्ञात",
      allCategories: "सभी श्रेणियाँ",
      lanthanides: "लैंथेनाइड्स (57–71)",
      actinides: "ऐक्टिनाइड्स (89–103)",
      addToLab: "रिएक्शन लैब में जोड़ें",
      inLab: "लैब में जुड़ा है ✓",
      compareBtn: "तुलना करें",
      tabOverview: "अवलोकन व तापीय अवस्था",
      tabMolecular: "आणविक व परमाण्विक इतिहास",
      tabHistory: "खोज व ऐतिहासिक विवरण",
      tabCompounds: "यौगिक एवं उपयोग",
      tabReactivity: "अभिक्रियाशीलता व परिस्थितियाँ",
      valenceElectrons: "संयोजकता इलेक्ट्रॉन",
      liquidRange: "द्रव अवस्था सीमा",
      phaseAtSTP: "कमरे के ताप पर अवस्था",
      metallicNature: "रासायनिक प्रकृति",
      quickCombine: "लैब में तुरंत मिलाएँ",
      verifiedCompounds: "प्रमाणित प्रमुख यौगिक",
      predictedCompounds: "अन्य संभावित रासायनिक यौगिक",
      elementReactions: "इस तत्व की प्रमुख अभिक्रियाएँ",
      groupSiblings: "समान वर्ग के परिवार तत्व",
      phaseRuler: "तापीय अवस्था पैमाना (1 atm)",
      meltingPoint: "गलनांक (MP)",
      boilingPoint: "क्वथनांक (BP)",
      sublimationPoint: "ऊर्ध्वपातन बिंदु",
      currentTemp: "वर्तमान ताप",
      atomicMass: "परमाणु द्रव्यमान",
      density: "घनत्व",
      electronegativity: "विद्युतऋणात्मकता",
      ionizationEnergy: "आयनन ऊर्जा",
      atomicRadius: "परमाणु त्रिज्या",
      oxidationStates: "ऑक्सीकरण अवस्थाएँ",
      crystalStructure: "क्रिस्टल संरचना",
      cosmicOrigin: "ब्रह्मांडीय उत्पत्ति",
      blockGroupPeriod: "ब्लॉक / वर्ग / आवर्त",
      electronConfig: "इलेक्ट्रॉनिक विन्यास",
      electronShells: "इलेक्ट्रॉन कोश",
      realWorldUses: "उपयोग का उद्देश्य एवं अनुप्रयोग (Purpose of Use)",
      bioSafety: "जैविक भूमिका एवं सुरक्षा",
      molecularHistory: "आणविक संरचना, अपरूप और रासायनिक बंधन का इतिहास",
      isotopes: "प्रमुख समस्थानिक (Isotopes)",
      etymology: "नाम व प्रतीक की व्युत्पत्ति",
      discoveryStory: "खोज और ऐतिहासिक कथा",
      discoveredBy: "खोजकर्ता",
      discoveryYear: "खोज वर्ष",
      pauseAnim: "रोकें",
      playAnim: "चलाएँ",
      compoundsForEl: "इस तत्व के प्रमुख यौगिक:",
      openInLab: "लैब में अभिक्रिया करें →",
      noCuratedCompounds: "इस तत्व को 'यौगिक व अभिक्रिया लैब' में अन्य तत्वों के साथ जोड़कर इसके संभावित यौगिक और समीकरण देखें!",
      // Reaction Lab
      labHeading: "यौगिक एवं रासायनिक अभिक्रिया प्रयोगशाला",
      labSubheading: "2, 3 या अधिक तत्वों अथवा यौगिकों को चुनें — फिर तापमान और पर्यावरणीय परिस्थितियाँ बदलकर संतुलित समीकरण, बनने वाले यौगिक और उनके उपयोग का उद्देश्य देखें!",
      chamberTitle: "अभिक्रिया कक्ष (चयनित अभिकारक)",
      chamberEmpty: "अभिक्रिया शुरू करने के लिए नीचे से तत्व या यौगिक चुनें (या कोई त्वरित प्रयोग चुनें)।",
      clearChamber: "सब हटाएँ",
      quickExperiments: "त्वरित रासायनिक प्रयोग (Presets)",
      pickElements: "तत्व जोड़ें (2, 3 या अधिक)",
      pickCompounds: "यौगिक जोड़ें (जैसे NaOH, HCl, H₂O...)",
      filterPicker: "तत्व या यौगिक खोजें...",
      labTempTitle: "अभिक्रिया का तापमान",
      labEnvTitle: "पर्यावरणीय परिस्थितियाँ (1 या अधिक चुनें)",
      activeReactionsTitle: "सक्रिय रासायनिक अभिक्रियाएँ (वर्तमान ताप व परिस्थिति में)",
      otherReactionsTitle: "अन्य तापमान या परिस्थितियों में संभावित अभिक्रियाएँ",
      applyConditions: "ये परिस्थितियाँ लागू करें ⚡",
      exactCompoundsTitle: "चयनित सभी तत्वों से बनने वाले प्रमुख यौगिक",
      partialCompoundsTitle: "अन्य संभावित द्विआधारी / उप-समूह यौगिक",
      possibleCount: "कुल संभावित यौगिक मिले",
      activeNow: "अभी सक्रिय ✅",
      diffCond: "अन्य ताप/परिस्थिति आवश्यक ⚡",
      predictedBadge: "संयोजकता आधारित अनुमान",
      curatedBadge: "प्रमाणित यौगिक",
      molarMass: "मोलर द्रव्यमान",
      bondType: "बंधन प्रकार",
      geometry: "आणविक ज्यामिति",
      acidBase: "अम्ल-क्षार / pH",
      stateAtT: "वर्तमान ताप पर अवस्था",
      formationEq: "निर्माण समीकरण",
      condRequired: "आदर्श परिस्थितियाँ",
      purposeOfUse: "उपयोग का उद्देश्य (Purpose of Use)",
      safetyNotes: "सुरक्षा और सावधानी",
      visualObs: "प्रत्यक्ष अवलोकन",
      noActiveRxn: "इस सटीक तापमान व परिस्थिति पर कोई अभिक्रिया सक्रिय नहीं है। नीचे 'अन्य परिस्थितियों में संभावित अभिक्रियाएँ' या बनने वाले यौगिक देखें!",
      // Compare
      compareHeading: "तत्वों की प्रत्यक्ष तुलना",
      compareDesc: "परमाणु गुण, गलनांक/क्वथनांक, विद्युतऋणात्मकता और वर्तमान ताप पर अवस्था की तुलना के लिए 4 तत्वों तक चुनें।",
      addComparePlaceholder: "तुलना हेतु तत्व जोड़ें...",
      clearCompare: "रीसेट"
    }
  };

  function formatTemp(tempK, unit) {
    if (tempK == null) return "—";
    if (unit === "C") return `${(tempK - 273.15).toFixed(1)} °C`;
    if (unit === "F") return `${((tempK - 273.15) * 9 / 5 + 32).toFixed(1)} °F`;
    return `${Math.round(tempK * 10) / 10} K`;
  }

  function convertToKelvin(val, unit) {
    if (unit === "C") return val + 273.15;
    if (unit === "F") return (val - 32) * 5 / 9 + 273.15;
    return val;
  }

  function convertFromKelvin(tempK, unit) {
    if (unit === "C") return Math.round((tempK - 273.15) * 10) / 10;
    if (unit === "F") return Math.round(((tempK - 273.15) * 9 / 5 + 32) * 10) / 10;
    return Math.round(tempK * 10) / 10;
  }

  // Non-linear slider mapping (0..1000 -> 0 K .. 6000 K) so cryogenic & ambient temps (0-500 K) have smooth fine-grained control!
  function sliderToTempK(sliderVal) {
    const t = Math.max(0, Math.min(1000, Number(sliderVal))) / 1000;
    // Piecewise smooth curve:
    // 0..0.40 -> 0..400 K (1 K precision!)
    // 0.40..0.75 -> 400..2000 K
    // 0.75..1.00 -> 2000..6000 K
    if (t <= 0.40) return Math.round((t / 0.40) * 400);
    if (t <= 0.75) return Math.round(400 + ((t - 0.40) / 0.35) * 1600);
    return Math.round(2000 + ((t - 0.75) / 0.25) * 4000);
  }

  function tempKToSlider(tempK) {
    const k = Math.max(0, Math.min(6000, Number(tempK)));
    if (k <= 400) return Math.round((k / 400) * 400);
    if (k <= 2000) return Math.round(400 + ((k - 400) / 1600) * 350);
    return Math.round(750 + ((k - 2000) / 4000) * 250);
  }

  window.PTApp.I18N = DICT;
  window.PTApp.formatTemp = formatTemp;
  window.PTApp.convertToKelvin = convertToKelvin;
  window.PTApp.convertFromKelvin = convertFromKelvin;
  window.PTApp.sliderToTempK = sliderToTempK;
  window.PTApp.tempKToSlider = tempKToSlider;
})();
