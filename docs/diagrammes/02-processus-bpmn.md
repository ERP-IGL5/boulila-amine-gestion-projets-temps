# Processus métier : saisie, validation et facturation des temps

![Processus BPMN](images/bpmn-processus.png)

Représentation de type BPMN : un couloir par acteur, les événements de début et de fin en cercles, les tâches en rectangles, les passerelles (décisions) en losanges.

```mermaid
flowchart TB
    subgraph EMP["👤 Employé — Power Apps"]
        direction LR
        D((Début)) --> A1[Saisir les heures<br/>projet, tâche, date, durée]
        A1 --> A2[(Saisie<br/>statut Brouillon)]
        A2 --> A3[Soumettre]
        A9[Corriger la saisie] --> A3
    end

    subgraph SYS["⚙️ Système — Power Automate / Dataverse"]
        direction LR
        S1{Contrôles<br/>RG01 RG02 RG08<br/>valides ?}
        S2[Statut = Soumis<br/>Lancer l'approbation]
        S3[Statut = Approuvé<br/>Cumul des heures du projet]
        S4[Statut = Rejeté<br/>+ commentaire]
        S5[Notifier l'employé<br/>email / Teams]
        S6{Projet ≥ 80 %<br/>du budget ?}
        S7[Alerter le chef de projet]
        S8[Statut = Facturé]
        E1((Fin))
    end

    subgraph CDP["👤 Chef de projet — Teams / Outlook / Power Apps"]
        direction LR
        C1[Examiner la saisie]
        C2{Décision}
    end

    subgraph CPT["👤 Comptable — Power Apps / Dataverse"]
        direction LR
        F1[Sélectionner les heures<br/>approuvées et facturables]
        F2[Générer la facture client]
        F3[Consulter le rapport<br/>Rentabilité projet]
        E2((Fin))
    end

    A3 --> S1
    S1 -- Non : message d'erreur --> A1
    S1 -- Oui --> S2
    S2 --> C1
    C1 --> C2
    C2 -- Approuver --> S3
    C2 -- Rejeter --> S4
    S4 --> S5
    S5 -. si rejet .-> A9
    S3 --> S5
    S3 --> S6
    S6 -- Oui --> S7
    S6 -- Non --> F1
    S7 --> F1
    F1 --> F2
    F2 --> S8
    S8 --> F3
    F3 --> E2
    S5 -. si approuvé .-> E1
```

## Processus planifiés (événements temporels)

```mermaid
flowchart LR
    T1((⏰ Vendredi 16 h)) --> R1[Lister les ressources actives]
    R1 --> R2{{Pour chaque ressource}}
    R2 --> R3{Heures de la semaine<br/>soumises ?}
    R3 -- Non --> R4[Envoyer une relance]
    R3 -- Oui --> R2
    R4 --> R2
    R2 -- terminé --> R5((Fin))

    T2((⏰ Chaque jour 8 h)) --> B1[Lister les projets en cours]
    B1 --> B2{{Pour chaque projet}}
    B2 --> B3{Heures consommées<br/>≥ seuil 80 % ?}
    B3 -- Oui --> B4[Alerter le chef de projet]
    B3 -- Non --> B2
    B4 --> B2
    B2 -- terminé --> B5((Fin))
```

## Cycle de vie d'une saisie de temps

![Cycle de vie](images/etats-cycle-de-vie.png)

```mermaid
stateDiagram-v2
    state "Brouillon" as Brouillon
    state "Soumis" as Soumis
    state "Approuvé" as Approuve
    state "Rejeté" as Rejete
    state "Facturé" as Facture
    [*] --> Brouillon : créer (UC1)
    Brouillon --> Brouillon : modifier (UC2)
    Brouillon --> [*] : supprimer (UC2)
    Brouillon --> Soumis : soumettre (UC3)
    Soumis --> Approuve : approuver (UC6)
    Soumis --> Rejete : rejeter + commentaire (UC7)
    Rejete --> Soumis : corriger puis resoumettre
    Rejete --> [*] : supprimer
    Approuve --> Facture : facturer (UC12)
    Facture --> [*]
```

| Statut | Modifiable par l'employé | Compté dans le projet | Facturable |
|---|---|---|---|
| Brouillon | Oui | Non | Non |
| Soumis | Non | Non | Non |
| Rejeté | Oui | Non | Non |
| Approuvé | Non | Oui | Oui (si « Facturable ») |
| Facturé | Non | Oui | Déjà facturé |
