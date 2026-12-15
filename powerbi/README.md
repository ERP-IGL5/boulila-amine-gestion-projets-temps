# powerbi (bonus)

Tableau de bord Power BI Desktop : `tableau-de-bord.pbix`.

## Source de données

Connecteur **Dataverse** (mode Importer) sur l'environnement « Gestion des temps - Dev » (`org47c35f5c.crm4.dynamics.com`). Cinq tables chargées : `tps_client`, `tps_projet`, `tps_ressource`, `tps_saisietemps`, `tps_tache`. Les relations ont été détectées automatiquement par Power BI, puis corrigées : entre `tps_saisietemps` et `tps_ressource`, la relation active est la ressource qui a saisi. La relation du chef de projet (`tps_projet` vers `tps_ressource`) est désactivée, car elle faisait calculer le coût avec le taux du chef de projet.

> La connexion utilise le compte de l'étudiant : pour actualiser les données, il faut s'authentifier à nouveau dans Power BI Desktop.

## Mesures DAX (table `tps_saisietemps`)

Seules les saisies **Approuvé** (932870002) et **Facturé** (932870004) sont comptées, comme pour le cumul du budget (RG04).

| Mesure | Formule |
|---|---|
| Heures validées | `CALCULATE(SUM(tps_saisietemps[Heures]), tps_saisietemps[tps_statut] IN {932870002, 932870004})` |
| Revenu | `SUMX(FILTER(tps_saisietemps, [tps_statut] IN {932870002, 932870004} && [tps_facturable] = TRUE()), [Heures] * RELATED(tps_ressource[Taux horaire facturé]))` |
| Coût | `SUMX(FILTER(tps_saisietemps, [tps_statut] IN {932870002, 932870004}), [Heures] * RELATED(tps_ressource[Coût horaire]))` |
| Marge | `[Revenu] - [Coût]` |
| Marge % | `DIVIDE([Marge], [Revenu])` |

## Page « Suivi des temps et rentabilité » (1280×720)

| Zone | Contenu |
|---|---|
| Titre | « Suivi des temps et rentabilité des projets » |
| Barre latérale gauche | Segments « Nom du projet » et « Nom complet » (employé), bouton « Effacer tous les segments » |
| 5 cartes | Heures validées, Revenu, Coût, Marge, Marge % |
| Tableau de rentabilité | Projet, heures validées, coût, marge, marge %, revenu |
| Barres par projet | Heures saisies et heures validées, par projet |
| Barres par employé | Heures validées par ressource |
| Colonnes par mois | Heures validées par mois de saisie |

Couleur principale : vert sarcelle `#0F766E`, barre latérale `#E6F2F0`.

Valeurs lues le 15/12/2026 : 27 h validées, revenu 2 430, coût 1 215, marge 50 %.

## Sécurité au niveau des lignes

Rôle **Employé** sur la table `tps_ressource` : `[Email] = USERPRINCIPALNAME()`. Chaque utilisateur ne voit que ses propres heures.

## Limites

- Le rôle « Employé » est défini mais n'a pas été testé (« Afficher comme rôle ») : il ne s'applique qu'après publication dans le service Power BI, et les e-mails des ressources doivent correspondre aux comptes des utilisateurs.
- La légende du graphique par projet affiche encore « Somme de Heures ».
- Les données sont fictives et peu nombreuses (8 saisies) : les graphiques restent simples.
- Pas de capture d'écran du tableau de bord dans le dépôt.
