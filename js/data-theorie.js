/* ============================================================================
   AirTech Schweiz – MASTERBEREICH: Theorie (einzige Inhaltsquelle) · GrD 1:1
   Bindet alle Formeln (data-formulas + data-ext), Tabellen und GrD-Abbildungen ein.
   Blocktypen: h | p | list | olist | callout | formula | table | svg | img | gallery | kv | cards
   ========================================================================== */
const A = 'assets/'; // Abbildungs-Pfad

const THEORIE = [
{
  id:'grundlagen', title:'Teil A · Grundlagen', subtitle:'Einheiten, Mathematik, Physik, Wärmelehre, Gase',
  chapters:[

  { id:'einheiten', nr:'4', title:'Einheiten & Formelzeichen', blocks:[
    {t:'p', html:'Die <b>Einheitengleichung</b> begleitet jede Formel: sie zeigt, dass die eingesetzten Einheiten zur gesuchten Einheit führen. Wer Einheiten beherrscht, erkennt Rechenfehler sofort.'},
    {t:'callout', kind:'info', title:'Wichtige Einheitengleichungen', html:'N = kg·m/s² &nbsp;·&nbsp; J = N·m = W·s &nbsp;·&nbsp; W = J/s &nbsp;·&nbsp; Pa = N/m² &nbsp;·&nbsp; Hz = 1/s<br>1 bar = 100 000 Pa &nbsp;·&nbsp; 1 mbar = 1 hPa = 100 Pa &nbsp;·&nbsp; 1 kWh = 3.6·10⁶ J'},
    {t:'table', key:'einheiten_grund'},
    {t:'table', key:'vorsaetze'},
    {t:'h', text:'Formelzeichen'},
    {t:'table', key:'formelzeichen'},
  ]},

  { id:'mathematik', nr:'5', title:'Mathematik & Physik', blocks:[
    {t:'h', text:'Geometrie'},
    {t:'formula', id:'trapez'},{t:'formula', id:'kegel'},{t:'formula', id:'kugel'},{t:'formula', id:'pythagoras'},
    {t:'h', text:'Physikalische Grundformeln'},
    {t:'formula', id:'masse_volumen'},{t:'formula', id:'massenstrom'},{t:'formula', id:'volumenstrom'},{t:'formula', id:'spez_volumen'},
    {t:'formula', id:'kraft_masse'},{t:'formula', id:'kraft_druck'},{t:'formula', id:'pressdruck'},
    {t:'formula', id:'arbeit'},{t:'formula', id:'leistung_mech'},{t:'formula', id:'geschwindigkeit'},
    {t:'formula', id:'drehmoment'},{t:'formula', id:'hebel'},
  ]},

  { id:'waermelehre', nr:'28', title:'Wärmelehre', blocks:[
    {t:'p', html:'Die Temperatur ist das Mass für die thermische Bewegung der Atome und Moleküle eines Körpers.'},
    {t:'kv', title:'Temperaturumrechnung', rows:[['Celsius → Kelvin','T = ϑ + 273.15'],['Kelvin → Celsius','ϑ = T − 273.15'],['Fahrenheit → °C','(T_F − 32)·5/9'],['Tripelpunkt Wasser','6.1 hPa bei 0.01 °C']]},
    {t:'formula', id:'celsius_kelvin'},{t:'formula', id:'waermemenge'},{t:'formula', id:'waermeleistung'},
    {t:'h', text:'U-Wert & Temperaturverlauf'},
    {t:'formula', id:'uwert'},{t:'formula', id:'uwert_ges'},{t:'formula', id:'temperaturverlauf'},
    {t:'img', src:A+'waermeuebergang_h.webp', title:'Wärmeübergangskoeffizienten h', kap:'28.2', legend:'Innen h<sub>i</sub> = 25, aussen h<sub>e</sub> = 8, ruhende Luftschicht = 0 W/(m²·K). Diese Werte sind in den Rechnern fix.'},
    {t:'table', key:'cp_fest'},{t:'table', key:'cp_gas'},{t:'table', key:'lambda'},
    {t:'h', text:'Aggregatzustände'},
    {t:'img', src:A+'aggregatzustaende.webp', title:'Aggregatzustände & Übergänge', kap:'28.7', legend:'Beim Phasenübergang wird latente Energie ohne Temperaturänderung umgesetzt: Q = m·L_S (Schmelzen) bzw. Q = m·L_D (Verdampfen).'},
    {t:'img', src:A+'temp_energie_diagramm.webp', title:'Temperatur-Energie-Diagramm', kap:'28.7', legend:'Sensible Energie (Q = m·c·Δϑ) ändert die Temperatur, latente Energie (Q = m·L) den Aggregatzustand bei konstanter Temperatur.'},
    {t:'formula', id:'latente_energie'},
    {t:'table', key:'schmelz_verdampfung'},
    {t:'h', text:'Wärmeabgabe des Menschen'},
    {t:'img', src:A+'waermeabgabe_mensch.webp', title:'Wärmeabgabe Mensch (sitzend, normal bekleidet)', kap:'28.6', legend:'Die Wärmeabgabe sinkt mit steigender Raumtemperatur (Aufteilung sensibel/latent). Richtwert sitzende Tätigkeit ≈ 100–120 W.'},
    {t:'h', text:'Wärmewirkung – Ausdehnung'},
    {t:'formula', id:'laengenausdehnung'},
    {t:'table', key:'laengenausdehnung'},
  ]},

  { id:'gasgesetz', nr:'29', title:'Gasgesetz', blocks:[
    {t:'p', html:'Das allgemeine Gasgesetz verknüpft Druck, Volumen und Temperatur eines Gases.'},
    {t:'formula', id:'gasgesetz'},{t:'formula', id:'gasgesetz_spez_m'},{t:'formula', id:'dichte_gas'},
    {t:'table', key:'gaskonstanten'},
  ]},
  ]
},

{
  id:'systeme', title:'Teil B · Lüftungssysteme', subtitle:'Lüftungsarten, Auslässe, Geräte, Luftmengen',
  chapters:[

  { id:'lueftungsarten', nr:'6', title:'Lüftungsarten', blocks:[
    {t:'svg', key:'lueftungsarten'},
    {t:'cards', items:[
      {title:'Mischlüftung', html:'Walze / Strahl / Drall · <b>turbulent</b> · hohe Ausblasgeschwindigkeit · hohe Induktion · Wurfweite max. 75 % der Raumtiefe.'},
      {title:'Quelllüftung', html:'Konvektionsströmung · <b>laminar</b> · niedrige Ausblasgeschwindigkeit · niedrige Induktion (Verdrängung) · mit Kühlung.'},
      {title:'Verdrängungslüftung', html:'Kolbenströmung · <b>laminar</b> · niedrige Geschwindigkeit/Induktion · garantiert schadstofffreie Luft · für Reinräume.'},
    ]},
    {t:'img', src:A+'spez_volumen_dichte.webp', title:'Spezifisches Volumen nach Dichte', kap:'6', legend:'Zusammenhang von Dichte ρ und spezifischem Volumen v = 1/ρ – Grundlage für die Massenstrom-Berechnungen.'},
  ]},

  { id:'auslaesse', nr:'7', title:'Luftauslässe', blocks:[
    {t:'p', html:'Die Wahl des Auslasses hängt von Nutzung, Volumenstromführung und der nötigen Kühl-/Heizleistung (Unter-/Übertemperatur) ab.'},
    {t:'table', key:'auslaesse'},
    {t:'callout', kind:'info', title:'Einsatz nach Last', html:'Hygienelüftung Personen → Strahl/Quell · grosse Kühllasten → Walze (hohe Räume), hohe Luftmengen Quell · garantiert schadstofffreie Luft → Verdrängung.'},
    {t:'h', text:'Luftabschnitte'},
    {t:'kv', rows:[['Brandabschnitt','durch brandabschnittsbildende Bauteile getrennt'],['Lüftungsabschnitt','Brandabschnitte gleicher Nutzung/Risiko zusammengefasst (z.B. 600 / 1200 m²)']]},
  ]},

  { id:'geraete', nr:'8/10', title:'Luftaufbereitungsgerät (SIA)', blocks:[
    {t:'svg', key:'rlt_anlage'},
    {t:'p', html:'SIA-Bezeichnungen der Anlagen – mit zunehmendem Aufbereitungsgrad:'},
    {t:'cards', items:[
      {title:'Einfache Zuluftanlage', html:'Führt gefilterte Aussenluft zu, keine Aufbereitung.'},
      {title:'Zuluftanlage mit Lufterwärmung', html:'Gefilterte Aussenluft + Heizregister auf Zulufttemperatur.'},
      {title:'Einfache Abluftanlage', html:'Führt verbrauchte Luft ab, leichter Unterdruck, Nachströmung baulich.'},
      {title:'Abluft mit Abwärmenutzung', html:'Nutzt Abluftwärme (AWN) für Heizsystem/andere Nutzung.'},
      {title:'Lüftungsanlage', html:'Zu- und Abluft mit WRG für Energieeffizienz.'},
      {title:'Klimaanlage', html:'Mit Kühlung; Varianten mit Be-/Entfeuchtung für stabiles Raumklima.'},
    ]},
  ]},

  { id:'luftmengenbedarf', nr:'9', title:'Luftmengenbedarf', blocks:[
    {t:'p', html:'Die erforderliche Luftmenge wird je nach massgebender Last bestimmt – nach Heiz-/Kühllast, Schadstoff (MAK / CO₂), Feuchte oder pauschal nach Luftwechsel.'},
    {t:'formula', id:'luftmenge_last'},{t:'formula', id:'luftmenge_mak'},{t:'formula', id:'luftmenge_feuchte'},{t:'formula', id:'luftmenge_kueche'},{t:'formula', id:'luftwechsel'},
    {t:'callout', kind:'info', title:'Luftwechsel-Richtwerte', html:'Temperatur & Feuchte → 3-fach · ATEX-Räume ohne Personen → 5-fach · mit Personen → 10-fach.'},
  ]},
  ]
},

{
  id:'komponenten', title:'Teil C · Komponenten', subtitle:'WRG, Erhitzer, Kühler, Befeuchter, Ventilator, Filter, Kälte',
  chapters:[

  { id:'wrg', nr:'11', title:'Wärmerückgewinnung (WRG)', blocks:[
    {t:'p', html:'Die WRG überträgt Wärme (und ggf. Feuchte) von der Abluft auf die Aussenluft. <b>Rekuperativ</b> = direkte Übertragung, getrennte Ströme; <b>regenerativ</b> = Speichermasse.'},
    {t:'table', key:'wrg_kategorie'},
    {t:'h', text:'Wirkungsgrad'},
    {t:'formula', id:'wrg_eta_temp'},{t:'formula', id:'wrg_eta_feuchte'},{t:'formula', id:'wrg_eta_volstrom'},
    {t:'h', text:'Temperatur-Umstellungen'},
    {t:'formula', id:'wrg_t22'},{t:'formula', id:'wrg_t11'},{t:'formula', id:'wrg_eha'},{t:'formula', id:'wrg_t21_mitLE'},
    {t:'h', text:'Feuchte-Umstellungen'},
    {t:'formula', id:'wrg_x22'},
    {t:'h', text:'Leistung'},
    {t:'formula', id:'wrg_leistung'},{t:'formula', id:'wrg_leistung_regen'},
    {t:'cards', items:[
      {title:'Plattentauscher (HRC1a)', html:'Reine Wärmeübertragung, Ströme vollständig getrennt. Keine Geruchs-/Feuchteübertragung. Leistung über Δϑ.'},
      {title:'Enthalpietauscher (HRC1x)', html:'Überträgt Wärme + Feuchte. Ideal bei Temperatur/Feuchte, Komfort im Wohnbau.'},
      {title:'Kreislaufverbund KVS (HRC2a)', html:'Zwei Register, Wasser-Glykol-Kreislauf. Keine Feuchteübertragung, flexible Platzierung. Leistung über Δϑ.'},
      {title:'Sorptions-/Enthalpierotor (HRC3x)', html:'Aktiv gesteuerte Feuchteübertragung, keine Einfriergrenze. Leistung über Δh.'},
    ]},
  ]},

  { id:'le_lk', nr:'12/13', title:'Lufterhitzer & Luftkühler', blocks:[
    {t:'p', html:'Der Lufterhitzer (LE) erwärmt <b>sensibel</b> (über Δϑ). Der Luftkühler (LK) kühlt – bei Unterschreiten des Taupunkts <b>latent</b> mit Entfeuchtung (über Δh).'},
    {t:'h', text:'Lufterhitzer (LE)'},
    {t:'formula', id:'le_leistung'},{t:'formula', id:'le_leistung_wasser'},{t:'formula', id:'le_volumenstrom'},{t:'formula', id:'le_wasser'},{t:'formula', id:'le_dt_luft'},{t:'formula', id:'le_oberflaeche'},
    {t:'h', text:'Luftkühler (LK)'},
    {t:'formula', id:'lk_leistung'},{t:'formula', id:'lk_leistung_wasser'},{t:'formula', id:'lk_entfeuchtung'},{t:'formula', id:'lk_wirkungsgrad'},
  ]},

  { id:'befeuchter', nr:'14', title:'Luftbefeuchter / Verdampfer', blocks:[
    {t:'p', html:'Befeuchter erhöhen den Feuchtegehalt der Luft (Dampf oder adiabate Befeuchtung). Der nötige Wasser-/Dampfmassenstrom folgt aus Volumenstrom, Dichte und Feuchtedifferenz.'},
    {t:'formula', id:'bef_massenstrom'},{t:'formula', id:'bef_volumenstrom'},{t:'formula', id:'bef_feuchtediff'},
    {t:'h', text:'Verdampfer / Dampfbefeuchtung'},
    {t:'formula', id:'verdampfer_leistung'},{t:'formula', id:'verdampfungsenthalpie'},
    {t:'table', key:'wasserdampf_temp'},
    {t:'h', text:'Befeuchtungsstrecke'},
    {t:'callout', kind:'info', title:'Befeuchtungsstrecke (Condair)', html:'Mindestlänge je nach Ein-/Austrittsfeuchte; Abstände zu Reduzierung, Bogen, Verzweigung, Gitter, Feuchteregler, Heizregister/Filter und Ventilator beachten.'},
    {t:'table', key:'befeuchtungsstrecke'},
  ]},

  { id:'ventilator', nr:'15', title:'Ventilator', blocks:[
    {t:'callout', kind:'info', title:'Antriebswahl', html:'EC-Ventilator bei externem Druck < 800 Pa · FU-Ventilator (Frequenzumformer) bei > 800 Pa.'},
    {t:'h', text:'Leistungen'},
    {t:'formula', id:'vent_foerder'},{t:'formula', id:'vent_welle'},{t:'formula', id:'vent_motor'},{t:'formula', id:'vent_elektrisch'},
    {t:'img', src:A+'ventilator_formelrad.webp', title:'Ventilator-Formelrad', kap:'15.2', legend:'Das Formelrad fasst alle Zusammenhänge zwischen Leistung P, Volumenstrom V̇, Druck Δp, Drehzahl n, Strom I und Dichte ρ zusammen.'},
    {t:'h', text:'Proportionalitätsgesetze (Affinitätsgesetze)'},
    {t:'formula', id:'vent_prop_n_v'},{t:'formula', id:'vent_prop_n_p'},{t:'formula', id:'vent_prop_n_P'},
    {t:'callout', kind:'warn', title:'Merksatz', html:'Volumenstrom ~ Drehzahl¹ · Druck ~ Drehzahl² · <b>Leistung ~ Drehzahl³</b>. Eine Drehzahlsenkung spart überproportional Energie.'},
    {t:'img', src:A+'ventilatordiagramm.webp', title:'Ventilatordiagramm (Kennlinien)', kap:'15.2', legend:'Schnittpunkt von Ventilatorkennlinie und Anlagenkennlinie ergibt den Betriebspunkt. Die Anlagenkennlinie folgt Δp ~ V̇².'},
    {t:'h', text:'Diverses & Scheiben'},
    {t:'formula', id:'vent_erwaermt'},{t:'formula', id:'netzkonstante'},{t:'formula', id:'netz_dp'},
    {t:'formula', id:'scheiben'},{t:'formula', id:'scheiben_drehzahl'},{t:'formula', id:'riemenlaenge'},
  ]},

  { id:'filter', nr:'16', title:'Filter', blocks:[
    {t:'formula', id:'filter_dim'},
    {t:'table', key:'filter'},
    {t:'callout', kind:'info', title:'Zweckbauten (Ref. SVLW)', html:'Wohnen/Büros: ePM1 ≥ 50 % · Spital/OP: HEPA mit Vorfilter · Lebensmittel-/Chipindustrie: HEPA mit Vorfilter. Zusatztechniken (UV-C, Ionisation) immer mit Vorfilter ePM1 ≥ 50 %.'},
  ]},

  { id:'waermeuebertragung', nr:'17', title:'Wärmeübertragung', blocks:[
    {t:'svg', key:'waermetauscher'},
    {t:'formula', id:'waermestrom'},{t:'formula', id:'log_temp'},
    {t:'cards', items:[
      {title:'Gleichstrom', html:'Beide Medien gleiche Richtung – schnelle, aber geringere Annäherung.'},
      {title:'Gegenstrom', html:'Gegenläufig – höhere Effizienz, gleichmässige Temperaturdifferenz.'},
    ]},
  ]},

  { id:'wp_kaelte', nr:'18', title:'Wärmepumpe / Kältemaschine', blocks:[
    {t:'p', html:'COP bewertet die Wärmepumpe (Heizen), EER die Kältemaschine (Kühlen).'},
    {t:'formula', id:'cop'},{t:'formula', id:'eer'},{t:'formula', id:'wp_leistung'},{t:'formula', id:'wp_volstrom_verdichter'},
    {t:'gallery', title:'Direkte vs. indirekte Kühlung', items:[
      {src:A+'kuehlung_direkt.webp', cap:'Direkte Kühlung (Split): Verdampfer berührt die Luft direkt.'},
      {src:A+'kuehlung_indirekt.webp', cap:'Indirekte Kühlung (Monobloc): Trennung Kältekreis / Kühlkreis.'},
    ]},
    {t:'img', src:A+'logph_diagramm.webp', title:'Log-p-h-Diagramm (Druck-Enthalpie, R134a)', kap:'18', legend:'Der Kältekreisprozess: Verdichtung (Δh_p, Aufwand), Kondensation (Δh_C), Drosselung und Verdampfung (Δh_0, Ertrag). COP = Δh_C/Δh_p, EER = Δh_0/Δh_p.'},
    {t:'h', text:'Hydraulische Schaltungen'},
    {t:'gallery', items:[
      {src:A+'hydr_schaltung_1.webp', cap:'Drosselschaltung (2-Weg-Ventil) – druckbehaftet'},
      {src:A+'hydr_schaltung_2.webp', cap:'Einspritzschaltung mit 2-Weg-Ventil'},
      {src:A+'hydr_schaltung_3.webp', cap:'Beimischschaltung – drucklos'},
      {src:A+'hydr_schaltung_4.webp', cap:'Beimischschaltung mit fester Vormischung'},
      {src:A+'hydr_schaltung_5.webp', cap:'Umlenkschaltung (selten)'},
      {src:A+'hydr_schaltung_6.webp', cap:'Einspritzschaltung mit 3-Weg-Ventil (selten)'},
    ]},
    {t:'callout', kind:'info', title:'Rückkühler', html:'Trockenkühler (kein Wasser) → Besprüht → Adiabatisch → Hybrid → Nasskühlturm (geschlossen/offen). Mit zunehmender Verdunstung steigen Leistungsdichte aber auch Hygieneaufwand.'},
  ]},

  { id:'umluft', nr:'19', title:'Umluft / Mischung', blocks:[
    {t:'p', html:'Bei Umluftbeimischung mischen sich Aussenluft (ODA) und Umluft (RCA) zur Zuluft (SUP). Temperatur, Feuchte und Enthalpie werden massenstromgewichtet gemischt.'},
    {t:'formula', id:'umluft_vol'},{t:'formula', id:'umluft_temp'},{t:'formula', id:'umluft_feuchte'},
  ]},
  ]
},

{
  id:'berechnungen', title:'Teil D · Berechnungen', subtitle:'Strömung & Druckverlust, h,x, Schall, Ventile, Siphon, Kühllast',
  chapters:[

  { id:'stroemung', nr:'24', title:'Strömungslehre & Druckverlust', blocks:[
    {t:'p', html:'Der Druckverlust einer Teilstrecke setzt sich aus <b>Rohrreibung</b> (R·L) und <b>Einzelwiderständen</b> (Z = Σζ·p_dyn) zusammen.'},
    {t:'h', text:'Grundformeln'},
    {t:'formula', id:'dichte_gas'},{t:'formula', id:'hoehenformel'},{t:'formula', id:'kin_viskositaet'},{t:'formula', id:'rel_rauigkeit'},{t:'formula', id:'dichte_temp'},
    {t:'h', text:'Querschnitt & Geschwindigkeit'},
    {t:'formula', id:'querschnitt_rohr'},{t:'formula', id:'hydr_durchmesser'},{t:'formula', id:'dgl_rechteck'},{t:'formula', id:'luftgeschw'},{t:'formula', id:'pdyn'},
    {t:'img', src:A+'druckverlusttabelle.webp', title:'Druckverlusttabelle (Aufbau)', kap:'24.2', legend:'Systematische Teilstrecken-Berechnung: pro Abschnitt V̇, A, w, d_hy, R, L, Σζ → Druckverlust p_v = R·L + Z.'},
    {t:'h', text:'Strömungsarten & Rohrreibung'},
    {t:'gallery', items:[
      {src:A+'stroemung_laminar.webp', cap:'Laminare Strömung (Re < 2320)'},
      {src:A+'stroemung_turbulent.webp', cap:'Turbulente Strömung (Re > 2320)'},
    ]},
    {t:'formula', id:'reynolds'},{t:'formula', id:'lambda_laminar'},{t:'formula', id:'lambda_turb1'},{t:'formula', id:'rohrreibung'},{t:'formula', id:'rohrreibung_RL'},
    {t:'img', src:A+'rohrreibung_zimmermann.webp', title:'Rohrreibung nach Zimmermann (VDI 2087)', kap:'24.2', legend:'Diagramm zur grafischen Bestimmung der Rohrreibung R aus Volumenstrom/Geschwindigkeit und Durchmesser.'},
    {t:'img', src:A+'colebrooke_diagramm.webp', title:'Colebrook-Diagramm (λ)', kap:'24.4', legend:'Rohrreibungszahl λ in Abhängigkeit von Reynoldszahl Re und relativer Rauigkeit k/d_hy (laminar / Übergang / turbulent).'},
    {t:'h', text:'Druckdifferenz & Widerstände'},
    {t:'formula', id:'dp_zeta'},{t:'formula', id:'dp_gesamt'},{t:'formula', id:'leckage'},
    {t:'table', key:'rauigkeit'},{t:'table', key:'widerstandsbeiwerte'},
    {t:'h', text:'Bernoulli'},
    {t:'img', src:A+'bernoulli_druckgleichung.webp', title:'Druckgleichung (Bernoulli)', kap:'24.3', legend:'p_ges = p_st + p_geo + p_dyn + p_v = konstant. Bei Verengung steigt w → p_dyn steigt, p_st sinkt.'},
    {t:'formula', id:'bernoulli_h'},
  ]},

  { id:'hx', nr:'23', title:'h,x-Diagramm', blocks:[
    {t:'img', src:A+'hx_diagramm.webp', title:'h,x-Diagramm (Mollier, Enthalpie-Feuchtegrad)', kap:'23', legend:'Vollständiges Mollier-Diagramm mit Temperatur ϑ, absoluter Feuchte x, relativer Feuchte φ, Enthalpie h, Dichte ρ, Feuchtkugel- und Taupunkttemperatur sowie Sättigungslinie φ = 100 %.'},
    {t:'h', text:'Feuchte & Dampfdruck'},
    {t:'formula', id:'rel_feuchte'},{t:'formula', id:'abs_feuchte'},{t:'formula', id:'pd_ausx'},{t:'formula', id:'pd_ausphi'},
    {t:'formula', id:'ps_ueber0'},{t:'formula', id:'ps_unter0'},{t:'formula', id:'taupunkt'},
    {t:'h', text:'Enthalpie'},
    {t:'formula', id:'enthalpie'},
    {t:'h', text:'Mischung'},
    {t:'formula', id:'mischtemp_hx'},{t:'formula', id:'mischfeuchte'},{t:'formula', id:'mischenthalpie'},
    {t:'h', text:'Luftzustandsänderungen'},
    {t:'gallery', items:[
      {src:A+'hx_change_1.webp', cap:'WRG Rekuperator'},{src:A+'hx_change_2.webp', cap:'WRG Regenerator'},
      {src:A+'hx_change_3.webp', cap:'Trockene Kühlung'},{src:A+'hx_change_4.webp', cap:'Nasse Kühlung'},
      {src:A+'hx_change_5.webp', cap:'Luftmischung'},{src:A+'hx_change_6.webp', cap:'Lufterwärmung'},
      {src:A+'hx_change_7.webp', cap:'Dampfbefeuchtung'},{src:A+'hx_change_8.webp', cap:'Adiabate Befeuchtung'},
    ]},
    {t:'h', text:'Behaglichkeit (SIA 180 / IEQ)'},
    {t:'gallery', items:[
      {src:A+'behaglich_heizfall.webp', cap:'Winterfall – Heizfall (obere Grenze)'},
      {src:A+'behaglich_kuehl_oben.webp', cap:'Sommerfall – obere Grenze Kühlfall'},
      {src:A+'behaglich_kuehl_unten.webp', cap:'Sommerfall – untere Grenze Kühlfall'},
    ]},
    {t:'callout', kind:'info', title:'IEQ-Kategorien', html:'IEQ 1 PPD < 6 % · IEQ 2 < 10 % · IEQ 3 < 15 % · IEQ 4 < 25 % (bei M = 1.2 met, w_Raum < 0.1 m/s).'},
  ]},

  { id:'schall', nr:'20', title:'Schall', blocks:[
    {t:'p', html:'<b>Schallleistung</b> (dB) = abgestrahlte Energie, abstandsunabhängig (Geräteeigenschaft). <b>Schalldruckpegel</b> (dB) = was Ohr/Mikrofon wahrnimmt, abstandsabhängig (Planungswert).'},
    {t:'h', text:'Grundberechnungen'},
    {t:'formula', id:'schallgeschw'},{t:'formula', id:'schallschnelle'},{t:'formula', id:'sabine_aequiv'},
    {t:'h', text:'Pegel'},
    {t:'formula', id:'schallleistungspegel'},{t:'formula', id:'intensitaetspegel'},{t:'formula', id:'schalldruckpegel'},{t:'formula', id:'schalldruck_erweitert'},
    {t:'table', key:'richtungsfaktor'},
    {t:'h', text:'Pegeländerungen & Frequenz'},
    {t:'formula', id:'pegeladd'},{t:'formula', id:'pegelabnahme'},{t:'formula', id:'wellenlaenge'},{t:'formula', id:'periodendauer'},
    {t:'table', key:'schall_addition'},{t:'table', key:'oktav_bewertung'},
    {t:'h', text:'Planungswerte Aussenbereich (LSV)'},
    {t:'table', key:'schall_lsv'},
  ]},

  { id:'ventilauslegung', nr:'21', title:'Ventilauslegung', blocks:[
    {t:'p', html:'Der Kvs-Wert beschreibt den Durchfluss eines voll geöffneten Ventils. Die Ventilautorität P sollte ≈ 0.5 betragen.'},
    {t:'formula', id:'kvs'},{t:'formula', id:'kv'},{t:'formula', id:'dp100_kvs'},
    {t:'formula', id:'ventilautoritaet'},{t:'formula', id:'dp100_autoritaet'},
  ]},

  { id:'siphon', nr:'22', title:'Siphon (Suisstec LUEF151)', blocks:[
    {t:'p', html:'Der Siphon verhindert Luftdurchtritt am Kondensatablauf. Die Sperrhöhe muss die statische Druckdifferenz überwinden.'},
    {t:'formula', id:'siphon'},{t:'formula', id:'siphon_dp'},
    {t:'callout', kind:'warn', title:'Unterdruck vor Ventilator', html:'Wassersäule h₁ = h + 0.05 m. Bei Überdruck (nach Ventilator): 0.02 m ≤ h₂ = h₁. Alle Komponenten zwischen Siphon und Ventilator beim Druck berücksichtigen.'},
  ]},

  { id:'kuehllast', nr:'25', title:'Kühllast nach SIA 382/2', blocks:[
    {t:'p', html:'Die Kühllast teilt sich in <b>interne</b> (Personen, Beleuchtung, Geräte, Innentransmission) und <b>externe</b> Lasten (Aussentransmission, Fenster, Sonneneinstrahlung).'},
    {t:'h', text:'Interne Kühllast'},
    {t:'formula', id:'personenwaerme'},{t:'formula', id:'beleuchtungswaerme'},{t:'formula', id:'geraeteabwaerme'},
    {t:'h', text:'Externe Kühllast'},
    {t:'formula', id:'transmission_fenster'},{t:'formula', id:'sonne_besonnt'},
    {t:'h', text:'Summen'},
    {t:'formula', id:'interne_kuehllast'},{t:'formula', id:'kuehllast_gesamt'},
  ]},
  ]
},

{
  id:'elektro_msrl', title:'Teil E · Elektro & MSRL', subtitle:'Elektrotechnik, Regeltechnik, Bussysteme',
  chapters:[

  { id:'elektrotechnik', nr:'26', title:'Elektrotechnik', blocks:[
    {t:'gallery', items:[
      {src:A+'wechselstrom.webp', cap:'Wechselstrom einphasig (1×230 V) & dreiphasig (3×400 V)'},
      {src:A+'elektro_formelrad.webp', cap:'Elektro-Formelrad: U, I, R, P'},
    ]},
    {t:'h', text:'Grundgesetze & Leistung'},
    {t:'formula', id:'ohm'},{t:'formula', id:'el_leistung_1ph_ohm'},{t:'formula', id:'el_leistung_3ph_ohm'},
    {t:'formula', id:'leistung_1ph'},{t:'formula', id:'leistung_3ph'},
    {t:'h', text:'Strom, Arbeit & Widerstand'},
    {t:'formula', id:'stromdichte'},{t:'formula', id:'el_arbeit'},{t:'formula', id:'spez_widerstand'},
    {t:'formula', id:'serie_R'},{t:'formula', id:'parallel_R'},{t:'formula', id:'trafo_spannung'},
    {t:'kv', title:'Aderfarben', rows:[['Aussenleiter L1','Braun (auch Schwarz/Grau)'],['Aussenleiter L2/L3','Schwarz, Grau (400 V)'],['Schutzleiter PE','Gelb-Grün'],['Neutralleiter N','Hellblau']]},
    {t:'callout', kind:'warn', title:'Stromwirkung auf den Menschen', html:'< 1 mA Reizschwelle · < 15 mA Krampfschwelle (nicht mehr loslassen) · < 50 mA Gefahrschwelle · < 80 mA Todesschwelle (Herzkammerflimmern > 0.3 s).'},
    {t:'kv', title:'Querschnitt / max. Strom (Cu)', rows:[['1.5 mm²','10 A'],['2.5 mm²','16 A'],['4.0 mm²','20 A'],['6.0 mm²','25 A']]},
    {t:'table', key:'kennbuchstaben'},
  ]},

  { id:'msrl', nr:'27', title:'MSRL – Mess-, Steuer-, Regeltechnik', blocks:[
    {t:'svg', key:'regelkreis'},
    {t:'cards', items:[
      {title:'Steuerung (offener Ablauf)', html:'Befehl an Aktor <b>ohne</b> Rückmeldung. Günstig, einfache Inbetriebnahme.'},
      {title:'Regelung (geschlossener Regelkreis)', html:'Befehl + Rückmeldung, Vergleich Ist/Soll. Reagiert auf Störgrössen, exakt.'},
    ]},
    {t:'h', text:'Regelkreise (GrD-Schemas)'},
    {t:'gallery', items:[
      {src:A+'regel_106.webp', cap:'Zulufttemperaturregelung – grosse/variable Lasten (Küchen)'},
      {src:A+'regel_107.webp', cap:'Raum-/Ablufttemperaturregelung – Büros, Schulzimmer'},
      {src:A+'regel_108.webp', cap:'Kaskadenregelung – grosse Räume, viele Störgrössen'},
      {src:A+'regel_109.webp', cap:'Sommer-/Winterkompensation'},
      {src:A+'regel_110.webp', cap:'Minimalbegrenzung der Zulufttemperatur'},
      {src:A+'regel_111.webp', cap:'Regelung Platten-/Rotationswärmeübertrager'},
      {src:A+'regel_112.webp', cap:'Regelung Kreislaufverbundsystem (KVS)'},
      {src:A+'regel_113.webp', cap:'Umschaltung Wirksinn der WRG'},
      {src:A+'regel_114.webp', cap:'Feuchteregelung (Labore, Museen)'},
      {src:A+'regel_115.webp', cap:'Überwachung der max. Feuchte'},
      {src:A+'regel_116.webp', cap:'Bedarfsgeführte Luftqualitätsregelung (CO₂)'},
      {src:A+'regel_117.webp', cap:'Luftqualitätsregelung mit VOC-Messung Aussenluft'},
      {src:A+'regel_118.webp', cap:'Filterüberwachung'},
      {src:A+'regel_119.webp', cap:'Frostschutzfunktion (Lufterwärmer)'},
      {src:A+'regel_120.webp', cap:'Vereisungsschutz Plattenwärmeübertrager'},
      {src:A+'regel_121.webp', cap:'Vereisungsschutz KVS'},
      {src:A+'regel_122.webp', cap:'Luftvolumenstromregelung (VAV)'},
    ]},
    {t:'h', text:'Bussysteme'},
    {t:'kv', rows:[['MP-Bus (Belimo)','bis 8 Teilnehmer'],['M-Bus (Belimo)','bis 250 Teilnehmer'],['BACnet','bis 4 192 304 Aktoren'],['Profibus','< 31 Teilnehmer/Segment, < 10 Segmente']]},
    {t:'callout', kind:'info', title:'IDA-Regelstrategien (SIA 382/1)', html:'IDA-C1 keine · C2 manuell · C3 zeitabhängig · C4 belegungsabhängig (Pers. ja/nein) · C5 bedarfsabhängig (Personenzahl) · C6 bedarfsabhängig (Gassensoren).'},
  ]},
  ]
},

{
  id:'normen_praxis', title:'Teil F · Normen & Praxis', subtitle:'SIA-Normen, Farben, Werkstoffe, Baustelle',
  chapters:[

  { id:'normen', nr:'1', title:'Normen & Richtlinien', blocks:[
    {t:'kv', title:'SIA-Normen (Auswahl)', rows:[['SIA 180','Wärme-/Feuchteschutz, Raumklima (2014)'],['SIA 181','Schallschutz im Hochbau (2020)'],['SIA 382/1','Mechanische Lüftung – Grundlagen & Anforderungen (2025)'],['SIA 382/5','Mechanische Lüftung in Wohngebäuden (2021)'],['SIA 2024','Raumnutzungsdaten (2021)'],['SIA 2028','Klimadaten (2010)']]},
    {t:'kv', title:'SWKI / weitere', rows:[['SWKI VA101-01','Luftfiltersysteme (2025)'],['SWKI VA104-01','Hygieneanforderungen RLT (2019)'],['LRV','Luftreinhalteverordnung'],['LSV','Lärmschutzverordnung'],['VKF 25-15','Brandschutz – Lufttechnische Anlagen'],['VKF 21-15','Brandschutz – Rauch-/Wärmeabzug']]},
  ]},

  { id:'sia_farben', nr:'31', title:'SIA 382/1 – Luftarten & Kanalfarben', blocks:[
    {t:'p', html:'Bezeichnungen und Farben der Luftarten durchgängig nach <b>SIA 382/1</b>.'},
    {t:'cards', items:[
      {title:'ODA · Aussenluft', html:'Outdoor Air · Kanal <b>immer Grün</b>.'},
      {title:'SUP · Zuluft', html:'Supply · variabel: <17 °C Grün, >17 °C Rot; mit Be-/Entf. Blau; mit Be- und Entf. Violett.'},
      {title:'ETA · Abluft', html:'Extract · Kanal <b>immer Gelb</b>.'},
      {title:'EHA · Fortluft', html:'Exhaust · Kanal <b>immer Braun</b>.'},
      {title:'RCA · Umluft', html:'Recirculation · Kanal <b>immer Orange</b>.'},
    ]},
    {t:'h', text:'Thermische Dämmung (SIA 382/1)'},
    {t:'kv', rows:[['Δϑ < 5 K','0 mm'],['5 ≤ Δϑ < 10 K','30 mm'],['10 ≤ Δϑ < 15 K','60 mm'],['Δϑ ≥ 15 K','100 mm']]},
    {t:'h', text:'SIA 2024 – Gebäudekategorien'},
    {t:'p', html:'I Wohnen MFH · II Wohnen EFH · III Büro · IV Schule · V Verkauf · VI Restaurant · VII Versammlungslokal · VIII Spital · IX Industrie · X Lager · XI Sportbaute · XII nicht zugeordnet.'},
    {t:'callout', kind:'info', title:'Luftmengenmessung – Toleranz (SIA 382/1)', html:'Luftmenge ≤ 40 m³/h: (V̇·0.075)+3 · > 40 m³/h: V̇·1.15 · Temperatur ±1 K · CO₂ C+50 ppm.'},
  ]},

  { id:'sia_phasen', nr:'30', title:'SIA-Phasen', blocks:[
    {t:'table', key:'sia_phasen'},
    {t:'p', html:'Detaillierungsgrad der Beschreibung nimmt zu: Konzept → Anlagenbeschrieb → Funktionsbeschrieb → Offertbeschrieb → Bedienungs-/Instandhaltungsanleitung.'},
  ]},

  { id:'werkstoffkunde', nr:'32', title:'Werkstoffkunde', blocks:[
    {t:'table', key:'material_kanal'},
    {t:'kv', title:'Physikalische Eigenschaften', rows:[['Aluminium','ρ 2700 kg/m³ · λ 229 W/mK · Schmelzp. 658 °C'],['Kupfer','ρ 8930 kg/m³ · λ 395 W/mK · Schmelzp. 1083 °C'],['Stahl','λ 37–52 W/mK']]},
    {t:'table', key:'wasserdichte'},
  ]},

  { id:'baustelle', nr:'33/34', title:'Baustellenkenntnisse', blocks:[
    {t:'h', text:'Verbindungsarten'},
    {t:'list', items:['Rohrverbindungen: Steckverbindung, Flanschverbindung','Kanalverbindungen: Rahmenverbindung, Schiebefalzverbindung, Winkelflanschverbindung']},
    {t:'h', text:'Wichtige Bauteile (Auswahl)'},
    {t:'kv', rows:[['Klappenantrieb','Öffnen/Schliessen einer Klappe'],['Differenzdruckwächter','Filter- und Ventilatorüberwachung'],['Frostschutzthermostat','schützt Lufterhitzer vor Gefrieren'],['BSK-Federrücklaufmotor','schliesst Brandschutzklappe bei Stromausfall'],['Frequenzumformer','regelt Motordrehzahl (Ventilator/Pumpe)'],['Konst. Volumenstromregler','hält Volumenstrom konstant']]},
    {t:'callout', kind:'info', title:'Inbetriebnahme & Revisionsunterlagen', html:'Wasserkreisläufe bereit · Feldgeräte montiert/verdrahtet · MSRL programmiert · Filtereinsätze vorhanden · Revisionsöffnungen zugänglich. Unterlagen: Anlagenbeschrieb, Revisionspläne, Luftmengenmessprotokoll, Abnahmeprotokoll, Wartungsunterlagen.'},
  ]},
  ]
},
];

/* flache Kapitel-Liste */
const ALL_CHAPTERS = [];
THEORIE.forEach(teil => teil.chapters.forEach(c => ALL_CHAPTERS.push({...c, teilId:teil.id, teilTitle:teil.title})));
window.THEORIE = THEORIE;
window.ALL_CHAPTERS = ALL_CHAPTERS;
