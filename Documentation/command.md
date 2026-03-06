plantuml -tsvg -o ../images Documentation/diagrams/*.puml  

**grep -rl --include="*.md" "TODO" ./Documentation**

cat einfuehrung_und_ziele.md Randbedingungen.md Kontextabgrenzungen.md loesungsstrategie.md bausteinsicht.md Laufzeitsicht.md Verteilungssicht.md Querschnittliche_Konzepte.md Architekturentscheidungen.md Qualitaetsanforderungen.md risiken_und_technische_schulden.md glossar.md > doku.md
