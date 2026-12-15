# Guide utilisateur

Application Power Apps « Gestion des temps » (téléphone). Les données sont fictives. En mode démonstration, on choisit sa ressource et son profil sur l'écran d'accueil (voir `powerapps/README.md`).

Une saisie passe par les statuts suivants :

![Cycle de vie](diagrammes/images/etats-cycle-de-vie.png)

## Parcours de l'employé

1. **Accueil** : choisir sa ressource et le profil « Employé ».
2. **Mes saisies** : consulter ses saisies et leur statut (Brouillon, Soumis, Approuvé, Rejeté, Facturé).
3. **Saisie** : créer une saisie en choisissant le projet, la tâche, la date, les heures (de 0,25 à 12, par pas de 0,25), la description et le caractère facturable. Enregistrer : la saisie est au statut **Brouillon**.
4. **Soumettre** la saisie : elle passe au statut **Soumis** et attend la décision du chef de projet.
5. Si la saisie est **Rejetée**, lire le commentaire, corriger la saisie (elle est de nouveau modifiable) puis la soumettre à nouveau.
6. Une saisie Soumise, Approuvée ou Facturée n'est plus modifiable (RG03 dans l'application).

## Parcours du chef de projet

1. **Accueil** : profil « Chef de projet ».
2. **À valider** : la liste des saisies soumises.
3. **Approuver** : la saisie passe à **Approuvé** et ses heures sont comptées dans les heures consommées du projet.
4. **Rejeter** : saisir obligatoirement un commentaire (RG05), la saisie passe à **Rejeté**.
5. **Projets** : suivre les heures consommées et le pourcentage du budget de chaque projet.

L'approbation peut aussi passer par le flux Power Automate « Approbation des heures » : le chef de projet reçoit une demande (e-mail ou page Approbations) et répond Approuver ou Rejeter ; le statut de la saisie est mis à jour automatiquement et le résultat est notifié par e-mail.

## Parcours du comptable

1. **Accueil** : profil « Comptable ».
2. **À facturer** : les saisies approuvées et facturables.
3. **Marquer comme facturée** : la saisie passe à **Facturé** (statut final).
4. **Projets** : consulter l'avancement par rapport au budget (vue « Rentabilité projet » dans Dataverse).

## Aide rapide

| Situation | Que faire |
|---|---|
| Je ne peux plus modifier une saisie | Elle est Soumise, Approuvée ou Facturée : seules les saisies Brouillon et Rejetées se modifient |
| Le rejet est refusé | Un commentaire est obligatoire |
| Le nombre d'heures est refusé | Entre 0,25 et 12, par pas de 0,25 |
| Je ne vois pas un bouton | Les boutons dépendent du profil choisi à l'accueil |
