# Projektplan – Langners Backparadies

> **Framework:** Angular 20 (Standalone Components, Signal-basiert)  
> **CSS-Framework:** TailwindCSS v4 + DaisyUI v5  
> **Testing:** Vitest (bereits konfiguriert)  
> **Backend:** Vorerst keins – reines Frontend  
> **Ziel:** Professionelle Bäckerei-Webseite für Königslutter

---

## 1. Projektstatus (Ist-Zustand)

```
src/
  app/
    app.ts            ← Root-Komponente (Standalone, Signal-basiert)
    app.html          ← Root-Template
    app.css           ← Root-Styles
    app.config.ts     ← ApplicationConfig mit provideRouter
    app.routes.ts     ← Routen (aktuell leer)
    app.spec.ts       ← Tests
```

**Aktuelle Abhängigkeiten:**
- `@angular/core` ~20.3.x
- `@angular/router` ~20.3.x
- `typescript` ~5.9.2
- `vitest` ~4.x (Test-Runner)
- `prettier` ~3.x (Formatter)
- Build via `@angular/build:application` (esbuild-basiert)

---

## 2. Ziel-Struktur (nach Umsetzung)

```
src/
  styles.css                        ← Globale Styles + TailwindCSS/DaisyUI-Imports
  app/
    app.ts
    app.html                        ← Enthält nur <app-header>, <router-outlet>, <app-footer>
    app.css
    app.config.ts
    app.routes.ts                   ← Erweitert um alle Routen
    app.spec.ts

    shared/                         ← Wiederverwendbare Komponenten
      header/
        header.ts
        header.html
        header.css
      footer/
        footer.ts
        footer.html
        footer.css

    pages/                          ← Seiten-Komponenten (lazy-loaded)
      home/
        home.ts
        home.html
        home.css
        sections/                   ← Unterkomponenten der Landing Page
          hero/
            hero.ts
            hero.html
            hero.css
          about/
            about.ts
            about.html
            about.css
          opening-hours/
            opening-hours.ts
            opening-hours.html
            opening-hours.css
          maps/
            maps.ts
            maps.html
            maps.css
          weather/
            weather.ts
            weather.html
            weather.css
      impressum/
        impressum.ts
        impressum.html
        impressum.css
      datenschutz/
        datenschutz.ts
        datenschutz.html
        datenschutz.css

    services/
      weather.service.ts            ← HTTP-Calls zur Wetter-API (Open-Meteo, kein API-Key)
      opening-hours.service.ts      ← Google Places API (Open/Closed + Zeiten)

    models/
      weather.model.ts
      opening-hours.model.ts

public/
  favicon.ico
  images/                           ← Bäckerei-Bilder (Hero, Produkte, Team …)
    hero-1.jpg
    hero-2.jpg
    ...
```

> **Namenskonvention:** Analog zur bestehenden Root-Komponente werden Dateien **ohne** `.component`-Suffix benannt: `header.ts` / `header.html` / `header.css` statt `header.component.ts` usw.

---

## 3. Abhängigkeiten installieren

```bash
npm install tailwindcss @tailwindcss/postcss @tailwindcss/typography daisyui
```

### 3.1 TailwindCSS v4 konfigurieren

