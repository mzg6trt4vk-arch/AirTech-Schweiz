/* ============================================================================
   AirTech Schweiz – QUIZ-Pool (nur Inhalte aus dem Theorie-Masterbereich)
   kind:'mc' (Multiple Choice) | 'input' (Zahleneingabe)
   mc: {options:[], answer:index}  ·  input: {answer:number, unit, tol(%)}
   chap = Kapitel-id (für Filter/Abzeichen)
   ========================================================================== */
const QUIZ = [
  // Grundlagen
  {id:'q1', chap:'einheiten', kind:'mc', q:'Wie viele Pascal sind 1 bar?', options:['1 000 Pa','10 000 Pa','100 000 Pa','1 000 000 Pa'], answer:2, explain:'1 bar = 100 000 Pa = 1000 hPa.'},
  {id:'q2', chap:'einheiten', kind:'mc', q:'Welche Einheitengleichung ist korrekt?', options:['N = kg·m/s²','W = N·s','Pa = N·m','J = W/s'], answer:0, explain:'Kraft N = kg·m/s². Weiter: J = N·m = W·s, W = J/s, Pa = N/m².'},
  {id:'q3', chap:'mathematik', kind:'input', q:'Volumenstrom bei A = 0.2 m² und w = 4 m/s? (V̇ = A·w)', answer:0.8, unit:'m³/s', tol:1},
  {id:'q4', chap:'gasgesetz', kind:'mc', q:'Wie rechnet man Celsius in Kelvin um?', options:['K = °C − 273.15','K = °C + 273.15','K = °C · 1.8','K = °C / 273'], answer:1, explain:'T = ϑ + 273.15.'},
  {id:'q5', chap:'waermelehre', kind:'mc', q:'Welcher fixe Wärmeübergangskoeffizient gilt innen (h_i)?', options:['8 W/(m²·K)','25 W/(m²·K)','0 W/(m²·K)','100 W/(m²·K)'], answer:1, explain:'innen h_i = 25, aussen h_e = 8, ruhend = 0 W/(m²·K).'},
  {id:'q6', chap:'waermelehre', kind:'input', q:'U-Wert einer Dämmung mit λ = 0.035 W/(m·K) und d = 0.1 m? (U = λ/d)', answer:0.35, unit:'W/(m²·K)', tol:2},

  // Systeme
  {id:'q7', chap:'lueftungsarten', kind:'mc', q:'Welche Lüftungsart ist turbulent mit hoher Induktion?', options:['Quelllüftung','Verdrängungslüftung','Mischlüftung','Schichtlüftung'], answer:2, explain:'Mischlüftung (Walze/Strahl/Drall) ist turbulent, hohe Induktion, Wurfweite max. 75 % der Raumtiefe.'},
  {id:'q8', chap:'lueftungsarten', kind:'mc', q:'Welche Lüftungsart eignet sich für Reinräume?', options:['Mischlüftung','Verdrängungslüftung','Drall','Strahl'], answer:1, explain:'Verdrängungslüftung (laminare Kolbenströmung) garantiert schadstofffreie Luft.'},
  {id:'q9', chap:'auslaesse', kind:'mc', q:'Welcher Auslass ermöglicht Heizen UND Kühlen bei kleiner Temperaturdifferenz ohne Umstellung?', options:['Weitwurfdüse','Tellerventil','Dralldurchlass','Quellluftdurchlass'], answer:2, explain:'Der Dralldurchlass erlaubt den Wechsel Heizen↔Kühlen ohne Umstellung.'},
  {id:'q10', chap:'luftmengenbedarf', kind:'input', q:'Luftmenge nach Last: Q_H = 5 kW, Δϑ = 8 K (ρ = 1.12, c = 1.006). V̇ in m³/h?', answer:1998, unit:'m³/h', tol:3},
  {id:'q11', chap:'luftmengenbedarf', kind:'mc', q:'Welcher Luftwechsel gilt bei Anforderung Temperatur & Feuchte?', options:['1-fach','3-fach','5-fach','10-fach'], answer:1, explain:'3-facher Luftwechsel. ATEX ohne Pers. 5-fach, mit Pers. 10-fach.'},

  // Komponenten
  {id:'q12', chap:'wrg', kind:'input', q:'WRG-Wirkungsgrad: ϑ22 = 16 °C, ϑ21 = −8 °C, ϑ11 = 22 °C. η = (ϑ22−ϑ21)/(ϑ11−ϑ21)?', answer:0.8, unit:'–', tol:3},
  {id:'q13', chap:'wrg', kind:'mc', q:'Welche WRG hat keine Einfriergrenze und überträgt aktiv Feuchte?', options:['Plattentauscher','Kreislaufverbund KVS','Kondensationsrotor','Sorptions-/Enthalpierotor'], answer:3, explain:'Der Sorptions-/Enthalpierotor (HRC3x) überträgt aktiv Feuchte und hat keine Einfriergrenze.'},
  {id:'q14', chap:'wrg', kind:'mc', q:'Welche WRG ist erste Wahl bei reiner Temperaturanforderung mit strikter Trennung der Ströme?', options:['Enthalpietauscher','Plattentauscher','Enthalpierotor','Kondensationsrotor'], answer:1, explain:'Der Plattentauscher trennt die Ströme vollständig – keine Geruchs-/Feuchteübertragung.'},
  {id:'q15', chap:'le_lk', kind:'input', q:'Lufterhitzer: V̇ = 2000 m³/h, Δϑ = 20 K (ρ = 1.12, c = 1.006). Q_LE in kW?', answer:12.5, unit:'kW', tol:3},
  {id:'q16', chap:'ventilator', kind:'mc', q:'Wie verhält sich die Leistung zur Drehzahl beim Ventilator?', options:['P ~ n¹','P ~ n²','P ~ n³','P ~ √n'], answer:2, explain:'V̇ ~ n¹, Δp ~ n², P ~ n³.'},
  {id:'q17', chap:'ventilator', kind:'mc', q:'Ab welchem externen Druck wird ein FU-Ventilator eingesetzt?', options:['> 200 Pa','> 500 Pa','> 800 Pa','> 1200 Pa'], answer:2, explain:'EC < 800 Pa, FU > 800 Pa.'},
  {id:'q18', chap:'ventilator', kind:'input', q:'Förderleistung: V̇ = 2000 m³/h, Δp = 600 Pa. P_F = V̇·Δp/3600 in W?', answer:333, unit:'W', tol:3},
  {id:'q19', chap:'filter', kind:'mc', q:'Welche Filterklasse wird für OP-Säle (Endfilter) verlangt?', options:['G4','F7','HEPA (H13/H14)','M5'], answer:2, explain:'HEPA mit Vorfilter für Spital/OP, Pharma, Reinräume.'},
  {id:'q20', chap:'wp_kaelte', kind:'input', q:'COP einer Wärmepumpe: Q_H = 10 kW, P_EL = 2.5 kW?', answer:4, unit:'–', tol:2},
  {id:'q21', chap:'wp_kaelte', kind:'mc', q:'Was beschreibt der EER?', options:['Leistungszahl der Wärmepumpe','Leistungszahl der Kältemaschine','Wirkungsgrad WRG','Ventilatorwirkungsgrad'], answer:1, explain:'EER = Q_K/P_EL = Leistungszahl Kältemaschine. COP = Wärmepumpe.'},

  // Berechnungen
  {id:'q22', chap:'stroemung', kind:'mc', q:'Ab welcher Reynoldszahl gilt die Strömung als turbulent?', options:['Re > 64','Re > 1000','Re > 2320','Re > 10000'], answer:2, explain:'Übergang laminar→turbulent bei Re ≈ 2320.'},
  {id:'q23', chap:'stroemung', kind:'input', q:'Luftgeschwindigkeit: V̇ = 2000 m³/h, A = 0.08 m². w = V̇/(A·3600) in m/s?', answer:6.94, unit:'m/s', tol:3},
  {id:'q24', chap:'stroemung', kind:'mc', q:'Woraus setzt sich der Druckverlust einer Teilstrecke zusammen?', options:['Nur Rohrreibung','Nur Einzelwiderstände','Rohrreibung (R·L) + Einzelwiderstände (Z)','Dynamischer Druck allein'], answer:2, explain:'p_v = R·L + Z, mit Z = Σζ·p_dyn.'},
  {id:'q25', chap:'stroemung', kind:'input', q:'Dynamischer Druck bei w = 5 m/s (ρ = 1.12)? p_dyn = w²·ρ/2 in Pa', answer:14, unit:'Pa', tol:3},
  {id:'q26', chap:'schall', kind:'mc', q:'Was ist abstandsunabhängig?', options:['Schalldruckpegel','Schallleistung','Schallschnelle','Wahrgenommene Lautstärke'], answer:1, explain:'Die Schallleistung ist eine Geräteeigenschaft, unabhängig vom Abstand. Der Schalldruckpegel ist abstandsabhängig.'},
  {id:'q27', chap:'schall', kind:'mc', q:'Zwei gleich laute Quellen (je 60 dB) ergeben zusammen etwa?', options:['60 dB','63 dB','66 dB','120 dB'], answer:1, explain:'Pegeldifferenz 0–1 dB → Zuschlag +3 dB → 63 dB.'},
  {id:'q28', chap:'kuehllast', kind:'input', q:'Personenabwärme: q_s = 80 W, P = 10, g_P = 1. Q_P in W?', answer:800, unit:'W', tol:1},
  {id:'q29', chap:'ventilauslegung', kind:'mc', q:'Welchen Wert sollte die Ventilautorität P idealerweise haben?', options:['≈ 0.1','≈ 0.5','≈ 0.9','= 1.0'], answer:1, explain:'P ≈ 0.5 für gute Regelbarkeit.'},
  {id:'q30', chap:'hx', kind:'mc', q:'Wie verläuft eine reine Lufterwärmung im h,x-Diagramm?', options:['Senkrecht nach oben (x konstant)','Waagrecht','Entlang der Sättigungslinie','Diagonal nach unten'], answer:0, explain:'Bei Erwärmung bleibt x konstant – senkrechte Linie nach oben.'},

  // Elektro & MSRL
  {id:'q31', chap:'elektrotechnik', kind:'mc', q:'Welche Farbe hat der Schutzleiter PE?', options:['Hellblau','Braun','Gelb-Grün','Schwarz'], answer:2, explain:'PE = Gelb-Grün, N = Hellblau, L1 = Braun.'},
  {id:'q32', chap:'elektrotechnik', kind:'input', q:'Leistung 3×400 V: U = 400 V, I = 6 A, cos φ = 0.85. P = U·I·cosφ·√3 in W?', answer:3533, unit:'W', tol:3},
  {id:'q33', chap:'elektrotechnik', kind:'mc', q:'Ab welcher Stromstärke spricht man von der Krampfschwelle (nicht mehr loslassen)?', options:['< 1 mA','< 15 mA','< 50 mA','< 80 mA'], answer:1, explain:'< 15 mA Krampfschwelle; < 50 mA Gefahr-, < 80 mA Todesschwelle.'},
  {id:'q34', chap:'msrl', kind:'mc', q:'Was kennzeichnet eine Regelung gegenüber einer Steuerung?', options:['Sie ist günstiger','Sie hat eine Rückmeldung (Ist-/Soll-Vergleich)','Sie hat keinen Aktor','Sie braucht keine Fühler'], answer:1, explain:'Regelung = geschlossener Regelkreis mit Rückmeldung; Steuerung = offener Ablauf ohne Rückmeldung.'},
  {id:'q35', chap:'msrl', kind:'mc', q:'Welcher Kennbuchstabe steht im Schaltplan für Fühler?', options:['M','B','Y','N'], answer:1, explain:'B = Fühler, M = Motor, N = Regler, Y = Stellgliedantrieb.'},

  // Normen & Praxis
  {id:'q36', chap:'sia_farben', kind:'mc', q:'Welche Farbe hat der Fortluftkanal (EHA) nach SIA 382/1?', options:['Grün','Gelb','Braun','Orange'], answer:2, explain:'EHA Fortluft = immer Braun. ETA = Gelb, ODA = Grün, RCA = Orange.'},
  {id:'q37', chap:'sia_farben', kind:'mc', q:'Welche Farbe hat der Aussenluftkanal (ODA)?', options:['Grün','Gelb','Braun','Orange'], answer:0, explain:'ODA Aussenluft = immer Grün.'},
  {id:'q38', chap:'sia_farben', kind:'mc', q:'Welche Dämmstärke bei Δϑ ≥ 15 K (SIA 382/1)?', options:['0 mm','30 mm','60 mm','100 mm'], answer:3, explain:'<5K:0 · 5–10K:30 · 10–15K:60 · ≥15K:100 mm.'},
  {id:'q39', chap:'normen', kind:'mc', q:'Welche Norm regelt die mechanische Lüftung – Grundlagen & Anforderungen?', options:['SIA 180','SIA 181','SIA 382/1','SIA 2024'], answer:2, explain:'SIA 382/1 (Stand 2025).'},
  {id:'q40', chap:'werkstoffkunde', kind:'mc', q:'Welches Material ist der Standard für Lüftungsleitungen?', options:['V4A','Aluminium','galv. verzinktes Stahlblech (Fe. Galv.)','Kupfer'], answer:2, explain:'Fe. Galv. ist Standard; V2A/V4A für erhöhte Anforderungen.'},
  {id:'q41', chap:'baustelle', kind:'mc', q:'Was macht der BSK-Federrücklaufmotor bei Stromausfall?', options:['öffnet die Klappe','schliesst die Brandschutzklappe','hält die Position','meldet Alarm'], answer:1, explain:'Bei Stromunterbruch schliesst die Brandschutzklappe automatisch.'},
  {id:'q42', chap:'waermeuebertragung', kind:'mc', q:'Welcher Wärmetauscher arbeitet effizienter?', options:['Gleichstrom','Gegenstrom','beide gleich','Querstrom immer'], answer:1, explain:'Gegenstrom erreicht eine höhere, gleichmässigere Temperaturannäherung.'},

  // Ergänzung – neue Detailthemen (GrD-1:1)
  {id:'q43', chap:'befeuchter', kind:'input', q:'Dampf-Massenstrom: V̇ = 2000 m³/h, Δx = 4 g/kg (ρ = 1.12). ṁ = V̇·ρ·Δx/1000 in kg/h?', answer:8.96, unit:'kg/h', tol:3},
  {id:'q44', chap:'befeuchter', kind:'mc', q:'Worüber wird die Verdampferleistung berechnet?', options:['Q_D = ṁ_D · L_D / 3600','Q = m · c · Δϑ','Q = A · U · Δϑ','Q = V̇ · Δp'], answer:0, explain:'Verdampferleistung Q_D = ṁ_D · L_D / 3600 mit der Verdampfungsenergie L_D.'},
  {id:'q45', chap:'hx', kind:'mc', q:'Welche Formel gilt für den Sättigungsdampfdruck bei ϑ > 0 °C?', options:['p_S = 288.68·(1.098+ϑ/100)^8.02','p_S = 4.689·(1.486+ϑ/100)^12.3','p_S = ρ·g·h','p_S = φ/100·p_D'], answer:0, explain:'>0 °C: Exponent 8.02; ≤0 °C: 4.689·(…)^12.3.'},
  {id:'q46', chap:'hx', kind:'input', q:'Relative Feuchte: p_D = 1000 Pa, p_S = 2339 Pa. φ = p_D/p_S·100 in %?', answer:42.8, unit:'%', tol:3},
  {id:'q47', chap:'wp_kaelte', kind:'mc', q:'Über welche Grösse rechnet man die Leistung eines Sorptionsrotors?', options:['über Δϑ','über Δh','über Δp','über Δx'], answer:1, explain:'Regeneratoren/Rotoren: Leistung über Δh. Plattentauscher/KVS: über Δϑ.'},
  {id:'q48', chap:'kuehllast', kind:'input', q:'Interne Kühllast: Q_P=800, Q_B=500, Q_G=480, Q_IW=200 W. Q_Int in W?', answer:1980, unit:'W', tol:1},
  {id:'q49', chap:'elektrotechnik', kind:'input', q:'Parallelschaltung: R1 = R2 = 100 Ω. R_Ges in Ω?', answer:50, unit:'Ω', tol:2},
  {id:'q50', chap:'elektrotechnik', kind:'mc', q:'Wie viel Strom darf ein 2.5 mm² Kupferdraht maximal führen?', options:['10 A','16 A','20 A','25 A'], answer:1, explain:'1.5→10 A, 2.5→16 A, 4.0→20 A, 6.0→25 A.'},
  {id:'q51', chap:'ventilator', kind:'input', q:'Drehzahl von 1400 auf 1700 U/min. Neue Leistung in % (P~n³)?', answer:179, unit:'%', tol:3},
  {id:'q52', chap:'stroemung', kind:'input', q:'Hydr. Durchmesser Rechteck b=0.4 m, h=0.2 m. d_hy = 2bh/(b+h) in m?', answer:0.267, unit:'m', tol:3},
  {id:'q53', chap:'ventilauslegung', kind:'input', q:'Kvs: V̇=2 m³/h, Δp100=0.25 bar. Kvs = V̇/√Δp in m³/h?', answer:4, unit:'m³/h', tol:3},
  {id:'q54', chap:'siphon', kind:'mc', q:'Wonach richtet sich die minimale Siphonhöhe?', options:['nach dem Volumenstrom','nach der statischen Druckdifferenz','nach der Kanalbreite','nach der Temperatur'], answer:1, explain:'h = Δp_St/(ρ·g) – die Sperrhöhe muss die statische Druckdifferenz überwinden.'},
  {id:'q55', chap:'lueftungsarten', kind:'mc', q:'Wie gross ist die max. Wurfweite bei Mischlüftung?', options:['25 % der Raumtiefe','50 %','75 %','100 %'], answer:2, explain:'Wurfweite max. 75 % der Raumtiefe.'},
  {id:'q56', chap:'waermelehre', kind:'input', q:'Latente Energie: 10 kg Wasser verdampfen, L_D = 2257 kJ/kg. Q = m·L in kJ?', answer:22570, unit:'kJ', tol:1},
];
window.QUIZ = QUIZ;
