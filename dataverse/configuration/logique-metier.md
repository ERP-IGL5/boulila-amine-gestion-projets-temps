# Logique métier Dataverse

Cette logique a été mise en place le 14/12/2026 (Issue #6) dans la solution **Gestion des temps**.
Dans l'énoncé, ce travail correspond à la Codeunit (règles) et au Report (rentabilité) de NAV.

## Vue d'ensemble

| Règle du cahier des charges | Réalisation | Où |
|---|---|---|
| RG01 : 12 h maximum par saisie | Valeur maximale de la colonne `tps_heures` = 12 | Dataverse (serveur) |
| RG02 : heures positives, par pas de 0,25 | Valeur minimale de `tps_heures` = 0,25. Le pas de 0,25 sera contrôlé dans l'application | Dataverse + Power Apps (#8) |
| RG03 : modifiable seulement en Brouillon ou Rejeté | Règle métier « RG03 Verrouillage hors Brouillon ou Rejete » | Formulaires |
| RG04 : seul le chef de projet approuve | Flux d'approbation et rôles de sécurité | Power Automate (#9), sécurité (#7) |
| RG05 : commentaire obligatoire en cas de rejet | Règle métier « RG05 Commentaire obligatoire si rejet » | Dataverse (portée Entité) |
| RG06 : heures approuvées cumulées sur le projet | Colonne cumul `tps_heuresconsommees` | Dataverse |
| RG07 : seules les saisies Approuvées et facturables sont facturées | Flux de facturation | Power Automate (#9) |
| RG08 : pas de saisie sur un projet clôturé | Filtre des projets dans l'application et contrôle dans le flux | Power Apps (#8), Power Automate (#9) |
| RG09 : visibilité selon le rôle | Rôles de sécurité | Sécurité (#7) |

## Contrôles sur les colonnes (RG01, RG02)

Colonne **Heures** (`tps_heures`) de la table Saisie de temps :

- décimal à 2 décimales ;
- minimum **0,25** ;
- maximum **12**.

Ces bornes sont vérifiées par Dataverse lui-même. Elles s'appliquent donc partout : formulaire, Power Apps, flux, API Web.

## Règles métier (table Saisie de temps)

### RG05 Commentaire obligatoire si rejet

- **Portée :** Entité. La règle s'exécute aussi côté serveur, donc une saisie rejetée sans commentaire est refusée même si elle vient d'un flux ou de l'API.
- **Condition « Statut Rejeté sans commentaire » :** `tps_statut` = Rejeté **et** `tps_commentaire` ne contient pas de données.
- **Action « Erreur commentaire obligatoire » :** message d'erreur sur Commentaire : « RG05 : un commentaire est obligatoire en cas de rejet. »
- **État :** Activé.

### RG03 Verrouillage hors Brouillon ou Rejete

- **Portée :** Tous les formulaires. Le verrouillage est une action d'interface. Côté serveur, ce sont les rôles de sécurité et les flux qui protègent les saisies.
- **Condition « Saisie hors Brouillon / Rejeté » :** `tps_statut` est égal à Soumis, Approuvé ou Facturé.
- **Actions :** verrouiller Ressource, Projet, Tâche, Date, Heures et Description.
- **État :** Activé.

> Pendant la création de RG03, une copie « Copie de RG03… » a été créée par erreur. Elle est **désactivée** et n'a donc aucun effet.

## Colonnes de cumul et calculées (table Projet)

### Heures consommées (`tps_heuresconsommees`), colonne cumul

| Élément | Valeur |
|---|---|
| Entité source | Projet |
| Entité associée | Saisies de temps (relation Projet) |
| Filtre | Statut (`tps_statut`) est égal à Approuvé, Facturé |
| Agrégation | SOMME de Heures (`tps_heures`) |

Dataverse recalcule les colonnes cumul avec une tâche système, environ toutes les 12 heures.
Dans le formulaire Projet, le bouton **Recalculer** force le calcul immédiat.

### Pourcentage budget (`tps_pourcentagebudget`), colonne calculée

```
SI Budget en heures > 0
ALORS Pourcentage budget = (Heures consommées / Budget en heures) * 100
```

La colonne est évaluée à chaque lecture de l'enregistrement.

> Power Apps indique que le comportement « Calculé » sera remplacé à terme par les colonnes « Formule ».
> Il a été gardé ici parce qu'il fonctionne aujourd'hui et qu'il sait lire une colonne cumul.

## Formulaires

Les formulaires principaux étaient vides (nom et propriétaire seulement). Les colonnes métier y ont été ajoutées, puis les formulaires ont été publiés :

- **Projet :** Client, Chef de projet, dates, budget, statut du projet, heures consommées, pourcentage budget ;
- **Saisie de temps :** Ressource, Projet, Tâche, Date, Heures, Description, Facturable, Statut, Commentaire, Approbateur, Date de décision.

Les règles métier de portée « formulaire » n'agissent que sur les colonnes présentes dans le formulaire. Il fallait donc les y ajouter.

## Vue « Rentabilité projet »

Vue publique de la table Projet. Colonnes : Nom du projet, Client, Chef de projet, Budget en heures, Heures consommées, Pourcentage budget, Statut du projet.

C'est la partie « heures » du rapport de rentabilité, lisible directement dans Dataverse.
La partie « montants » (montant facturable, coût, marge) sera calculée dans le tableau de bord Power BI, en reliant les saisies aux taux de la ressource :

```
Montant facturable = Σ (heures × taux horaire facturé de la ressource)   (saisies Approuvé + Facturé, facturables)
Coût               = Σ (heures × coût horaire de la ressource)
Marge              = Montant facturable − Coût
```

Ce calcul n'est pas fait par une colonne cumul. Dataverse ne sait pas cumuler une colonne calculée qui lit une autre table (ici le taux de la ressource).

Valeurs attendues avec les données de test (`donnees-test.md`) :

| Projet | Budget (h) | Heures consommées | % budget | Montant facturable (TND) | Coût (TND) | Marge (TND) |
|---|---|---|---|---|---|---|
| Refonte du site web | 200 | 19 | 9,5 | 1 335 | 630 | 705 |
| Application mobile RH | 350 | 0 | 0 | 0 | 0 | 0 |
| Migration ERP | 120 | 0 | 0 | 0 | 0 | 0 |
| Audit sécurité | 60 | 0 | 0 | 0 | 0 | 0 |

Détail pour Refonte du site web :

- Leila Ben Salah : 7 + 8 = 15 h, soit 975 facturés et 450 de coût ;
- Sami Trabelsi : 4 h, soit 360 facturés et 180 de coût.

## Tests réalisés le 14/12/2026

| # | Test | Résultat attendu | Résultat obtenu |
|---|---|---|---|
| 1 | Projet « Refonte du site web », bouton Recalculer | Heures consommées = 7 + 8 + 4 = 19 (saisies 1 et 2 Approuvées, 3 Facturée) | **19,00** ✅ |
| 2 | Même projet, après actualisation | Pourcentage budget = 19 / 200 × 100 = 9,5 | **9,50** ✅ |
| 3 | Saisie TPS-0001 (Approuvé) ouverte dans le formulaire | Ressource, Projet, Tâche, Date, Heures, Description verrouillés | Cadenas sur les 6 champs ✅ |
| 4 | Saisie TPS-0007 (Brouillon) ouverte dans le formulaire | Champs modifiables | Aucun cadenas ✅ |
| 5 | TPS-0007 : Statut → Rejeté, Commentaire vide, Enregistrer | Enregistrement refusé avec le message RG05 | Bandeau rouge « Commentaire : RG05 : un commentaire est obligatoire en cas de rejet. », enregistrement refusé ✅ |

Après le test 5, le statut a été remis à Brouillon. La saisie TPS-0007 n'a pas été modifiée.

## Point relevé pendant les tests

Le formulaire Dataverse affiche les dates des saisies **un jour plus tôt** que la grille de Power Apps. Par exemple, TPS-0001 affiche 30/11/2026 au lieu de 01/12/2026.
Cause confirmée par l'API Web (#7, voir `securite-odata.md`) : les colonnes Date sont au format « Date uniquement » avec le comportement « Local de l'utilisateur ». L'affichage dépendrait alors du fuseau horaire choisi dans les options personnelles, qui peut différer de celui du navigateur.
Point à traiter avec l'application (#8) : vérifier le comportement des colonnes Date et le fuseau horaire des utilisateurs (GMT+1, Tunis).
