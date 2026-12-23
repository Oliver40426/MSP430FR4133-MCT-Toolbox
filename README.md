# MSP430FR4133 MCT Toolbox

<p align="center">
  <strong>Eine zentrale Entwicklungs- und Lernumgebung für den MSP430FR4133</strong>
  <br>
  Rechner · Pinbelegung · Konfiguration · C-Code · Beispiele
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

## Funktionen

| Kategorie | Funktionen |
|---|---|
| **Rechner** | Zahlensysteme, Logikoperationen, Bit-Manipulationen |
| **Timer & PWM** | Timer_A-Modi, PWM-Berechnungen und Simulation |
| **ADC** | ADC10_B, Berechnungen und Konfigurationshilfen |
| **Pinbelegung** | Pin-Referenz und Funktionsübersicht des LaunchPads |
| **Pin-Konfiguration** | GPIO und alternative Pin-Funktionen |
| **Schnittstellen** | UART, SPI und I²C |
| **Interrupts** | Interrupt-Grundlagen, ISR und Watchdog Timer |
| **LCD & JTAG** | LCD-Ansteuerung und Debug-Schnittstellen |
| **Low-Power** | Energiesparmodi des MSP430 |
| **Programmierung** | C-Grundlagen, Assembler und Codebeispiele |
| **Code-Werkzeuge** | Code-Konfiguration, Vergleich und Analyse |
| **Nachschlagewerk** | Formelsammlung, Fehlerdatenbank und Wissensbereich |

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
2. Projektdateien und den Ordner `back` zusammenhalten.
3. `MSP430_Toolbox.html` im Browser öffnen.

> [!IMPORTANT]
> Der Ordner `back` enthält lokal eingebundene Grafiken. Er muss sich im selben Verzeichnis wie die HTML-Datei befinden.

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
- Lokale Speicherung der Einstellungen

## Hinweise

Die Toolbox dient als Entwicklungs- und Lernhilfe. Berechnungen, Simulationen und generierte Codebeispiele sollten vor dem Einsatz auf realer Hardware geprüft werden. Maßgeblich bleiben das Datenblatt und die technischen Referenzunterlagen von Texas Instruments.

## Projektinformationen

| | |
|---|---|
| **Autor / Entwickler** | Oliver Lenz |
| **Entwicklungsbeginn** | 14.12.2026 |
| **Erstellung** | In Zusammenarbeit mit KI |
