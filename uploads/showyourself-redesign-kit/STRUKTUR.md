# ShowYourself.me — Seitenstruktur für Claude Redesign

> Diese Datei beschreibt den **inhaltlichen und mechanischen Aufbau** der Website.
> Kein Design, kein Spacing, keine Farben übernehmen — alles neu.
> Die interaktiven Mechaniken sind als fertige Standalone-Dateien beigelegt.

---

## Seiten-Architektur (10 Sektionen + Footer)

```
01  Hero              ← Erster Eindruck, kein Scroll nötig
02  Statement         ← Sticky Scroll: Word Reveal
03  Audit             ← CTA-Sektion (Gratis Audit)
04  Transformation    ← Sticky Scroll: Before/After Slider
05  Drei Wege         ← Positionierung vs. Mitbewerber
06  Leistungen        ← Was wir machen
07  Vorgehen          ← Wie wir's machen (3 Schritte)
08  Studio            ← Wer wir sind
09  FAQ               ← Häufige Fragen
10  Kontakt           ← Formular / CTA
    Footer            ← Links, Impressum, Meta
```

---

## Navigation

- **Logo:** SHOWYOURSELF.ME (links)
- **Links:** Leistungen · Prozess · Studio · FAQ · Gratis Audit
- **CTA-Button:** Gespräch buchen (rechts, primär)
- **Verhalten:** Transparent über Hero, wird solid beim Scrollen (ab ~60px)

---

## 01 · Hero

**Zweck:** Sofortige Klarheit wer wir sind und für wen.

**Pflicht-Elemente:**
- Eyebrow: `Creative Studio · Nürnberg · seit 2024`
- Headline: `Dein Unternehmen. / Endlich sichtbar.` (2 Zeilen, erstes Gewicht leicht, zweites fett)
- Lead-Text: `Strategie, Stimme und Komposition machen wir selbst. Den Code baut die schnellste KI, die wir kriegen können. Schneller als Handarbeit. Präziser als jeder Baukasten.`
- 2 CTAs: `Gespräch buchen` (primär) + `Website-Audit anfragen` (sekundär)
- Metadata-Block: Disziplinen / Gründer / Tempo / Für wen (Label + Wert, hairline-getrennt)

**Mechanik:** Ader-Animation als Hintergrund → `ader-demo.html`

**Metadata:**
```
Disziplinen  →  Web · Branding · Foto · Video
Gründer      →  Léan Hocke · Niklas Bendel
Tempo        →  3–6 Wochen
Für wen      →  Mittelstand · Handwerk · Selbstständige
```

---

## 02 · Statement (Sticky Scroll)

**Zweck:** Emotionaler Weckruf — der Leser erkennt sich selbst.

**Mechanik:** Sticky Word Reveal → `sticky-word-reveal.html`
- Wrapper: `height: 200vh` damit Scroll-Raum entsteht
- Inner-Container: `position: sticky; top: 0; height: 100vh`
- Wörter bekommen `opacity` je nach Scroll-Fortschritt (0.12 → 1.0)
- Optional: Kapitel-Index links (I Sichtbarkeit / II Konsequenz / III Wahrheit)
- Optional: Progress-Anzeige unten (`000 / 100`)

**Text:**
```
Gerade jetzt sucht jemand nach einem Betrieb wie deinem.
Findet deinen Mitbewerber zuerst. Klickt. Bucht.
Du bekommst keine Absage. Du bekommst gar nichts.
Weil die, die nicht sichtbar sind, keine Anfragen kriegen.
Nicht weil dein Angebot schlechter ist.
Deine Website zeigt es nur niemandem.
```

---

## 03 · Audit

**Zweck:** Niedrigschwelliger Einstieg — kein Risiko, kein Verkaufsdruck.

**Elemente:**
- Headline: `Lass uns kurz draufschauen.`
- Body: Wir schauen uns deine Site an und geben dir konkrete Punkte — kostenlos, unverbindlich. Kommt kein Auftrag: auch gut.
- CTA: `Website-Audit anfragen` → Link zu Kontaktformular
- Zweiter Link: `Oder direkt Gespräch buchen`

---

## 04 · Transformation (Sticky Scroll + Before/After)

**Zweck:** Visuell zeigen was der Unterschied ist.

**Mechanik:** Scroll-gesteuerter Before/After Slider → `before-after-slider.html` (Variante B)
- Schieber-Position wird automatisch durch Scroll-Progress gesteuert
- Kurve: startet bei 90% → gleitet auf 10% → pendelt sich bei 50% ein
- Vorher: veraltete, typische Handwerker-Website (IE-Pastiche oder ähnlich)
- Nachher: neue ShowYourself.me-Qualität

**Headline:** `Gleicher Betrieb. Anderer Eindruck.`
**Subline:** `Gleicher Markt, gleiches Angebot. Wer würde wen anrufen?`

---

## 05 · Drei Wege (Positionierung)

**Zweck:** Einordnung zwischen Baukasten und Premium-Agentur.

**3 Positionen:**

