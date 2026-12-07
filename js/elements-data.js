/* Complete IUPAC Dataset for All 118 Chemical Elements
 * Fields per element:
 *  z: atomic number
 *  sym: symbol
 *  name: English name
 *  hi: Hindi name
 *  mass: standard atomic weight (u)
 *  cat: category slug
 *  grp: IUPAC group (1-18, or null for f-block displayed in separate rows)
 *  per: period (1-7)
 *  row: grid row (1-7 main, 9 lanthanides, 10 actinides)
 *  col: grid column (1-18)
 *  blk: block (s, p, d, f)
 *  mp: melting point in Kelvin (null if unknown or doesn't freeze at 1 atm)
 *  bp: boiling / sublimation point in Kelvin (null if unknown)
 *  sublimes: true if sublimes directly from solid to gas at 1 atm
 *  heQuantumLiquid: true for He (remains liquid at 1 atm down to 0 K)
 *  dens: density at STP (g/cm³ for solids/liquids, g/L for gases)
 *  en: Pauling electronegativity (null if none)
 *  ie: 1st ionization energy (kJ/mol)
 *  rad: atomic radius (pm, empirical or calculated)
 *  shells: array of electrons per shell
 *  cfg: ground-state electron configuration
 *  ox: common oxidation states
 *  crystal: crystal structure
 *  cosmic: cosmic origin
 *  year: discovery year (string or number)
 *  disc: discoverer(s)
 */
