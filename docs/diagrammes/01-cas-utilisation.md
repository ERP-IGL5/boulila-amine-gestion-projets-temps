# Diagramme de cas d'utilisation

![Cas d'utilisation](images/uml-cas-utilisation.png)

Système : **Gestion de projets et des temps passés** (Power Apps, Power Automate, Dataverse).

Mermaid n'a pas de diagramme UML de cas d'utilisation natif : les acteurs sont représentés par des rectangles, les cas d'utilisation par des ovales (stades), et les relations `<<include>>` / `<<extend>>` par des flèches pointillées.

```mermaid
flowchart LR
    EMP["👤 Employé"]
    CDP["👤 Chef de projet"]
    CPT["👤 Comptable / Admin"]
    SYS["⚙️ Système<br/>(Power Automate)"]

    subgraph S["Gestion de projets et des temps passés"]
        direction TB
        UC1([UC1 Saisir ses heures])
        UC2([UC2 Modifier / supprimer une saisie])
        UC3([UC3 Soumettre ses heures])
        UC4([UC4 Consulter ses saisies])
        UC5([UC5 Consulter les saisies à valider])
        UC6([UC6 Approuver une saisie])
        UC7([UC7 Rejeter une saisie])
        UC8([UC8 Saisir un commentaire de rejet])
        UC9([UC9 Suivre l'avancement des projets])
        UC10([UC10 Gérer clients, projets, tâches, budgets])
        UC11([UC11 Gérer les ressources])
        UC12([UC12 Facturer les heures approuvées])
        UC13([UC13 Consulter le rapport de rentabilité])
        UC14([UC14 Notifier le résultat de la validation])
        UC15([UC15 Relancer les heures non soumises])
        UC16([UC16 Alerter en cas de dépassement de budget])
        UC0([S'authentifier — compte Microsoft])
    end

    EMP --- UC1
    EMP --- UC2
    EMP --- UC3
    EMP --- UC4
    CDP --- UC5
    CDP --- UC6
    CDP --- UC7
    CDP --- UC9
    CDP --- UC13
    CPT --- UC10
    CPT --- UC11
    CPT --- UC12
    CPT --- UC13
    SYS --- UC14
    SYS --- UC15
    SYS --- UC16

    UC7 -. "#lt;#lt;include#gt;#gt;" .-> UC8
    UC6 -. "#lt;#lt;include#gt;#gt;" .-> UC14
    UC7 -. "#lt;#lt;include#gt;#gt;" .-> UC14
    UC16 -. "#lt;#lt;extend#gt;#gt;" .-> UC6
    UC1 -. "#lt;#lt;include#gt;#gt;" .-> UC0
    UC5 -. "#lt;#lt;include#gt;#gt;" .-> UC0
    UC10 -. "#lt;#lt;include#gt;#gt;" .-> UC0
```

## Description des cas d'utilisation

| Réf. | Cas d'utilisation | Acteur | Préconditions | Résultat | Besoin (cahier des charges) |
|---|---|---|---|---|---|
| UC1 | Saisir ses heures | Employé | Projet actif, ressource affectée | Saisie créée au statut **Brouillon** | BF03 |
| UC2 | Modifier / supprimer une saisie | Employé | Saisie au statut Brouillon ou Rejeté | Saisie mise à jour ou supprimée | BF04, RG03 |
| UC3 | Soumettre ses heures | Employé | Saisie au statut Brouillon ou Rejeté | Statut **Soumis**, flux d'approbation lancé | BF05 |
| UC4 | Consulter ses saisies | Employé | — | Liste de ses saisies avec statut | RG09 |
| UC5 | Consulter les saisies à valider | Chef de projet | — | Saisies Soumises de ses projets | BF06, RG09 |
| UC6 | Approuver une saisie | Chef de projet | Saisie Soumise sur un de ses projets | Statut **Approuvé**, heures comptées dans le projet | BF07, BF08, RG04 |
| UC7 | Rejeter une saisie | Chef de projet | Saisie Soumise sur un de ses projets | Statut **Rejeté** | BF07, RG04 |
| UC8 | Saisir un commentaire de rejet | Chef de projet | Rejet en cours | Commentaire enregistré | RG05 |
| UC9 | Suivre l'avancement des projets | Chef de projet | — | Heures consommées / budget | BF11 |
| UC10 | Gérer clients, projets, tâches, budgets | Comptable | — | Données de base à jour | BF01, BF02 |
| UC11 | Gérer les ressources | Comptable | — | Employés et taux horaires à jour | BF02 |
| UC12 | Facturer les heures approuvées | Comptable | Saisies Approuvées et facturables | Statut **Facturé** | BF10, RG07 |
| UC13 | Consulter le rapport de rentabilité | Comptable, Chef de projet | — | Budget, réel, montant, marge par projet | BF12 |
| UC14 | Notifier le résultat de la validation | Système | Décision prise | Email / Teams à l'employé | BF09 |
| UC15 | Relancer les heures non soumises | Système | Vendredi 16 h | Rappel aux employés concernés | BF13 |
| UC16 | Alerter en cas de dépassement de budget | Système | Projet ≥ 80 % du budget | Alerte au chef de projet | BF14 |
