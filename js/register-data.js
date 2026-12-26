window.MSP430_REGISTER_DATA = {
  "modules": [
    {
      "name": "Core_Registers",
      "seite": "15-22",
      "register": [
        {"name": "R0/PC", "funktion": "Programmzähler", "einstellmoeglichkeiten": "Programmposition beobachten", "hinweise": "CPU-Register (16-Bit)"},
        {"name": "R1/SP", "funktion": "Stack Pointer", "einstellmoeglichkeiten": "Stackposition beobachten", "hinweise": "CPU-Register (16-Bit)"},
        {
          "name": "R2/SR",
          "funktion": "Statusregister",
          "einstellmoeglichkeiten": "Zugriff: __bis_SR_register(), __bic_SR_register()",
          "hinweise": "CPU-Register / Flags",
          "unterregister": [
            {"name": "V", "funktion": "Overflow-Bit (Überlauf bei vorzeichenbehafteter Rechnung)"},
            {"name": "SCG1", "funktion": "System clock generator 1", "einstellmoeglichkeiten": "Teil der LPM-Bits"},
            {"name": "SCG0", "funktion": "System clock generator 0 (schaltet FLL ab)", "einstellmoeglichkeiten": "1 = FLL aus"},
            {"name": "OSCOFF", "funktion": "Oscillator Off", "einstellmoeglichkeiten": "1 = XT1 aus (LPM4)"},
            {"name": "CPUOFF", "funktion": "CPU off", "einstellmoeglichkeiten": "1 = CPU steht (LPM0)"},
            {"name": "GIE", "funktion": "General interrupt enable", "einstellmoeglichkeiten": "__enable_interrupt()"},
            {"name": "N", "funktion": "Negative-Bit"},
            {"name": "Z", "funktion": "Zero-Bit"},
            {"name": "C", "funktion": "Carry-Bit"}
          ]
        },
        {"name": "R3", "funktion": "Konstanten-Generator 2", "einstellmoeglichkeiten": "Feste Konstanten (0, 1, 2, 4, 8, -1)", "hinweise": "CPU-Register (Konstantengenerator)"},
        {"name": "R4-R15", "funktion": "Allgemeine Arbeitsregister", "einstellmoeglichkeiten": "Daten- und Adressspeicherung im schnellen Zugriff", "hinweise": "CPU-Register"}
      ]
    },
    {
      "name": "ADC",
      "seite": "107-122",
      "register": [
        {
          "name": "ADCCTL0",
          "funktion": "ADC-Grundsteuerung 0",
          "einstellmoeglichkeiten": "ADCSHT, ADCMSC, ADCON, ADCENC, ADCSC",
          "hinweise": "Steuerung von Sample/Hold, Konvertierung und Freigabe",
          "unterregister": [
            {"name": "ADCSHT", "funktion": "Sample-and-Hold-Zeit", "einstellmoeglichkeiten": "0=4, 1=8, 2=16, 3=32, 4=64, 5=96, 6=128, 7=192, 8=256, 9=384, 10=512, 11=768, 12-15=1024 ADCCLK"},
            {"name": "ADCMSC", "funktion": "Mehrfachwandlung ohne neuen Trigger", "einstellmoeglichkeiten": "1 = automatisch weiter"},
            {"name": "ADCON", "funktion": "ADC einschalten", "einstellmoeglichkeiten": "1 = an"},
            {"name": "ADCENC", "funktion": "Wandlung freigeben", "einstellmoeglichkeiten": "die meisten Einstellungen nur bei ADCENC = 0 ändern"},
            {"name": "ADCSC", "funktion": "Wandlung per Software starten", "einstellmoeglichkeiten": "wird automatisch zurückgesetzt"}
          ]
        },
        {
          "name": "ADCCTL1",
          "funktion": "ADC-Grundsteuerung 1",
          "einstellmoeglichkeiten": "ADCSHS, ADCSHP, ADCISSH, ADCDIV, ADCSSEL, ADCCONSEQ, ADCBUSY",
          "hinweise": "Taktquelle, Teiler und Trigger-Modus",
          "unterregister": [
            {"name": "ADCSHS", "funktion": "Triggerquelle für Sample-and-Hold", "einstellmoeglichkeiten": "0 = ADCSC, 1-3 = Hardware-Trigger (siehe Datenblatt)"},
            {"name": "ADCSHP", "funktion": "Sample-Signal aus Sample-Timer", "einstellmoeglichkeiten": "1 = Pulse-Mode"},
            {"name": "ADCISSH", "funktion": "Sample-Signal invertieren", "einstellmoeglichkeiten": "0 = normal"},
            {"name": "ADCDIV", "funktion": "Taktteiler", "einstellmoeglichkeiten": "/1 bis /8"},
            {"name": "ADCSSEL", "funktion": "Taktquelle", "einstellmoeglichkeiten": "0 = MODCLK, 1 = ACLK, 2/3 = SMCLK"},
            {"name": "ADCCONSEQ", "funktion": "Wandlungsmodus", "einstellmoeglichkeiten": "0 = Einzelkanal, 1 = Sequenz, 2 = Einzelkanal wiederholt, 3 = Sequenz wiederholt"},
            {"name": "ADCBUSY", "funktion": "ADC arbeitet gerade", "einstellmoeglichkeiten": "nur lesen"}
          ]
        },
        {
          "name": "ADCCTL2",
          "funktion": "ADC-Grundsteuerung 2",
          "einstellmoeglichkeiten": "ADCPDIV, ADCRES, ADCDF, ADCSR",
          "hinweise": "Prä-Teiler, Auflösung und Datenformat",
          "unterregister": [
            {"name": "ADCPDIV", "funktion": "Vorteiler", "einstellmoeglichkeiten": "0 = /1, 1 = /4, 2 = /64"},
            {"name": "ADCRES", "funktion": "Auflösung", "einstellmoeglichkeiten": "0 = 8 Bit, 1 = 10 Bit"},
            {"name": "ADCDF", "funktion": "Datenformat", "einstellmoeglichkeiten": "0 = unsigned, 1 = Zweierkomplement"},
            {"name": "ADCSR", "funktion": "Abtastrate / Referenzpuffer", "einstellmoeglichkeiten": "0 = bis 200 ksps, 1 = bis 50 ksps (stromsparend)"}
          ]
        },
        {"name": "ADCLO", "funktion": "ADC Window Comparator Low Threshold", "einstellmoeglichkeiten": "0x0000 bis 0x03FF (10 Bit, unsigned)", "hinweise": "Untere Schwelle für den Fenstorkomparator"},
        {"name": "ADCHI", "funktion": "ADC Window Comparator High Threshold", "einstellmoeglichkeiten": "0x0000 bis 0x03FF (10 Bit, unsigned)", "hinweise": "Obere Schwelle für den Fenstorkomparator"},
        {
          "name": "ADCMCTL0",
          "funktion": "ADC Memory Control 0",
          "einstellmoeglichkeiten": "ADCSREF, ADCINCH",
          "hinweise": "Auswahl von Referenzspannung und Eingangskanal",
          "unterregister": [
            {"name": "ADCSREF", "funktion": "Referenz VR+ / VR-", "einstellmoeglichkeiten": "0 = DVCC/DVSS, 1 = VREF/DVSS (Details und weitere Werte im User's Guide)"},
            {"name": "ADCINCH", "funktion": "Eingangskanal", "einstellmoeglichkeiten": "0-9 = A0-A9, danach interne Kanäle (Temperatur, Referenz, DVSS, DVCC)"}
          ]
        },
        {"name": "ADCMEM0", "funktion": "ADC Conversion Memory 0", "einstellmoeglichkeiten": "0x0000 bis 0x03FF (10 Bit)", "hinweise": "Speicher für den gewandelten ADC-Wert"},
        {
          "name": "ADCIE",
          "funktion": "ADC Interrupt Enable",
          "einstellmoeglichkeiten": "ADCTOVIE, ADCOVIE, ADCHIIE, ADCLOIE, ADCINIE, ADCIE0",
          "hinweise": "Freigabe von ADC-Interrupts und Schwellen",
          "unterregister": [
            {"name": "ADCTOVIE", "funktion": "Interrupt: Wandlungszeit-Überlauf", "einstellmoeglichkeiten": "1 = frei"},
            {"name": "ADCOVIE", "funktion": "Interrupt: ADCMEM0 überschrieben", "einstellmoeglichkeiten": "1 = frei"},
            {"name": "ADCHIIE", "funktion": "Interrupt: Wert über ADCHI", "einstellmoeglichkeiten": "1 = frei"},
            {"name": "ADCLOIE", "funktion": "Interrupt: Wert unter ADCLO", "einstellmoeglichkeiten": "1 = frei"},
            {"name": "ADCINIE", "funktion": "Interrupt: Wert im Fenster", "einstellmoeglichkeiten": "1 = frei"},
            {"name": "ADCIE0", "funktion": "Interrupt: Wandlung fertig", "einstellmoeglichkeiten": "1 = frei"}
          ]
        },
        {
          "name": "ADCIFG",
          "funktion": "ADC Interrupt Flag [Memory Mapped]",
          "einstellmoeglichkeiten": "ADCTOVIFG, ADCOVIFG, ADCHIIFG, ADCLOIFG, ADCINIFG, ADCIFG0",
          "hinweise": "Status-Flags des ADC",
          "unterregister": [
            {"name": "ADCTOVIFG", "funktion": "Wandlungszeit-Überlauf"},
            {"name": "ADCOVIFG", "funktion": "Ergebnis überschrieben"},
            {"name": "ADCHIIFG", "funktion": "Über oberer Schwelle"},
            {"name": "ADCLOIFG", "funktion": "Unter unterer Schwelle"},
            {"name": "ADCINIFG", "funktion": "Innerhalb des Fensters"},
            {"name": "ADCIFG0", "funktion": "Neues Ergebnis in ADCMEM0", "einstellmoeglichkeiten": "wird beim Lesen von ADCMEM0 gelöscht"}
          ]
        },
        {"name": "ADCIV", "funktion": "ADC Interrupt Vector Word", "einstellmoeglichkeiten": "0x02 OV, 0x04 TOV, 0x06 HI, 0x08 LO, 0x0A IN, 0x0C IFG0", "hinweise": "Automatische Vektorermittlung für ISRs"}
      ]
    },
    {
      "name": "Backup_Memory",
      "seite": "46-48",
      "register": [
        {"name": "BAKMEM0-BAKMEM15", "funktion": "Battery Backup Memory", "einstellmoeglichkeiten": "Daten speichern und auslesen (16 Register)", "hinweise": "Bleibt in LPM3.5 erhalten, solange versorgt"}
      ]
    },
    {
      "name": "Capacitive_Touch_IO_0",
      "seite": "107-122",
      "register": [
        {
          "name": "CAPTIO0CTL",
          "funktion": "Capacitive Touch 0 Control Register",
          "einstellmoeglichkeiten": "CAPTIO, CAPTIOEN, CAPTIOPOSEL, CAPTIOPISEL",
          "hinweise": "Steuerung der kapazitiven Touch-Eingänge",
          "unterregister": [
            {"name": "CAPTIO", "funktion": "CapTouchIO state (Zustand, nur lesen)"},
            {"name": "CAPTIOEN", "funktion": "CapTouchIO Enable", "einstellmoeglichkeiten": "1 = an"},
            {"name": "CAPTIOPOSEL", "funktion": "Port-Auswahl (POSEL3..0)", "einstellmoeglichkeiten": "Nummer des Ports"},
            {"name": "CAPTIOPISEL", "funktion": "Pin-Auswahl (PISEL2..0)", "einstellmoeglichkeiten": "0-7"}
          ]
        }
      ]
    },
    {
      "name": "CRC16",
      "seite": "46-48",
      "register": [
        {"name": "CRCDI", "funktion": "CRC Data In Register", "einstellmoeglichkeiten": "0x0000 bis 0xFFFF", "hinweise": "Einspeisung von Daten zur CRC-Berechnung (im Datenblatt: CRC16DI)"},
        {"name": "CRCDIRB", "funktion": "CRC Data In Reverse Byte", "einstellmoeglichkeiten": "0x0000 bis 0xFFFF", "hinweise": "Dateneingabe mit umgekehrter Bitreihenfolge je Byte"},
        {"name": "CRCINIRES", "funktion": "CRC Initialisierung und Ergebnis", "einstellmoeglichkeiten": "Startwert meist 0xFFFF", "hinweise": "Vor Berechnung Seed schreiben, danach Ergebnis lesen"},
        {"name": "CRCRESR", "funktion": "CRC Result Reverse", "einstellmoeglichkeiten": "nur lesen", "hinweise": "Ergebnis bitgespiegelt"}
      ]
    },
    {
      "name": "CS_Clock_System",
      "seite": "49-74",
      "register": [
        {
          "name": "CSCTL0",
          "funktion": "CS Control 0: DCO-Abgleich",
          "einstellmoeglichkeiten": "DCO, MOD",
          "hinweise": "Wird von der FLL automatisch eingestellt",
          "unterregister": [
            {"name": "MOD", "funktion": "Modulationszähler", "einstellmoeglichkeiten": "0-31"},
            {"name": "DCO", "funktion": "DCO-Abstimmstufe", "einstellmoeglichkeiten": "0-511"}
          ]
        },
        {
          "name": "CSCTL1",
          "funktion": "CS Control 1: DCO-Bereich",
          "einstellmoeglichkeiten": "DCOFTRIMEN, DCOFTRIM, DCORSEL, DISMOD",
          "hinweise": "Frequenzbereich des DCO",
          "unterregister": [
            {"name": "DCOFTRIMEN", "funktion": "Frequenz-Trim freigeben"},
            {"name": "DCOFTRIM", "funktion": "Frequenz-Trim", "einstellmoeglichkeiten": "0-7"},
            {"name": "DCORSEL", "funktion": "DCO-Frequenzbereich", "einstellmoeglichkeiten": "0=1, 1=2, 2=4, 3=8, 4=12, 5=16 MHz"},
            {"name": "DISMOD", "funktion": "Modulation abschalten", "einstellmoeglichkeiten": "0 = Modulation an"}
          ]
        },
        {
          "name": "CSCTL2",
          "funktion": "CS Control 2: FLL-Multiplikator",
          "einstellmoeglichkeiten": "FLLD, FLLN",
          "hinweise": "f_DCOCLKDIV = (FLLN+1) * f_REF",
          "unterregister": [
            {"name": "FLLD", "funktion": "FLL-Loop-Teiler", "einstellmoeglichkeiten": "/1, /2, /4, /8, /16, /32"},
            {"name": "FLLN", "funktion": "FLL-Multiplikator", "einstellmoeglichkeiten": "Faktor = FLLN + 1"}
          ]
        },
        {
          "name": "CSCTL3",
          "funktion": "CS Control 3: FLL-Referenz",
          "einstellmoeglichkeiten": "SELREF, FLLREFDIV",
          "unterregister": [
            {"name": "SELREF", "funktion": "FLL-Referenztakt", "einstellmoeglichkeiten": "0 = XT1CLK, 1 = REFOCLK"},
            {"name": "FLLREFDIV", "funktion": "Referenzteiler", "einstellmoeglichkeiten": "bei 32-kHz-Referenz 0 = /1"}
          ]
        },
        {
          "name": "CSCTL4",
          "funktion": "CS Control 4: Taktquellen",
          "einstellmoeglichkeiten": "SELA, SELMS",
          "hinweise": "Auswahl für ACLK, MCLK, SMCLK",
          "unterregister": [
            {"name": "SELA", "funktion": "Quelle ACLK", "einstellmoeglichkeiten": "0 = XT1CLK, 1 = REFOCLK"},
            {"name": "SELMS", "funktion": "Quelle MCLK und SMCLK", "einstellmoeglichkeiten": "0 = DCOCLKDIV, 1 = REFOCLK, 2 = XT1CLK, 3 = VLOCLK"}
          ]
        },
        {
          "name": "CSCTL5",
          "funktion": "CS Control 5: Teiler",
          "einstellmoeglichkeiten": "VLOAUTOOFF, SMCLKOFF, DIVS, DIVM",
          "unterregister": [
            {"name": "VLOAUTOOFF", "funktion": "VLO automatisch abschalten"},
            {"name": "SMCLKOFF", "funktion": "SMCLK abschalten", "einstellmoeglichkeiten": "1 = aus"},
            {"name": "DIVS", "funktion": "SMCLK-Teiler (nach MCLK)", "einstellmoeglichkeiten": "/1, /2, /4, /8"},
            {"name": "DIVM", "funktion": "MCLK-Teiler", "einstellmoeglichkeiten": "/1 bis /128 (Zweierpotenzen)"}
          ]
        },
        {
          "name": "CSCTL6",
          "funktion": "CS Control 6: XT1-Oszillator",
          "einstellmoeglichkeiten": "XT1DRIVE, XTS, XT1BYPASS, XT1AGCOFF, XT1AUTOOFF",
          "hinweise": "32-kHz-Quarz an P4.1/P4.2",
          "unterregister": [
            {"name": "XT1DRIVE", "funktion": "Treiberstärke", "einstellmoeglichkeiten": "0 = niedrigste, 3 = höchste"},
            {"name": "XTS", "funktion": "Oszillatormodus", "einstellmoeglichkeiten": "0 = Low-Frequency"},
            {"name": "XT1BYPASS", "funktion": "Externer Takt statt Quarz", "einstellmoeglichkeiten": "1 = Bypass"},
            {"name": "XT1AGCOFF", "funktion": "Automatische Verstärkungsregelung aus"},
            {"name": "XT1AUTOOFF", "funktion": "XT1 automatisch abschalten"}
          ]
        },
        {
          "name": "CSCTL7",
          "funktion": "CS Control 7: Status und Fehler",
          "einstellmoeglichkeiten": "FLL-Status, Fehlerflags",
          "hinweise": "Nach Taktumstellung FLLUNLOCK prüfen",
          "unterregister": [
            {"name": "FLLWARNEN", "funktion": "FLL-Warnung freigeben"},
            {"name": "FLLULPUC", "funktion": "PUC bei FLL-Unlock"},
            {"name": "FLLUNLOCKHIS", "funktion": "Unlock-Historie"},
            {"name": "FLLUNLOCK", "funktion": "FLL-Lock-Status", "einstellmoeglichkeiten": "0 = eingerastet"},
            {"name": "ENSTFCNT1", "funktion": "Startzähler für XT1 freigeben"},
            {"name": "FLLULIFG", "funktion": "FLL-Unlock-Interruptflag"},
            {"name": "XT1OFFG", "funktion": "XT1-Fehlerflag", "einstellmoeglichkeiten": "bei Fehler löschen und SFRIFG1.OFIFG löschen"},
            {"name": "DCOFFG", "funktion": "DCO-Fehlerflag"}
          ]
        },
        {
          "name": "CSCTL8",
          "funktion": "CS Control 8: Taktanforderungen",
          "einstellmoeglichkeiten": "MODOSCREQEN, SMCLKREQEN, MCLKREQEN, ACLKREQEN",
          "hinweise": "Module dürfen Takte im LPM anfordern",
          "unterregister": [
            {"name": "MODOSCREQEN", "funktion": "MODOSC-Anforderung erlauben"},
            {"name": "SMCLKREQEN", "funktion": "SMCLK-Anforderung erlauben"},
            {"name": "MCLKREQEN", "funktion": "MCLK-Anforderung erlauben"},
            {"name": "ACLKREQEN", "funktion": "ACLK-Anforderung erlauben"}
          ]
        }
      ]
    },
    {
      "name": "FRAM",
      "register": [
        {
          "name": "FRCTL0",
          "funktion": "FRAM Controller Control 0",
          "einstellmoeglichkeiten": "FRCTLPW, NWAITS",
          "hinweise": "Passwort 0xA5 im High-Byte (liest sich als 0x96)",
          "unterregister": [
            {"name": "FRCTLPW", "funktion": "Schreibpasswort", "einstellmoeglichkeiten": "FRCTLPW (0xA500)"},
            {"name": "NWAITS", "funktion": "Wait States", "einstellmoeglichkeiten": "0-7; bei MCLK über 8 MHz mindestens 1"}
          ]
        },
        {
          "name": "GCCTL0",
          "funktion": "General Control 0",
          "hinweise": "FRAM-Energie und Fehlerreaktion",
          "unterregister": [
            {"name": "UBDRSTEN", "funktion": "Reset bei nicht korrigierbarem Bitfehler"},
            {"name": "UBDIE", "funktion": "NMI bei nicht korrigierbarem Bitfehler"},
            {"name": "CBDIE", "funktion": "NMI bei korrigierbarem Bitfehler"},
            {"name": "ACCTEIE", "funktion": "Interrupt bei Zugriffszeitfehler"},
            {"name": "FRPWR", "funktion": "FRAM-Stromversorgung", "einstellmoeglichkeiten": "1 = an"},
            {"name": "FRLPMPWR", "funktion": "FRAM nach LPM automatisch einschalten"}
          ]
        },
        {
          "name": "GCCTL1",
          "funktion": "General Control 1",
          "hinweise": "FRAM-Fehlerflags",
          "unterregister": [
            {"name": "ACCTEIFG", "funktion": "Zugriffszeitfehler-Flag"},
            {"name": "UBDIFG", "funktion": "Nicht korrigierbarer Bitfehler"},
            {"name": "CBDIFG", "funktion": "Korrigierbarer Bitfehler"}
          ]
        }
      ]
    },
    {
      "name": "LCD_E",
      "register": [
        {
          "name": "LCDCTL0",
          "funktion": "LCD Control 0",
          "einstellmoeglichkeiten": "LCDDIV, LCDSSEL, LCDMX, LCDSON, LCDLP, LCDON",
          "hinweise": "Grundeinstellung; LaunchPad-LCD: 4-Mux",
          "unterregister": [
            {"name": "LCDDIV", "funktion": "Frequenzteiler", "einstellmoeglichkeiten": "/1 bis /32"},
            {"name": "LCDSSEL", "funktion": "Taktquelle", "einstellmoeglichkeiten": "0 = XTCLK, 1 = ACLK, 2 = VLOCLK"},
            {"name": "LCDMX", "funktion": "Mux-Rate", "einstellmoeglichkeiten": "0 = statisch, 1 = 2-Mux, 3 = 4-Mux, 7 = 8-Mux"},
            {"name": "LCDSON", "funktion": "Segmente einschalten"},
            {"name": "LCDLP", "funktion": "Low-Power-Wellenform"},
            {"name": "LCDON", "funktion": "LCD-Modul einschalten", "einstellmoeglichkeiten": "1 = an"}
          ]
        },
        {
          "name": "LCDCTL1",
          "funktion": "LCD Control 1",
          "einstellmoeglichkeiten": "Interrupt-Freigaben und -Flags",
          "unterregister": [
            {"name": "LCDBLKONIE", "funktion": "Interrupt Freigabe: Blinken an"},
            {"name": "LCDBLKOFFIE", "funktion": "Interrupt Freigabe: Blinken aus"},
            {"name": "LCDFRMIE", "funktion": "Interrupt Freigabe: Frame"},
            {"name": "LCDBLKONIFG", "funktion": "Flag: Blinken an"},
            {"name": "LCDBLKOFFIFG", "funktion": "Flag: Blinken aus"},
            {"name": "LCDFRMIFG", "funktion": "Flag: Frame"}
          ]
        },
        {
          "name": "LCDBLKCTL",
          "funktion": "LCD Blink Control",
          "einstellmoeglichkeiten": "LCDBLKPRE, LCDBLKMOD",
          "unterregister": [
            {"name": "LCDBLKPRE", "funktion": "Blinkfrequenz-Vorteiler", "einstellmoeglichkeiten": "/4 bis /512"},
            {"name": "LCDBLKMOD", "funktion": "Blinkmodus", "einstellmoeglichkeiten": "0 = aus, 1 = einzelne Segmente, 2 = alle, 3 = Wechsel"}
          ]
        },
        {
          "name": "LCDMEMCTL",
          "funktion": "LCD Memory Control",
          "einstellmoeglichkeiten": "LCDCLRBM, LCDCLRM, LCDDISP",
          "unterregister": [
            {"name": "LCDCLRBM", "funktion": "Blinkspeicher löschen"},
            {"name": "LCDCLRM", "funktion": "Anzeigespeicher löschen"},
            {"name": "LCDDISP", "funktion": "Angezeigter Speicher", "einstellmoeglichkeiten": "0 = LCDMx, 1 = LCDBMx"}
          ]
        },
        {
          "name": "LCDVCTL",
          "funktion": "LCD Voltage Control",
          "einstellmoeglichkeiten": "LCDCPFSEL, VLCD, LCDCPEN, LCDREFEN, LCDSELVDD, LCDREFMODE",
          "hinweise": "Spannung / Ladungspumpe",
          "unterregister": [
            {"name": "LCDCPFSEL", "funktion": "Frequenz der Ladungspumpe", "einstellmoeglichkeiten": "0-15"},
            {"name": "VLCD", "funktion": "LCD-Spannung", "einstellmoeglichkeiten": "0 = 2,60 V bis 15 = 3,50 V in 0,06-V-Schritten"},
            {"name": "LCDCPEN", "funktion": "Ladungspumpe einschalten"},
            {"name": "LCDREFEN", "funktion": "Interne Referenz an R13"},
            {"name": "LCDSELVDD", "funktion": "Versorgung von R33", "einstellmoeglichkeiten": "intern aus VCC oder Ladungspumpe"},
            {"name": "LCDREFMODE", "funktion": "Referenzmodus R13", "einstellmoeglichkeiten": "statisch oder geschaltet"}
          ]
        },
        {"name": "LCDPCTL0", "funktion": "LCD Port Control 0", "einstellmoeglichkeiten": "LCDS0..LCDS15", "hinweise": "1 = Pin als LCD-Pin verwenden"},
        {"name": "LCDPCTL1", "funktion": "LCD Port Control 1", "einstellmoeglichkeiten": "LCDS16..LCDS31", "hinweise": "1 = Pin als LCD-Pin verwenden"},
        {"name": "LCDPCTL2", "funktion": "LCD Port Control 2", "einstellmoeglichkeiten": "LCDS32..LCDS47", "hinweise": "1 = Pin als LCD-Pin verwenden"},
        {"name": "LCDCSSEL0", "funktion": "LCD COM/SEG Select 0", "einstellmoeglichkeiten": "L0-15: 0 = Segment, 1 = COM", "hinweise": "Im Datenblatt: LCDCSS0"},
        {"name": "LCDCSSEL1", "funktion": "LCD COM/SEG Select 1", "einstellmoeglichkeiten": "L16-31: 0 = Segment, 1 = COM", "hinweise": "Im Datenblatt: LCDCSS1"},
        {"name": "LCDCSSEL2", "funktion": "LCD COM/SEG Select 2", "einstellmoeglichkeiten": "L32-47: 0 = Segment, 1 = COM", "hinweise": "Im Datenblatt: LCDCSS2"},
        {"name": "LCDIV", "funktion": "LCD Interrupt Vector", "einstellmoeglichkeiten": "0x04 Blinken aus, 0x06 Blinken an, 0x08 Frame", "hinweise": "Vektor für ISR"},
        {"name": "LCDM0-LCDM39", "funktion": "LCD Anzeigespeicher (Byte-weise)", "einstellmoeglichkeiten": "0x00 bis 0xFF", "hinweise": "Bis 4-Mux nur LCDM0-19; im C-Code auch LCDMEM[n]"},
        {"name": "LCDBM0-LCDBM19", "funktion": "LCD Blinkspeicher (bis 4-Mux)", "einstellmoeglichkeiten": "0x00 bis 0xFF", "hinweise": "Im C-Code auch LCDBMEM[n]"}
      ]
    },
    {
      "name": "PMM_Power_Management_System",
      "seite": "138-159",
      "register": [
        {
          "name": "PMMCTL0",
          "funktion": "PMM Control 0",
          "einstellmoeglichkeiten": "PMMPW, SVSHE, PMMREGOFF, PMMSWPOR, PMMSWBOR",
          "hinweise": "Passwort 0xA5 im High-Byte (PMMCTL0_H = PMMPW_H)",
          "unterregister": [
            {"name": "PMMPW", "funktion": "Schreibpasswort", "einstellmoeglichkeiten": "0xA5"},
            {"name": "SVSHE", "funktion": "SVS high side enable", "einstellmoeglichkeiten": "1 = an"},
            {"name": "PMMREGOFF", "funktion": "Regler abschalten (für LPMx.5)"},
            {"name": "PMMSWPOR", "funktion": "Software-POR auslösen"},
            {"name": "PMMSWBOR", "funktion": "Software-BOR auslösen"}
          ]
        },
        {"name": "PMMCTL1", "funktion": "PMM Control 1", "hinweise": "Im Header keine Bits definiert"},
        {
          "name": "PMMCTL2",
          "funktion": "PMM Control 2: Referenz und Temperatursensor",
          "hinweise": "Vor Änderungen PMM entsperren",
          "unterregister": [
            {"name": "REFBGRDY", "funktion": "Bandgap bereit", "einstellmoeglichkeiten": "nur lesen"},
            {"name": "REFGENRDY", "funktion": "Referenzgenerator bereit", "einstellmoeglichkeiten": "nur lesen"},
            {"name": "BGMODE", "funktion": "Bandgap-Modus", "einstellmoeglichkeiten": "nur lesen"},
            {"name": "REFBGACT", "funktion": "Bandgap aktiv", "einstellmoeglichkeiten": "nur lesen"},
            {"name": "REFGENACT", "funktion": "Referenzgenerator aktiv", "einstellmoeglichkeiten": "nur lesen"},
            {"name": "TSENSOREN", "funktion": "Temperatursensor einschalten"},
            {"name": "EXTREFEN", "funktion": "Referenz nach außen geben"},
            {"name": "INTREFEN", "funktion": "Interne 1,5-V-Referenz einschalten"}
          ]
        },
        {
          "name": "PMMIFG",
          "funktion": "PMM Interrupt Flags",
          "hinweise": "Reset-Ursachen",
          "unterregister": [
            {"name": "PMMLPM5IFG", "funktion": "Aufwachen aus LPMx.5"},
            {"name": "SVSHIFG", "funktion": "SVS-Flag"},
            {"name": "PMMPORIFG", "funktion": "Software-POR"},
            {"name": "PMMRSTIFG", "funktion": "RESET-Pin"},
            {"name": "PMMBORIFG", "funktion": "Software-BOR"}
          ]
        },
        {
          "name": "PM5CTL0",
          "funktion": "PMM Power Mode 5 Control 0",
          "einstellmoeglichkeiten": "LPM5SM, LPM5SW, LOCKLPM5",
          "hinweise": "Nach Reset: PM5CTL0 &= ~LOCKLPM5",
          "unterregister": [
            {"name": "LPM5SM", "funktion": "LPM3.5-Schalter manuell"},
            {"name": "LPM5SW", "funktion": "LPMx.5-Schalter verbunden/getrennt"},
            {"name": "LOCKLPM5", "funktion": "I/O-Konfiguration gesperrt", "einstellmoeglichkeiten": "muss gelöscht werden, sonst reagieren Pins nicht"}
          ]
        }
      ]
    },
    {
      "name": "Port_A",
      "seite": "75-82",
      "register": [
        {"name": "PAIN", "funktion": "Port A Input (16 Bit)", "einstellmoeglichkeiten": "Pegel lesen (High/Low)", "hinweise": "Low-Byte = P1, High-Byte = P2"},
        {"name": "PAOUT", "funktion": "Port A Output (16 Bit)", "einstellmoeglichkeiten": "Ausgabepegel; bei REN=1: 1 = Pull-up, 0 = Pull-down", "hinweise": "Low-Byte = P1, High-Byte = P2"},
        {"name": "PADIR", "funktion": "Port A Direction (16 Bit)", "einstellmoeglichkeiten": "0 = Eingang, 1 = Ausgang", "hinweise": "Low-Byte = P1, High-Byte = P2"},
        {"name": "PAREN", "funktion": "Port A Resistor Enable (16 Bit)", "einstellmoeglichkeiten": "1 = interner Pull-Widerstand aktiv", "hinweise": "Low-Byte = P1, High-Byte = P2"},
        {"name": "PASEL0", "funktion": "Port A Selection 0 (16 Bit)", "einstellmoeglichkeiten": "0 = GPIO, 1 = Peripheriefunktion", "hinweise": "Low-Byte = P1, High-Byte = P2"},
        {"name": "PAIES", "funktion": "Port A Interrupt Edge Select (16 Bit)", "einstellmoeglichkeiten": "0 = steigend, 1 = fallend", "hinweise": "Low-Byte = P1, High-Byte = P2"},
        {"name": "PAIE", "funktion": "Port A Interrupt Enable (16 Bit)", "einstellmoeglichkeiten": "1 = Interrupt frei", "hinweise": "Low-Byte = P1, High-Byte = P2"},
        {"name": "PAIFG", "funktion": "Port A Interrupt Flag (16 Bit)", "einstellmoeglichkeiten": "1 = ausgelöst; in ISR löschen", "hinweise": "Low-Byte = P1, High-Byte = P2"}
      ]
    },
    {
      "name": "Port_1_2",
      "register": [
        {"name": "P1IN", "funktion": "Port 1 Input", "einstellmoeglichkeiten": "Pegel lesen (High/Low)", "hinweise": "LaunchPad: P1.0 = LED1, P1.2 = Taster S1"},
        {"name": "P1OUT", "funktion": "Port 1 Output", "einstellmoeglichkeiten": "Ausgabepegel; bei REN=1: 1 = Pull-up, 0 = Pull-down", "hinweise": "LaunchPad: P1.0 = LED1, P1.2 = Taster S1"},
        {"name": "P1DIR", "funktion": "Port 1 Direction", "einstellmoeglichkeiten": "0 = Eingang, 1 = Ausgang", "hinweise": "LaunchPad: P1.0 = LED1, P1.2 = Taster S1"},
        {"name": "P1REN", "funktion": "Port 1 Resistor Enable", "einstellmoeglichkeiten": "1 = interner Pull-Widerstand aktiv", "hinweise": "LaunchPad: P1.0 = LED1, P1.2 = Taster S1"},
        {"name": "P1SEL0", "funktion": "Port 1 Selection 0", "einstellmoeglichkeiten": "0 = GPIO, 1 = Peripheriefunktion", "hinweise": "LaunchPad: P1.0 = LED1, P1.2 = Taster S1"},
        {"name": "P1IV", "funktion": "Port 1 Interrupt Vector", "einstellmoeglichkeiten": "0x02 = Pin 0 ... 0x10 = Pin 7", "hinweise": "LaunchPad: P1.0 = LED1, P1.2 = Taster S1"},
        {"name": "P1IES", "funktion": "Port 1 Interrupt Edge Select", "einstellmoeglichkeiten": "0 = steigend, 1 = fallend", "hinweise": "LaunchPad: P1.0 = LED1, P1.2 = Taster S1"},
        {"name": "P1IE", "funktion": "Port 1 Interrupt Enable", "einstellmoeglichkeiten": "1 = Interrupt frei", "hinweise": "LaunchPad: P1.0 = LED1, P1.2 = Taster S1"},
        {"name": "P1IFG", "funktion": "Port 1 Interrupt Flag", "einstellmoeglichkeiten": "1 = ausgelöst; in ISR löschen", "hinweise": "LaunchPad: P1.0 = LED1, P1.2 = Taster S1"},
        {"name": "P2IN", "funktion": "Port 2 Input", "einstellmoeglichkeiten": "Pegel lesen (High/Low)", "hinweise": "LaunchPad: P2.6 = Taster S2"},
        {"name": "P2OUT", "funktion": "Port 2 Output", "einstellmoeglichkeiten": "Ausgabepegel; bei REN=1: 1 = Pull-up, 0 = Pull-down", "hinweise": "LaunchPad: P2.6 = Taster S2"},
        {"name": "P2DIR", "funktion": "Port 2 Direction", "einstellmoeglichkeiten": "0 = Eingang, 1 = Ausgang", "hinweise": "LaunchPad: P2.6 = Taster S2"},
        {"name": "P2REN", "funktion": "Port 2 Resistor Enable", "einstellmoeglichkeiten": "1 = interner Pull-Widerstand aktiv", "hinweise": "LaunchPad: P2.6 = Taster S2"},
        {"name": "P2SEL0", "funktion": "Port 2 Selection 0", "einstellmoeglichkeiten": "0 = GPIO, 1 = Peripheriefunktion", "hinweise": "Laut Datenblatt ohne gültige Bits"},
        {"name": "P2IV", "funktion": "Port 2 Interrupt Vector", "einstellmoeglichkeiten": "0x02 = Pin 0 ... 0x10 = Pin 7", "hinweise": "LaunchPad: P2.6 = Taster S2"},
        {"name": "P2IES", "funktion": "Port 2 Interrupt Edge Select", "einstellmoeglichkeiten": "0 = steigend, 1 = fallend", "hinweise": "LaunchPad: P2.6 = Taster S2"},
        {"name": "P2IE", "funktion": "Port 2 Interrupt Enable", "einstellmoeglichkeiten": "1 = Interrupt frei", "hinweise": "LaunchPad: P2.6 = Taster S2"},
        {"name": "P2IFG", "funktion": "Port 2 Interrupt Flag", "einstellmoeglichkeiten": "1 = ausgelöst; in ISR löschen", "hinweise": "LaunchPad: P2.6 = Taster S2"}
      ]
    },
    {
      "name": "Port_B",
      "register": [
        {"name": "PBIN", "funktion": "Port B Input (16 Bit)", "einstellmoeglichkeiten": "Pegel lesen (High/Low)", "hinweise": "Low-Byte = P3, High-Byte = P4"},
        {"name": "PBOUT", "funktion": "Port B Output (16 Bit)", "einstellmoeglichkeiten": "Ausgabepegel; bei REN=1: 1 = Pull-up, 0 = Pull-down", "hinweise": "Low-Byte = P3, High-Byte = P4"},
        {"name": "PBDIR", "funktion": "Port B Direction (16 Bit)", "einstellmoeglichkeiten": "0 = Eingang, 1 = Ausgang", "hinweise": "Low-Byte = P3, High-Byte = P4"},
        {"name": "PBREN", "funktion": "Port B Resistor Enable (16 Bit)", "einstellmoeglichkeiten": "1 = interner Pull-Widerstand aktiv", "hinweise": "Low-Byte = P3, High-Byte = P4"},
        {"name": "PBSEL0", "funktion": "Port B Selection 0 (16 Bit)", "einstellmoeglichkeiten": "0 = GPIO, 1 = Peripheriefunktion", "hinweise": "Low-Byte = P3, High-Byte = P4"}
      ]
    },
    {
      "name": "Port_3_4",
      "register": [
        {"name": "P3IN", "funktion": "Port 3 Input", "einstellmoeglichkeiten": "Pegel lesen (High/Low)"},
        {"name": "P3OUT", "funktion": "Port 3 Output", "einstellmoeglichkeiten": "Ausgabepegel; bei REN=1: 1 = Pull-up, 0 = Pull-down"},
        {"name": "P3DIR", "funktion": "Port 3 Direction", "einstellmoeglichkeiten": "0 = Eingang, 1 = Ausgang"},
        {"name": "P3REN", "funktion": "Port 3 Resistor Enable", "einstellmoeglichkeiten": "1 = interner Pull-Widerstand aktiv"},
        {"name": "P3SEL0", "funktion": "Port 3 Selection 0", "einstellmoeglichkeiten": "0 = GPIO, 1 = Peripheriefunktion", "hinweise": "Laut Datenblatt ohne gültige Bits"},
        {"name": "P4IN", "funktion": "Port 4 Input", "einstellmoeglichkeiten": "Pegel lesen (High/Low)", "hinweise": "LaunchPad: P4.0 = LED2; P4.1/P4.2 = Quarz"},
        {"name": "P4OUT", "funktion": "Port 4 Output", "einstellmoeglichkeiten": "Ausgabepegel; bei REN=1: 1 = Pull-up, 0 = Pull-down", "hinweise": "LaunchPad: P4.0 = LED2; P4.1/P4.2 = Quarz"},
        {"name": "P4DIR", "funktion": "Port 4 Direction", "einstellmoeglichkeiten": "0 = Eingang, 1 = Ausgang", "hinweise": "LaunchPad: P4.0 = LED2; P4.1/P4.2 = Quarz"},
        {"name": "P4REN", "funktion": "Port 4 Resistor Enable", "einstellmoeglichkeiten": "1 = interner Pull-Widerstand aktiv", "hinweise": "LaunchPad: P4.0 = LED2; P4.1/P4.2 = Quarz"},
        {"name": "P4SEL0", "funktion": "Port 4 Selection 0", "einstellmoeglichkeiten": "0 = GPIO, 1 = Peripheriefunktion", "hinweise": "LaunchPad: P4.0 = LED2; P4.1/P4.2 = Quarz"}
      ]
    },
    {
      "name": "Port_C",
      "register": [
        {"name": "PCIN", "funktion": "Port C Input (16 Bit)", "einstellmoeglichkeiten": "Pegel lesen (High/Low)", "hinweise": "Low-Byte = P5, High-Byte = P6"},
        {"name": "PCOUT", "funktion": "Port C Output (16 Bit)", "einstellmoeglichkeiten": "Ausgabepegel; bei REN=1: 1 = Pull-up, 0 = Pull-down", "hinweise": "Low-Byte = P5, High-Byte = P6"},
        {"name": "PCDIR", "funktion": "Port C Direction (16 Bit)", "einstellmoeglichkeiten": "0 = Eingang, 1 = Ausgang", "hinweise": "Low-Byte = P5, High-Byte = P6"},
        {"name": "PCREN", "funktion": "Port C Resistor Enable (16 Bit)", "einstellmoeglichkeiten": "1 = interner Pull-Widerstand aktiv", "hinweise": "Low-Byte = P5, High-Byte = P6"},
        {"name": "PCSEL0", "funktion": "Port C Selection 0 (16 Bit)", "einstellmoeglichkeiten": "0 = GPIO, 1 = Peripheriefunktion", "hinweise": "Low-Byte = P5, High-Byte = P6"}
      ]
    },
    {
      "name": "Port_5_6",
      "register": [
        {"name": "P5IN", "funktion": "Port 5 Input", "einstellmoeglichkeiten": "Pegel lesen (High/Low)"},
        {"name": "P5OUT", "funktion": "Port 5 Output", "einstellmoeglichkeiten": "Ausgabepegel; bei REN=1: 1 = Pull-up, 0 = Pull-down"},
        {"name": "P5DIR", "funktion": "Port 5 Direction", "einstellmoeglichkeiten": "0 = Eingang, 1 = Ausgang"},
        {"name": "P5REN", "funktion": "Port 5 Resistor Enable", "einstellmoeglichkeiten": "1 = interner Pull-Widerstand aktiv"},
        {"name": "P5SEL0", "funktion": "Port 5 Selection 0", "einstellmoeglichkeiten": "0 = GPIO, 1 = Peripheriefunktion"},
        {"name": "P6IN", "funktion": "Port 6 Input", "einstellmoeglichkeiten": "Pegel lesen (High/Low)"},
        {"name": "P6OUT", "funktion": "Port 6 Output", "einstellmoeglichkeiten": "Ausgabepegel; bei REN=1: 1 = Pull-up, 0 = Pull-down"},
        {"name": "P6DIR", "funktion": "Port 6 Direction", "einstellmoeglichkeiten": "0 = Eingang, 1 = Ausgang"},
        {"name": "P6REN", "funktion": "Port 6 Resistor Enable", "einstellmoeglichkeiten": "1 = interner Pull-Widerstand aktiv"},
        {"name": "P6SEL0", "funktion": "Port 6 Selection 0", "einstellmoeglichkeiten": "0 = GPIO, 1 = Peripheriefunktion", "hinweise": "Laut Datenblatt ohne gültige Bits"}
      ]
    },
    {
      "name": "Port_D",
      "register": [
        {"name": "PDIN", "funktion": "Port D Input (16 Bit)", "einstellmoeglichkeiten": "Pegel lesen (High/Low)", "hinweise": "Low-Byte = P7, High-Byte = P8"},
        {"name": "PDOUT", "funktion": "Port D Output (16 Bit)", "einstellmoeglichkeiten": "Ausgabepegel; bei REN=1: 1 = Pull-up, 0 = Pull-down", "hinweise": "Low-Byte = P7, High-Byte = P8"},
        {"name": "PDDIR", "funktion": "Port D Direction (16 Bit)", "einstellmoeglichkeiten": "0 = Eingang, 1 = Ausgang", "hinweise": "Low-Byte = P7, High-Byte = P8"},
        {"name": "PDREN", "funktion": "Port D Resistor Enable (16 Bit)", "einstellmoeglichkeiten": "1 = interner Pull-Widerstand aktiv", "hinweise": "Low-Byte = P7, High-Byte = P8"},
        {"name": "PDSEL0", "funktion": "Port D Selection 0 (16 Bit)", "einstellmoeglichkeiten": "0 = GPIO, 1 = Peripheriefunktion", "hinweise": "Low-Byte = P7, High-Byte = P8"}
      ]
    },
    {
      "name": "Port_7_8",
      "register": [
        {"name": "P7IN", "funktion": "Port 7 Input", "einstellmoeglichkeiten": "Pegel lesen (High/Low)"},
        {"name": "P7OUT", "funktion": "Port 7 Output", "einstellmoeglichkeiten": "Ausgabepegel; bei REN=1: 1 = Pull-up, 0 = Pull-down"},
        {"name": "P7DIR", "funktion": "Port 7 Direction", "einstellmoeglichkeiten": "0 = Eingang, 1 = Ausgang"},
        {"name": "P7REN", "funktion": "Port 7 Resistor Enable", "einstellmoeglichkeiten": "1 = interner Pull-Widerstand aktiv"},
        {"name": "P7SEL0", "funktion": "Port 7 Selection 0", "einstellmoeglichkeiten": "0 = GPIO, 1 = Peripheriefunktion", "hinweise": "Laut Datenblatt ohne gültige Bits"},
        {"name": "P8IN", "funktion": "Port 8 Input", "einstellmoeglichkeiten": "Pegel lesen (High/Low)", "hinweise": "Nur P8.0 bis P8.3"},
        {"name": "P8OUT", "funktion": "Port 8 Output", "einstellmoeglichkeiten": "Ausgabepegel; bei REN=1: 1 = Pull-up, 0 = Pull-down", "hinweise": "Nur P8.0 bis P8.3"},
        {"name": "P8DIR", "funktion": "Port 8 Direction", "einstellmoeglichkeiten": "0 = Eingang, 1 = Ausgang", "hinweise": "Nur P8.0 bis P8.3"},
        {"name": "P8REN", "funktion": "Port 8 Resistor Enable", "einstellmoeglichkeiten": "1 = interner Pull-Widerstand aktiv", "hinweise": "Nur P8.0 bis P8.3"},
        {"name": "P8SEL0", "funktion": "Port 8 Selection 0", "einstellmoeglichkeiten": "0 = GPIO, 1 = Peripheriefunktion", "hinweise": "Nur P8.0 bis P8.3"}
      ]
    },
    {
      "name": "Real_Time_Clock",
      "seite": "93-106",
      "register": [
        {
          "name": "RTCCTL",
          "funktion": "RTC Control Register [Memory Mapped]",
          "einstellmoeglichkeiten": "RTCSS, RTCPS, RTCSR, RTCIE, RTCIF",
          "hinweise": "RTC-Steuerung und Low-Power-Counter",
          "unterregister": [
            {"name": "RTCSS", "funktion": "Taktquelle", "einstellmoeglichkeiten": "0 = aus, 1 = SMCLK, 2 = XT1CLK, 3 = VLOCLK"},
            {"name": "RTCPS", "funktion": "Vorteiler", "einstellmoeglichkeiten": "0=/1, 1=/10, 2=/100, 3=/1000, 4=/16, 5=/64, 6=/256, 7=/1024"},
            {"name": "RTCSR", "funktion": "Software-Reset (Modulo neu laden, Zähler löschen)"},
            {"name": "RTCIE", "funktion": "Interrupt freigeben"},
            {"name": "RTCIF", "funktion": "Interrupt-Flag"}
          ]
        },
        {"name": "RTCIV", "funktion": "RTC Interrupt Vector [Memory Mapped]", "einstellmoeglichkeiten": "0x00 = keiner, 0x02 = RTCIF", "hinweise": "Automatischer Interrupt-Vektor für RTC"},
        {"name": "RTCMOD", "funktion": "RTC Modulo Register [Memory Mapped]", "einstellmoeglichkeiten": "0x0000 bis 0xFFFF", "hinweise": "Zählergrenze / Modulo für RTC"},
        {"name": "RTCCNT", "funktion": "RTC Counter Register [Memory Mapped]", "einstellmoeglichkeiten": "0x0000 bis 0xFFFF (nur lesen)", "hinweise": "Aktueller Zählerstand der RTC"}
      ]
    },
    {
      "name": "SFR_Special_Function_Registers",
      "seite": "83-92",
      "register": [
        {
          "name": "SFRIE1",
          "funktion": "Interrupt Enable 1 [Memory Mapped]",
          "einstellmoeglichkeiten": "JMBOUTIE, JMBINIE, NMIIE, VMAIE, OFIE, WDTIE",
          "hinweise": "Systeminterruptfreigabe",
          "unterregister": [
            {"name": "JMBOUTIE", "funktion": "JTAG-Mailbox Ausgang"},
            {"name": "JMBINIE", "funktion": "JTAG-Mailbox Eingang"},
            {"name": "NMIIE", "funktion": "NMI-Pin"},
            {"name": "VMAIE", "funktion": "Zugriff auf unbelegten Speicher"},
            {"name": "OFIE", "funktion": "Oszillatorfehler"},
            {"name": "WDTIE", "funktion": "Watchdog (Intervallmodus)"}
          ]
        },
        {
          "name": "SFRIFG1",
          "funktion": "Interrupt Flag 1 [Memory Mapped]",
          "einstellmoeglichkeiten": "JMBOUTIFG, JMBINIFG, NMIIFG, VMAIFG, OFIFG, WDTIFG",
          "hinweise": "System-Interruptflags",
          "unterregister": [
            {"name": "JMBOUTIFG", "funktion": "JTAG-Mailbox Ausgang"},
            {"name": "JMBINIFG", "funktion": "JTAG-Mailbox Eingang"},
            {"name": "NMIIFG", "funktion": "NMI-Pin"},
            {"name": "VMAIFG", "funktion": "Unbelegter Speicherzugriff"},
            {"name": "OFIFG", "funktion": "Oszillatorfehler"},
            {"name": "WDTIFG", "funktion": "Watchdog"}
          ]
        },
        {
          "name": "SFRRPCR",
          "funktion": "RESET Pin Control Register [Memory Mapped]",
          "einstellmoeglichkeiten": "SYSRSTRE, SYSRSTUP, SYSNMIIES, SYSNMI",
          "hinweise": "Steuerung des Reset/NMI-Pins",
          "unterregister": [
            {"name": "SYSRSTRE", "funktion": "Widerstand am RST-Pin aktivieren"},
            {"name": "SYSRSTUP", "funktion": "Widerstand-Richtung", "einstellmoeglichkeiten": "0 = Pull-down, 1 = Pull-up"},
            {"name": "SYSNMIIES", "funktion": "NMI-Flanke", "einstellmoeglichkeiten": "0 = steigend, 1 = fallend"},
            {"name": "SYSNMI", "funktion": "Funktion des RST/NMI-Pins", "einstellmoeglichkeiten": "0 = Reset, 1 = NMI"}
          ]
        }
      ]
    },
    {
      "name": "SYS_System_Module",
      "seite": "83-92",
      "register": [
        {
          "name": "SYSCTL",
          "funktion": "System control [Memory Mapped]",
          "einstellmoeglichkeiten": "SYSJTAGPIN, SYSBSLIND, SYSPMMPE, SYSRIVECT",
          "hinweise": "Allgemeine Systemsteuerung",
          "unterregister": [
            {"name": "SYSJTAGPIN", "funktion": "JTAG-Pins fest für JTAG reservieren"},
            {"name": "SYSBSLIND", "funktion": "BSL-Entry-Sequenz erkannt"},
            {"name": "SYSPMMPE", "funktion": "PMM-Zugriffsschutz"},
            {"name": "SYSRIVECT", "funktion": "Interrupt-Vektoren ins RAM legen"}
          ]
        },
        {
          "name": "SYSBSLC",
          "funktion": "Boot strap configuration area [Memory Mapped]",
          "einstellmoeglichkeiten": "SYSBSLPE, SYSBSLOFF, SYSBSLR, SYSBSLSIZE",
          "hinweise": "BSL-Speicherschutz und Konfiguration",
          "unterregister": [
            {"name": "SYSBSLPE", "funktion": "BSL-Speicher schützen"},
            {"name": "SYSBSLOFF", "funktion": "BSL-Speicher abschalten"},
            {"name": "SYSBSLR", "funktion": "RAM für BSL reservieren"},
            {"name": "SYSBSLSIZE", "funktion": "Größe des BSL-Bereichs"}
          ]
        },
        {
          "name": "SYSJMBC",
          "funktion": "JTAG mailbox control [Memory Mapped]",
          "einstellmoeglichkeiten": "JMBCLR1OFF, JMBCLR0OFF, JMBMODE, JMBOUT0/1FG, JMBIN0/1FG",
          "hinweise": "JTAG-Mailbox-Steuerung",
          "unterregister": [
            {"name": "JMBCLR1OFF", "funktion": "Auto-Löschen JMBIN1FG aus"},
            {"name": "JMBCLR0OFF", "funktion": "Auto-Löschen JMBIN0FG aus"},
            {"name": "JMBMODE", "funktion": "Mailbox-Breite", "einstellmoeglichkeiten": "0 = 16 Bit, 1 = 32 Bit"},
            {"name": "JMBOUT1FG", "funktion": "Ausgang 1 bereit"},
            {"name": "JMBOUT0FG", "funktion": "Ausgang 0 bereit"},
            {"name": "JMBIN1FG", "funktion": "Eingang 1 hat Daten"},
            {"name": "JMBIN0FG", "funktion": "Eingang 0 hat Daten"}
          ]
        },
        {"name": "SYSJMBI0", "funktion": "JTAG mailbox input 0 [Memory Mapped]", "einstellmoeglichkeiten": "0x0000 bis 0xFFFF", "hinweise": "JTAG-Mailbox-Eingangsregister 0"},
        {"name": "SYSJMBI1", "funktion": "JTAG mailbox input 1 [Memory Mapped]", "einstellmoeglichkeiten": "0x0000 bis 0xFFFF", "hinweise": "JTAG-Mailbox-Eingangsregister 1"},
        {"name": "SYSJMBO0", "funktion": "JTAG mailbox output 0 [Memory Mapped]", "einstellmoeglichkeiten": "0x0000 bis 0xFFFF", "hinweise": "JTAG-Mailbox-Ausgangsregister 0"},
        {"name": "SYSJMBO1", "funktion": "JTAG mailbox output 1 [Memory Mapped]", "einstellmoeglichkeiten": "0x0000 bis 0xFFFF", "hinweise": "JTAG-Mailbox-Ausgangsregister 1"},
        {"name": "SYSBERRIV", "funktion": "Bus Error vector generator [Memory Mapped]", "einstellmoeglichkeiten": "Vektorwert (nur lesen)", "hinweise": "Busfehler-Vektorgenerator"},
        {"name": "SYSUNIV", "funktion": "User NMI vector generator [Memory Mapped]", "einstellmoeglichkeiten": "0x00 keiner; u. a. NMI-Pin, Oszillatorfehler", "hinweise": "User-NMI-Vektorgenerator"},
        {"name": "SYSSNIV", "funktion": "System NMI vector generator [Memory Mapped]", "einstellmoeglichkeiten": "0x00 keiner; u. a. FRAM-Fehler, VMA, Mailbox", "hinweise": "System-NMI-Vektorgenerator"},
        {"name": "SYSRSTIV", "funktion": "Reset vector generator [Memory Mapped]", "einstellmoeglichkeiten": "Letzte Reset-Ursache; 0x02 BOR, 0x04 RST-Pin, 0x16 Watchdog-Zeitablauf (Rest im User's Guide)", "hinweise": "Reset-Vektorgenerator"},
        {
          "name": "SYSCFG0",
          "funktion": "System Configuration 0 [Memory Mapped]",
          "einstellmoeglichkeiten": "DFWP, PFWP",
          "hinweise": "FRAM-Schreibschutz (Data & Program)",
          "unterregister": [
            {"name": "DFWP", "funktion": "Schreibschutz Information-FRAM", "einstellmoeglichkeiten": "1 = geschützt"},
            {"name": "PFWP", "funktion": "Schreibschutz Programm-FRAM", "einstellmoeglichkeiten": "1 = geschützt"}
          ]
        },
        {
          "name": "SYSCFG1",
          "funktion": "System Configuration 1 [Memory Mapped]",
          "einstellmoeglichkeiten": "IRDATA, IRDSSEL, IRMSEL, IRPSEL, IREN",
          "hinweise": "Infrarot-Modul-Konfiguration",
          "unterregister": [
            {"name": "IRDATA", "funktion": "IR-Datenbit (Software)"},
            {"name": "IRDSSEL", "funktion": "IR-Datenquelle"},
            {"name": "IRMSEL", "funktion": "IR-Modulationsart", "einstellmoeglichkeiten": "0 = ASK, 1 = FSK"},
            {"name": "IRPSEL", "funktion": "IR-Polarität"},
            {"name": "IREN", "funktion": "IR-Modul einschalten"}
          ]
        },
        {
          "name": "SYSCFG2",
          "funktion": "System Configuration 2 [Memory Mapped]",
          "einstellmoeglichkeiten": "LCDPCTL, ADCPCTL0 bis ADCPCTL9",
          "hinweise": "LCD-Power und ADC-Eingangs-Pin-Auswahl",
          "unterregister": [
            {"name": "LCDPCTL", "funktion": "LCD-Versorgungspins (LCDCAP0/1, R13, R23, R33) aktivieren"},
            {"name": "ADCPCTL9..0", "funktion": "Pin als ADC-Eingang A9..A0", "einstellmoeglichkeiten": "für analogRead auf Ax: ADCPCTLx = 1"}
          ]
        }
      ]
    },
    {
      "name": "Timer0_A3",
      "seite": "93-106",
      "register": [
        {
          "name": "TA0CTL",
          "funktion": "Timer0_A3 Control [Memory Mapped]",
          "einstellmoeglichkeiten": "TASSEL, ID, MC, TACLR, TAIE, TAIFG",
          "hinweise": "Timer_A Steuerung (Taktquelle, Teiler, Modus)",
          "unterregister": [
            {"name": "TASSEL", "funktion": "Taktquelle", "einstellmoeglichkeiten": "0 = TAxCLK, 1 = ACLK, 2 = SMCLK, 3 = INCLK"},
            {"name": "ID", "funktion": "Eingangsteiler", "einstellmoeglichkeiten": "/1, /2, /4, /8"},
            {"name": "MC", "funktion": "Modus", "einstellmoeglichkeiten": "0 = Stopp, 1 = Up (bis CCR0), 2 = Continuous, 3 = Up/Down"},
            {"name": "TACLR", "funktion": "Zähler zurücksetzen"},
            {"name": "TAIE", "funktion": "Überlauf-Interrupt freigeben"},
            {"name": "TAIFG", "funktion": "Überlauf-Flag"}
          ]
        },
        {
          "name": "TA0CCTL0",
          "funktion": "Timer0_A3 Capture/Compare Control 0 [Memory Mapped]",
          "einstellmoeglichkeiten": "CM, CCIS, SCS, SCCI, CAP, OUTMOD, CCIE, CCI, OUT, COV, CCIFG",
          "hinweise": "Capture/Compare-Steuerregister 0",
          "unterregister": [
            {"name": "CM", "funktion": "Capture-Flanke", "einstellmoeglichkeiten": "0 = aus, 1 = steigend, 2 = fallend, 3 = beide"},
            {"name": "CCIS", "funktion": "Capture-Eingang", "einstellmoeglichkeiten": "0 = CCIxA, 1 = CCIxB, 2 = GND, 3 = VCC"},
            {"name": "SCS", "funktion": "Capture synchronisieren"},
            {"name": "SCCI", "funktion": "Synchronisierter Eingang"},
            {"name": "CAP", "funktion": "Betriebsart", "einstellmoeglichkeiten": "0 = Compare, 1 = Capture"},
            {"name": "OUTMOD", "funktion": "Ausgabemodus", "einstellmoeglichkeiten": "0=OUT-Bit, 1=Set, 2=Toggle/Reset, 3=Set/Reset, 4=Toggle, 5=Reset, 6=Toggle/Set, 7=Reset/Set"},
            {"name": "CCIE", "funktion": "Interrupt freigeben"},
            {"name": "CCI", "funktion": "Eingangspegel", "einstellmoeglichkeiten": "nur lesen"},
            {"name": "OUT", "funktion": "Ausgang bei OUTMOD 0"},
            {"name": "COV", "funktion": "Capture-Überlauf"},
            {"name": "CCIFG", "funktion": "Interrupt-Flag"}
          ]
        },
        {
          "name": "TA0CCTL1",
          "funktion": "Timer0_A3 Capture/Compare Control 1 [Memory Mapped]",
          "einstellmoeglichkeiten": "CM, CCIS, SCS, SCCI, CAP, OUTMOD, CCIE, CCI, OUT, COV, CCIFG",
          "hinweise": "Capture/Compare-Steuerregister 1",
          "unterregister": [
            {"name": "CM", "funktion": "Capture-Flanke", "einstellmoeglichkeiten": "0 = aus, 1 = steigend, 2 = fallend, 3 = beide"},
            {"name": "CCIS", "funktion": "Capture-Eingang", "einstellmoeglichkeiten": "0 = CCIxA, 1 = CCIxB, 2 = GND, 3 = VCC"},
            {"name": "SCS", "funktion": "Capture synchronisieren"},
            {"name": "SCCI", "funktion": "Synchronisierter Eingang"},
            {"name": "CAP", "funktion": "Betriebsart", "einstellmoeglichkeiten": "0 = Compare, 1 = Capture"},
            {"name": "OUTMOD", "funktion": "Ausgabemodus", "einstellmoeglichkeiten": "0=OUT-Bit, 1=Set, 2=Toggle/Reset, 3=Set/Reset, 4=Toggle, 5=Reset, 6=Toggle/Set, 7=Reset/Set"},
            {"name": "CCIE", "funktion": "Interrupt freigeben"},
            {"name": "CCI", "funktion": "Eingangspegel", "einstellmoeglichkeiten": "nur lesen"},
            {"name": "OUT", "funktion": "Ausgang bei OUTMOD 0"},
            {"name": "COV", "funktion": "Capture-Überlauf"},
            {"name": "CCIFG", "funktion": "Interrupt-Flag"}
          ]
        },
        {
          "name": "TA0CCTL2",
          "funktion": "Timer0_A3 Capture/Compare Control 2 [Memory Mapped]",
          "einstellmoeglichkeiten": "CM, CCIS, SCS, SCCI, CAP, OUTMOD, CCIE, CCI, OUT, COV, CCIFG",
          "hinweise": "Capture/Compare-Steuerregister 2",
          "unterregister": [
            {"name": "CM", "funktion": "Capture-Flanke", "einstellmoeglichkeiten": "0 = aus, 1 = steigend, 2 = fallend, 3 = beide"},
            {"name": "CCIS", "funktion": "Capture-Eingang", "einstellmoeglichkeiten": "0 = CCIxA, 1 = CCIxB, 2 = GND, 3 = VCC"},
            {"name": "SCS", "funktion": "Capture synchronisieren"},
            {"name": "SCCI", "funktion": "Synchronisierter Eingang"},
            {"name": "CAP", "funktion": "Betriebsart", "einstellmoeglichkeiten": "0 = Compare, 1 = Capture"},
            {"name": "OUTMOD", "funktion": "Ausgabemodus", "einstellmoeglichkeiten": "0=OUT-Bit, 1=Set, 2=Toggle/Reset, 3=Set/Reset, 4=Toggle, 5=Reset, 6=Toggle/Set, 7=Reset/Set"},
            {"name": "CCIE", "funktion": "Interrupt freigeben"},
            {"name": "CCI", "funktion": "Eingangspegel", "einstellmoeglichkeiten": "nur lesen"},
            {"name": "OUT", "funktion": "Ausgang bei OUTMOD 0"},
            {"name": "COV", "funktion": "Capture-Überlauf"},
            {"name": "CCIFG", "funktion": "Interrupt-Flag"}
          ]
        },
        {"name": "TA0R", "funktion": "Timer0_A3 Counter Register [Memory Mapped]", "einstellmoeglichkeiten": "0x0000 bis 0xFFFF", "hinweise": "Aktueller 16-Bit-Zählerstand des Timers"},
        {"name": "TA0CCR0", "funktion": "Timer0_A3 Capture/Compare Register 0 [Memory Mapped]", "einstellmoeglichkeiten": "0x0000 bis 0xFFFF", "hinweise": "Compare-Register oder Periodengrenze 0"},
        {"name": "TA0CCR1", "funktion": "Timer0_A3 Capture/Compare Register 1 [Memory Mapped]", "einstellmoeglichkeiten": "0x0000 bis 0xFFFF", "hinweise": "Compare-Register oder Periodengrenze 1"},
        {"name": "TA0CCR2", "funktion": "Timer0_A3 Capture/Compare Register 2 [Memory Mapped]", "einstellmoeglichkeiten": "0x0000 bis 0xFFFF", "hinweise": "Compare-Register oder Periodengrenze 2"},
        {
          "name": "TA0EX0",
          "funktion": "Timer0_A3 Expansion Register 0 [Memory Mapped]",
          "einstellmoeglichkeiten": "TAIDEX",
          "hinweise": "Erweiterter Taktteiler für Timer_A",
          "unterregister": [
            {"name": "TAIDEX", "funktion": "Zusätzlicher Taktteiler", "einstellmoeglichkeiten": "/1 bis /8"}
          ]
        },
        {"name": "TA0IV", "funktion": "Timer0_A3 Interrupt Vector Word [Memory Mapped]", "einstellmoeglichkeiten": "0x02 = CCR1, 0x04 = CCR2, 0x0E = TAIFG", "hinweise": "Automatischer Interrupt-Vektor für Timer_A"}
      ]
    },
    {
      "name": "Timer1_A3",
      "seite": "93-106",
      "register": [
        {
          "name": "TA1CTL",
          "funktion": "Timer1_A3 Control [Memory Mapped]",
          "einstellmoeglichkeiten": "TASSEL, ID, MC, TACLR, TAIE, TAIFG",
          "hinweise": "Timer1_A Steuerung",
          "unterregister": [
            {"name": "TASSEL", "funktion": "Taktquelle", "einstellmoeglichkeiten": "0 = TAxCLK, 1 = ACLK, 2 = SMCLK, 3 = INCLK"},
            {"name": "ID", "funktion": "Eingangsteiler", "einstellmoeglichkeiten": "/1, /2, /4, /8"},
            {"name": "MC", "funktion": "Modus", "einstellmoeglichkeiten": "0 = Stopp, 1 = Up (bis CCR0), 2 = Continuous, 3 = Up/Down"},
            {"name": "TACLR", "funktion": "Zähler zurücksetzen"},
            {"name": "TAIE", "funktion": "Überlauf-Interrupt freigeben"},
            {"name": "TAIFG", "funktion": "Überlauf-Flag"}
          ]
        },
        {
          "name": "TA1CCTL0",
          "funktion": "Timer1_A3 Capture/Compare Control 0 [Memory Mapped]",
          "einstellmoeglichkeiten": "CM, CCIS, SCS, SCCI, CAP, OUTMOD, CCIE, CCI, OUT, COV, CCIFG",
          "hinweise": "Capture/Compare-Steuerung 0 (Timer 1)",
          "unterregister": [
            {"name": "CM", "funktion": "Capture-Flanke", "einstellmoeglichkeiten": "0 = aus, 1 = steigend, 2 = fallend, 3 = beide"},
            {"name": "CCIS", "funktion": "Capture-Eingang", "einstellmoeglichkeiten": "0 = CCIxA, 1 = CCIxB, 2 = GND, 3 = VCC"},
            {"name": "SCS", "funktion": "Capture synchronisieren"},
            {"name": "SCCI", "funktion": "Synchronisierter Eingang"},
            {"name": "CAP", "funktion": "Betriebsart", "einstellmoeglichkeiten": "0 = Compare, 1 = Capture"},
            {"name": "OUTMOD", "funktion": "Ausgabemodus", "einstellmoeglichkeiten": "0=OUT-Bit, 1=Set, 2=Toggle/Reset, 3=Set/Reset, 4=Toggle, 5=Reset, 6=Toggle/Set, 7=Reset/Set"},
            {"name": "CCIE", "funktion": "Interrupt freigeben"},
            {"name": "CCI", "funktion": "Eingangspegel", "einstellmoeglichkeiten": "nur lesen"},
            {"name": "OUT", "funktion": "Ausgang bei OUTMOD 0"},
            {"name": "COV", "funktion": "Capture-Überlauf"},
            {"name": "CCIFG", "funktion": "Interrupt-Flag"}
          ]
        },
        {
          "name": "TA1CCTL1",
          "funktion": "Timer1_A3 Capture/Compare Control 1 [Memory Mapped]",
          "einstellmoeglichkeiten": "CM, CCIS, SCS, SCCI, CAP, OUTMOD, CCIE, CCI, OUT, COV, CCIFG",
          "hinweise": "Capture/Compare-Steuerung 1 (Timer 1)",
          "unterregister": [
            {"name": "CM", "funktion": "Capture-Flanke", "einstellmoeglichkeiten": "0 = aus, 1 = steigend, 2 = fallend, 3 = beide"},
            {"name": "CCIS", "funktion": "Capture-Eingang", "einstellmoeglichkeiten": "0 = CCIxA, 1 = CCIxB, 2 = GND, 3 = VCC"},
            {"name": "SCS", "funktion": "Capture synchronisieren"},
            {"name": "SCCI", "funktion": "Synchronisierter Eingang"},
            {"name": "CAP", "funktion": "Betriebsart", "einstellmoeglichkeiten": "0 = Compare, 1 = Capture"},
            {"name": "OUTMOD", "funktion": "Ausgabemodus", "einstellmoeglichkeiten": "0=OUT-Bit, 1=Set, 2=Toggle/Reset, 3=Set/Reset, 4=Toggle, 5=Reset, 6=Toggle/Set, 7=Reset/Set"},
            {"name": "CCIE", "funktion": "Interrupt freigeben"},
            {"name": "CCI", "funktion": "Eingangspegel", "einstellmoeglichkeiten": "nur lesen"},
            {"name": "OUT", "funktion": "Ausgang bei OUTMOD 0"},
            {"name": "COV", "funktion": "Capture-Überlauf"},
            {"name": "CCIFG", "funktion": "Interrupt-Flag"}
          ]
        },
        {
          "name": "TA1CCTL2",
          "funktion": "Timer1_A3 Capture/Compare Control 2 [Memory Mapped]",
          "einstellmoeglichkeiten": "CM, CCIS, SCS, SCCI, CAP, OUTMOD, CCIE, CCI, OUT, COV, CCIFG",
          "hinweise": "Capture/Compare-Steuerung 2 (Timer 1)",
          "unterregister": [
            {"name": "CM", "funktion": "Capture-Flanke", "einstellmoeglichkeiten": "0 = aus, 1 = steigend, 2 = fallend, 3 = beide"},
            {"name": "CCIS", "funktion": "Capture-Eingang", "einstellmoeglichkeiten": "0 = CCIxA, 1 = CCIxB, 2 = GND, 3 = VCC"},
            {"name": "SCS", "funktion": "Capture synchronisieren"},
            {"name": "SCCI", "funktion": "Synchronisierter Eingang"},
            {"name": "CAP", "funktion": "Betriebsart", "einstellmoeglichkeiten": "0 = Compare, 1 = Capture"},
            {"name": "OUTMOD", "funktion": "Ausgabemodus", "einstellmoeglichkeiten": "0=OUT-Bit, 1=Set, 2=Toggle/Reset, 3=Set/Reset, 4=Toggle, 5=Reset, 6=Toggle/Set, 7=Reset/Set"},
            {"name": "CCIE", "funktion": "Interrupt freigeben"},
            {"name": "CCI", "funktion": "Eingangspegel", "einstellmoeglichkeiten": "nur lesen"},
            {"name": "OUT", "funktion": "Ausgang bei OUTMOD 0"},
            {"name": "COV", "funktion": "Capture-Überlauf"},
            {"name": "CCIFG", "funktion": "Interrupt-Flag"}
          ]
        },
        {"name": "TA1R", "funktion": "Timer1_A3 Counter Register [Memory Mapped]", "einstellmoeglichkeiten": "0x0000 bis 0xFFFF", "hinweise": "Zählerstand von Timer 1"},
        {"name": "TA1CCR0", "funktion": "Timer1_A3 Capture/Compare Register 0 [Memory Mapped]", "einstellmoeglichkeiten": "0x0000 bis 0xFFFF", "hinweise": "Compare-Register 0 (Timer 1)"},
        {"name": "TA1CCR1", "funktion": "Timer1_A3 Capture/Compare Register 1 [Memory Mapped]", "einstellmoeglichkeiten": "0x0000 bis 0xFFFF", "hinweise": "Compare-Register 1 (Timer 1)"},
        {"name": "TA1CCR2", "funktion": "Timer1_A3 Capture/Compare Register 2 [Memory Mapped]", "einstellmoeglichkeiten": "0x0000 bis 0xFFFF", "hinweise": "Compare-Register 2 (Timer 1)"},
        {
          "name": "TA1EX0",
          "funktion": "Timer1_A3 Expansion Register 0 [Memory Mapped]",
          "einstellmoeglichkeiten": "TAIDEX",
          "hinweise": "Erweiterter Taktteiler (Timer 1)",
          "unterregister": [
            {"name": "TAIDEX", "funktion": "Zusätzlicher Taktteiler", "einstellmoeglichkeiten": "/1 bis /8"}
          ]
        },
        {"name": "TA1IV", "funktion": "Timer1_A3 Interrupt Vector Word [Memory Mapped]", "einstellmoeglichkeiten": "0x02 = CCR1, 0x04 = CCR2, 0x0E = TAIFG", "hinweise": "Interrupt-Vektor für Timer 1"}
      ]
    },
    {
      "name": "USCI_A0_UART_Mode",
      "seite": "160-197",
      "register": [
        {
          "name": "UCA0CTLW0",
          "funktion": "USCI A0 Control Word Register 0 [Memory Mapped]",
          "einstellmoeglichkeiten": "Format, Takt, Reset",
          "hinweise": "USCI A0 UART Steuerregister 0",
          "unterregister": [
            {"name": "UCPEN", "funktion": "Parität einschalten"},
            {"name": "UCPAR", "funktion": "Paritätsart", "einstellmoeglichkeiten": "0 = ungerade, 1 = gerade"},
            {"name": "UCMSB", "funktion": "Bitreihenfolge", "einstellmoeglichkeiten": "0 = LSB zuerst"},
            {"name": "UC7BIT", "funktion": "Datenlänge", "einstellmoeglichkeiten": "0 = 8 Bit, 1 = 7 Bit"},
            {"name": "UCSPB", "funktion": "Stoppbits", "einstellmoeglichkeiten": "0 = 1, 1 = 2"},
            {"name": "UCMODE", "funktion": "Modus", "einstellmoeglichkeiten": "0 = UART, 1 = Idle-Line, 2 = Adressbit, 3 = Auto-Baud"},
            {"name": "UCSYNC", "funktion": "Synchron/asynchron", "einstellmoeglichkeiten": "0 = UART"},
            {"name": "UCSSEL", "funktion": "Taktquelle BRCLK", "einstellmoeglichkeiten": "0 = UCLK, 1 = MODCLK, 2/3 = SMCLK"},
            {"name": "UCRXEIE", "funktion": "Fehlerhafte Zeichen annehmen"},
            {"name": "UCBRKIE", "funktion": "Interrupt bei Break"},
            {"name": "UCDORM", "funktion": "Sleep-Modus (Multiprozessor)"},
            {"name": "UCTXADDR", "funktion": "Nächstes Zeichen ist Adresse"},
            {"name": "UCTXBRK", "funktion": "Break senden"},
            {"name": "UCSWRST", "funktion": "Software-Reset", "einstellmoeglichkeiten": "1 = Konfigurieren, 0 = Betrieb"}
          ]
        },
        {
          "name": "UCA0CTLW1",
          "funktion": "USCI A0 Control Word 1",
          "einstellmoeglichkeiten": "UCGLIT",
          "hinweise": "Störimpulsfilter",
          "unterregister": [
            {"name": "UCGLIT", "funktion": "Glitch-Filterzeit", "einstellmoeglichkeiten": "4 Stufen"}
          ]
        },
        {"name": "UCA0BRW", "funktion": "USCI A0 Baud Word Rate 0 [Memory Mapped]", "einstellmoeglichkeiten": "0x0000 bis 0xFFFF (Teiler)", "hinweise": "Byte-weise: UCA0BR0 / UCA0BR1"},
        {
          "name": "UCA0MCTLW",
          "funktion": "USCI A0 Modulation Control",
          "einstellmoeglichkeiten": "UCBRS, UCBRF, UCOS16",
          "hinweise": "Feinabstimmung der Baudrate",
          "unterregister": [
            {"name": "UCBRS", "funktion": "Zweite Modulationsstufe"},
            {"name": "UCBRF", "funktion": "Erste Modulationsstufe", "einstellmoeglichkeiten": "nur bei UCOS16 = 1"},
            {"name": "UCOS16", "funktion": "16-faches Oversampling"}
          ]
        },
        {
          "name": "UCA0STATW",
          "funktion": "USCI A0 Status",
          "einstellmoeglichkeiten": "Fehler- und Busy-Flags",
          "unterregister": [
            {"name": "UCLISTEN", "funktion": "Loopback (TX intern auf RX)"},
            {"name": "UCFE", "funktion": "Framing-Fehler"},
            {"name": "UCOE", "funktion": "Overrun-Fehler"},
            {"name": "UCPE", "funktion": "Paritätsfehler"},
            {"name": "UCBRK", "funktion": "Break erkannt"},
            {"name": "UCRXERR", "funktion": "Empfangsfehler"},
            {"name": "UCADDR/UCIDLE", "funktion": "Adresse bzw. Idle erkannt"},
            {"name": "UCBUSY", "funktion": "Modul sendet/empfängt"}
          ]
        },
        {"name": "UCA0RXBUF", "funktion": "USCI A0 Receive Buffer [Memory Mapped]", "einstellmoeglichkeiten": "Empfangenes Byte", "hinweise": "Empfangspuffer"},
        {"name": "UCA0TXBUF", "funktion": "USCI A0 Transmit Buffer [Memory Mapped]", "einstellmoeglichkeiten": "Zu sendendes Byte", "hinweise": "Sendepuffer"},
        {
          "name": "UCA0ABCTL",
          "funktion": "Auto Baud Rate Control",
          "einstellmoeglichkeiten": "UCDELIM, UCSTOE, UCBTOE, UCABDEN",
          "hinweise": "LIN / Auto-Baud",
          "unterregister": [
            {"name": "UCDELIM", "funktion": "Break/Sync-Delimiter-Länge"},
            {"name": "UCSTOE", "funktion": "Sync-Timeout-Fehler"},
            {"name": "UCBTOE", "funktion": "Break-Timeout-Fehler"},
            {"name": "UCABDEN", "funktion": "Auto-Baud-Erkennung an"}
          ]
        },
        {
          "name": "UCA0IRCTL",
          "funktion": "IrDA Control (TX: UCA0IRTCTL, RX: UCA0IRRCTL)",
          "hinweise": "Infrarot-Betrieb",
          "unterregister": [
            {"name": "UCIRRXFL", "funktion": "Empfangsfilter-Länge"},
            {"name": "UCIRRXPL", "funktion": "Empfangspolarität"},
            {"name": "UCIRRXFE", "funktion": "Empfangsfilter an"},
            {"name": "UCIRTXPL", "funktion": "Sendepulslänge"},
            {"name": "UCIRTXCLK", "funktion": "Takt für Sendepuls"},
            {"name": "UCIREN", "funktion": "IrDA-Modus an"}
          ]
        },
        {
          "name": "UCA0IE",
          "funktion": "USCI A0 Interrupt Enable",
          "unterregister": [
            {"name": "UCTXCPTIE", "funktion": "Senden komplett"},
            {"name": "UCSTTIE", "funktion": "Startbit empfangen"},
            {"name": "UCTXIE", "funktion": "Sendepuffer leer"},
            {"name": "UCRXIE", "funktion": "Zeichen empfangen"}
          ]
        },
        {
          "name": "UCA0IFG",
          "funktion": "USCI A0 Interrupt Flags",
          "unterregister": [
            {"name": "UCTXCPTIFG", "funktion": "Senden komplett"},
            {"name": "UCSTTIFG", "funktion": "Startbit empfangen"},
            {"name": "UCTXIFG", "funktion": "Sendepuffer leer", "einstellmoeglichkeiten": "vor dem Schreiben prüfen"},
            {"name": "UCRXIFG", "funktion": "Zeichen empfangen"}
          ]
        },
        {"name": "UCA0IV", "funktion": "USCI A0 Interrupt Vector", "einstellmoeglichkeiten": "0x02 RX, 0x04 TX, 0x06 Start, 0x08 TX komplett"}
      ]
    },
    {
      "name": "USCI_A0_SPI_Mode",
      "seite": "160-197",
      "register": [
        {
          "name": "UCA0CTLW0_SPI",
          "funktion": "USCI A0 Control Word Register 0 [Memory Mapped]",
          "einstellmoeglichkeiten": "Format, Takt, Reset",
          "hinweise": "Im Code: UCA0CTLW0",
          "unterregister": [
            {"name": "UCCKPH", "funktion": "Taktphase", "einstellmoeglichkeiten": "1 = Daten auf erster Flanke übernehmen"},
            {"name": "UCCKPL", "funktion": "Taktpolarität", "einstellmoeglichkeiten": "0 = Ruhepegel Low"},
            {"name": "UCMSB", "funktion": "Bitreihenfolge", "einstellmoeglichkeiten": "1 = MSB zuerst"},
            {"name": "UC7BIT", "funktion": "Datenlänge", "einstellmoeglichkeiten": "0 = 8 Bit, 1 = 7 Bit"},
            {"name": "UCMST", "funktion": "Master/Slave", "einstellmoeglichkeiten": "1 = Master"},
            {"name": "UCMODE", "funktion": "SPI-Modus", "einstellmoeglichkeiten": "0 = 3-Pin, 1 = 4-Pin (STE aktiv high), 2 = 4-Pin (aktiv low)"},
            {"name": "UCSYNC", "funktion": "Synchronbetrieb", "einstellmoeglichkeiten": "1 = SPI"},
            {"name": "UCSSEL", "funktion": "Taktquelle", "einstellmoeglichkeiten": "1 = ACLK bzw. MODCLK, 2/3 = SMCLK"},
            {"name": "UCSTEM", "funktion": "Funktion des STE-Pins (Master)"},
            {"name": "UCSWRST", "funktion": "Software-Reset", "einstellmoeglichkeiten": "1 = Konfigurieren"}
          ]
        },
        {"name": "UCA0BRW_SPI", "funktion": "USCI A0 Baud Word Rate 0 [Memory Mapped]", "einstellmoeglichkeiten": "f_SPI = f_BRCLK / UCBRW", "hinweise": "Im Code: UCA0BRW"},
        {"name": "UCA0RXBUF_SPI", "funktion": "USCI A0 Receive Buffer [Memory Mapped]", "einstellmoeglichkeiten": "0x00 bis 0xFF", "hinweise": "Im Code: UCA0RXBUF"},
        {"name": "UCA0TXBUF_SPI", "funktion": "USCI A0 Transmit Buffer [Memory Mapped]", "einstellmoeglichkeiten": "0x00 bis 0xFF", "hinweise": "Im Code: UCA0TXBUF"},
        {
          "name": "UCA0STATW_SPI",
          "funktion": "SPI Status",
          "hinweise": "Im Code: UCA0STATW",
          "unterregister": [
            {"name": "UCLISTEN", "funktion": "Loopback"},
            {"name": "UCFE", "funktion": "Framing-Fehler (4-Pin)"},
            {"name": "UCOE", "funktion": "Overrun-Fehler"},
            {"name": "UCBUSY", "funktion": "Übertragung läuft"}
          ]
        },
        {
          "name": "UCA0IE_SPI",
          "funktion": "SPI Interrupt Enable",
          "hinweise": "Im Code: UCA0IE",
          "unterregister": [
            {"name": "UCTXIE", "funktion": "Sendepuffer leer"},
            {"name": "UCRXIE", "funktion": "Byte empfangen"}
          ]
        },
        {
          "name": "UCA0IFG_SPI",
          "funktion": "SPI Interrupt Flags",
          "hinweise": "Im Code: UCA0IFG",
          "unterregister": [
            {"name": "UCTXIFG", "funktion": "Sendepuffer leer"},
            {"name": "UCRXIFG", "funktion": "Byte empfangen"}
          ]
        },
        {"name": "UCA0IV_SPI", "funktion": "SPI Interrupt Vector", "einstellmoeglichkeiten": "0x02 RX, 0x04 TX", "hinweise": "Im Code: UCA0IV"}
      ]
    },
    {
      "name": "USCI_B0_SPI_Mode",
      "seite": "160-197",
      "register": [
        {
          "name": "UCB0CTLW0_SPI",
          "funktion": "UCB0 Control Word Register 0 [Memory Mapped]",
          "einstellmoeglichkeiten": "Format, Takt, Reset",
          "hinweise": "Im Code: UCB0CTLW0",
          "unterregister": [
            {"name": "UCCKPH", "funktion": "Taktphase", "einstellmoeglichkeiten": "1 = Daten auf erster Flanke übernehmen"},
            {"name": "UCCKPL", "funktion": "Taktpolarität", "einstellmoeglichkeiten": "0 = Ruhepegel Low"},
            {"name": "UCMSB", "funktion": "Bitreihenfolge", "einstellmoeglichkeiten": "1 = MSB zuerst"},
            {"name": "UC7BIT", "funktion": "Datenlänge", "einstellmoeglichkeiten": "0 = 8 Bit, 1 = 7 Bit"},
            {"name": "UCMST", "funktion": "Master/Slave", "einstellmoeglichkeiten": "1 = Master"},
            {"name": "UCMODE", "funktion": "SPI-Modus", "einstellmoeglichkeiten": "0 = 3-Pin, 1 = 4-Pin (STE aktiv high), 2 = 4-Pin (aktiv low)"},
            {"name": "UCSYNC", "funktion": "Synchronbetrieb", "einstellmoeglichkeiten": "1 = SPI"},
            {"name": "UCSSEL", "funktion": "Taktquelle", "einstellmoeglichkeiten": "1 = ACLK bzw. MODCLK, 2/3 = SMCLK"},
            {"name": "UCSTEM", "funktion": "Funktion des STE-Pins (Master)"},
            {"name": "UCSWRST", "funktion": "Software-Reset", "einstellmoeglichkeiten": "1 = Konfigurieren"}
          ]
        },
        {"name": "UCB0CTL1_SPI", "funktion": "UCB0 Control Register 1 [Memory Mapped]", "einstellmoeglichkeiten": "Low-Byte von UCB0CTLW0 (Bits 7-0)", "hinweise": "Im Code: UCB0CTL1"},
        {"name": "UCB0BRW_SPI", "funktion": "UCB0 Baud Word Rate 0 [Memory Mapped]", "einstellmoeglichkeiten": "f_SPI = f_BRCLK / UCBRW", "hinweise": "Im Code: UCB0BRW"},
        {"name": "UCB0RXBUF_SPI", "funktion": "UCB0 Receive Buffer [Memory Mapped]", "einstellmoeglichkeiten": "0x00 bis 0xFF", "hinweise": "Im Code: UCB0RXBUF"},
        {"name": "UCB0TXBUF_SPI", "funktion": "UCB0 Transmit Buffer [Memory Mapped]", "einstellmoeglichkeiten": "0x00 bis 0xFF", "hinweise": "Im Code: UCB0TXBUF"},
        {
          "name": "UCB0STATW_SPI",
          "funktion": "SPI Status",
          "hinweise": "Im Code: UCB0STATW",
          "unterregister": [
            {"name": "UCLISTEN", "funktion": "Loopback"},
            {"name": "UCFE", "funktion": "Framing-Fehler (4-Pin)"},
            {"name": "UCOE", "funktion": "Overrun-Fehler"},
            {"name": "UCBUSY", "funktion": "Übertragung läuft"}
          ]
        },
        {
          "name": "UCB0IE_SPI",
          "funktion": "SPI Interrupt Enable",
          "hinweise": "Im Code: UCB0IE",
          "unterregister": [
            {"name": "UCTXIE", "funktion": "Sendepuffer leer"},
            {"name": "UCRXIE", "funktion": "Byte empfangen"}
          ]
        },
        {
          "name": "UCB0IFG_SPI",
          "funktion": "SPI Interrupt Flags",
          "hinweise": "Im Code: UCB0IFG",
          "unterregister": [
            {"name": "UCTXIFG", "funktion": "Sendepuffer leer"},
            {"name": "UCRXIFG", "funktion": "Byte empfangen"}
          ]
        },
        {"name": "UCB0IV_SPI", "funktion": "SPI Interrupt Vector", "einstellmoeglichkeiten": "0x02 RX, 0x04 TX", "hinweise": "Im Code: UCB0IV"}
      ]
    },
    {
      "name": "USCI_B0_I2C_Mode",
      "seite": "160-197",
      "register": [
        {
          "name": "UCB0CTLW0",
          "funktion": "UCB0 Control Word Register 0 [Memory Mapped]",
          "einstellmoeglichkeiten": "Modus, Takt, Start/Stop",
          "hinweise": "USCI B0 I2C Steuerregister 0",
          "unterregister": [
            {"name": "UCA10", "funktion": "Eigene Adresslänge", "einstellmoeglichkeiten": "0 = 7 Bit, 1 = 10 Bit"},
            {"name": "UCSLA10", "funktion": "Slave-Adresslänge", "einstellmoeglichkeiten": "0 = 7 Bit, 1 = 10 Bit"},
            {"name": "UCMM", "funktion": "Multi-Master"},
            {"name": "UCMST", "funktion": "Master/Slave", "einstellmoeglichkeiten": "1 = Master"},
            {"name": "UCMODE", "funktion": "Modus", "einstellmoeglichkeiten": "3 = I2C"},
            {"name": "UCSYNC", "funktion": "Synchronbetrieb", "einstellmoeglichkeiten": "1"},
            {"name": "UCSSEL", "funktion": "Taktquelle", "einstellmoeglichkeiten": "0 = UCLK, 1 = MODCLK, 2/3 = SMCLK"},
            {"name": "UCTXACK", "funktion": "ACK senden (Slave)"},
            {"name": "UCTR", "funktion": "Richtung", "einstellmoeglichkeiten": "1 = Senden, 0 = Empfangen"},
            {"name": "UCTXNACK", "funktion": "NACK senden"},
            {"name": "UCTXSTP", "funktion": "Stop-Bedingung senden"},
            {"name": "UCTXSTT", "funktion": "Start-Bedingung senden"},
            {"name": "UCSWRST", "funktion": "Software-Reset", "einstellmoeglichkeiten": "1 = Konfigurieren"}
          ]
        },
        {"name": "UCB0CTL1", "funktion": "UCB0 Control Register 1 [Memory Mapped]", "einstellmoeglichkeiten": "Low-Byte von UCB0CTLW0 (Bits 7-0)", "hinweise": "USCI B0 I2C Steuerregister 1"},
        {
          "name": "UCB0CTLW1",
          "funktion": "UCB0 Control Word 1",
          "einstellmoeglichkeiten": "UCETXINT, UCCLTO, UCSTPNACK, UCSWACK, UCASTP, UCGLIT",
          "unterregister": [
            {"name": "UCETXINT", "funktion": "Früher TX-Interrupt (Slave)"},
            {"name": "UCCLTO", "funktion": "Timeout bei SCL Low", "einstellmoeglichkeiten": "0 = aus, 1-3 = ca. 28/31/34 ms"},
            {"name": "UCSTPNACK", "funktion": "ACK statt NACK vor Stop (Master-RX)"},
            {"name": "UCSWACK", "funktion": "ACK per Software"},
            {"name": "UCASTP", "funktion": "Automatisches Stop", "einstellmoeglichkeiten": "0 = aus, 1 = nur Flag, 2 = Stop nach UCB0TBCNT Bytes"},
            {"name": "UCGLIT", "funktion": "Glitch-Filter", "einstellmoeglichkeiten": "0 = 50 ns bis 3 = 6,25 ns"}
          ]
        },
        {"name": "UCB0BRW", "funktion": "UCB0 Baud Word Rate [Memory Mapped]", "einstellmoeglichkeiten": "f_SCL = f_BRCLK / UCB0BRW", "hinweise": "z. B. 1 MHz / 10 = 100 kHz"},
        {
          "name": "UCB0STATW",
          "funktion": "UCB0 Status Word Register [Memory Mapped]",
          "einstellmoeglichkeiten": "Status (nur lesen)",
          "hinweise": "USCI B0 I2C Statuswort",
          "unterregister": [
            {"name": "UCBCNT", "funktion": "Anzahl übertragener Bytes"},
            {"name": "UCSCLLOW", "funktion": "SCL wird Low gehalten"},
            {"name": "UCGC", "funktion": "General Call empfangen"},
            {"name": "UCBBUSY", "funktion": "Bus belegt"}
          ]
        },
        {"name": "UCB0BCNT_I2C", "funktion": "UCB0 Byte Counter Register [Memory Mapped]", "einstellmoeglichkeiten": "0 bis 255 (nur lesen)", "hinweise": "High-Byte von UCB0STATW (Bitfeld UCBCNT)"},
        {"name": "UCB0TBCNT", "funktion": "UCB0 Byte Counter Threshold Register [Memory Mapped]", "einstellmoeglichkeiten": "0 bis 255", "hinweise": "USCI B0 I2C Byte-Zähler-Schwelle"},
        {"name": "UCB0RXBUF", "funktion": "UCB0 Receive Buffer [Memory Mapped]", "einstellmoeglichkeiten": "Empfangenes Byte", "hinweise": "USCI B0 I2C Empfangspuffer"},
        {"name": "UCB0TXBUF", "funktion": "UCB0 Transmit Buffer [Memory Mapped]", "einstellmoeglichkeiten": "Zu sendendes Byte", "hinweise": "USCI B0 I2C Sendepuffer"},
        {
          "name": "UCB0I2COA0",
          "funktion": "USCI B0 I2C Own Address 0 [Memory Mapped]",
          "einstellmoeglichkeiten": "Eigene Adresse + Freigabe",
          "hinweise": "USCI B0 I2C Eigene Adresse 0",
          "unterregister": [
            {"name": "UCGCEN", "funktion": "Auf General Call reagieren"},
            {"name": "UCOAEN", "funktion": "Diese eigene Adresse aktivieren"},
            {"name": "I2COA", "funktion": "Eigene Adresse"}
          ]
        },
        {
          "name": "UCB0I2COA1",
          "funktion": "USCI B0 I2C Own Address 1 [Memory Mapped]",
          "einstellmoeglichkeiten": "Eigene Adresse + Freigabe",
          "hinweise": "USCI B0 I2C Eigene Adresse 1",
          "unterregister": [
            {"name": "UCOAEN", "funktion": "Diese eigene Adresse aktivieren"},
            {"name": "I2COA", "funktion": "Eigene Adresse"}
          ]
        },
        {
          "name": "UCB0I2COA2",
          "funktion": "USCI B0 I2C Own Address 2 [Memory Mapped]",
          "einstellmoeglichkeiten": "Eigene Adresse + Freigabe",
          "hinweise": "USCI B0 I2C Eigene Adresse 2",
          "unterregister": [
            {"name": "UCOAEN", "funktion": "Diese eigene Adresse aktivieren"},
            {"name": "I2COA", "funktion": "Eigene Adresse"}
          ]
        },
        {
          "name": "UCB0I2COA3",
          "funktion": "USCI B0 I2C Own Address 3 [Memory Mapped]",
          "einstellmoeglichkeiten": "Eigene Adresse + Freigabe",
          "hinweise": "USCI B0 I2C Eigene Adresse 3",
          "unterregister": [
            {"name": "UCOAEN", "funktion": "Diese eigene Adresse aktivieren"},
            {"name": "I2COA", "funktion": "Eigene Adresse"}
          ]
        },
        {"name": "UCB0ADDRX", "funktion": "USCI B0 Received Address Register [Memory Mapped]", "einstellmoeglichkeiten": "Empfangene Adresse (nur lesen)", "hinweise": "USCI B0 Empfangenes Adressregister"},
        {"name": "UCB0ADDMASK", "funktion": "USCI B0 Address Mask Register [Memory Mapped]", "einstellmoeglichkeiten": "0x000 bis 0x3FF", "hinweise": "USCI B0 Adress-Maskenregister"},
        {"name": "UCB0I2CSA", "funktion": "USCI B0 I2C Slave Address [Memory Mapped]", "einstellmoeglichkeiten": "0x000 bis 0x3FF", "hinweise": "USCI B0 I2C Slave-Adresse im Master-Modus"},
        {
          "name": "UCB0IE",
          "funktion": "USCI B0 Interrupt Enable Register [Memory Mapped]",
          "einstellmoeglichkeiten": "Interrupts freigeben",
          "hinweise": "USCI B0 Interruptfreigabe",
          "unterregister": [
            {"name": "UCBIT9IE", "funktion": "9. Taktbit", "einstellmoeglichkeiten": "1 = frei"},
            {"name": "UCTXIE3", "funktion": "Senden Adresse 3", "einstellmoeglichkeiten": "1 = frei"},
            {"name": "UCRXIE3", "funktion": "Empfang Adresse 3", "einstellmoeglichkeiten": "1 = frei"},
            {"name": "UCTXIE2", "funktion": "Senden Adresse 2", "einstellmoeglichkeiten": "1 = frei"},
            {"name": "UCRXIE2", "funktion": "Empfang Adresse 2", "einstellmoeglichkeiten": "1 = frei"},
            {"name": "UCTXIE1", "funktion": "Senden Adresse 1", "einstellmoeglichkeiten": "1 = frei"},
            {"name": "UCRXIE1", "funktion": "Empfang Adresse 1", "einstellmoeglichkeiten": "1 = frei"},
            {"name": "UCCLTOIE", "funktion": "SCL-Low-Timeout", "einstellmoeglichkeiten": "1 = frei"},
            {"name": "UCBCNTIE", "funktion": "Bytezähler erreicht", "einstellmoeglichkeiten": "1 = frei"},
            {"name": "UCNACKIE", "funktion": "NACK empfangen", "einstellmoeglichkeiten": "1 = frei"},
            {"name": "UCALIE", "funktion": "Arbitrierung verloren", "einstellmoeglichkeiten": "1 = frei"},
            {"name": "UCSTPIE", "funktion": "Stop erkannt", "einstellmoeglichkeiten": "1 = frei"},
            {"name": "UCSTTIE", "funktion": "Start erkannt", "einstellmoeglichkeiten": "1 = frei"},
            {"name": "UCTXIE0", "funktion": "Sendepuffer leer (Adresse 0)", "einstellmoeglichkeiten": "1 = frei"},
            {"name": "UCRXIE0", "funktion": "Byte empfangen (Adresse 0)", "einstellmoeglichkeiten": "1 = frei"}
          ]
        },
        {
          "name": "UCB0IFG",
          "funktion": "USCI B0 Interrupt Flags Register [Memory Mapped]",
          "einstellmoeglichkeiten": "Interrupt-Flags",
          "hinweise": "USCI B0 Interrupt-Flags",
          "unterregister": [
            {"name": "UCBIT9IFG", "funktion": "9. Taktbit"},
            {"name": "UCTXIFG3", "funktion": "Senden Adresse 3"},
            {"name": "UCRXIFG3", "funktion": "Empfang Adresse 3"},
            {"name": "UCTXIFG2", "funktion": "Senden Adresse 2"},
            {"name": "UCRXIFG2", "funktion": "Empfang Adresse 2"},
            {"name": "UCTXIFG1", "funktion": "Senden Adresse 1"},
            {"name": "UCRXIFG1", "funktion": "Empfang Adresse 1"},
            {"name": "UCCLTOIFG", "funktion": "SCL-Low-Timeout"},
            {"name": "UCBCNTIFG", "funktion": "Bytezähler erreicht"},
            {"name": "UCNACKIFG", "funktion": "NACK empfangen"},
            {"name": "UCALIFG", "funktion": "Arbitrierung verloren"},
            {"name": "UCSTPIFG", "funktion": "Stop erkannt"},
            {"name": "UCSTTIFG", "funktion": "Start erkannt"},
            {"name": "UCTXIFG0", "funktion": "Sendepuffer leer (Adresse 0)"},
            {"name": "UCRXIFG0", "funktion": "Byte empfangen (Adresse 0)"}
          ]
        },
        {"name": "UCB0IV", "funktion": "USCI B0 Interrupt Vector Register [Memory Mapped]", "einstellmoeglichkeiten": "0x02 AL, 0x04 NACK, 0x06 Start, 0x08 Stop, ... 0x16 RX0, 0x18 TX0, 0x1A BCNT, 0x1C Timeout, 0x1E Bit9", "hinweise": "USCI B0 Interrupt-Vektor"}
      ]
    },
    {
      "name": "Watchdog_Timer",
      "seite": "127-137",
      "register": [
        {
          "name": "WDTCTL",
          "funktion": "Watchdog Timer Control [Memory Mapped]",
          "einstellmoeglichkeiten": "WDTPW, WDTHOLD, WDTSSEL, WDTTMSEL, WDTCNTCL, WDTIS",
          "hinweise": "Schreiben nur mit WDTPW (0x5A), sonst Reset; liest sich als 0x69",
          "unterregister": [
            {"name": "WDTPW", "funktion": "Passwort", "einstellmoeglichkeiten": "0x5A"},
            {"name": "WDTHOLD", "funktion": "Timer anhalten", "einstellmoeglichkeiten": "WDTCTL = WDTPW | WDTHOLD"},
            {"name": "WDTSSEL", "funktion": "Taktquelle", "einstellmoeglichkeiten": "0 = SMCLK, 1 = ACLK, 2 = VLOCLK"},
            {"name": "WDTTMSEL", "funktion": "Modus", "einstellmoeglichkeiten": "0 = Watchdog, 1 = Intervall-Timer"},
            {"name": "WDTCNTCL", "funktion": "Zähler löschen"},
            {"name": "WDTIS", "funktion": "Intervall (Takte)", "einstellmoeglichkeiten": "0=2^31, 1=2^27, 2=2^23, 3=2^19, 4=2^15 (Standard), 5=2^13, 6=2^9, 7=2^6"}
          ]
        }
      ]
    }
  ]
};