(function () {
  window.PTApp = window.PTApp || {};

  const CATEGORIES = {
    "nonmetal": { en: "Reactive Nonmetal", hi: "अधातु (सक्रिय)", color: "#22c55e" },
    "noble-gas": { en: "Noble Gas", hi: "अक्रिय गैस", color: "#a855f7" },
    "alkali-metal": { en: "Alkali Metal", hi: "क्षार धातु", color: "#ef4444" },
    "alkaline-earth": { en: "Alkaline Earth Metal", hi: "क्षारीय मृदा धातु", color: "#f97316" },
    "metalloid": { en: "Metalloid", hi: "उपधातु", color: "#14b8a6" },
    "halogen": { en: "Halogen", hi: "हैलोजन", color: "#eab308" },
    "transition-metal": { en: "Transition Metal", hi: "संक्रमण धातु", color: "#3b82f6" },
    "post-transition": { en: "Post-Transition Metal", hi: "उत्तर-संक्रमण धातु", color: "#06b6d4" },
    "lanthanide": { en: "Lanthanide", hi: "लैंथेनाइड", color: "#ec4899" },
    "actinide": { en: "Actinide", hi: "ऐक्टिनाइड", color: "#f43f5e" }
  };

  // Compact tabular representation expanded into rich objects at load time
  // Columns: [z, sym, name, hi, mass, cat, grp, per, row, col, blk, mp, bp, dens, en, ie, rad, shells, cfg, ox, crystal, cosmic, year, disc, flags]
  const RAW = [
    [1,"H","Hydrogen","हाइड्रोजन",1.008,"nonmetal",1,1,1,1,"s",14.01,20.28,0.0899,2.20,1312,53,[1],"1s¹",[1,-1],"Hexagonal","Big Bang Fusion",1766,"Henry Cavendish",null],
    [2,"He","Helium","हीलियम",4.0026,"noble-gas",18,1,1,18,"s",null,4.22,0.1786,null,2372,31,[2],"1s²",[0],"Hexagonal Close-Packed","Big Bang Fusion",1868,"Pierre Janssen & Norman Lockyer",{heQuantumLiquid:true}],
    [3,"Li","Lithium","लिथियम",6.94,"alkali-metal",1,2,2,1,"s",453.65,1603,0.534,0.98,520,167,[2,1],"[He] 2s¹",[1],"Body-Centered Cubic","Big Bang & Cosmic Ray Fission",1817,"Johan August Arfwedson",null],
    [4,"Be","Beryllium","बेरिलियम",9.0122,"alkaline-earth",2,2,2,2,"s",1560,2742,1.85,1.57,900,112,[2,2],"[He] 2s²",[2],"Hexagonal Close-Packed","Cosmic Ray Fission",1798,"Louis Nicolas Vauquelin",null],
    [5,"B","Boron","बोरॉन",10.81,"metalloid",13,2,2,13,"p",2349,4200,2.34,2.04,801,87,[2,3],"[He] 2s² 2p¹",[3],"Rhombohedral","Cosmic Ray Fission",1808,"Joseph Louis Gay-Lussac & Humphry Davy",null],
    [6,"C","Carbon","कार्बन",12.011,"nonmetal",14,2,2,14,"p",3915,3915,2.267,2.55,1086,67,[2,4],"[He] 2s² 2p²",[4,2,-4],"Hexagonal (Graphite) / Cubic (Diamond)","Dying Low-Mass Stars & Supernovae","Ancient (~3750 BCE)","Known since Antiquity",{sublimes:true}],
    [7,"N","Nitrogen","नाइट्रोजन",14.007,"nonmetal",15,2,2,15,"p",63.15,77.36,1.251,3.04,1402,56,[2,5],"[He] 2s² 2p³",[-3,3,5,2,4,1],"Hexagonal","Dying Low-Mass Stars",1772,"Daniel Rutherford",null],
    [8,"O","Oxygen","ऑक्सीजन",15.999,"nonmetal",16,2,2,16,"p",54.36,90.20,1.429,3.44,1314,48,[2,6],"[He] 2s² 2p⁴",[-2,-1],"Cubic","Exploding Massive Stars",1774,"Carl Wilhelm Scheele & Joseph Priestley",null],
    [9,"F","Fluorine","फ्लोरीन",18.998,"halogen",17,2,2,17,"p",53.53,85.03,1.696,3.98,1681,42,[2,7],"[He] 2s² 2p⁵",[-1],"Monoclinic","Exploding Massive Stars & Dying Stars",1886,"Henri Moissan",null],
    [10,"Ne","Neon","नियॉन",20.180,"noble-gas",18,2,2,18,"p",24.56,27.07,0.9002,null,2081,38,[2,8],"[He] 2s² 2p⁶",[0],"Face-Centered Cubic","Exploding Massive Stars",1898,"William Ramsay & Morris Travers",null],

    [11,"Na","Sodium","सोडियम",22.990,"alkali-metal",1,3,3,1,"s",370.87,1156,0.971,0.93,496,190,[2,8,1],"[Ne] 3s¹",[1],"Body-Centered Cubic","Exploding Massive Stars",1807,"Humphry Davy",null],
    [12,"Mg","Magnesium","मैग्नीशियम",24.305,"alkaline-earth",2,3,3,2,"s",923,1363,1.738,1.31,738,145,[2,8,2],"[Ne] 3s²",[2],"Hexagonal Close-Packed","Exploding Massive Stars",1755,"Joseph Black (isolated 1808 by H. Davy)",null],
    [13,"Al","Aluminium","एल्युमिनियम",26.982,"post-transition",13,3,3,13,"p",933.47,2743,2.70,1.61,578,118,[2,8,3],"[Ne] 3s² 3p¹",[3],"Face-Centered Cubic","Exploding Massive Stars",1825,"Hans Christian Ørsted",null],
    [14,"Si","Silicon","सिलिकॉन",28.085,"metalloid",14,3,3,14,"p",1687,3538,2.329,1.90,787,111,[2,8,4],"[Ne] 3s² 3p²",[4,-4,2],"Diamond Cubic","Exploding Massive Stars & White Dwarfs",1824,"Jöns Jacob Berzelius",null],
    [15,"P","Phosphorus","फॉस्फोरस",30.974,"nonmetal",15,3,3,15,"p",317.3,553.7,1.823,2.19,1012,98,[2,8,5],"[Ne] 3s² 3p³",[-3,3,5],"Triclinic (White) / Monoclinic (Red)","Exploding Massive Stars",1669,"Hennig Brand",null],
    [16,"S","Sulfur","सल्फर (गंधक)",32.06,"nonmetal",16,3,3,16,"p",388.36,717.8,2.07,2.58,1000,88,[2,8,6],"[Ne] 3s² 3p⁴",[-2,4,6,2],"Orthorhombic","Exploding Massive Stars & White Dwarfs","Ancient (~2000 BCE)","Known since Antiquity",null],
    [17,"Cl","Chlorine","क्लोरीन",35.45,"halogen",17,3,3,17,"p",171.6,239.11,3.214,3.16,1251,79,[2,8,7],"[Ne] 3s² 3p⁵",[-1,1,3,5,7],"Orthorhombic","Exploding Massive Stars",1774,"Carl Wilhelm Scheele",null],
    [18,"Ar","Argon","आर्गन",39.948,"noble-gas",18,3,3,18,"p",83.80,87.30,1.784,null,1521,71,[2,8,8],"[Ne] 3s² 3p⁶",[0],"Face-Centered Cubic","Exploding Massive Stars & White Dwarfs",1894,"Lord Rayleigh & William Ramsay",null],

    [19,"K","Potassium","पोटैशियम",39.098,"alkali-metal",1,4,4,1,"s",336.53,1032,0.89,0.82,419,243,[2,8,8,1],"[Ar] 4s¹",[1],"Body-Centered Cubic","Exploding Massive Stars",1807,"Humphry Davy",null],
    [20,"Ca","Calcium","कैल्शियम",40.078,"alkaline-earth",2,4,4,2,"s",1115,1757,1.55,1.00,590,194,[2,8,8,2],"[Ar] 4s²",[2],"Face-Centered Cubic","Exploding Massive Stars & White Dwarfs",1808,"Humphry Davy",null],
    [21,"Sc","Scandium","स्कैंडियम",44.956,"transition-metal",3,4,4,3,"d",1814,3109,2.985,1.36,633,184,[2,8,9,2],"[Ar] 3d¹ 4s²",[3],"Hexagonal Close-Packed","Exploding Massive Stars",1879,"Lars Fredrik Nilson",null],
    [22,"Ti","Titanium","टाइटेनियम",47.867,"transition-metal",4,4,4,4,"d",1941,3560,4.506,1.54,659,176,[2,8,10,2],"[Ar] 3d² 4s²",[4,3,2],"Hexagonal Close-Packed","Exploding Massive Stars & White Dwarfs",1791,"William Gregor",null],
    [23,"V","Vanadium","वैनेडियम",50.942,"transition-metal",5,4,4,5,"d",2183,3680,6.11,1.63,651,171,[2,8,11,2],"[Ar] 3d³ 4s²",[5,4,3,2],"Body-Centered Cubic","Exploding White Dwarfs & Massive Stars",1801,"Andrés Manuel del Río",null],
    [24,"Cr","Chromium","क्रोमियम",51.996,"transition-metal",6,4,4,6,"d",2180,2944,7.19,1.66,653,166,[2,8,13,1],"[Ar] 3d⁵ 4s¹",[3,6,2],"Body-Centered Cubic","Exploding White Dwarfs",1797,"Louis Nicolas Vauquelin",null],
    [25,"Mn","Manganese","मैंगनीज",54.938,"transition-metal",7,4,4,7,"d",1519,2334,7.21,1.55,717,161,[2,8,13,2],"[Ar] 3d⁵ 4s²",[2,4,7,3,6],"Body-Centered Cubic","Exploding White Dwarfs",1774,"Johan Gottlieb Gahn",null],
    [26,"Fe","Iron","लोहा (आयरन)",55.845,"transition-metal",8,4,4,8,"d",1811,3134,7.874,1.83,762,156,[2,8,14,2],"[Ar] 3d⁶ 4s²",[3,2,6],"Body-Centered Cubic","Exploding White Dwarfs & Massive Stars","Ancient (~3500 BCE)","Known since Antiquity",null],
    [27,"Co","Cobalt","कोबाल्ट",58.933,"transition-metal",9,4,4,9,"d",1768,3200,8.90,1.88,760,152,[2,8,15,2],"[Ar] 3d⁷ 4s²",[2,3],"Hexagonal Close-Packed","Exploding White Dwarfs & Massive Stars",1735,"Georg Brandt",null],
    [28,"Ni","Nickel","निकल",58.693,"transition-metal",10,4,4,10,"d",1728,3186,8.908,1.91,737,149,[2,8,16,2],"[Ar] 3d⁸ 4s²",[2,3],"Face-Centered Cubic","Exploding White Dwarfs & Massive Stars",1751,"Axel Fredrik Cronstedt",null],
    [29,"Cu","Copper","तांबा (कॉपर)",63.546,"transition-metal",11,4,4,11,"d",1357.77,2835,8.96,1.90,745,145,[2,8,18,1],"[Ar] 3d¹⁰ 4s¹",[2,1],"Face-Centered Cubic","Exploding Massive Stars & White Dwarfs","Ancient (~9000 BCE)","Known since Antiquity",null],
    [30,"Zn","Zinc","जस्ता (जिंक)",65.38,"transition-metal",12,4,4,12,"d",692.68,1180,7.14,1.65,906,142,[2,8,18,2],"[Ar] 3d¹⁰ 4s²",[2],"Hexagonal Close-Packed","Exploding Massive Stars","Ancient (~1000 BCE, India)","Ancient Indian metallurgists (isolated 1746 by A. Marggraf)",null],
    [31,"Ga","Gallium","गैलियम",69.723,"post-transition",13,4,4,13,"p",302.91,2477,5.91,1.81,579,136,[2,8,18,3],"[Ar] 3d¹⁰ 4s² 4p¹",[3],"Orthorhombic","Exploding Massive Stars",1875,"Paul-Émile Lecoq de Boisbaudran",null],
    [32,"Ge","Germanium","जर्मेनियम",72.630,"metalloid",14,4,4,14,"p",1211.4,3106,5.323,2.01,762,125,[2,8,18,4],"[Ar] 3d¹⁰ 4s² 4p²",[4,2],"Diamond Cubic","Exploding Massive Stars",1886,"Clemens Winkler",null],
    [33,"As","Arsenic","आर्सेनिक",74.922,"metalloid",15,4,4,15,"p",887,887,5.727,2.18,947,114,[2,8,18,5],"[Ar] 3d¹⁰ 4s² 4p³",[3,5,-3],"Rhombohedral","Exploding Massive Stars","c. 1250","Albertus Magnus",{sublimes:true}],
    [34,"Se","Selenium","सेलेनियम",78.971,"nonmetal",16,4,4,16,"p",494,958,4.81,2.55,941,103,[2,8,18,6],"[Ar] 3d¹⁰ 4s² 4p⁴",[-2,4,6],"Hexagonal","Exploding Massive Stars",1817,"Jöns Jacob Berzelius",null],
    [35,"Br","Bromine","ब्रोमीन",79.904,"halogen",17,4,4,17,"p",265.8,332.0,3.1028,2.96,1140,94,[2,8,18,7],"[Ar] 3d¹⁰ 4s² 4p⁵",[-1,1,3,5],"Orthorhombic","Exploding Massive Stars",1826,"Antoine Jérôme Balard & Carl Jacob Löwig",null],
    [36,"Kr","Krypton","क्रिप्टॉन",83.798,"noble-gas",18,4,4,18,"p",115.79,119.93,3.749,3.00,1351,88,[2,8,18,8],"[Ar] 3d¹⁰ 4s² 4p⁶",[0,2],"Face-Centered Cubic","Exploding Massive Stars",1898,"William Ramsay & Morris Travers",null],

    [37,"Rb","Rubidium","रूबिडियम",85.468,"alkali-metal",1,5,5,1,"s",312.46,961,1.532,0.82,403,265,[2,8,18,8,1],"[Kr] 5s¹",[1],"Body-Centered Cubic","Dying Low-Mass Stars & Neutron Star Mergers",1861,"Robert Bunsen & Gustav Kirchhoff",null],
    [38,"Sr","Strontium","स्ट्रोंटियम",87.62,"alkaline-earth",2,5,5,2,"s",1050,1655,2.64,0.95,550,219,[2,8,18,8,2],"[Kr] 5s²",[2],"Face-Centered Cubic","Dying Low-Mass Stars",1790,"Adair Crawford (isolated 1808 by H. Davy)",null],
    [39,"Y","Yttrium","यिट्रियम",88.906,"transition-metal",3,5,5,3,"d",1799,3609,4.472,1.22,600,212,[2,8,18,9,2],"[Kr] 4d¹ 5s²",[3],"Hexagonal Close-Packed","Dying Low-Mass Stars",1794,"Johan Gadolin",null],
    [40,"Zr","Zirconium","जिरकोनियम",91.224,"transition-metal",4,5,5,4,"d",2128,4682,6.52,1.33,640,206,[2,8,18,10,2],"[Kr] 4d² 5s²",[4],"Hexagonal Close-Packed","Dying Low-Mass Stars",1789,"Martin Heinrich Klaproth",null],
    [41,"Nb","Niobium","नायोबियम",92.906,"transition-metal",5,5,5,5,"d",2750,5017,8.57,1.60,652,198,[2,8,18,12,1],"[Kr] 4d⁴ 5s¹",[5,3],"Body-Centered Cubic","Dying Low-Mass Stars & Neutron Star Mergers",1801,"Charles Hatchett",null],
    [42,"Mo","Molybdenum","मोलिब्डेनम",95.95,"transition-metal",6,5,5,6,"d",2896,4912,10.28,2.16,684,190,[2,8,18,13,1],"[Kr] 4d⁵ 5s¹",[6,4,3],"Body-Centered Cubic","Dying Low-Mass Stars & Neutron Star Mergers",1778,"Carl Wilhelm Scheele",null],
    [43,"Tc","Technetium","टेक्नेटियम",98,"transition-metal",7,5,5,7,"d",2430,4538,11.5,1.90,702,183,[2,8,18,13,2],"[Kr] 4d⁵ 5s²",[7,4],"Hexagonal Close-Packed","Synthetic (Trace in Uranium Ores)",1937,"Carlo Perrier & Emilio Segrè",null],
    [44,"Ru","Ruthenium","रूथेनियम",101.07,"transition-metal",8,5,5,8,"d",2607,4423,12.45,2.20,710,178,[2,8,18,15,1],"[Kr] 4d⁷ 5s¹",[3,4,8],"Hexagonal Close-Packed","Merging Neutron Stars",1844,"Karl Ernst Claus",null],
    [45,"Rh","Rhodium","रोडियम",102.91,"transition-metal",9,5,5,9,"d",2237,3968,12.41,2.28,720,173,[2,8,18,16,1],"[Kr] 4d⁸ 5s¹",[3,1],"Face-Centered Cubic","Merging Neutron Stars",1803,"William Hyde Wollaston",null],
    [46,"Pd","Palladium","पैलेडियम",106.42,"transition-metal",10,5,5,10,"d",1828.05,3236,12.023,2.20,804,169,[2,8,18,18],"[Kr] 4d¹⁰",[2,4],"Face-Centered Cubic","Merging Neutron Stars & Dying Stars",1803,"William Hyde Wollaston",null],
    [47,"Ag","Silver","चांदी (सिल्वर)",107.87,"transition-metal",11,5,5,11,"d",1234.93,2435,10.49,1.93,731,165,[2,8,18,18,1],"[Kr] 4d¹⁰ 5s¹",[1],"Face-Centered Cubic","Merging Neutron Stars","Ancient (~3000 BCE)","Known since Antiquity",null],
    [48,"Cd","Cadmium","कैडमियम",112.41,"transition-metal",12,5,5,12,"d",594.22,1040,8.65,1.69,868,161,[2,8,18,18,2],"[Kr] 4d¹⁰ 5s²",[2],"Hexagonal Close-Packed","Dying Low-Mass Stars & Neutron Star Mergers",1817,"Friedrich Stromeyer",null],
    [49,"In","Indium","इंडियम",114.82,"post-transition",13,5,5,13,"p",429.75,2345,7.31,1.78,558,156,[2,8,18,18,3],"[Kr] 4d¹⁰ 5s² 5p¹",[3,1],"Tetragonal","Dying Low-Mass Stars & Neutron Star Mergers",1863,"Ferdinand Reich & Hieronymus Richter",null],
    [50,"Sn","Tin","टिन (रांगा)",118.71,"post-transition",14,5,5,14,"p",505.08,2875,7.265,1.96,709,145,[2,8,18,18,4],"[Kr] 4d¹⁰ 5s² 5p²",[4,2],"Tetragonal","Dying Low-Mass Stars","Ancient (~3500 BCE)","Known since Antiquity",null],
    [51,"Sb","Antimony","एंटीमनी",121.76,"metalloid",15,5,5,15,"p",903.78,1860,6.697,2.05,834,133,[2,8,18,18,5],"[Kr] 4d¹⁰ 5s² 5p³",[3,5,-3],"Rhombohedral","Merging Neutron Stars","Ancient (~3000 BCE)","Known since Antiquity",null],
    [52,"Te","Tellurium","टेल्यूरियम",127.60,"metalloid",16,5,5,16,"p",722.66,1261,6.24,2.10,869,123,[2,8,18,18,6],"[Kr] 4d¹⁰ 5s² 5p⁴",[-2,4,6],"Hexagonal","Merging Neutron Stars",1782,"Franz-Joseph Müller von Reichenstein",null],
    [53,"I","Iodine","आयोडीन",126.90,"halogen",17,5,5,17,"p",386.85,457.4,4.933,2.66,1008,115,[2,8,18,18,7],"[Kr] 4d¹⁰ 5s² 5p⁵",[-1,1,5,7],"Orthorhombic","Merging Neutron Stars",1811,"Bernard Courtois",null],
    [54,"Xe","Xenon","ज़ेनॉन",131.29,"noble-gas",18,5,5,18,"p",161.4,165.03,5.894,2.60,1170,108,[2,8,18,18,8],"[Kr] 4d¹⁰ 5s² 5p⁶",[0,2,4,6],"Face-Centered Cubic","Merging Neutron Stars",1898,"William Ramsay & Morris Travers",null],

    [55,"Cs","Cesium","सीज़ियम",132.91,"alkali-metal",1,6,6,1,"s",301.59,944,1.93,0.79,376,298,[2,8,18,18,8,1],"[Xe] 6s¹",[1],"Body-Centered Cubic","Merging Neutron Stars",1860,"Robert Bunsen & Gustav Kirchhoff",null],
    [56,"Ba","Barium","बेरियम",137.33,"alkaline-earth",2,6,6,2,"s",1000,2170,3.51,0.89,503,253,[2,8,18,18,8,2],"[Xe] 6s²",[2],"Body-Centered Cubic","Dying Low-Mass Stars",1808,"Humphry Davy",null],
    [57,"La","Lanthanum","लैंथेनम",138.91,"lanthanide",3,6,9,4,"f",1193,3737,6.162,1.10,538,195,[2,8,18,18,9,2],"[Xe] 5d¹ 6s²",[3],"Double Hexagonal Close-Packed","Dying Low-Mass Stars",1839,"Carl Gustaf Mosander",null],
    [58,"Ce","Cerium","सीरियम",140.12,"lanthanide",null,6,9,5,"f",1068,3716,6.77,1.12,534,185,[2,8,18,19,9,2],"[Xe] 4f¹ 5d¹ 6s²",[3,4],"Face-Centered Cubic","Dying Low-Mass Stars",1803,"Jöns Jacob Berzelius & Wilhelm Hisinger",null],
    [59,"Pr","Praseodymium","प्रेज़ियोडिमियम",140.91,"lanthanide",null,6,9,6,"f",1208,3793,6.77,1.13,527,247,[2,8,18,21,8,2],"[Xe] 4f³ 6s²",[3,4],"Double Hexagonal Close-Packed","Merging Neutron Stars & Dying Stars",1885,"Carl Auer von Welsbach",null],
    [60,"Nd","Neodymium","नियोडिमियम",144.24,"lanthanide",null,6,9,7,"f",1297,3347,7.01,1.14,533,206,[2,8,18,22,8,2],"[Xe] 4f⁴ 6s²",[3],"Double Hexagonal Close-Packed","Dying Low-Mass Stars & Neutron Star Mergers",1885,"Carl Auer von Welsbach",null],
    [61,"Pm","Promethium","प्रोमीथियम",145,"lanthanide",null,6,9,8,"f",1315,3273,7.26,1.13,540,205,[2,8,18,23,8,2],"[Xe] 4f⁵ 6s²",[3],"Double Hexagonal Close-Packed","Synthetic (Fission Product)",1945,"Jacob Marinsky, Lawrence Glendenin & Charles Coryell",null],
    [62,"Sm","Samarium","सैमेरियम",150.36,"lanthanide",null,6,9,9,"f",1345,2067,7.52,1.17,545,238,[2,8,18,24,8,2],"[Xe] 4f⁶ 6s²",[3,2],"Rhombohedral","Merging Neutron Stars",1879,"Paul-Émile Lecoq de Boisbaudran",null],
    [63,"Eu","Europium","यूरोपियम",151.96,"lanthanide",null,6,9,10,"f",1099,1802,5.264,1.20,547,231,[2,8,18,25,8,2],"[Xe] 4f⁷ 6s²",[3,2],"Body-Centered Cubic","Merging Neutron Stars",1901,"Eugène-Anatole Demarçay",null],
    [64,"Gd","Gadolinium","गैडोलिनियम",157.25,"lanthanide",null,6,9,11,"f",1585,3546,7.90,1.20,593,233,[2,8,18,25,9,2],"[Xe] 4f⁷ 5d¹ 6s²",[3],"Hexagonal Close-Packed","Merging Neutron Stars",1880,"Jean Charles Galissard de Marignac",null],
    [65,"Tb","Terbium","टर्बियम",158.93,"lanthanide",null,6,9,12,"f",1629,3503,8.23,1.20,566,225,[2,8,18,27,8,2],"[Xe] 4f⁹ 6s²",[3,4],"Hexagonal Close-Packed","Merging Neutron Stars",1843,"Carl Gustaf Mosander",null],
    [66,"Dy","Dysprosium","डिस्प्रोसियम",162.50,"lanthanide",null,6,9,13,"f",1680,2840,8.54,1.22,573,228,[2,8,18,28,8,2],"[Xe] 4f¹⁰ 6s²",[3],"Hexagonal Close-Packed","Merging Neutron Stars",1886,"Paul-Émile Lecoq de Boisbaudran",null],
    [67,"Ho","Holmium","होल्मियम",164.93,"lanthanide",null,6,9,14,"f",1734,2993,8.79,1.23,581,226,[2,8,18,29,8,2],"[Xe] 4f¹¹ 6s²",[3],"Hexagonal Close-Packed","Merging Neutron Stars",1878,"Marc Delafontaine & Jacques-Louis Soret",null],
    [68,"Er","Erbium","अर्बियम",167.26,"lanthanide",null,6,9,15,"f",1802,3141,9.066,1.24,589,226,[2,8,18,30,8,2],"[Xe] 4f¹² 6s²",[3],"Hexagonal Close-Packed","Merging Neutron Stars",1843,"Carl Gustaf Mosander",null],
    [69,"Tm","Thulium","थूलियम",168.93,"lanthanide",null,6,9,16,"f",1818,2223,9.32,1.25,597,222,[2,8,18,31,8,2],"[Xe] 4f¹³ 6s²",[3,2],"Hexagonal Close-Packed","Merging Neutron Stars",1879,"Per Teodor Cleve",null],
    [70,"Yb","Ytterbium","यिटर्बियम",173.05,"lanthanide",null,6,9,17,"f",1097,1469,6.90,1.10,603,222,[2,8,18,32,8,2],"[Xe] 4f¹⁴ 6s²",[3,2],"Face-Centered Cubic","Merging Neutron Stars & Dying Stars",1878,"Jean Charles Galissard de Marignac",null],
    [71,"Lu","Lutetium","ल्यूटेटियम",174.97,"lanthanide",null,6,9,18,"d",1925,3675,9.841,1.27,524,217,[2,8,18,32,9,2],"[Xe] 4f¹⁴ 5d¹ 6s²",[3],"Hexagonal Close-Packed","Merging Neutron Stars",1907,"Georges Urbain & Carl Auer von Welsbach",null],

    [72,"Hf","Hafnium","हैफ्नियम",178.49,"transition-metal",4,6,6,4,"d",2506,4876,13.31,1.30,659,208,[2,8,18,32,10,2],"[Xe] 4f¹⁴ 5d² 6s²",[4],"Hexagonal Close-Packed","Merging Neutron Stars & Dying Stars",1923,"Dirk Coster & George de Hevesy",null],
    [73,"Ta","Tantalum","टैंटलम",180.95,"transition-metal",5,6,6,5,"d",3290,5731,16.69,1.50,761,200,[2,8,18,32,11,2],"[Xe] 4f¹⁴ 5d³ 6s²",[5],"Body-Centered Cubic","Merging Neutron Stars",1802,"Anders Gustaf Ekeberg",null],
    [74,"W","Tungsten","टंगस्टन",183.84,"transition-metal",6,6,6,6,"d",3695,5828,19.25,2.36,770,193,[2,8,18,32,12,2],"[Xe] 4f¹⁴ 5d⁴ 6s²",[6,4],"Body-Centered Cubic","Merging Neutron Stars & Dying Stars",1783,"Juan José & Fausto Elhuyar",null],
    [75,"Re","Rhenium","रीनियम",186.21,"transition-metal",7,6,6,7,"d",3459,5869,21.02,1.90,760,188,[2,8,18,32,13,2],"[Xe] 4f¹⁴ 5d⁵ 6s²",[7,4],"Hexagonal Close-Packed","Merging Neutron Stars",1925,"Ida Tacke, Walter Noddack & Otto Berg",null],
    [76,"Os","Osmium","ऑस्मियम",190.23,"transition-metal",8,6,6,8,"d",3306,5285,22.59,2.20,840,185,[2,8,18,32,14,2],"[Xe] 4f¹⁴ 5d⁶ 6s²",[4,8],"Hexagonal Close-Packed","Merging Neutron Stars",1803,"Smithson Tennant",null],
    [77,"Ir","Iridium","इरिडियम",192.22,"transition-metal",9,6,6,9,"d",2719,4701,22.56,2.20,880,180,[2,8,18,32,15,2],"[Xe] 4f¹⁴ 5d⁷ 6s²",[3,4],"Face-Centered Cubic","Merging Neutron Stars",1803,"Smithson Tennant",null],
    [78,"Pt","Platinum","प्लैटिनम",195.08,"transition-metal",10,6,6,10,"d",2041.4,4098,21.45,2.28,870,177,[2,8,18,32,17,1],"[Xe] 4f¹⁴ 5d⁹ 6s¹",[2,4],"Face-Centered Cubic","Merging Neutron Stars",1735,"Antonio de Ulloa (pre-Columbian use)",null],
    [79,"Au","Gold","सोना (गोल्ड)",196.97,"transition-metal",11,6,6,11,"d",1337.33,3129,19.30,2.54,890,174,[2,8,18,32,18,1],"[Xe] 4f¹⁴ 5d¹⁰ 6s¹",[3,1],"Face-Centered Cubic","Merging Neutron Stars","Ancient (~6000 BCE)","Known since Antiquity",null],
    [80,"Hg","Mercury","पारा (मर्करी)",200.59,"transition-metal",12,6,6,12,"d",234.32,629.88,13.534,2.00,1007,171,[2,8,18,32,18,2],"[Xe] 4f¹⁴ 5d¹⁰ 6s²",[2,1],"Rhombohedral","Merging Neutron Stars & Dying Stars","Ancient (~1500 BCE)","Known since Antiquity",null],
    [81,"Tl","Thallium","थैलियम",204.38,"post-transition",13,6,6,13,"p",577,1746,11.85,1.62,589,156,[2,8,18,32,18,3],"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹",[1,3],"Hexagonal Close-Packed","Dying Low-Mass Stars",1861,"William Crookes",null],
    [82,"Pb","Lead","सीसा (लेड)",207.2,"post-transition",14,6,6,14,"p",600.61,2022,11.34,2.33,716,154,[2,8,18,32,18,4],"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²",[2,4],"Face-Centered Cubic","Dying Low-Mass Stars & Radioactive Decay","Ancient (~7000 BCE)","Known since Antiquity",null],
    [83,"Bi","Bismuth","बिस्मथ",208.98,"post-transition",15,6,6,15,"p",544.7,1837,9.78,2.02,703,143,[2,8,18,32,18,5],"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³",[3,5],"Rhombohedral","Merging Neutron Stars & Dying Stars",1753,"Claude François Geoffroy (known earlier)",null],
    [84,"Po","Polonium","पोलोनियम",209,"post-transition",16,6,6,16,"p",527,1235,9.196,2.00,812,135,[2,8,18,32,18,6],"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴",[2,4,-2],"Simple Cubic","Radioactive Decay of Uranium",1898,"Marie & Pierre Curie",null],
    [85,"At","Astatine","एस्टैटिन",210,"halogen",17,6,6,17,"p",575,610,7.0,2.20,899,127,[2,8,18,32,18,7],"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵",[-1,1,3,5],"Face-Centered Cubic (predicted)","Radioactive Decay & Synthetic",1940,"Dale Corson, Kenneth MacKenzie & Emilio Segrè",null],
    [86,"Rn","Radon","रेडॉन",222,"noble-gas",18,6,6,18,"p",202,211.5,9.73,2.20,1037,120,[2,8,18,32,18,8],"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶",[0,2],"Face-Centered Cubic","Radioactive Decay of Radium",1900,"Friedrich Ernst Dorn",null],

    [87,"Fr","Francium","फ्रांसियम",223,"alkali-metal",1,7,7,1,"s",300,950,2.48,0.70,380,348,[2,8,18,32,18,8,1],"[Rn] 7s¹",[1],"Body-Centered Cubic (predicted)","Radioactive Decay of Actinium",1939,"Marguerite Perey",null],
    [88,"Ra","Radium","रेडियम",226,"alkaline-earth",2,7,7,2,"s",973,2010,5.5,0.90,509,283,[2,8,18,32,18,8,2],"[Rn] 7s²",[2],"Body-Centered Cubic","Radioactive Decay of Uranium",1898,"Marie & Pierre Curie",null],
    [89,"Ac","Actinium","ऐक्टिनियम",227,"actinide",3,7,10,4,"f",1323,3471,10.07,1.10,499,195,[2,8,18,32,18,9,2],"[Rn] 6d¹ 7s²",[3],"Face-Centered Cubic","Radioactive Decay of U-235",1899,"André-Louis Debierne",null],
    [90,"Th","Thorium","थोरियम",232.04,"actinide",null,7,10,5,"f",2023,5061,11.72,1.30,587,180,[2,8,18,32,18,10,2],"[Rn] 6d² 7s²",[4],"Face-Centered Cubic","Merging Neutron Stars",1828,"Jöns Jacob Berzelius",null],
    [91,"Pa","Protactinium","प्रोटैक्टिनियम",231.04,"actinide",null,7,10,6,"f",1841,4300,15.37,1.50,568,180,[2,8,18,32,20,9,2],"[Rn] 5f² 6d¹ 7s²",[5,4],"Tetragonal","Radioactive Decay of Uranium",1913,"Kasimir Fajans & Oswald Göhring",null],
    [92,"U","Uranium","यूरेनियम",238.03,"actinide",null,7,10,7,"f",1405.3,4404,19.1,1.38,598,175,[2,8,18,32,21,9,2],"[Rn] 5f³ 6d¹ 7s²",[6,4,5,3],"Orthorhombic","Merging Neutron Stars",1789,"Martin Heinrich Klaproth",null],
    [93,"Np","Neptunium","नेप्ट्यूनियम",237,"actinide",null,7,10,8,"f",917,4273,20.45,1.36,605,175,[2,8,18,32,22,9,2],"[Rn] 5f⁴ 6d¹ 7s²",[5,4,3,6],"Orthorhombic","Synthetic (Nuclear Reactor)",1940,"Edwin McMillan & Philip Abelson",null],
    [94,"Pu","Plutonium","प्लूटोनियम",244,"actinide",null,7,10,9,"f",912.5,3501,19.816,1.28,585,175,[2,8,18,32,24,8,2],"[Rn] 5f⁶ 7s²",[4,3,5,6],"Monoclinic","Synthetic (Nuclear Reactor)",1940,"Glenn T. Seaborg, Edwin McMillan et al.",null],
    [95,"Am","Americium","अमेरिशियम",243,"actinide",null,7,10,10,"f",1449,2880,12.0,1.30,578,175,[2,8,18,32,25,8,2],"[Rn] 5f⁷ 7s²",[3,4,5,6],"Double Hexagonal Close-Packed","Synthetic (Nuclear Synthesis)",1944,"Glenn T. Seaborg et al.",null],
    [96,"Cm","Curium","क्यूरियम",247,"actinide",null,7,10,11,"f",1613,3383,13.51,1.30,581,176,[2,8,18,32,25,9,2],"[Rn] 5f⁷ 6d¹ 7s²",[3,4],"Double Hexagonal Close-Packed","Synthetic (Nuclear Synthesis)",1944,"Glenn T. Seaborg, Ralph James & Albert Ghiorso",null],
    [97,"Bk","Berkelium","बर्केलियम",247,"actinide",null,7,10,12,"f",1259,2900,14.78,1.30,601,176,[2,8,18,32,27,8,2],"[Rn] 5f⁹ 7s²",[3,4],"Double Hexagonal Close-Packed","Synthetic (Particle Accelerator)",1949,"Stanley Thompson, Albert Ghiorso & Glenn Seaborg",null],
    [98,"Cf","Californium","कैलिफोर्नियम",251,"actinide",null,7,10,13,"f",1173,1743,15.1,1.30,608,176,[2,8,18,32,28,8,2],"[Rn] 5f¹⁰ 7s²",[3,2,4],"Double Hexagonal Close-Packed","Synthetic (Particle Accelerator)",1950,"Stanley Thompson, Kenneth Street, A. Ghiorso & G. Seaborg",null],
    [99,"Es","Einsteinium","आइंस्टीनियम",252,"actinide",null,7,10,14,"f",1133,1269,8.84,1.30,619,176,[2,8,18,32,29,8,2],"[Rn] 5f¹¹ 7s²",[3,2],"Face-Centered Cubic","Synthetic (Thermonuclear Fallout)",1952,"Albert Ghiorso et al. (UC Berkeley)",null],
    [100,"Fm","Fermium","फर्मियम",257,"actinide",null,7,10,15,"f",1800,null,9.7,1.30,627,176,[2,8,18,32,30,8,2],"[Rn] 5f¹² 7s²",[3,2],"Face-Centered Cubic (predicted)","Synthetic (Thermonuclear Fallout)",1952,"Albert Ghiorso et al.",null],
    [101,"Md","Mendelevium","मेंडेलीवियम",258,"actinide",null,7,10,16,"f",1100,null,10.3,1.30,635,176,[2,8,18,32,31,8,2],"[Rn] 5f¹³ 7s²",[3,2],"Face-Centered Cubic (predicted)","Synthetic (Particle Accelerator)",1955,"Albert Ghiorso, Bernard Harvey, G. Choppin, S. Thompson & G. Seaborg",null],
    [102,"No","Nobelium","नोबेलियम",259,"actinide",null,7,10,17,"f",1100,null,9.9,1.30,642,176,[2,8,18,32,32,8,2],"[Rn] 5f¹⁴ 7s²",[2,3],"Face-Centered Cubic (predicted)","Synthetic (Particle Accelerator)",1966,"JINR Dubna & Lawrence Berkeley Lab",null],
    [103,"Lr","Lawrencium","लॉरेंशियम",266,"actinide",null,7,10,18,"d",1900,null,15.6,1.30,470,171,[2,8,18,32,32,8,3],"[Rn] 5f¹⁴ 7s² 7p¹",[3],"Hexagonal Close-Packed (predicted)","Synthetic (Particle Accelerator)",1961,"Albert Ghiorso et al.",null],

    [104,"Rf","Rutherfordium","रदरफोर्डियम",267,"transition-metal",4,7,7,4,"d",2400,5800,23.2,null,580,157,[2,8,18,32,32,10,2],"[Rn] 5f¹⁴ 6d² 7s²",[4],"Hexagonal Close-Packed (predicted)","Synthetic (Heavy-Ion Fusion)",1964,"JINR Dubna & Lawrence Berkeley Lab",null],
    [105,"Db","Dubnium","डबनियम",268,"transition-metal",5,7,7,5,"d",null,null,29.3,null,665,149,[2,8,18,32,32,11,2],"[Rn] 5f¹⁴ 6d³ 7s²",[5],"Body-Centered Cubic (predicted)","Synthetic (Heavy-Ion Fusion)",1968,"JINR Dubna & Lawrence Berkeley Lab",null],
    [106,"Sg","Seaborgium","सीबोर्गियम",269,"transition-metal",6,7,7,6,"d",null,null,35.0,null,757,143,[2,8,18,32,32,12,2],"[Rn] 5f¹⁴ 6d⁴ 7s²",[6],"Body-Centered Cubic (predicted)","Synthetic (Heavy-Ion Fusion)",1974,"Lawrence Berkeley Lab & JINR Dubna",null],
    [107,"Bh","Bohrium","बोरियम",270,"transition-metal",7,7,7,7,"d",null,null,37.1,null,740,141,[2,8,18,32,32,13,2],"[Rn] 5f¹⁴ 6d⁵ 7s²",[7],"Hexagonal Close-Packed (predicted)","Synthetic (Heavy-Ion Fusion)",1981,"GSI Helmholtz Centre, Darmstadt",null],
    [108,"Hs","Hassium","हैसियम",277,"transition-metal",8,7,7,8,"d",null,null,40.7,null,730,134,[2,8,18,32,32,14,2],"[Rn] 5f¹⁴ 6d⁶ 7s²",[8],"Hexagonal Close-Packed (predicted)","Synthetic (Heavy-Ion Fusion)",1984,"GSI Helmholtz Centre, Darmstadt",null],
    [109,"Mt","Meitnerium","माइटनरियम",278,"transition-metal",9,7,7,9,"d",null,null,37.4,null,800,129,[2,8,18,32,32,15,2],"[Rn] 5f¹⁴ 6d⁷ 7s²",[3,1],"Face-Centered Cubic (predicted)","Synthetic (Heavy-Ion Fusion)",1982,"GSI Helmholtz Centre, Darmstadt",null],
    [110,"Ds","Darmstadtium","डार्मस्टैडटियम",281,"transition-metal",10,7,7,10,"d",null,null,34.8,null,960,128,[2,8,18,32,32,17,1],"[Rn] 5f¹⁴ 6d⁸ 7s²",[2,4],"Body-Centered Cubic (predicted)","Synthetic (Heavy-Ion Fusion)",1994,"GSI Helmholtz Centre, Darmstadt",null],
    [111,"Rg","Roentgenium","रोएंटजेनियम",282,"transition-metal",11,7,7,11,"d",null,null,28.7,null,1020,121,[2,8,18,32,32,18,1],"[Rn] 5f¹⁴ 6d⁹ 7s²",[3,1],"Body-Centered Cubic (predicted)","Synthetic (Heavy-Ion Fusion)",1994,"GSI Helmholtz Centre, Darmstadt",null],
    [112,"Cn","Copernicium","कोपरनिशियम",285,"transition-metal",12,7,7,12,"d",283,340,14.0,null,1155,122,[2,8,18,32,32,18,2],"[Rn] 5f¹⁴ 6d¹⁰ 7s²",[2,0],"Hexagonal Close-Packed (predicted)","Synthetic (Heavy-Ion Fusion)",1996,"GSI Helmholtz Centre, Darmstadt",null],
    [113,"Nh","Nihonium","निहोनियम",286,"post-transition",13,7,7,13,"p",700,1430,16.0,null,705,136,[2,8,18,32,32,18,3],"[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹",[1,3],"Hexagonal Close-Packed (predicted)","Synthetic (Heavy-Ion Fusion)",2004,"RIKEN (Japan)",null],
    [114,"Fl","Flerovium","फ्लेरोवियम",289,"post-transition",14,7,7,14,"p",200,380,9.9,null,832,143,[2,8,18,32,32,18,4],"[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²",[2,0],"Face-Centered Cubic (predicted)","Synthetic (Heavy-Ion Fusion)",1998,"JINR Dubna & LLNL",null],
    [115,"Mc","Moscovium","मॉस्कोवियम",290,"post-transition",15,7,7,15,"p",670,1400,13.5,null,538,162,[2,8,18,32,32,18,5],"[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³",[1,3],"Unknown (predicted solid)","Synthetic (Heavy-Ion Fusion)",2003,"JINR Dubna & LLNL",null],
    [116,"Lv","Livermorium","लिवरमोरियम",293,"post-transition",16,7,7,16,"p",709,1085,12.9,null,664,175,[2,8,18,32,32,18,6],"[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴",[2],"Unknown (predicted solid)","Synthetic (Heavy-Ion Fusion)",2000,"JINR Dubna & LLNL",null],
    [117,"Ts","Tennessine","टेनेसीन",294,"halogen",17,7,7,17,"p",723,883,7.2,null,743,165,[2,8,18,32,32,18,7],"[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵",[-1,1,3],"Unknown (predicted solid)","Synthetic (Heavy-Ion Fusion)",2010,"JINR Dubna, ORNL & Vanderbilt",null],
    [118,"Og","Oganesson","ओगनेसन",294,"noble-gas",18,7,7,18,"p",325,450,7.0,null,860,157,[2,8,18,32,32,18,8],"[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶",[0,2,4],"Face-Centered Cubic (predicted solid at STP)","Synthetic (Heavy-Ion Fusion)",2002,"JINR Dubna & LLNL",null]
  ];

  const ELEMENTS = RAW.map(r => {
    const flags = r[24] || {};
    return {
      z: r[0],
      sym: r[1],
      name: r[2],
      hi: r[3],
      mass: r[4],
      cat: r[5],
      grp: r[6],
      per: r[7],
      row: r[8],
      col: r[9],
      blk: r[10],
      mp: r[11],
      bp: r[12],
      dens: r[13],
      en: r[14],
      ie: r[15],
      rad: r[16],
      shells: r[17],
      cfg: r[18],
      ox: r[19],
      crystal: r[20],
      cosmic: r[21],
      year: r[22],
      disc: r[23],
      sublimes: !!flags.sublimes,
      heQuantumLiquid: !!flags.heQuantumLiquid
    };
  });

  const ELEMENT_BY_SYM = {};
  const ELEMENT_BY_Z = {};
  ELEMENTS.forEach(el => {
    ELEMENT_BY_SYM[el.sym] = el;
    ELEMENT_BY_Z[el.z] = el;
  });

  /**
   * Compute physical state of an element at temperature T (Kelvin) at 1 atm.
   * Returns: 'solid' | 'liquid' | 'gas' | 'unknown'
   */
  function getElementStateAtTemp(el, tempK) {
    if (el.heQuantumLiquid) {
      return tempK >= el.bp ? 'gas' : 'liquid';
    }
    if (el.mp == null && el.bp == null) return 'unknown';
    if (el.sublimes) {
      return tempK >= el.bp ? 'gas' : 'solid';
    }
    if (el.mp != null && tempK < el.mp) return 'solid';
    if (el.bp != null && tempK >= el.bp) return 'gas';
    if (el.mp != null && el.bp != null && tempK >= el.mp && tempK < el.bp) return 'liquid';
    if (el.mp != null && el.bp == null) {
      return tempK < el.mp ? 'solid' : 'liquid';
    }
    return 'unknown';
  }

  window.PTApp.CATEGORIES = CATEGORIES;
  window.PTApp.ELEMENTS = ELEMENTS;
  window.PTApp.ELEMENT_BY_SYM = ELEMENT_BY_SYM;
  window.PTApp.ELEMENT_BY_Z = ELEMENT_BY_Z;
  window.PTApp.getElementStateAtTemp = getElementStateAtTemp;
})();
