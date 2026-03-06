# Laufzeitsicht
Dieses Kapitel beschreibt exemplarische Szenarien zur Laufzeit. Es zeigt, wie die wichtigsten
Systemkomponenten miteinander kommunizieren. Dazu wurden Laufzeitdiagramme erstellt, welche diese
Kommunikation **grob** visualisieren.
Es werden nicht alle Use Cases genau aufgezeigt sondern nur spezifisch ausgewählte Szenarien wiedergegeben.

## Webseitenaufruf und Login-Ablauf:
1. User öffnet Website
2. User gelangt direkt auf eine Loginsicht
3. User sendet Login Request
4. Server prüft Credentials
5. JWT wird erzeugt und dieser wird an den Client zurückgegeben.
6. Client speichert Token
7. Token wird bei Requests im Authorization-Header mitgesendet
   ![Beispiel Login](images/diagram_images/laufzeitdiagramm_login.svg)

   *Abb. 4: Laufzeitdiagramm: Beispiel Login*

## Technologie erfassen
1. Angemeldeter CTO klickt auf "Technologie hinzufügen"
2. Er füllt das Formular aus und sendet es ab. (POST /api/technology)
3. Der Client sendet die Technologie an den Server
4. Der Server sendet die Technologie an die Datenbank
5. Die Datenbank speichert die Technologie.
6. Dem CTO wird die Technologie angezeigt.
![Beispiel Technologie erfassen](images/diagram_images/laufzeitdiagramm_technology.svg)

*Abb. 5: Laufzeitdiagramm: Beispiel Technologie erfassen*


## Benutzer erfassen:
1. Angemeldeter CTO klickt auf "User-Management" und "User hinzufügen"
2. Er füllt das Formular aus und sendet es ab. (POST /api/users)
3. Der Client sendet den Benutzer an den Server
4. Der Server sendet den Benutzer an die Datenbank
5. Die Datenbank speichert den Benutzer.
6. Dem CTO wird der neue Benutzer angezeigt
7. Der neue Benutzer kann sich nun mit diesen Credentials einloggen.

![Beispiel User erfassen](images/diagram_images/laufzeitdiagramm_user.svg)

*Abb. 6: Laufzeitdiagramm: Beispiel Benutzer erfassen*
