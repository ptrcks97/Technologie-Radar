# Querschnittliche Konzepte
## Codequalität
### SonarQube
Zur Sicherstellung und kontinuierlichen Verbesserung der Codequalität wurde SonarQube als statisches Analysewerkzeug eingesetzt.
Ziel war es, strukturelle Schwächen frühzeitig zu erkennen, technische Schulden sichtbar zu machen und die Wartbarkeit des Codes nachhaltig zu verbessern.
In folgender Abbildung wird die Zusammenfassung von SonarQube gezeigt:

![Zusammenfassung SonarQube](./images/sonarqube_images/summary.png)

*Abb. 8: Zusammenfassung von SonarQube*

In folgender Abbildung wird gezeigt, wie der Code über die Zeit verbessert wurde und Issues minimiert wurden.

![Issueanzahl](./images/sonarqube_images/issues.png)
*Abb. 9: Issues, welche über die Zeit behoben wurden*

Beispiele für Issues waren:
- Variablen readonly zu deklarieren, wenn sie nicht verändert wurden
- Leere CSS-Dateien löschen
- Nicht verwendete Imports zu löschen, die bei der Implementation vergessen gegangen sind.

### Allgemeine Codequalität
Allgemein wurde auf eine saubere Trennung (Separation of Concerns) geachtet. 
- Jede Komponente hat eine klare Aufgabe.
- Nur Services kommunizieren mit dem Backend
- Nur das Backend kommuniziert mit der Datenbank

## Sicherheitstechnische Aspekte
Als Authentifizierungskonzept wurden JWT-Token verwendet.
Sie enthalten jeweils Benutzer und Rollen. 
Die einzelnen Pfade wurden sowohl Client als auch serverseitig mit einer Rollenprüfung gesichert.
Damit das Passwort nicht als Klartext in der Datenbank gespeichert wird, wurde ein Hashing-Algorithmus verwendet.

Beispiel:
- Client: User können Buttons und Links nur sehen, für welche sie auch berechtigt sind.
- Server: Selbst wenn ein Mitarbeiter auf den "Technologie Erfassen" Dialog kommen würde, hätte er noch immer nicht die Berechtigung eine Technologie zu erfassen.

## Testing
### Backend
Das Backend wurde über End-to-End-Testing getestet. Mehr dazu im Kapitel "End-to-End-Test"

### Frontend
Das Frontend wurde mit Angular TestBed sowie Vitest getestet. Es wurde sich für Vitest entschieden, weil sich in der Recherche ergeben hatte, dass sich Vitest am besten für die gewählte Angular Version eignet.
Getestet wurden alle Komponenten und Services mit unterschiedlicher Abdeckung.
Die totale Testabdeckung ist bei ca 75 %.

Das Ziel des Testing im Frontend war es, zentrale Funktionen zu testen um so sicherzustellen, dass alles wie erwartet funktioniert.

### End to End Test
Es wurden auch End-to-End-Tests entworfen. 
Diese wurden mit dem Framework "Cypress" umgesetzt.
Dabei wurden bestimmte Grundfunktionalitäten wie "Technologie hinzufügen" getestet.
