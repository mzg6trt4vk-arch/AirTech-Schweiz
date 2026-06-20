/* ============================================================================
   AirTech Schweiz – Bereich „Ressourcen"
   Web-Tools (GrD Kap. 2) + Lieferanten (GrD Kap. 3) – Referenz/Kontakte.
   Hinweis: Web-Tool-Links sind in der GrD als Verweise hinterlegt; hier als
   benannte Nachschlage-Pointer geführt (ohne externe URLs).
   ========================================================================== */

const WEBTOOLS = [
  { gruppe:'Allgemein', items:[
    'SIA-Tools', 'Weitere Planungshilfe-Tools', 'Parzellennummer-Abfrage',
    'Einwohner pro Gemeinde', 'Adresse → EGID', 'Topografische Karte Schweiz (m.ü.M)',
    'Lieferanten-Katalog-Datenbank', 'EN-100 bis EN-142 (MuKEn 2014)', 'h,x-Diagramm-Tool',
  ]},
  { gruppe:'Heizung', items:['Heizkostenrechner','Solarrechner','Lärmschutznachweis'] },
  { gruppe:'Lüftung', items:[
    'Windrose nach Klimastation', 'Karte Schneehöhen nach Messstationen',
    'Karte Lärmempfindlichkeitsstufen', 'Karte Radon',
    'Luftmenge Wohngebäude nach Minergie', 'Luftmenge Küche nach Gerät',
    'Ventilator chemisch beständig (Colasit AG)', 'Einsparpotential Druckluftanlagen',
    'Vorschriften & Regelsammlung (EU)', 'Filter-Auswahl (Werkzeug SVLW)',
    'Merkblatt h,x-Diagramm (Siemens)', 'Merkblatt Steuer-/Regeltechnik (Siemens)',
    'Video: Befeuchtungsstrecke', 'Video: h,x-Diagramm',
  ]},
  { gruppe:'Kälte', items:['Beispiel Kälteschema','Mehrere Kälteberechnungen'] },
];

const LIEFERANTEN = [
  { gruppe:'Lüftungsapparate', items:[
    { firma:'Grütt-Air AG', zusatz:'Vertreter von Weger Walter AG', person:'Benedikt Bielmann', tel:'+41 (0)31 387 16 16', mail:'bielmann@gruett-air.ch' },
    { firma:'Seven Air AG', person:'Andreas Mathys', tel:'+41 (0)31 922 13 13', mail:'andreas.mathys@seven-air.com' },
    { firma:'Zehnder Group Schweiz AG', person:'Thomas Zeier', tel:'+41 (0)79 699 61 57', mail:'thomas.zeier@zehndergroup.com' },
    { firma:'Systemair AG', person:'Daniel Peter', tel:'+41 (0)43 411 11 77', mail:'daniel.peter@systemair.ch' },
  ]},
  { gruppe:'Be- & Entfeuchtungsanlagen', items:[
    { firma:'Krüger + Co. AG', person:'Adrian Gertsch', tel:'+41 (0)79 272 75 50', mail:'adrian.gertsch@krueger.ch' },
    { firma:'Condair AG', person:'Michel Naas', tel:'+41 (0)79 951 17 07', mail:'michel.naas@condair.com' },
  ]},
  { gruppe:'Regulierung', items:[
    { firma:'Air Material + Service AG', person:'Tim Schmid', tel:'+41 (0)31 974 02 11', mail:'tim.schmid@ams-klima.ch' },
    { firma:'Schütz Service AG', person:'Christoph Rytz', tel:'+41 (0)31 511 18 90', mail:'c.rytz@schuetz-service.ch' },
    { firma:'GfG', person:'', tel:'', mail:'' },
  ]},
  { gruppe:'Spezialanfertigungen', items:[
    { firma:'Ohnsorg Söhne AG', zusatz:'Dachhauben', person:'', tel:'', mail:'' },
    { firma:'Lucoma AG', zusatz:'Wetterschutzgitter', person:'', tel:'', mail:'' },
  ]},
];

const LEGAL_HTML = `
<p class="text-sm text-muted">Diese Webseite dient ausschliesslich Lern- und Informationszwecken im Bereich technische Lüftungsplanung.</p>
<h3 class="t-sub">Urheberrecht</h3>
<p class="t-body">Alle selbst verfassten Texte, Erklärungen und Grafiken auf dieser Webseite sind urheberrechtlich geschützt. Vervielfältigung, Bearbeitung oder Verbreitung — auch auszugsweise — bedürfen der schriftlichen Genehmigung von AirTech Schweiz. Es gilt Schweizer Recht (URG).</p>
<h3 class="t-sub">Quellenangaben</h3>
<p class="t-body">Inhalte, die auf Normen (z.B. SIA, EN, ISO) basieren, sind entsprechend gekennzeichnet. Der genaue Normtext verbleibt im Eigentum der jeweiligen Herausgeber und muss separat erworben werden. Informationen und Unterlagen von externen Herstellern und Lieferanten sind als solche gekennzeichnet und verbleiben im Eigentum der jeweiligen Rechteinhaber. Kennwerte (λ, ζ, k usw.) sind didaktische Richtwerte, keine Norm-Tabellenwerte.</p>
<h3 class="t-sub">Haftungsausschluss</h3>
<p class="t-body">Die Inhalte von AirTech Schweiz wurden sorgfältig zusammengestellt. Dennoch wird keine Gewähr für die Vollständigkeit, Richtigkeit oder Aktualität der Informationen übernommen. Eine Haftung für Schäden, die durch die Nutzung dieser Webseite entstehen, wird ausgeschlossen.</p>
<h3 class="t-sub">Nutzung</h3>
<p class="t-body">Die Inhalte dürfen für persönliche Lernzwecke verwendet werden. Eine kommerzielle Nutzung, Weitergabe oder Veröffentlichung ohne ausdrückliche Genehmigung von AirTech Schweiz ist nicht gestattet. Verlinkungen auf diese Webseite sind gestattet.</p>
<h3 class="t-sub">Kontakt</h3>
<p class="t-body">Für Fragen oder Genehmigungsanfragen: <a class="text-brand hover:underline" href="mailto:gregorydunkel@icloud.com">gregorydunkel@icloud.com</a></p>`;

window.WEBTOOLS = WEBTOOLS;
window.LIEFERANTEN = LIEFERANTEN;
window.LEGAL_HTML = LEGAL_HTML;
