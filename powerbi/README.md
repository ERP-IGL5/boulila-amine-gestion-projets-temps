# powerbi (bonus)

Tableau de bord Power BI Desktop : `tableau-de-bord.pbix`.

## Source de données

Connecteur **Dataverse** (mode Importer) sur l'environnement « Gestion des temps - Dev » (`org47c35f5c.crm4.dynamics.com`). Cinq tables chargées : `tps_client`, `tps_projet`, `tps_ressource`, `tps_saisietemps`, `tps_tache`. Les relations ont été détectées automatiquement par Power BI.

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

## Page « Page 1 »

| Visuel | Contenu |
|---|---|
| Barres par projet | Heures saisies et heures validées, par projet |
| Tableau de rentabilité | Projet, heures validées, coût, marge, marge %, revenu |
| Barres par employé | Heures validées par ressource |
| Colonnes par mois | Heures validées par mois de saisie |

Valeurs lues le 15/12/2026 : 27 h validées, revenu 2 430, coût 1 215, marge 50 %.

## Limites

- Une seule page, sans segments (filtres) ni mise en forme avancée.
- Le filtrage par utilisateur (sécurité au niveau des lignes) n'est pas réalisé.
- Les données sont fictives et peu nombreuses (8 saisies) : les graphiques sont volontairement simples.
- Pas de capture d'écran du tableau de bord dans le dépôt.
