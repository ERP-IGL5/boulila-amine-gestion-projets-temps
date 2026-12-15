# Architecture de la solution

![Architecture](images/architecture.png)

```mermaid
flowchart LR
    subgraph U["Utilisateurs"]
        EMP["Employé"]
        CDP["Chef de projet"]
        CPT["Comptable"]
        DIR["Direction"]
    end
    subgraph I["Interfaces"]
        PA["Power Apps<br/>application Canvas, 5 écrans"]
        APP["Approbations · Outlook"]
        PBI["Power BI Desktop<br/>rentabilité par projet"]
    end
    subgraph P["Processus"]
        FLOW["Power Automate<br/>flux « Approbation des heures »"]
    end
    subgraph D["Microsoft Dataverse — solution « Gestion des temps » (tps)"]
        T["Tables<br/>Client, Ressource, Projet, Tâche, Saisie de temps"]
        L["Logique métier<br/>RG01 à RG05, cumul, % du budget"]
        S["Sécurité<br/>rôles TPS Employé, Chef de projet, Comptable"]
        O["API Web OData v4"]
    end
    EMP --> PA
    CDP --> PA
    CPT --> PA
    CDP --> APP
    DIR --> PBI
    PA -- "connecteur Dataverse" --> T
    PA -. "appel du flux (prévu)" .-> FLOW
    FLOW -- "lire / écrire" --> T
    FLOW -- "demande, e-mail" --> APP
    T -- "import" --> PBI
```

Trait plein : réalisé et testé. Pointillé : prévu (les boutons de l'application changent directement le statut ; le flux est déclenché séparément).
