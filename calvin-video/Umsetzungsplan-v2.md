# Umsetzungsplan v2: Erklärvideo "Wie wird aus Luft Zucker?" (Calvin-Zyklus)

Aufgabe (M6, Aufgabe 2): Storyboard für ein Erklärvideo, das den Calvin-Zyklus visualisiert und erklärt.
Neu gegenüber v1: **Tafelbild-Stil** statt Roboter-Fabrik, **Frage-Antwort-Reise** statt Fabrik-Erzählung.
Umsetzung: eigene Code-Animation (HTML-Canvas, gerendert mit Playwright und ffmpeg). Kein KI-Video-Dienst nötig, alle Anzahlen sind exakt.

---

## 1. Überblick

| Punkt | Festlegung |
|---|---|
| Titel | Wie wird aus Luft Zucker? Der Calvin-Zyklus |
| Länge | ca. 1:50 bis 2:00 (Titel, 7 Szenen, Legende) |
| Format | 16:9, 1080p, 24 fps, MP4 (H.264) |
| Stil | Tafelbild / Whiteboard: heller Hintergrund, Filzstift-Optik, Schrift wird "angeschrieben", Linien werden "gezeichnet" |
| Erzählidee | Eine Leitfrage am Anfang, eine Reise des CO₂ durch die drei Stufen, die Antwort am Ende |
| Sprecher | Deutsch, ruhig, sachlich, ca. 130 Wörter pro Minute (Untertitel sind im Video) |

### Ziel des Videos
Nach dem Video können Zuschauer die Leitfrage beantworten und die drei Stufen nennen und erklären:
1. CO₂-Fixierung (Carboxylierung)
2. Reduktion
3. Regeneration des CO₂-Akzeptors

---

## 2. Dramaturgie (Frage-Antwort-Reise)

| Teil | Funktion |
|---|---|
| Titel + Szene 1 | Frage stellen: Wie wird aus CO₂ in der Luft Zucker? Ort: Pflanzenzelle, Chloroplast, Stroma |
| Szene 2 | Überblick: drei Stufen als Kreislauf, Startmaterial vorstellen |
| Szenen 3 bis 6 | Reise durch die Stufen, jede Szene zeigt eine C-Bilanz an der Seite |
| Szene 7 | Antwort: Zusammenfassung und Gesamtgleichung |
| Legende | Zeichen- und Farbcode, Merksatz |

Roter Faden: Der Zähler "C-Bilanz" am rechten Rand zeigt in jeder Szene, dass keine C-Atome verloren gehen (15 C + 3 C = 18 C, dann 6 × C₃, dann 5 × C₃ = 15 C, dann 3 × C₅ = 15 C).

---

## 3. Fachlicher Hintergrund (Prüfstand für jede Szene)

Ort: Stroma der Chloroplasten. Der Zyklus ist lichtunabhängig, braucht aber ATP und NADPH aus der Lichtreaktion.

**Bilanz für 3 CO₂ (ein Durchlauf, wie in der Abbildung des Materials):**

| Schritt | Menge | Kohlenstoffbilanz |
|---|---|---|
| Start | 3 Ribulose-1,5-bisphosphat (RuBP, C₅) | 15 C |
| plus 3 CO₂ (Rubisco) | 3 instabile C₆ | 18 C |
| Zerfall | 6 Phosphoglycerat (PGS, C₃) | 18 C |
| Reduktion (NADPH, ATP) | 6 Triosephosphat (C₃) | 18 C |
| Ausschleusung | 1 Triosephosphat verlässt den Zyklus | 3 C |
| Regeneration (ATP) | 5 C₃ werden zu 3 C₅ | 15 C |

**Gesamtgleichung (Material):**
6 CO₂ + 12 NADPH + H⁺ + 18 ATP → C₆H₁₂O₆ + 12 NADP⁺ + 18 ADP + 18 Pᵢ + 6 H₂O
(Mit dem Material der Lehrkraft abgleichen: In vielen Lehrbüchern steht links 12 H⁺.)

**Hinweis Glucose:** Für ein Glucosemolekül (6 C) braucht es 2 Triosephosphat, also 2 Durchläufe mit je 3 CO₂. Das Video zeigt dazu einen Sechsring, der sich pro Durchlauf zur Hälfte füllt (Szene 5). Sprechertext erwähnt es.

**Vereinfachungen (bewusst):** Das CO₂ wird nur als ein C-Atom in der Kette gezeigt (die Sauerstoffatome fallen weg). Phosphatgruppen sind nicht gezeichnet, nur die C-Atome.

---

## 4. Zeichen- und Farbcode (Filzstiftfarben)

