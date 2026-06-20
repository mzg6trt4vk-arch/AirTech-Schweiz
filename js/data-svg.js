/* ============================================================================
   AirTech Schweiz – SVG-Illustrationen mit Legenden
   Farben nach SIA 382/1 (AIR_COLORS). currentColor folgt dem Theme.
   ========================================================================== */
const SVG = {

/* Lüftungsanlage / RLT mit allen Luftarten (SIA 382/1) */
rlt_anlage: `
<svg viewBox="0 0 760 320" role="img" aria-label="Schema Lüftungsanlage mit Wärmerückgewinnung" class="w-full h-auto">
  <defs><marker id="ar" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="currentColor"/></marker></defs>
  <rect x="220" y="60" width="320" height="200" rx="8" fill="none" stroke="currentColor" stroke-width="2" opacity="0.4"/>
  <text x="380" y="50" text-anchor="middle" font-size="13" fill="currentColor" opacity="0.7">Luftaufbereitungsgerät (Monobloc)</text>
  <!-- WRG -->
  <rect x="300" y="80" width="40" height="160" fill="#0891b2" opacity="0.25" stroke="#0891b2"/>
  <text x="320" y="165" text-anchor="middle" font-size="11" fill="currentColor" transform="rotate(-90 320 165)">WRG</text>
  <!-- Filter / Erhitzer / Kühler / Ventilator Zuluft -->
  <rect x="360" y="80" width="22" height="70" fill="currentColor" opacity="0.15" stroke="currentColor"/><text x="371" y="120" text-anchor="middle" font-size="10" fill="currentColor" transform="rotate(-90 371 120)">Filter</text>
  <rect x="392" y="80" width="22" height="70" fill="#dc2626" opacity="0.2" stroke="#dc2626"/><text x="403" y="120" text-anchor="middle" font-size="10" fill="currentColor" transform="rotate(-90 403 120)">LE</text>
  <rect x="424" y="80" width="22" height="70" fill="#0891b2" opacity="0.2" stroke="#0891b2"/><text x="435" y="120" text-anchor="middle" font-size="10" fill="currentColor" transform="rotate(-90 435 120)">LK</text>
  <circle cx="500" cy="115" r="22" fill="none" stroke="currentColor" stroke-width="2"/><path d="M500,115 L512,108 M500,115 L512,122 M500,115 L488,115" stroke="currentColor" stroke-width="2"/>
  <!-- Ventilator Abluft -->
  <circle cx="380" cy="205" r="20" fill="none" stroke="currentColor" stroke-width="2"/><path d="M380,205 L392,199 M380,205 L392,211 M380,205 L368,205" stroke="currentColor" stroke-width="2"/>
  <!-- ODA in -->
  <line x1="60" y1="115" x2="300" y2="115" stroke="#16a34a" stroke-width="9" marker-end="url(#ar)"/>
  <text x="70" y="105" font-size="12" fill="#16a34a" font-weight="700">ODA Aussenluft</text>
  <!-- SUP out -->
  <line x1="540" y1="115" x2="710" y2="115" stroke="#eab308" stroke-width="9" marker-end="url(#ar)"/>
  <text x="700" y="105" font-size="12" fill="#ca8a04" font-weight="700" text-anchor="end">SUP Zuluft</text>
  <!-- ETA in (from room) -->
  <line x1="710" y1="205" x2="420" y2="205" stroke="#a16207" stroke-width="9" marker-end="url(#ar)"/>
  <text x="700" y="230" font-size="12" fill="#a16207" font-weight="700" text-anchor="end">ETA Abluft</text>
  <!-- EHA out -->
  <line x1="300" y1="205" x2="60" y2="205" stroke="#78350f" stroke-width="9" marker-end="url(#ar)"/>
  <text x="70" y="230" font-size="12" fill="#78350f" font-weight="700">EHA Fortluft</text>
</svg>`,
rlt_anlage_legend: 'ODA Aussenluft (grün) → WRG → Filter → Lufterhitzer (LE) → Luftkühler (LK) → Ventilator → SUP Zuluft (gelb). Raumabluft ETA (braun-gelb) gibt Wärme in der WRG ab und wird als EHA Fortluft (braun) ausgestossen.',

/* Lüftungsarten */
lueftungsarten: `
<svg viewBox="0 0 760 230" role="img" aria-label="Lüftungsarten" class="w-full h-auto">
  <g>
    <rect x="20" y="30" width="220" height="170" rx="6" fill="none" stroke="currentColor" opacity="0.4"/>
    <text x="130" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Mischlüftung</text>
    <path d="M40,55 Q130,40 200,70 Q150,110 60,95 Q40,75 40,55" fill="#0891b2" opacity="0.25"/>
    <path d="M40,55 C90,80 150,50 200,70" stroke="#0891b2" fill="none" stroke-width="2"/>
    <path d="M60,95 C110,120 160,100 200,120" stroke="#0891b2" fill="none" stroke-width="2"/>
    <text x="130" y="185" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.7">turbulent · hohe Induktion</text>
  </g>
  <g>
    <rect x="270" y="30" width="220" height="170" rx="6" fill="none" stroke="currentColor" opacity="0.4"/>
    <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Quelllüftung</text>
    <circle cx="320" cy="175" r="14" fill="#16a34a" opacity="0.3" stroke="#16a34a"/>
    <path d="M320,160 V60 M310,75 L320,60 L330,75" stroke="#16a34a" stroke-width="2" fill="none"/>
    <path d="M360,175 q0,-60 30,-90 M440,175 q0,-50 -20,-80" stroke="#16a34a" stroke-width="1.5" fill="none" opacity="0.6"/>
    <text x="380" y="190" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.7">laminar · Konvektion · mit Kühlung</text>
  </g>
  <g>
    <rect x="520" y="30" width="220" height="170" rx="6" fill="none" stroke="currentColor" opacity="0.4"/>
    <text x="630" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Verdrängungslüftung</text>
    <rect x="540" y="50" width="180" height="14" fill="#16a34a" opacity="0.3"/>
    <path d="M560,70 V160 M590,70 V160 M620,70 V160 M650,70 V160 M680,70 V160" stroke="#16a34a" stroke-width="2"/>
    <text x="630" y="185" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.7">laminar · Kolbenströmung · Reinräume</text>
  </g>
</svg>`,
lueftungsarten_legend: 'Mischlüftung: turbulent, hohe Ausblasgeschwindigkeit/Induktion, Wurfweite max. 75 % der Raumtiefe (Walze/Strahl/Drall). Quelllüftung: laminar, niedrige Induktion, mit Kühlung. Verdrängungslüftung: laminar, Kolbenströmung, für Reinräume.',

/* Strömungsarten laminar/turbulent */
stroemung: `
<svg viewBox="0 0 760 200" role="img" aria-label="Laminare und turbulente Strömung" class="w-full h-auto">
  <defs><marker id="ar2" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto"><path d="M0,0 L5,3 L0,6 Z" fill="#0891b2"/></marker></defs>
  <text x="190" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Laminar (Re &lt; 2320)</text>
  <rect x="40" y="40" width="300" height="60" fill="none" stroke="currentColor" opacity="0.4"/>
  <line x1="50" y1="55" x2="330" y2="55" stroke="#0891b2" stroke-width="2" marker-end="url(#ar2)"/>
  <line x1="50" y1="70" x2="330" y2="70" stroke="#0891b2" stroke-width="2" marker-end="url(#ar2)"/>
  <line x1="50" y1="85" x2="330" y2="85" stroke="#0891b2" stroke-width="2" marker-end="url(#ar2)"/>
  <text x="570" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Turbulent (Re &gt; 2320)</text>
  <rect x="420" y="40" width="300" height="60" fill="none" stroke="currentColor" opacity="0.4"/>
  <path d="M430,70 q20,-18 40,0 t40,0 t40,0 t40,0 t40,0 t40,0" stroke="#0891b2" fill="none" stroke-width="2" marker-end="url(#ar2)"/>
  <path d="M430,55 q15,12 30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0" stroke="#0891b2" fill="none" stroke-width="1.5" opacity="0.6"/>
  <path d="M430,85 q25,-10 50,0 t50,0 t50,0 t50,0 t50,0" stroke="#0891b2" fill="none" stroke-width="1.5" opacity="0.6"/>
  <text x="380" y="150" text-anchor="middle" font-size="12" fill="currentColor" opacity="0.75">Re = d·w / ν   —   Übergang bei Re ≈ 2320</text>
</svg>`,
stroemung_legend: 'Laminare Strömung: geordnete, parallele Schichten (Re < 2320). Turbulente Strömung: verwirbelt, durchmischt (Re > 2320). Die Reynoldszahl Re = d·w/ν entscheidet über die Strömungsart und damit über die Berechnung der Rohrreibungszahl λ.',

/* Bernoulli / Drücke */
bernoulli: `
<svg viewBox="0 0 760 220" role="img" aria-label="Druckgleichung Bernoulli" class="w-full h-auto">
  <path d="M60,60 L380,60 L520,110 L520,150 L380,120 L60,120 Z" fill="#0891b2" opacity="0.12" stroke="currentColor" opacity="0.5"/>
  <defs><marker id="ar3" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker></defs>
  <line x1="120" y1="90" x2="200" y2="90" stroke="#dc2626" stroke-width="3" marker-end="url(#ar3)"/>
  <text x="160" y="80" text-anchor="middle" font-size="11" fill="#dc2626">w₁</text>
  <line x1="430" y1="100" x2="500" y2="115" stroke="#dc2626" stroke-width="3" marker-end="url(#ar3)"/>
  <text x="470" y="95" text-anchor="middle" font-size="11" fill="#dc2626">w₂ (höher)</text>
  <text x="380" y="190" text-anchor="middle" font-size="13" fill="currentColor">p_ges = p_st + p_geo + p_dyn + p_v = konstant</text>
  <text x="380" y="210" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.7">Verengung → w steigt, p_dyn steigt, p_st sinkt</text>
</svg>`,
bernoulli_legend: 'Druckgleichung (Bernoulli): Der Gesamtdruck p_ges = statischer Druck + geodätischer Druck (ρ·g·h) + dynamischer Druck (w²·ρ/2) + Druckverlust bleibt konstant. Bei einer Verengung steigt die Geschwindigkeit w und damit der dynamische Druck, während der statische Druck sinkt.',

/* Wärmeübertrager Gleich-/Gegenstrom */
waermetauscher: `
<svg viewBox="0 0 760 220" role="img" aria-label="Gleichstrom und Gegenstrom Wärmetauscher" class="w-full h-auto">
  <defs>
   <marker id="arR" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
   <marker id="arB" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0891b2"/></marker>
  </defs>
  <text x="190" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Gleichstrom</text>
  <rect x="40" y="40" width="300" height="60" fill="none" stroke="currentColor" opacity="0.4"/>
  <line x1="50" y1="60" x2="330" y2="60" stroke="#dc2626" stroke-width="3" marker-end="url(#arR)"/>
  <line x1="50" y1="80" x2="330" y2="80" stroke="#0891b2" stroke-width="3" marker-end="url(#arB)"/>
  <text x="570" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Gegenstrom (effizienter)</text>
  <rect x="420" y="40" width="300" height="60" fill="none" stroke="currentColor" opacity="0.4"/>
  <line x1="430" y1="60" x2="710" y2="60" stroke="#dc2626" stroke-width="3" marker-end="url(#arR)"/>
  <line x1="710" y1="80" x2="430" y2="80" stroke="#0891b2" stroke-width="3" marker-end="url(#arB)"/>
  <text x="380" y="150" text-anchor="middle" font-size="12" fill="currentColor" opacity="0.8">Q̇ = A · U · Δϑ_M</text>
  <text x="380" y="172" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.65">Δϑ_M = (Δϑ_gr − Δϑ_kl) / ln(Δϑ_gr/Δϑ_kl)</text>
</svg>`,
waermetauscher_legend: 'Gleichstrom: beide Medien fliessen in dieselbe Richtung. Gegenstrom: gegenläufig – erreicht eine höhere und gleichmässigere Temperaturannäherung und damit bessere Wirkungsgrade. Berechnung über die mittlere logarithmische Temperaturdifferenz Δϑ_M.',

/* Regelkreis (MSRL) */
regelkreis: `
<svg viewBox="0 0 760 200" role="img" aria-label="Regelkreis" class="w-full h-auto">
  <defs><marker id="arK" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="currentColor"/></marker></defs>
  <rect x="60" y="80" width="100" height="44" rx="6" fill="#0891b2" opacity="0.2" stroke="#0891b2"/><text x="110" y="106" text-anchor="middle" font-size="12" fill="currentColor">Regler (N)</text>
  <rect x="240" y="80" width="100" height="44" rx="6" fill="currentColor" opacity="0.12" stroke="currentColor"/><text x="290" y="106" text-anchor="middle" font-size="12" fill="currentColor">Aktor (Y)</text>
  <rect x="420" y="80" width="110" height="44" rx="6" fill="currentColor" opacity="0.12" stroke="currentColor"/><text x="475" y="106" text-anchor="middle" font-size="12" fill="currentColor">Strecke/Raum</text>
  <rect x="610" y="80" width="90" height="44" rx="6" fill="#16a34a" opacity="0.2" stroke="#16a34a"/><text x="655" y="106" text-anchor="middle" font-size="12" fill="currentColor">Fühler (B)</text>
  <line x1="160" y1="102" x2="240" y2="102" stroke="currentColor" stroke-width="2" marker-end="url(#arK)"/>
  <line x1="340" y1="102" x2="420" y2="102" stroke="currentColor" stroke-width="2" marker-end="url(#arK)"/>
  <line x1="530" y1="102" x2="610" y2="102" stroke="currentColor" stroke-width="2" marker-end="url(#arK)"/>
  <path d="M655,124 V160 H110 V124" stroke="currentColor" stroke-width="2" fill="none" stroke-dasharray="5 4" marker-end="url(#arK)"/>
  <text x="380" y="178" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.7">Rückmeldung Ist-Wert (geschlossener Regelkreis)</text>
  <text x="40" y="60" font-size="11" fill="currentColor" opacity="0.7">Soll-Wert</text>
  <line x1="40" y1="66" x2="100" y2="80" stroke="currentColor" stroke-width="2" marker-end="url(#arK)"/>
</svg>`,
regelkreis_legend: 'Regelung (geschlossener Regelkreis): Der Regler (N) vergleicht Soll- und Ist-Wert, steuert den Aktor (Y, z.B. Ventil), der auf die Strecke (Raum) wirkt. Der Fühler (B) misst den Ist-Wert und meldet ihn zurück. Im Gegensatz dazu hat die Steuerung keine Rückmeldung (offener Ablauf).',

/* h,x-Diagramm Zustandsänderungen (vereinfacht) */
hx: `
<svg viewBox="0 0 760 300" role="img" aria-label="h,x-Diagramm vereinfacht" class="w-full h-auto">
  <line x1="80" y1="40" x2="80" y2="250" stroke="currentColor" stroke-width="1.5"/>
  <line x1="80" y1="250" x2="700" y2="250" stroke="currentColor" stroke-width="1.5"/>
  <text x="60" y="40" font-size="11" fill="currentColor">ϑ [°C]</text>
  <text x="700" y="270" font-size="11" fill="currentColor" text-anchor="end">x [g/kg]</text>
  <path d="M80,230 Q300,225 500,150 Q620,95 690,55" stroke="#0891b2" fill="none" stroke-width="2"/>
  <text x="540" y="120" font-size="11" fill="#0891b2">φ = 100 % (Sättigung)</text>
  <!-- Erwärmung: senkrecht hoch (x konstant) -->
  <line x1="250" y1="200" x2="250" y2="120" stroke="#dc2626" stroke-width="3" marker-end="url(#arHr)"/>
  <text x="260" y="150" font-size="11" fill="#dc2626">Erwärmung (x konst.)</text>
  <!-- Kühlung trocken -->
  <line x1="420" y1="120" x2="420" y2="185" stroke="#0891b2" stroke-width="3" marker-end="url(#arHb)"/>
  <text x="430" y="160" font-size="11" fill="#0891b2">Kühlung</text>
  <!-- Dampfbefeuchtung: waagrecht (ϑ ~ konst) -->
  <line x1="250" y1="120" x2="360" y2="120" stroke="#16a34a" stroke-width="3" marker-end="url(#arHg)"/>
  <text x="250" y="110" font-size="11" fill="#16a34a">Dampfbefeuchtung (h↑, x↑)</text>
  <defs>
   <marker id="arHr" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
   <marker id="arHb" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0891b2"/></marker>
   <marker id="arHg" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#16a34a"/></marker>
  </defs>
</svg>`,
hx_legend: 'Vereinfachtes h,x-Diagramm (Mollier). Erwärmung verläuft senkrecht nach oben (x = absolute Feuchte bleibt konstant). Trockene Kühlung verläuft senkrecht nach unten bis zur Sättigungslinie φ = 100 %. Dampfbefeuchtung erhöht x bei nahezu konstanter Temperatur. Die gekrümmte Linie ist die Sättigungslinie.',
};
window.SVG = SVG;
