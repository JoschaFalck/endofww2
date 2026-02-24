# WW2 Lernspiel — 1943 bis 1945

Ein interaktives Ego-Perspektiv-Lernspiel zum Zweiten Weltkrieg (1943–1945) für Schülerinnen und Schüler der 8. Klasse Mittelschule.

## Spielbeschreibung

Das Spiel ist ein Walking Simulator: Der Spieler erkundet historische 3D-Szenen in der Ich-Perspektive, liest interaktive Infotafeln und beantwortet Quizfragen. Am Ende steht eine Abschlussprüfung mit Zertifikat.

### Kapitel

| # | Titel | Schauplatz |
|---|-------|-----------|
| 1 | Stalingrad & die Wende | Ruinierte Stadtstraße, Winter 1942/43 |
| 2 | D-Day & die Westfront | Atlantikwall-Bunkeranlage, Normandie 1944 |
| 3 | Das Ende des Krieges | Reichstagsruine, Berlin April 1945 |
| 4 | Kapitulation & Nachkrieg | Konferenzzimmer Karlshorst, Mai 1945 |

### Steuerung

| Taste | Aktion |
|-------|--------|
| `WASD` / Pfeiltasten | Bewegen |
| Maus | Umsehen |
| `E` | Infotafel lesen |
| `ESC` | Pause |

## Technisches

- **Technologie:** Vanilla JavaScript + Three.js (via CDN/Importmap)
- **Build-Schritt:** Keiner — direkt im Browser lauffähig
- **Hosting:** GitHub Pages (statische Dateien)
- **Fortschritt:** Wird im Browser (`localStorage`) gespeichert
- **Anforderungen:** Moderner Desktop-Browser (Chrome, Firefox, Safari), Tastatur + Maus

## GitHub Pages einrichten

1. Repository auf GitHub pushen
2. *Settings → Pages → Source: Deploy from branch (main, / root)* auswählen
3. Das Spiel ist dann unter `https://<benutzername>.github.io/<repo-name>/` erreichbar

## Pädagogische Hinweise

- Lernziele: Kenntnisse zur Endphase des Zweiten Weltkriegs 1943–1945
- Bestehensschwelle Kapitel-Quiz: 3 von 5 Fragen (60 %)
- Bestehensschwelle Abschlusstest: 10 von 15 Fragen (67 %)
- Druckbares Zertifikat nach bestandenem Abschlusstest
- Fortschritt kann im Menü zurückgesetzt werden

## Bildnachweis

Historische Fotos: Wikimedia Commons, gemeinfrei / Public Domain.
(Bilder müssen noch in `assets/images/ch1–ch4/` eingefügt werden — die Infotafeln funktionieren auch ohne Bilder.)

## Lizenz

MIT License — frei verwendbar und anpassbar für Bildungszwecke.