| Fachbegriff | Zeichen im Video | Farbe |
|---|---|---|
| CO₂ | kleines Männchen: graues C mit zwei roten O, mit Augen | grau/rot |
| Rubisco | lila Blob mit Augen und Greifarm, Beschriftung "Rubisco" | lila |
| RuBP (C₅) | Kette aus 5 verbundenen C-Atomen | blau |
| Phosphoglycerat (PGS, C₃) | Kette aus 3 C-Atomen | orange |
| Triosephosphat (C₃) | Kette aus 3 C-Atomen | türkis |
| ATP / ADP + Pᵢ | Marke "ATP" (gold), verbraucht "ADP+Pᵢ" (grau) | gold/grau |
| NADPH / NADP⁺ | Marke "NADPH" (grün), verbraucht "NADP⁺" (blass) | grün |
| Glucose | Sechseck aus 6 C-Atomen | türkis/gelb |
| Stufen im Kreislauf | 1 Fixierung orange, 2 Reduktion türkis, 3 Regeneration blau | |

Der Kreislauf-Kasten rechts markiert in jeder Szene die aktuelle Stufe farbig.

---

## 5. Werkzeuge und Ablauf

| Phase | Werkzeug | Aufgabe |
|---|---|---|
| 1 | Claude | Plan, Sprechertext, Zeitplan |
| 2 | `anim2/index.html` (Canvas) | Animation aller Szenen, Untertitel, Beschriftungen |
| 3 | `anim2/render.js` (Playwright + ffmpeg) | Frames rendern, MP4 erzeugen |
| 4 | Aufnahme oder KI-Stimme | Sprechertext einsprechen |
| 5 | CapCut / DaVinci Resolve | Ton unterlegen, Feinschnitt (optional) |

Änderungen an Szenen: Datei `anim2/index.html` anpassen, neu rendern.

---

## 6. Szenen im Detail

Die Szenenlänge richtet sich nach der Sprechzeit (Wörter / 130 pro Minute + 1,5 s Puffer).

### Titel (5 s)
Bild: "Wie wird aus Luft Zucker?" wird angeschrieben, darunter "Der Calvin-Zyklus". Unten: CO₂-Männchen, Pfeil, Fragezeichen, Sechseck (Glucose).

### Szene 1: Die Frage und der Ort
**Sprechertext:** Wie wird aus CO₂ in der Luft Zucker? Das passiert im Stroma der Chloroplasten, im Calvin-Zyklus. ATP und NADPH aus der Lichtreaktion liefern die Energie.
**Bild:** Pflanzenzelle wird gezeichnet, CO₂-Männchen kommt von links. Chloroplast erscheint, Kamera zoomt hinein. Grana ("Lichtreaktion") und Stroma werden beschriftet. ATP- und NADPH-Marken wandern ins Stroma.

### Szene 2: Drei Stufen und das Startmaterial
**Sprechertext:** Der Zyklus hat drei Stufen: Fixierung, Reduktion und Regeneration. Wir starten mit drei Molekülen Ribulose-1,5-bisphosphat, kurz RuBP, mit je fünf C-Atomen, und mit drei CO₂.
**Bild:** Kreislaufdiagramm mit drei Pfeilen wird gezeichnet, schrumpft nach rechts oben. Links entstehen 3 blaue Fünferketten, dann kommen 3 CO₂-Männchen. C-Bilanz: Start 15 C, plus 3 C.

### Szene 3: Stufe 1, Fixierung
**Sprechertext:** Stufe eins, die Fixierung: Das Enzym Rubisco bindet jedes CO₂ an ein RuBP. Der instabile C₆-Körper zerfällt sofort in zwei C₃-Körper, das Phosphoglycerat, kurz PGS. Aus fünfzehn plus drei C-Atomen werden so sechs PGS mit je drei C-Atomen.
**Bild:** Rubisco trägt nacheinander jedes CO₂ an eine Fünferkette. Die Kette hat 6 Atome, wackelt, blitzt ("instabil: C₆") und teilt sich in zwei orange Dreierketten. Ende: 6 orange Dreierketten. C-Bilanz: 15 C + 3 C = 18 C.

### Szene 4: Stufe 2, Reduktion
**Sprechertext:** Stufe zwei, die Reduktion: NADPH reduziert das PGS, ATP liefert dabei Energie. Es entsteht Glycerinaldehyd-3-phosphat, kurz Triosephosphat.
**Bild:** Aus dem Kasten "Lichtreaktion" fliegen NADPH und ATP zu jeder der 6 Ketten, werden zu NADP⁺ bzw. ADP+Pᵢ und fliegen zurück. Jede Kette wird türkis.

