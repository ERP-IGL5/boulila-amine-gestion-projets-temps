# powerautomate

Flux Power Automate de la solution **Gestion des temps** (export dans `dataverse/solution/GestionDesTemps_1_0_0_5.zip`, fichier `Workflows/Approbationdesheures-*.json`).

| Flux | Type | Déclencheur | État |
|---|---|---|---|
| Approbation des heures | Approbation + notification | Power Apps (entrée `SaisieId`) | Réalisé, exporté en 1.0.0.5 |
| Relance hebdomadaire | Planifié | Chaque vendredi à 16 h | Évolution décrite |
| Alerte budget | Planifié | Chaque jour | Évolution décrite |

## Approbation des heures

![Séquence d'approbation](../docs/diagrammes/images/sequence-approbation.png)

Les étapes 4 à 10 du diagramme correspondent au flux ci-dessous. L'appel depuis l'application (étape 3) est prévu : pour l'instant, les boutons de l'application modifient directement le statut.

1. **Déclencheur** : « Quand Power Apps appelle un flux (V2) », entrée texte `SaisieId`.
2. **Obtenir une ligne par ID** (Dataverse, table Saisies de temps) avec `SaisieId`.
3. **Démarrer et attendre une approbation** : type « Approuver/Rejeter – Premier à répondre », titre « Validation d'une saisie de temps », affectée au compte de l'approbateur.
4. **Condition** : résultat de l'approbation égal à `Approve`.
   - **Vrai** : mise à jour de la saisie, Statut = Approuvé, Date de décision = `utcNow()`.
   - **Faux** : Statut = Rejeté, Date de décision = `utcNow()`, Commentaire = résumé de la réponse (respecte la règle RG05 : un rejet exige un commentaire).
5. **Notification** : « Envoyer une notification par e-mail (V3) » (connecteur Courrier), objet « Gestion des temps : décision sur votre saisie », corps avec le résultat de l'approbation.

Connexions utilisées : Microsoft Dataverse, Standard approvals, Courrier.

## Limites et évolutions

- Le destinataire de la notification et l'approbateur sont fixés sur le compte de démonstration. En production : approbateur = chef du projet, destinataire = e-mail de la ressource lue dans Dataverse.
- Dans l'application Canvas, les boutons Approuver et Rejeter modifient encore directement le statut. Le flux est appelable depuis Power Apps (`Run(SaisieId)`) mais n'y est pas branché.
- Pas de branche « run after : has failed » vers l'administrateur ni de test complet du flux : prévus dans l'issue Tests.
- Relance hebdomadaire (planifié, boucle sur les ressources sans saisie de la semaine) et alerte budget (variable de seuil sur `tps_pourcentagebudget`) : non réalisées.
