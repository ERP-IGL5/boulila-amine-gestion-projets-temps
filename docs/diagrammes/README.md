# Diagrammes

Les diagrammes sont écrits en [Mermaid](https://mermaid.js.org/) : GitHub les affiche directement comme des schémas, et leur source texte est versionnée.

| Fichier | Contenu |
|---|---|
| [01-cas-utilisation.md](01-cas-utilisation.md) | Diagramme de cas d'utilisation (3 acteurs + système) et description des 16 cas |
| [02-processus-bpmn.md](02-processus-bpmn.md) | Processus BPMN saisie → validation → facturation, processus planifiés, cycle de vie d'une saisie |
| [03-modele-donnees.md](03-modele-donnees.md) | Modèle de données Dataverse (5 tables, relations, colonnes) |
| [04-architecture.md](04-architecture.md) | Architecture de la solution (utilisateurs, interfaces, processus, données) |
| [05-sequence.md](05-sequence.md) | Diagramme de séquence de l'approbation d'une saisie |

Les images de `images/` (PNG et SVG), utilisées dans le rapport et la présentation, sont produites par `source/diagrams.js` (Node.js et `playwright-core`, rendu par Microsoft Edge) : `node source/diagrams.js images`.
