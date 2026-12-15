# Diagramme de séquence : approbation d'une saisie

![Séquence d'approbation](images/sequence-approbation.png)

```mermaid
sequenceDiagram
    actor E as Employé
    participant A as Power Apps
    participant D as Dataverse
    participant F as Power Automate
    participant P as Approbations
    actor C as Chef de projet
    E->>A: 1. Soumettre la saisie
    A->>D: 2. Statut = Soumis
    D-->>A: ligne mise à jour
    A->>F: 3. Exécuter le flux (SaisieId)
    F->>D: 4. Obtenir la ligne par ID
    D-->>F: saisie (projet, heures, ressource)
    F->>P: 5. Démarrer l'approbation
    P->>C: 6. Demande (e-mail, centre)
    C->>P: 7. Approuver / Rejeter
    P-->>F: résultat (outcome)
    alt résultat = Approve
        F->>D: 8. Statut = Approuvé, date de décision
    else sinon
        F->>D: 9. Statut = Rejeté, date, commentaire
    end
    F->>E: 10. E-mail du résultat (connecteur Courrier)
```

Les étapes 4 à 10 correspondent au flux réalisé et testé. L'étape 3 (appel depuis l'application) est prévue : pour l'instant, les boutons de l'application modifient directement le statut.
