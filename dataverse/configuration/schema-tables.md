# Schéma réel des tables Dataverse

Noms logiques tels que créés dans la solution **Gestion des temps** (éditeur `tps`). Ils complètent le [modèle de données](../../docs/diagrammes/03-modele-donnees.md) : quand Dataverse a généré un nom différent du modèle, c'est le nom ci-dessous qui fait foi (API Web, Power Apps, Power Automate).

Toutes les tables : type **Standard**, propriété **Utilisateur ou équipe**.

## Client — `tps_client`

| Colonne | Nom logique | Type |
|---|---|---|
| Name (principale) | `tps_name` | Texte (850) |
| Email | `tps_email` | Texte — adresse e-mail |
| Téléphone | `tps_telephone` | Texte — numéro de téléphone |
| Adresse | `tps_adresse` | Texte |

## Ressource — `tps_ressource`

| Colonne | Nom logique | Type |
|---|---|---|
| Nom complet (principale) | `tps_name` | Texte (850) |
| Utilisateur | `tps_utilisateur` | Recherche → Utilisateur (`systemuser`) |
| Email | `tps_email` | Texte — adresse e-mail |
| Fonction | `tps_fonction` | Texte |
| Taux horaire facturé | `tps_tauxhorairefacture` | Devise (TND) |
| Coût horaire | `tps_couthoraire` | Devise (TND) |
| Actif | `tps_actif` | Oui/non (défaut : Oui) |

Les colonnes Devise ajoutent automatiquement `transactioncurrencyid`, `exchangerate` et les colonnes `*_base`.

## Projet — `tps_projet`

| Colonne | Nom logique | Type |
|---|---|---|
| Nom du projet (principale) | `tps_name` | Texte (850), obligatoire |
| Numéro | `tps_numero` | Numérotation automatique `PRJ-{SEQNUM:4}` (PRJ-0001) |
| Client | `tps_client` | Recherche → Client, obligatoire |
| Chef de projet | `tps_chefdeprojet` | Recherche → Ressource |
| Date de début | `tps_datededebut` | Date uniquement |
| Date de fin prévue | `tps_datedefinprevue` | Date uniquement |
| Budget en heures | `tps_budgetenheures` | Décimal |
| Statut du projet | `tps_statutduprojet` | Choix local : En cours (932870000, défaut), Suspendu (932870001), Clôturé (932870002) |
| Heures consommées | `tps_heuresconsommees` | Décimal, **cumul** : somme de `tps_heures` des saisies au statut Approuvé ou Facturé |
| Pourcentage budget | `tps_pourcentagebudget` | Décimal, **calculé** : `tps_heuresconsommees / tps_budgetenheures * 100` si le budget est > 0 |

Ces deux colonnes ont été ajoutées à l'Issue #6. Leur détail est dans `logique-metier.md`.

## Tâche — `tps_tache`

| Colonne | Nom logique | Type |
|---|---|---|
| Nom de la tâche (principale) | `tps_name` | Texte (850), obligatoire |
| Projet | `tps_projet` | Recherche → Projet, obligatoire |
| Heures prévues | `tps_heuresprevues` | Décimal |
| Facturable | `tps_facturable` | Oui/non (défaut : Oui) |

## Saisie de temps — `tps_saisietemps`

Nom pluriel : « Saisies de temps ».

| Colonne | Nom logique | Type |
|---|---|---|
| Numéro (principale) | `tps_name` | Numérotation automatique `TPS-{SEQNUM:4}` (TPS-0001) |
| Ressource | `tps_ressource` | Recherche → Ressource, obligatoire |
| Projet | `tps_projet` | Recherche → Projet, obligatoire |
| Tâche | `tps_tache` | Recherche → Tâche (`tps_tache`), obligatoire |
| Date | `tps_date` | Date uniquement, obligatoire |
| Heures | `tps_heures` | Décimal (2 décimales), obligatoire, minimum 0,25, maximum 12 |
| Description | `tps_description` | Texte (100) |
| Facturable | `tps_facturable` | Oui/non (défaut : Oui) |
| Statut | `tps_statut` | Choix local, voir ci-dessous |
| Approbateur | `tps_approbateur` | Recherche → Utilisateur (`systemuser`) |
| Date de décision | `tps_datededecision` | Date et heure |
| Commentaire | `tps_commentaire` | Texte (250) — motif de rejet |

Valeurs de `tps_statut` :

| Libellé | Valeur |
|---|---|
| Brouillon (défaut) | 932870000 |
| Soumis | 932870001 |
| Approuvé | 932870002 |
| Rejeté | 932870003 |
| Facturé | 932870004 |

À ne pas confondre avec la colonne système `statecode` (Actif/Inactif), dont le libellé est aussi « Statut ». Les contrôles de saisie (heures entre 0 et 24, cohérence tâche/projet, verrouillage après soumission) sont des règles métier de l'Issue #6.

La recherche « Tâche » pointe vers la table personnalisée `tps_tache`, et non vers la table système `task` qui porte le même libellé.