`postcss.config.mjs` im Root-Verzeichnis anlegen (wird von Angular's Build-System automatisch erkannt):

```js
export default {
  plugins: { '@tailwindcss/postcss': {} },
};
```

`src/styles.css`:

```css
@import "tailwindcss";
@import "daisyui/daisyui.css";
@import "daisyui/themes.css";

html { scroll-behavior: smooth; }
```

> **Hinweis:** Angular's esbuild-Builder verarbeitet `@plugin`-Direktiven (Tailwind v4 Syntax) nicht korrekt.
> Daher werden DaisyUI-Komponenten und Themes direkt als CSS-Dateien importiert.
> Das `cupcake`-Theme wird über `[data-theme=cupcake]` im `<html>`-Tag aktiviert.

`src/index.html` – Theme am `<html>`-Tag setzen:

```html
<html lang="de" data-theme="cupcake">
```

---

## 4. Routen (`app.routes.ts`)

| Pfad | Komponente | Lazy? |
|---|---|---|
| `/` | `HomeComponent` | Ja |
| `/impressum` | `ImpressumComponent` | Ja |
| `/datenschutz` | `DatenschutzComponent` | Ja |
| `**` (404) | Redirect auf `/` | – |

```typescript
// Beispiel-Struktur
export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent) },
  { path: 'impressum', loadComponent: () => import('./pages/impressum/impressum').then(m => m.ImpressumComponent) },
  { path: 'datenschutz', loadComponent: () => import('./pages/datenschutz/datenschutz').then(m => m.DatenschutzComponent) },
  { path: '**', redirectTo: '' }
];
```

---

## 5. Komponenten-Details

### 5.1 `app.html` (Root-Layout)

```html
<app-header />
<main>
  <router-outlet />
</main>
<app-footer />
```

---

### 5.2 `shared/header`

- DaisyUI `navbar`-Komponente
- Logo / Bakery-Name links
- Navigationslinks: **Home**, **Impressum**, **Datenschutz**
- Hamburger-Menü für Mobile (DaisyUI `dropdown`)
- `routerLinkActive` für aktive Links

---

### 5.3 `shared/footer`

- Adresse, Telefon, E-Mail
- Links zu Impressum & Datenschutz
- Soziale Medien (Icon-Platzhalter)
- Copyright-Zeile

---

### 5.4 `pages/home` (Landing Page)

Beinhaltet folgende Section-Komponenten in dieser Reihenfolge:

1. `<app-hero />`
2. `<app-about />`
3. `<app-opening-hours />`
4. `<app-maps />`
5. `<app-weather />`

---

#### 5.4.1 `sections/hero`

- Vollbild-Slider / Karussell mit Bäckerei-Fotos (DaisyUI `carousel`)
- Großer Titel: „Langners Backparadies"
- Untertitel / Slogan
- Call-to-Action-Button (z.B. „Zu unseren Öffnungszeiten")

---

#### 5.4.2 `sections/about`

- Beschreibungstext zur Bäckerei (Geschichte, Philosophie)
- Bild rechts oder links (alternierend, responsive)
- DaisyUI `card`-Elemente für Highlights (z.B. „Handwerk", „Regional", „Frisch")

---

#### 5.4.3 `sections/opening-hours`

- Zeigt Öffnungszeiten aus dem `OpeningHoursService`
- Prominente Anzeige **„Heute geöffnet"** (grün) oder **„Heute geschlossen"** (rot) via DaisyUI `badge`
- Wochentags-Tabelle mit Zeiten
- **Datenquelle:** Statische Konstante in `src/app/data/opening-hours.data.ts` – dort direkt pflegen

---

#### 5.4.4 `sections/maps`

- Eingebettete Google Maps per **Maps Embed API** (iframe)
- **Kein API-Key erforderlich** für den Basis-Embed über `https://maps.google.com/maps?q=...&output=embed`
- Adresse: *Bäckerei Langners Backparadies, Königslutter am Elm*
- Responsive Größe, abgerundete Ecken (DaisyUI `card`)

---

#### 5.4.5 `sections/weather`

- Aktuelles Wetter für Königslutter
- **API:** [Open-Meteo](https://open-meteo.com/) – **kostenlos, kein API-Key nötig**
- Koordinaten Königslutter: `lat=52.25, lon=10.82`
- Angezeigt werden: Temperatur, Wetterzustand, Icon (DaisyUI + Emoji oder SVG)
- Implementiert über `WeatherService` mit Angular `HttpClient` + RxJS
- `provideHttpClient()` in `app.config.ts` eintragen

---

### 5.5 `pages/impressum`

- Statische Seite mit vollständigen Pflichtangaben nach § 5 TMG:
  - Name & Anschrift des Inhabers
  - Kontaktdaten (Telefon, E-Mail)
  - Umsatzsteuer-ID (falls vorhanden)
- DaisyUI `prose`-Klassen für Typografie
- Kein Service nötig, rein statisches HTML

---

### 5.6 `pages/datenschutz`

- Statische Datenschutzerklärung nach DSGVO
- Abschnitte:
  - Verantwortlicher
  - Erhebung & Verarbeitung personenbezogener Daten
  - Cookies
  - Drittanbieter-Dienste (Google Maps, Open-Meteo)
  - Betroffenenrechte
  - Kontakt Datenschutzbeauftragter
- DaisyUI `prose`-Klassen für Typografie

---

## 6. Services

### 6.1 `WeatherService`

```typescript
// src/app/services/weather.service.ts
// Ruft aktuelle Wetterdaten von Open-Meteo ab (kein API-Key)
// Endpunkt: https://api.open-meteo.com/v1/forecast
//   ?latitude=52.25&longitude=10.82
//   &current=temperature_2m,weather_code,wind_speed_10m
// Gibt ein Observable<WeatherDisplay> zurück (model: weather.model.ts)
// WMO-Wettercodes werden intern auf deutsche Beschreibung + Emoji gemappt
```

### 6.2 `OpeningHoursService`

```typescript
// src/app/services/opening-hours.service.ts
// Liest Öffnungszeiten aus der statischen Konstante SCHEDULE (opening-hours.data.ts)
// Berechnet jede Minute via Angular Signal, ob die Bäckerei aktuell geöffnet ist
// Kein API-Key, keine externen Abhängigkeiten
```

> **Öffnungszeiten anpassen:** `src/app/data/opening-hours.data.ts` editieren.

---

## 7. Externe Dienste & API-Keys

### 7.1 Open-Meteo (Wetter) – kein Key nötig

- Basis-URL: `https://api.open-meteo.com/v1/forecast`
- Keine Registrierung, keine CORS-Probleme, kostenlos

### 7.2 Google Maps Embed (Karte) – kein Key nötig

- Kein API-Key für einfachen iframe-Embed
- URL-Muster: `https://maps.google.com/maps?q=Königslutter+am+Elm&output=embed&z=14`
- Adresse in `maps.ts` → `mapUrl` anpassen

### 7.3 Öffnungszeiten – statisch gepflegt

- Keine externe API, kein API-Key
- Datei: `src/app/data/opening-hours.data.ts`
- Einfach die Zeiten im Array anpassen und neu deployen

---

## 8. `app.config.ts` – finale Konfiguration

```typescript
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient()   // ← für WeatherService & OpeningHoursService
  ]
};
```

---

## 9. Umsetzungsreihenfolge (empfohlen)

| Schritt | Aufgabe |
|---|---|
| 1 | TailwindCSS v4 + DaisyUI v5 installieren & konfigurieren |
| 2 | `shared/header` + `shared/footer` erstellen |
| 3 | `app.html` auf Header/Router-Outlet/Footer reduzieren |
| 4 | Routen in `app.routes.ts` definieren |
| 5 | `pages/impressum` + `pages/datenschutz` als statische Seiten |
| 6 | `pages/home` Grundgerüst mit Section-Platzhaltern |
| 7 | `sections/hero` mit DaisyUI Carousel |
| 8 | `sections/about` mit Texten und Bildern |
| 9 | `WeatherService` + `sections/weather` |
| 10 | `sections/maps` mit Google Maps Embed |
| 11 | `OpeningHoursService` + `sections/opening-hours` |
| 12 | Responsive-Tests & Accessibility-Check |
| 13 | Datenschutzerklärung um Drittanbieter ergänzen |

---

## 10. Qualitätsrichtlinien

- **Alle Komponenten:** Standalone (`standalone: true` ist in Angular 20 der Default)
- **State:** Angular Signals statt klassischen Properties (wie im bestehenden `app.ts` bereits genutzt)
- **Templates:** Immer als separate `.html`-Datei (`templateUrl`), nie inline (`template`)
- **Styles:** Immer als separate `.css`-Datei (`styleUrl`), nie inline (`styles`)
- **Keine NgModules:** Alles über Standalone-Imports
- **Lazy Loading:** Alle Seiten-Komponenten per `loadComponent()`
- **Accessibility:** `aria`-Attribute, semantisches HTML (`<nav>`, `<main>`, `<footer>` etc.)
- **Prettier:** Bereits konfiguriert – vor Commits ausführen (`npx prettier --write .`)

---


*Letzte Aktualisierung: 2026-05-20*

