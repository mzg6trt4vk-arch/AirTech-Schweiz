# AirTech Schweiz · Lernplattform technische Lüftung

Interaktive Lern- und Übungsplattform für Gebäudetechnikplaner Lüftung EFZ (CH).
Statisch, kein Build-Schritt. Tailwind-CSS ist lokal vorkompiliert; UI-Schrift ist **Aptos** (System-Fallback). Nur KaTeX und Chart.js kommen über HTTPS-CDN.

## Starten
- **Einfach:** `index.html` im Browser öffnen.
- **Mit Server (empfohlen):** `node server.js` → http://localhost:4173

## Bereiche
- **Theorie** (Masterbereich, einzige Inhaltsquelle) · **Formeln** · **Diagramme** · **Quiz** · **Rechner** · **Ressourcen** · **Stats**
- Versteckte Seite `#/rechtliches` (Urheberrecht), erreichbar über Hinweis-Banner/Footer.

## Aufbau
| Datei | Inhalt |
|---|---|
| `index.html` | Shell, Styles, CDN-Einbindung, Footer/Banner |
| `js/state.js` | Theme, Fortschritt, Abzeichen, 5 Herzen/Tag (localStorage) |
| `js/data-core.js` | Konstanten, Tabellen, Luftfarben SIA 382/1 |
| `js/data-formulas.js` + `js/data-ext.js` | 145 Formeln (1:1 aus „Formelsammlung – GrD") |
| `js/data-svg.js` | eigene SVG-Illustrationen |
| `js/data-theorie.js` | 29 Kapitel in 6 Teilen |
| `js/data-quiz.js` | 56 Quizfragen |
| `js/data-ressourcen.js` | Web-Tools, Lieferanten, Rechtstext |
| `js/app.js` | Routing, Rendering, Rechner, Quiz, Charts |
| `assets/` | 53 Original-Abbildungen aus der GrD (WebP) |

## Inhaltsregeln
- Theorie = Master; Formeln/Rechner/Quiz greifen ausschliesslich darauf zu.
- Inhalte 1:1 aus „Formelsammlung – GrD"; Ergänzung priorisiert SIA › EFZ › Solvair › Vorschriften.
- Fixe Rechenwerte (ρ_L = 1.12, c_L = 1.006, c_Wasser = 4.187, g = 9.81) sind nicht änderbar.
- Kennwerte (λ, ζ, k …) sind didaktische Richtwerte, keine Norm-Tabellenwerte.

## Hosting für mehrere Nutzer (GitHub Pages)
Die App ist vollständig statisch & clientseitig – sie skaliert für beliebig viele
gleichzeitige Nutzer (kein Backend, kein gemeinsamer Zustand; Fortschritt liegt
pro Browser im localStorage).

**Auf GitHub Pages veröffentlichen:**
1. Repository erstellen, gesamten Ordner `AirTech-Schweiz/` als Inhalt committen/pushen
   (die `index.html` muss im veröffentlichten Wurzelverzeichnis liegen).
2. GitHub → **Settings → Pages → Source: Deploy from branch** → Branch `main`, Ordner `/ (root)`.
3. Nach ~1 Min. erreichbar unter `https://<user>.github.io/<repo>/`.
- `.nojekyll` ist enthalten (verhindert Jekyll-Verarbeitung).
- Alle Pfade sind relativ → funktioniert auch im Unterpfad `/repo/`.
- KaTeX und Chart.js kommen über HTTPS-CDN (skaliert, gecacht); Tailwind ist lokal vorkompiliert.
- UI-Schrift ist **Aptos** mit System-Fallback (keine Webfont-Anfrage); Formeln (KaTeX) und SVG bleiben ausgenommen.

## Tailwind neu bauen (nur nötig, wenn neue Tailwind-Klassen im Code dazukommen)
CSS ist **statisch vorкompiliert** (`css/tailwind.css`, ~12 KB) – kein CDN, kein In-Browser-Build.
```
npx tailwindcss@3.4.17 -c tailwind.config.js -i tailwind.input.css -o css/tailwind.css --minify
```
`tailwind.config.js` scannt `index.html` + `js/**/*.js`. Nach dem Build neu committen.

## Bilder optimieren (falls neue dazukommen)
PNG → WebP (Qualität 88) mit Pillow; Referenzen in `js/data-theorie.js` auf `.webp` setzen.

© 2025 AirTech Schweiz – nur für Lernzwecke.