### Szene 5: Ausschleusung
**Sprechertext:** Von sechs Triosephosphat verlässt eines den Zyklus. Daraus wird später Glucose aufgebaut. Für ein Glucosemolekül sind zwei Durchläufe nötig.
**Bild:** Gestrichelter Rahmen "Zyklus". Eine türkise Dreierkette verlässt ihn, ihre 3 Atome besetzen 3 Ecken eines Sechsecks. Die anderen 3 Ecken bleiben gestrichelt: "2. Durchlauf". 5 Ketten bleiben.

### Szene 6: Stufe 3, Regeneration
**Sprechertext:** Stufe drei, die Regeneration: Die übrigen fünf Triosephosphat, also fünfzehn C-Atome, werden unter ATP-Verbrauch zu drei RuBP umgebaut. Der CO₂-Akzeptor ist wieder da.
**Bild:** Die 15 Atome der 5 türkisen Ketten lösen ihre Bindungen, wandern und verbinden sich zu 3 blauen Fünferketten. Drei ATP-Marken werden verbraucht. Pfeil zurück zum Start.

### Szene 7: Die Antwort
**Sprechertext:** Die Antwort: Aus sechs CO₂, zwölf NADPH und achtzehn ATP entsteht ein Glucosemolekül, dazu Wasser. Merke: fixieren, reduzieren, regenerieren.
**Bild:** "Frage: Wie wird aus Luft Zucker?" und die drei Stufen als Antwortliste, darunter die Gesamtgleichung, rechts ein leuchtendes Glucose-Sechseck.

### Legende (9 s)
Alle Zeichen mit Fachbegriff (Abschnitt 4) und der Merksatz "Fixieren · Reduzieren · Regenerieren".

---

## 7. Sprechertext komplett (zum Aufnehmen)

1. Wie wird aus CO₂ in der Luft Zucker? Das passiert im Stroma der Chloroplasten, im Calvin-Zyklus. ATP und NADPH aus der Lichtreaktion liefern die Energie.
2. Der Zyklus hat drei Stufen: Fixierung, Reduktion und Regeneration. Wir starten mit drei Molekülen Ribulose-1,5-bisphosphat, kurz RuBP, mit je fünf C-Atomen, und mit drei CO₂.
3. Stufe eins, die Fixierung: Das Enzym Rubisco bindet jedes CO₂ an ein RuBP. Der instabile C₆-Körper zerfällt sofort in zwei C₃-Körper, das Phosphoglycerat, kurz PGS. Aus fünfzehn plus drei C-Atomen werden so sechs PGS mit je drei C-Atomen.
4. Stufe zwei, die Reduktion: NADPH reduziert das PGS, ATP liefert dabei Energie. Es entsteht Glycerinaldehyd-3-phosphat, kurz Triosephosphat.
5. Von sechs Triosephosphat verlässt eines den Zyklus. Daraus wird später Glucose aufgebaut. Für ein Glucosemolekül sind zwei Durchläufe nötig.
6. Stufe drei, die Regeneration: Die übrigen fünf Triosephosphat, also fünfzehn C-Atome, werden unter ATP-Verbrauch zu drei RuBP umgebaut. Der CO₂-Akzeptor ist wieder da.
7. Die Antwort: Aus sechs CO₂, zwölf NADPH und achtzehn ATP entsteht ein Glucosemolekül, dazu Wasser. Merke: fixieren, reduzieren, regenerieren.

---

## 8. Qualitätscheck vor dem Export

**Fachlich (Pflicht):**
- [ ] Szene 2: genau 3 blaue Ketten mit je 5 Atomen und 3 CO₂
- [ ] Szene 3: Aus 3 Sechserketten werden 6 Dreierketten
- [ ] Szene 4: Alle 6 Ketten erhalten NADPH und ATP, beide werden verbraucht
- [ ] Szene 5: 1 Kette geht raus, 5 bleiben, Sechseck zur Hälfte gefüllt
- [ ] Szene 6: Aus 5 Dreierketten (15 Atome) werden 3 Fünferketten (15 Atome)
- [ ] C-Bilanz-Zahlen stimmen mit Abschnitt 3 überein
- [ ] Fachbegriffe und Gleichung stimmen mit dem Material überein

**Technisch:**
- [ ] Farbcode in allen Szenen gleich
- [ ] Untertitel passen zum Sprechertext, Schrift lesbar
- [ ] Ton und Bild synchron (nach Vertonung)
- [ ] Export MP4, 1080p

---

## 9. Abgabe

- Storyboard: Szenentabelle aus Abschnitt 6 (Bild, Sprechertext).
- Video: `calvin-video/out/Calvin-Zyklus-Tafelbild.mp4`.
- Legende und Fachbegriffe: Abschnitt 4 als Folie am Videoende (ist im Video enthalten).
- Anmerkung an die Lehrkraft: Die Umsetzung erfolgte statt mit Legetechnik als animiertes Tafelbild, die Handlungsschritte folgen dem Info-Text von M6.
