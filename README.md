# MSP430FR4133 MCT Toolbox

<p align="center">
  <strong>Eine zentrale Entwicklungs- und Lernumgebung für den MSP430FR4133</strong>
  <br>
  Rechner · Pinbelegung · Konfiguration · Simulation · C-Code · Beispiele
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Platform-MSP430FR4133-007ACC?style=for-the-badge" alt="MSP430FR4133">
  <img src="https://img.shields.io/badge/Interface-Web%20Application-239B56?style=for-the-badge" alt="Web Application">
  <img src="https://img.shields.io/badge/Mode-Offline-6C5CE7?style=for-the-badge" alt="Offline">
  <img src="https://img.shields.io/badge/Language-DE%20%7C%20EN-E67E22?style=for-the-badge" alt="German and English">
</p>

Die **MSP430FR4133 MCT Toolbox** ist eine browserbasierte Sammlung technischer Werkzeuge für die Arbeit mit dem [MSP430FR4133](https://www.ti.com/product/MSP430FR4133) und dem [MSP-EXP430FR4133 LaunchPad](https://www.ti.com/tool/MSP-EXP430FR4133).

Sie kombiniert Berechnungswerkzeuge, Hardware-Referenzen, Konfigurationshilfen, Codebeispiele und Simulationen in einer gemeinsamen Oberfläche. Die Anwendung läuft lokal im Browser und kann vollständig offline verwendet werden.

---

## Übersicht

<p align="center">
  <img src="docs/images/dashboard.png" alt="Hauptoberfläche der MCT Toolbox" width="95%">
  <br>
  <em>Hauptoberfläche der MSP430FR4133 MCT Toolbox</em>
</p>

## Neu in Version 1.1.0

- **Register Explorer** mit durchsuchbarer Registerstruktur und Detailansicht
- **Überarbeitete Fehlerdatenbank** mit Kategoriefiltern, Suche, Ursachen und Lösungen
- **Simulatoren** für Timer und Interrupts sowie ein Protokoll-Visualizer für UART, SPI und I²C
- **Code-Werkzeuge** zum Formatieren, Prüfen, Analysieren und Vergleichen
- **UART-Baudratenrechner** und Schnittstellen-Konfigurator
- **Erweiterte englische Oberfläche** mit Erklärungen, Ergebnissen und Codebeispielen
- **Verbesserte Farbschemata** mit getrennten Farben für Hell und Dunkel
- **Eigene Einstellungen** speichern und importieren

## Funktionen

| Kategorie | Funktionen |
|---|---|
| **Rechner** | Zahlensysteme, Logikoperationen, Bit-Manipulationen, Elektronik |
| **Timer & PWM** | Timer_A-Modi, PWM-Berechnungen und Simulation |
| **ADC** | ADC10_B, Berechnungen und Konfigurationshilfen |
| **Pinbelegung** | Pin-Referenz und Funktionsübersicht des LaunchPads |
| **Pin-Konfiguration** | GPIO und alternative Pin-Funktionen |
| **Schnittstellen** | UART, SPI, I²C, Baudratenrechner und Protokoll-Visualizer |
| **Interrupts** | Interrupt-Grundlagen, ISR, Watchdog Timer und Simulation |
| **LCD & JTAG** | LCD-Ansteuerung und Debug-Schnittstellen |
| **Low-Power** | Energiesparmodi und Konfigurator |
| **Programmierung** | C-Grundlagen, Assembler und Codebeispiele |
| **Code-Werkzeuge** | Code-Generierung, Formatierung, Vergleich und Analyse |
| **Nachschlagewerk** | Register Explorer, Formelsammlung, Fehlerdatenbank und Wissensbereich |

## Einblicke in die Oberfläche

<p align="center">
  <strong>Rechner</strong>
  <br>
  <img src="docs/images/rechner.png" alt="Rechner der MCT Toolbox" width="90%">
</p>

<p align="center">
  <strong>Pinbelegung</strong>
  <br>
  <img src="docs/images/pinbelegung.png" alt="Pinbelegung des MSP430FR4133 LaunchPads" width="90%">
</p>

<p align="center">
  <strong>Konfiguration</strong>
  <br>
  <img src="docs/images/konfiguration.png" alt="Konfigurationswerkzeuge der MCT Toolbox" width="90%">
</p>

## Verwendung

Die Toolbox benötigt keine Installation und keinen Webserver.

1. Repository herunterladen oder klonen.
2. Projektdateien und die Ordner `back` und `js` zusammenhalten.
3. `MSP430_Toolbox.html` im Browser öffnen.

> [!IMPORTANT]
> Die Ordner `back` (Grafiken) und `js` (Register Explorer) müssen sich im selben Verzeichnis wie die HTML-Datei befinden.

## Einstellungen speichern

Sprache, Hell- oder Dunkelmodus, Farbschema sowie Hintergrund-, Flächen- und Schriftfarbe werden automatisch im Browser gespeichert und beim nächsten Öffnen wieder angewendet.

Unter **Benutzerdefinierte Einstellungen** kannst du sie zusätzlich als Datei sichern:

- **Speichern** lädt die aktuellen Einstellungen als `config.txt` herunter.
- **Importieren** liest eine `config.txt` ein und wendet sie sofort an.
- **Farben zurücksetzen** stellt alle Standardeinstellungen wieder her (Deutsch, Dunkelmodus, Standardfarben).

Die `config.txt` wird nicht automatisch aktualisiert oder geladen. So lassen sich Einstellungen zum Beispiel auf einen anderen Rechner übertragen.

## Technische Grundlage

| Eigenschaft | Wert |
|---|---|
| Zielcontroller | MSP430FR4133 |
| Entwicklungsboard | MSP-EXP430FR4133 LaunchPad |
| Entwicklungsumgebung | TI Code Composer Studio |
| Technologien | HTML, CSS, JavaScript |
| Ausführung | Webbrowser |
| Internetverbindung | Nicht erforderlich |

## Oberfläche und Bedienung

- Dunkles und helles Farbschema
- Anpassbare Farben
- Deutsche und englische Benutzeroberfläche
- Responsive Darstellung für Desktop und Mobilgeräte
- Kopierfunktionen für Codebeispiele
- Lokale Speicherung, Export und Import der Einstellungen

## Hinweise

Die Toolbox dient als Entwicklungs- und Lernhilfe. Berechnungen, Simulationen und generierte Codebeispiele sollten vor dem Einsatz auf realer Hardware geprüft werden. Maßgeblich bleiben das Datenblatt und die technischen Referenzunterlagen von Texas Instruments.

## Projektinformationen

| | |
|---|---|
| **Autor / Entwickler** | Oliver Lenz |
| **Entwicklungsbeginn** | 14.12.2026 |
| **Erstellung** | In Zusammenarbeit mit KI |
