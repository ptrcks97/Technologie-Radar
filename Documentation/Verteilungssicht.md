# Verteilungssicht
Dieses Kapitel beschreibt die technische Infrastruktur, auf der das System ausgeführt wird.
Das ganze System ist grundsätzlich dockerisiert und kann mittels Docker Compose gestartet werden.

## Diagramm
![Verteilungssicht](images/diagram_images/verteilungssicht.svg)

*Abb. 7: Verteilungssicht*

## Beschreibung
Folgend wird beschrieben, wie sich die technische Infrastruktur zusammensetzt:
- Die beiden Hauptteile: Das Frontend und das Backend laufen auf jeweils einem Container. Diese werden zusammen mittels Docker Compose ausgeführt.
- Der Browser: Er kann das Frontend über den Container aufrufen
- MongoDB: Die Persistierung geschieht über MongoDB. Diese ist extern und ist nicht in einem Container. Die Credentials wurden separat zugesendet.

Alternativ können die verschiedenen Komponenten auch einzeln, ohne Docker, lokal gestartet werden.
