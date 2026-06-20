/* ============================================================================
   AirTech Schweiz – Masterdaten Teil 1: Konstanten, Tabellen, Formeln
   Quelle (Grundstein): "Formelsammlung – GrD" (Stand Start 2026)
   Theorie-Bereich = Masterbereich. Formeln/Rechner/Quiz greifen NUR hierauf zu.
   Kennwerte (λ, ζ, k …) sind didaktische Richtwerte, keine Norm-Tabellenwerte.
   ========================================================================== */

/* --- Luftarten / Farben nach SIA 382/1 (aus GrD, Kap. 31.2) --- */
const AIR_COLORS = {
  ODA: { code: 'ODA', de: 'Aussenluft', en: 'Outdoor Air',     color: '#16a34a', text: '#fff', note: 'Immer Grün' },
  SUP: { code: 'SUP', de: 'Zuluft',     en: 'Supply Air',      color: '#eab308', text: '#1f2937', note: 'Variabel – hier Gelb dargestellt' },
  ETA: { code: 'ETA', de: 'Abluft',     en: 'Extract Air',     color: '#a16207', text: '#fff', note: 'Immer Gelb (Kanal) – Pikto Braun' },
  EHA: { code: 'EHA', de: 'Fortluft',   en: 'Exhaust Air',     color: '#78350f', text: '#fff', note: 'Immer Braun' },
  RCA: { code: 'RCA', de: 'Umluft',     en: 'Recirculation',   color: '#ea580c', text: '#fff', note: 'Immer Orange' },
};
/* Hinweis SIA 382/1 Kanalfarbe SUP: ohne Be-/Entf. <17°C Grün / >17°C Rot;
   mit Be- ODER Entf. Blau; mit Be- UND Entf. Violett. ETA=Gelb, EHA=Braun,
   ODA=Grün, RCA=Orange. (siehe Theorie » Normen » SIA 382/1) */

/* --- Feste, NICHT änderbare Kennwerte (GrD) --- */
const CONST = {
  rhoL:   { sym: '\\rho_L',  val: 1.12,    unit: 'kg/m³',       label: 'Dichte Luft (Richtwert GrD)' },
  cpL:    { sym: 'c_{pL}',   val: 1.006,   unit: 'kJ/(kg·K)',   label: 'spez. Wärmekapazität Luft' },
  cWasser:{ sym: 'c_{fl}',   val: 4.187,   unit: 'kJ/(kg·K)',   label: 'spez. Wärmekapazität Wasser H₂O' },
  g:      { sym: 'g',        val: 9.81,    unit: 'm/s²',        label: 'Erdbeschleunigung' },
  p0:     { sym: 'p_0',      val: 20e-6,   unit: 'Pa',          label: 'Hörschwelle (SIA 181)' },
  w0:     { sym: 'w_0',      val: 5e-8,    unit: '–',           label: 'Schallschnelle Bezug' },
  W0:     { sym: 'W_0',      val: 1e-12,   unit: 'W',           label: 'Schallleistung Bezug' },
  Rn:     { sym: 'R_n',      val: 287.1,   unit: 'J/(kg·K)',    label: 'Norm-Gaskonstante Luft' },
  ph0:    { sym: 'p_{h0}',   val: 101325,  unit: 'Pa',          label: 'Luftdruck Meereshöhe' },
};

/* ============================================================================
   TABELLEN (1:1 aus GrD)
   ========================================================================== */