| | AI-Baukasten | ShowYourself.me | Premium-Agentur |
|---|---|---|---|
| Zeit | 30 Min | 3–6 Wochen | 2–6 Monate |
| Preis | € | €€ | €€€€ |
| Ergebnis | Template wie 10.000 andere | Eigen gebaut, verkauft | Hochwertig, langer Vorlauf |

**Besonderheit:** ShowYourself.me in der Mitte als die offensichtliche Wahl positionieren.

**Texte:**
- Baukasten: `Sieht aus wie zehntausend andere. Tut den Job, bis ein Kunde sie mit einer echten vergleicht.`
- ShowYourself: `Strategie, Stimme und Komposition von Hand. Build AI-augmentiert auf Agentur-Niveau.`
- Agentur: `Lohnt sich ab größerem Marketing-Budget. Wenn du sechsstellig investierst, sind wir nicht der richtige Partner.`

---

## 06 · Leistungen

**Zweck:** Was genau wir liefern.

**Leistungen:**
1. **Web** — Konzept, Struktur, Design, Build. Kein Template.
2. **Branding** — Logo, Stimme, System. Damit die Site zur Marke passt.
3. **Foto** — Editorial, On-Brand. Bilder die aussehen als wären sie für dich gemacht.
4. **Video** — Bewegtbild für Web und Social. Kurzform, präzise.

**Querformat:** Alle vier können zusammen gebucht werden oder einzeln.

---

## 07 · Vorgehen (3 Schritte)

**Zweck:** Transparenz — was passiert nach der ersten Mail.

| Schritt | Titel | Kicker | Wann |
|---|---|---|---|
| 01 | Notiz | Erste Berührung | Tag 1 |
| 02 | Klärung | Ziel & Stimme | Woche 1–2 |
| 03 | Werk | Bauen & Übergeben | Woche 3–6 |

**Texte:**
- **Notiz:** Du schreibst uns ein paar Sätze. Wir schauen deine Site an und antworten mit konkreten Punkten, die du auch ohne uns ändern kannst. Keine Werbung, eine echte Mail.
- **Klärung:** 90 Minuten, vor Ort oder per Video. Wir hören was du eigentlich verkaufst. Am Ende hast du ein Briefing, das du auch ohne uns verstehst.
- **Werk:** Design, Code, Bilder, Bewegtbild. In zweiwöchigen Sprints. Alle paar Tage ein Zwischenstand zum Anfassen. Live nach Plan.

**Artefakte:**
- 01 → Audit, Antwort in 48h
- 02 → Briefing, Wireframe, Roadmap
- 03 → Site, System, Foto · Video

---

## 08 · Studio

**Zweck:** Vertrauen aufbauen — echte Menschen dahinter.

**Gründer:** Léan Hocke · Niklas Bendel

**Elemente:**
- Kurze Bio pro Person
- Was jede Person mitbringt
- Standort: Nürnberg
- Gegründet: 2024
- Optional: Foto / Portrait

---

## 09 · FAQ

**Fragen:**
1. Was kostet eine Website bei euch?
2. Wie lange dauert ein Projekt?
3. Ich habe noch keine Bilder / Texte — ist das ein Problem?
4. Macht ihr auch nur Branding / nur Web?
5. Was passiert nach dem Launch?
6. Arbeitet ihr auch mit Kunden außerhalb von Nürnberg?

*(Antworten aus bestehendem Inhalt übernehmen oder neu formulieren)*

---

## 10 · Kontakt

**Zweck:** Einstieg so einfach wie möglich machen.

**Elemente:**
- Headline: `Schreib uns ein paar Sätze.`
- Body: Kein Formular-Overhead. Einfach kurz beschreiben was du brauchst.
- Felder: Name · E-Mail · Kurzbeschreibung · Wie bist du auf uns gekommen?
- CTA: `Abschicken`
- Alternativ: Direkt-Link `hi@showyourself.me`

---

## Footer

**Elemente:**
- Logo: SHOWYOURSELF.ME
- Nav: Top · Leistungen · Prozess · Studio · Kontakt
- Meta: Studio Nürnberg · hi@showyourself.me
- Copyright: © 2026 ShowYourself.me
- Links: Impressum · Datenschutz

---

## Beigelegte Mechanik-Dateien

| Datei | Was sie kann |
|---|---|
| `ader.js` | Perlin-Noise Dot-Field Canvas, Maus-reaktiv. `createAder(element, opts)` |
| `ader-demo.html` | Lauffähige Demo der Ader-Animation |
| `sticky-word-reveal.html` | Sticky Scroll + Word-by-Word Opacity Reveal, Vanilla JS |
| `before-after-slider.html` | Manueller Slider (Variante A) + Scroll-gesteuerter Slider (Variante B) |
| `section-reveal.js` | IntersectionObserver Fade-in für normale Sektionen. `class="reveal"` |

---

## Was beim Redesign NICHT übernehmen

- Helvetica Neue, Strikt-SW (Schwarz-Weiß) → freie Entscheidung
- 8px-Grid-Spacing → neu definieren
- Die Farbtokens (TOKENS/THEME-Objekte) → neu definieren
- Die Tweak-Panel-Varianten (das war für Exploration, nicht Produktion)
- React/JSX → Framework-Wahl offen

---

*Stand: 2026-05-17 — Basis: showyourselfV4*
