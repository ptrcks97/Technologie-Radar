# Qualitätsanforderungen
Die Qualitätskriterien ergeben sich aus der Aufgabenstellung.
Folgende Qualitätskriterien waren gefordert:

## Responsive Design
### Kriterium
Das Technologie-Radar soll den gängigen Responsive Regeln folgen.
- Die Sicht soll für die Desktop-Ansicht optimiert sein.
- Die Sicht soll für die Tablet-Ansicht optimiert sein.
- Die Sicht soll für die Mobile-Ansicht optimiert sein.

### Resultat
Grundsätzlich ist die ganze Sicht für alle Geräte optimiert.
Die Tabelle war etwas gross für das Smartphone und für das Tablet.
Bei der Ansicht auf diesen Geräten wurde deshalb eine horizontale Scrollbar für die Tabelle verwendet.
Das Kriterium ist deshalb erfüllt.

## Performance:
### Kriterium
Das Technologie-Radar soll folgende Performance-Regeln erfüllen:
- Das Radar soll innerhalb von einer Sekunde geladen sein.

Die Einstellungen dafür sind:
- Es soll 9 Mbit/s down.
- Es soll 1.5 Mbit/s up.
- 60 ms Latency
- 0 % Package-Loss

### Resultat
Zuerst wurde in der Dev-Umgebung geprüft. Hier wurden die Werte nicht erreicht.
Es wurde anschliessend ein produktiver Build generiert, um diese Sicht zu testen.
Die Website wird in ca 0.92 Sekunden geladen.

Das Kriterium gilt deshalb als erfüllt.

![Performance Einstellungen](./images/performance_images/performance_settings.png)

*Abb. 10: Performance Einstellungen gemäss Anforderungen*

![Performance](./images/performance_images/perfomance.png)

*Abb. 11: Performance beim Seitenaufruf*

## Logging

### Kriterium
Alle Anmeldungen müssen aufgezeichnet werden.

### Resultat
Um dieses Kriterium zu erfüllen wurde ein Logger implementiert.
Auf dem Server wird bei jedem Loginversuch gespeichert, ob der Versuch erfolgreich war, oder nicht.
Falls er erfolgreich war, wird auch der Username gespeichert.
Die Speicherung findet nicht in der Datenbank statt, sondern im File `server.log` auf dem Server.
Das Kriterium gilt als erfüllt.

## Testing

### Kriterium
Grundsätzlich sollen alle Funktionalitäten mittels automatisierten Unit und Integrations-Tests überprüft werden.

### Resultat
Auf dem Client wurde eine Testabdeckung von ca 75 % erreicht. Optimal wären mindestens 80 %.
Weiterhin wurden End-to-End-Tests verwendet um so einige Funktionalitäten im ganzen Produkt zu testen.
Die Testabdeckung dadurch lässt sich nicht genau ablesen.
Bei den Tests gibt es noch Luft nach oben, deshalb ist dieses Kriterium teilweise erfüllt.