const TABLES = {

  einheiten_grund: {
    title: 'Grundeinheiten + Zeichen', kap: '4.1',
    headers: ['Grösse', 'Zeichen', 'Grösse', 'Zeichen', 'Grösse', 'Zeichen'],
    rows: [
      ['Meter','m','Sekunde','s','Newton','N'],
      ['Gramm','g','Minute','min','Joule','J'],
      ['Kilogramm','kg','Stunde','h','Watt','W'],
      ['Celsius','°C','Tag','d','Volt','V'],
      ['Kelvin','K','Jahr','a','Ampère','A'],
      ['Mol','mol','Pascal','Pa','Ohm','Ω'],
      ['Candela','cd','Hertz','Hz','Akustik','dB'],
    ],
  },

  vorsaetze: {
    title: 'Vorsätze von Einheiten', kap: '4.1',
    headers: ['Vorsatz','Z.','Vorsatz','Z.','Vorsatz','Z.'],
    rows: [
      ['Piko','p','Zenti','c','Kilo','k'],
      ['Nano','n','Dezi','d','Mega','M'],
      ['Mikro','µ','Deka','da','Giga','G'],
      ['Milli','m','Hekto','h','Tera','T'],
    ],
  },

  formelzeichen: {
    title: 'Formelzeichen', kap: '4.3',
    headers: ['Sym.','Bezeichnung','Sym.','Bezeichnung'],
    rows: [
      ['ṁ','Massenstrom','V̇','Luftmenge / Volumenstrom'],
      ['ρ','Dichte','c','spez. Wärmekapazität'],
      ['Q','Leistung','η','Wirkungsgrad'],
      ['ϑ','Temperatur','Δϑ','Temperaturdifferenz'],
      ['φ','relative Feuchte','x','absolute Feuchtigkeit'],
      ['Δx','Feuchtedifferenz','rD','Verdampfungswärme'],
      ['h','Enthalpie','Δh','Enthalpiedifferenz'],
      ['CSS','Schadstoffkonzentration','CAUL','Aussenluftvorbelastung'],
      ['MAK','max. Arbeitsplatzkonzentration','A','Fläche'],
      ['U','Wärmedurchgangskoeffizient','v','spezifisches Volumen'],
      ['Kv','Kv-Wert (nicht 100 % offen)','Kvs','Kvs-Wert (100 % offen)'],
      ['P','Ventilautorität','l','Strecke'],
      ['COP','Leistungszahl Wärmepumpe','EER','Leistungszahl Kältemaschine'],
    ],
  },

  auslaesse: {
    title: 'Luftauslässe – Kennwerte', kap: '7',
    headers: ['Auslass','Lüftungsart','Volumenstrom','Luftmenge m³/h','Ausblasgeschw.','Kühlen | Heizen'],
    rows: [
      ['Weitwurfdüse','Mischlüftung (Strahl)','variabel/konstant','50–3\'600','5–15 m/s','−12 K (sehr gut) | +15 K (gut)'],
      ['Diffusionsgitter','Mischlüftung (Walze/Strahl)','konstant','40–1\'800','2.5–4 m/s','−8 K (gut) | +10 K (gut)'],
      ['Tellerventil','Mischlüftung (Walze)','konstant','30–150','1–3 m/s','−6 K (gut) | +6 K (gut)'],
      ['Wanddurchlass','Mischlüftung (Walze/Strahl)','variabel','30–300','2–5 m/s','−8 K (gut) | +12 K (sehr gut)'],
      ['Dralldurchlass','Mischlüftung (Drall)','variabel/konstant','40–1\'500','2–5 m/s','−12 K (sehr gut) | +12 K (sehr gut)'],
      ['Schlitzauslass','Mischlüftung (Strahl)','variabel/konstant','50–800','2–5 m/s','−12 K (sehr gut) | +12 K (gut)'],
      ['Perf. Deckendurchlass','Mischlüftung (Walze)','konstant','50–800','1–3 m/s','−12 K (sehr gut) | +10 K (ungeeignet)'],
      ['Quellluftdurchlass','Quelllüftung','konstant','50–500','0.1–0.25 m/s','−4 K (gut) | +0 K (ungeeignet)'],
      ['Niedrigimpulsdurchlass','Verdrängungslüftung','konstant','100–600','0.1–0.25 m/s','−6 K (gut) | +4 K (ungeeignet)'],
      ['Bodendurchlass','Misch-/Quelllüftung','konstant','30–300','0.1–2 m/s','−10 K (sehr gut) | +10 K (gut)'],
      ['Textildurchlass','Misch-/Verdrängung','variabel/konstant','180–4\'000','0.1–5 m/s','−12 K (sehr gut) | +10 K (gut)'],
    ],
  },

  wrg_kategorie: {
    title: 'WRG-Kategorien nach VDI 2071', kap: '11.2',
    headers: ['Kat.','Bezeichnung','HRC','η Temp.','η Feuchte','Besonderheit'],
    rows: [
      ['I Rekuperator','Plattentauscher','HRC1a','73–78 %','–','mit Bypass'],
      ['I Rekuperator','Enthalpietauscher','HRC1x','73–78 %','50–60 %','Feuchterückgewinnung'],
      ['II Regenerator','Kreislaufverbund (KVS)','HRC2a','70–75 %','–','Glykolkreislauf'],
      ['II Regenerator','Wärmerohr','HRC2b','73–78 %','–','–'],
      ['III Regenerator','Kondensationsrotor','HRC3a','73–78 %','0 %','auf Taupunkt angewiesen'],
      ['III Regenerator','Sorptions-/Enthalpierotor','HRC3x','73–78 %','50–70 %','keine Einfriergrenze'],
    ],
  },

  filter: {
    title: 'Filterklassen (ISO 16890 / alt EN779)', kap: '16',
    headers: ['Gruppe','Klasse','abgeschiedene Partikel','Anwendung'],
    rows: [
      ['Grobstaub','ISO coarse ≤80 % (G4)','Insekten, Haare, Sand, Pollen, Sporen','Grobschutz, Geräteschutz'],
      ['Feinstaub','ePM10 ≥50 % (M5)','Pollen, Zementstaub','Werkhallen, Lager, Garagen'],
      ['Feinstaub','ePM2.5 ≥65 % (F7)','Ölrauch, Russ, Tabakrauch','Vor-/Umluft-/Endfilter'],
      ['Feinstaub','ePM1 ≥50 % (F7)','–','Verkauf, Warenhäuser'],
      ['Feinstaub','ePM1 ≥80 % (F9)','–','Büros, EDV-Zentralen'],
      ['EPA','E10 / E11 / E12','Keime, Bakterien, Metalloxidrauch','Produktion, Reinräume, Pharma'],
      ['HEPA','H13 / H14','radioaktive Schwebstoffe, Mikroorganismen','Pharma, Spital, Lecktest'],
      ['ULPA','U15 / U16 / U17','Schwebstaub','höchste Reinräume'],
    ],
  },

  schall_lsv: {
    title: 'Empfindlichkeitsstufen Aussenlärm (LSV)', kap: '20.7',
    headers: ['ES','Beschreibung','Beispiele','Planungswert','Immissionsgrenzwert','Alarmwert'],
    rows: [
      ['I','Erholungszonen','Kurgebiet, Spital','T 50 / N 40 dB(A)','T 55 / N 45','T 65 / N 60'],
      ['II','Wohnzonen','Wohnquartier','T 55 / N 45 dB(A)','T 60 / N 50','T 70 / N 65'],
      ['III','Mischzonen','Wohn+Gewerbe, Stadt','T 60 / N 50 dB(A)','T 65 / N 55','T 70 / N 65'],
      ['IV','Industriezonen','Industriegebiet','T 65 / N 55 dB(A)','T 70 / N 60','T 75 / N 70'],
    ],
  },

  schall_addition: {
    title: 'Schallpegeladdition (einfach)', kap: '20.5',
    headers: ['Pegeldifferenz [dB]','0–1','2–3','4–9','ab 10'],
    rows: [['Zuschlag [dB]','+3','+2','+1','+0']],
  },

  oktav_bewertung: {
    title: 'A-Bewertung Oktavband (dB(A))', kap: '20.5',
    headers: ['63 Hz','125','250','500','1000','2000','4000','8000'],
    rows: [['−26.2','−16.1','−8.6','−3.2','0','+1.2','+1.0','−1.1']],
  },

  cp_fest: {
    title: 'spez. Wärmekapazität – Feststoffe (20 °C) [kJ/(kg·K)]', kap: '28',
    headers: ['Stoff','c','Stoff','c','Stoff','c'],
    rows: [
      ['Baustahl','0.482','Messing','0.385','Kalksandstein','0.936'],
      ['Guss','0.536','Zink','0.385','Glas','0.755'],
      ['Kupfer','0.389','Beton','1.000','Holz','2.30–3.14'],
      ['Aluminium','0.869','Backstein','0.840','Eis','2.050'],
    ],
  },

  cp_gas: {
    title: 'spez. Wärmekapazität – Gase (0 °C, 1013 hPa) [kJ/(kg·K)]', kap: '28',
    headers: ['Gas','cp','cv'],
    rows: [
      ['Luft','1.006','0.72'],
      ['Sauerstoff O₂','0.91','0.65'],
      ['Stickstoff N₂','1.04','0.74'],
      ['Kohlendioxid CO₂','0.82','0.63'],
      ['Wasserdampf H₂O','1.93','1.47'],
    ],
  },

  lambda: {
    title: 'Wärmeleitzahl λ [W/(m·K)]', kap: '28.3',
    headers: ['Metall','λ','Dämmstoff','λ'],
    rows: [
      ['Aluminium','229','Steinwolle','0.034–0.048'],
      ['Kupfer','394','Glaswolle','0.031–0.048'],
      ['Stahl','37–52','Polystyrol EPS','0.032–0.042'],
      ['Chrom-Nickel-Stahl','10–15','Polystyrol XPS','0.028–0.036'],
      ['–','–','Polyurethan PIR','0.026–0.038'],
    ],
  },

  rauigkeit: {
    title: 'Absolute Rauigkeit k (Auswahl) [mm]', kap: '24.2',
    headers: ['Werkstoff / Zustand','k [mm]'],
    rows: [
      ['Kunststoff / Glas (technisch glatt)','0.001–0.0015'],
      ['Neue Stahlrohre, sauber verzinkt','0.07–0.10'],
      ['Handelsüblich verzinkt','0.10–0.16'],
      ['Gebrauchte Stahlrohre, leicht angerostet','≈ 0.15'],
      ['Neue Betonrohre, geglättet','0.3–0.8'],
      ['Backsteinkanäle, gut gefugt','1.2–2.5'],
    ],
  },

  widerstandsbeiwerte: {
    title: 'Widerstandsbeiwerte ζ (Auswahl)', kap: '24.6',
    headers: ['Bauteil','Parameter','ζ'],
    rows: [
      ['Bogen 90° glatt','r/d = 0.5','1.0'],
      ['Bogen 90° glatt','r/d = 1.0','0.35'],
      ['Bogen 90° glatt','r/d = 2.0','0.20'],
      ['Knie','β = 90°','1.3'],
      ['Knie','β = 60°','0.8'],
      ['Knie','β = 45°','0.4'],
      ['Ausströmung','–','1.0'],
      ['Erweiterung plötzlich','Borda-Carnot','(1 − A₁/A₂)²'],
    ],
  },

  sia_phasen: {
    title: 'SIA-Phasen (112)', kap: '30',
    headers: ['Nr.','Phase','Teilphasen'],
    rows: [
      ['1','Strategische Planung','11 Bedürfnis, Lösungsstrategien'],
      ['2','Vorstudien','21 Projektdefinition, 22 Machbarkeit/Auswahl'],
      ['3','Projektierung','31 Vorprojekt, 32 Bauprojekt, 33 Bewilligung'],
      ['4','Ausschreibung','41 Ausschreibung, Offertvergleich, Vergabe'],
      ['5','Realisierung','51 Ausführungsprojekt, 52 Ausführung, 53 Inbetriebnahme'],
      ['6','Bewirtschaftung','61 Betrieb, 62 Erhaltung'],
    ],
  },

  material_kanal: {
    title: 'Material für Lüftungsleitungen', kap: '32.1',
    headers: ['Kürzel','Material','Anwendung'],
    rows: [
      ['Fe. Galv.','galv. verzinktes Stahlblech','Standard'],
      ['V2A','Chromnickelstahl','Aussen, Lebensmittel'],
      ['V4A','Chromnickelmolybdänstahl','Aussen, Chemieabluft'],
      ['Al','Aluminium','Aussenbereich'],
      ['Cu','Kupfer','Dachbereich (Ästhetik)'],
      ['PPS','Polyphenylsulfid','erdverlegt, aggressive Abluft'],
      ['PE','Polyethylen','Einlegeschlauch'],
    ],
  },
};

/* ============================================================================
   FIXED-Variablen-Helfer: erzeugt Input-Objekt aus CONST (nicht änderbar)
   ========================================================================== */
function fix(key) {
  const c = CONST[key];
  return { key, sym: c.sym, label: c.label, unit: c.unit, value: c.val, fixed: true };
}

window.AIR_COLORS = AIR_COLORS;
window.CONST = CONST;
window.TABLES = TABLES;
window.fix = fix;
