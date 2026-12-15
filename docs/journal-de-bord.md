# Journal de bord

Chaque action réalisée sur le projet, dans l'ordre : heure, outil, action, résultat.

## 14/12/2026

| Heure | Outil | Action | Résultat |
|---|---|---|---|
| 15:45 | Git | Premier commit du dépôt | Dépôt initialisé |
| 16:00 | GitHub | Structure du dépôt, README, cahier des charges (PR #1) | Fusionnée |
| 16:30 | GitHub Projects | Kanban « Suivi du projet » : 5 colonnes, champ Date limite, jalon « Remise du projet » | Kanban prêt |
| 16:40 | GitHub | Issues #2 à #13, une par étape | Rangées dans le Kanban |
| 16:50 | GitHub | Plan d'exécution (PR #14, ferme #2) | Fusionnée |
| 17:10 | GitHub | Choix de Dataverse à la place de NAV : README, cahier des charges, plan (PR #15) ; Issues #3, #5 à #8 adaptées | Fusionnée |
| 17:20 | Power Apps | Connexion avec le compte étudiant | Accès OK. Environnement par défaut « Microsoft (default) » sans Dataverse (mention « Upgrade ») |
| 17:24 | GitHub | Issue #3 passée en « En cours » | |
| 17:27 | Centre d'admin Power Platform | Tentative de création d'un environnement « Développeur » | Impossible : type désactivé par l'école. Types proposés : Production, Version d'évaluation, Bac à sable |
| 17:28 | Centre d'admin Power Platform | Création de l'environnement **Gestion des temps - Dev** : type Version d'évaluation, région Europe, Dataverse activé, français, devise TND, groupe de sécurité « Aucun » | Création lancée. L'essai dure 30 jours (prolongeable une fois) : exporter régulièrement la solution sur GitHub |
| 17:29 | Centre d'admin Power Platform | Vérification de l'environnement | Créé, Dataverse : Oui, région Europe |
| 17:29 | Power Apps | Passage à l'environnement **Gestion des temps - Dev** | OK |
| 17:30 | Power Apps > Solutions | Création de l'éditeur **Amine Boulila** (nom `AmineBoulila`, préfixe `tps`, préfixe de choix 93287) | OK : les objets seront nommés `tps_…` |
| 17:30 | Power Apps > Solutions | Création de la solution **Gestion des temps** (nom `GestionDesTemps`, version 1.0.0.0), définie comme solution préférée | OK : tous les nouveaux composants y seront ajoutés |
| 17:33 | GitHub | Issue #4 passée en « En cours » | |
| 17:35 | Mermaid | Diagramme de cas d'utilisation, BPMN du circuit de validation, processus planifiés, cycle de vie, modèle de données (`docs/diagrammes/`) | Prêt pour la création des tables |
| 17:37 | GitHub | Branche `dataverse/tables`, Issue #5 passée en « En cours » | |
| 17:44 | Power Apps (make.powerapps.com) | Tables **Client** (email, téléphone, adresse) et **Ressource** (utilisateur, email, fonction, taux facturé, coût horaire, actif) créées dans la solution | Schéma noté dans `dataverse/configuration/schema-tables.md` |
| 17:50 | Power Apps | Table **Projet** : numéro auto PRJ-0001, recherches Client et Chef de projet (Ressource), dates, budget en heures, choix Statut du projet (En cours / Suspendu / Clôturé) | |
| 17:53 | Power Apps | Table **Tâche** : recherche Projet (obligatoire), heures prévues, facturable. Un clic décalé a ouvert la colonne système « Division propriétaire » : panneau fermé sans enregistrer | Aucune modification système |
| 18:03 | Power Apps | Table **Saisie de temps** : numéro auto TPS-0001, recherches Ressource, Projet, Tâche (table `tps_tache`, pas la table système `task`), date, heures, description, facturable, choix Statut (Brouillon / Soumis / Approuvé / Rejeté / Facturé), approbateur, date de décision, commentaire | Les 5 tables du modèle sont créées |
| 18:10 | Power Apps (éditeur de grille) | Données de test : 3 clients, 6 ressources, 4 projets, 8 tâches | Vérifiées à l'écran. Une date mal lue (format MM/JJ de la grille) corrigée avec le calendrier |
| 18:30 | Power Apps (éditeur de grille) | 8 saisies de temps couvrant tous les statuts (Brouillon, Soumis, Approuvé, Rejeté, Facturé) | Détail dans `dataverse/configuration/donnees-test.md` |
| 18:37 | Power Apps > Solutions | Publication des personnalisations puis export **non géré** de la solution (version 1.0.0.1) | `GestionDesTemps_1_0_0_1.zip` (32 Ko) ajouté dans `dataverse/solution/`, avec sa version décompressée |
| 18:40 | GitHub | Branche `dataverse/logique`, Issue #6 passée en « En cours » | |
| ~18:50 | Power Apps | Colonne Heures de Saisie de temps : minimum 0,25, maximum 12 (RG01, RG02) | Enregistré |
| ~19:30 | Concepteur de règles métier | Règle **RG05 Commentaire obligatoire si rejet**, portée Entité | Activée |
| ~20:50 | Concepteur de règles métier | Règle **RG03 Verrouillage hors Brouillon ou Rejete** : 6 champs verrouillés si Soumis, Approuvé ou Facturé | Activée. Une copie créée par erreur reste désactivée |
| ~21:00 | Power Apps | Projet : colonne cumul **Heures consommées** (somme des heures Approuvé + Facturé) et colonne calculée **Pourcentage budget** | Enregistrées |
| ~21:03 | Power Apps (formulaires) | Colonnes métier ajoutées aux formulaires principaux Projet et Saisie de temps, puis publication | Nécessaire pour que les règles agissent dans le formulaire |
| 21:06 | Dataverse (formulaire Projet) | Test : Recalculer sur « Refonte du site web » | 19,00 h et 9,50 % : conformes aux données de test |
| ~21:08 | Dataverse (formulaire Saisie) | Tests RG03 (TPS-0001 Approuvé : champs verrouillés) et RG05 (TPS-0007 : Rejeté sans commentaire refusé) | Conformes. TPS-0007 remise en Brouillon, sans modification |
| ~21:10 | Power Apps (vues) | Vue publique **Rentabilité projet** sur Projet | Publiée. Détail et calcul de la marge dans `dataverse/configuration/logique-metier.md` |
| 22:26 | Power Apps > Solutions | Publication des personnalisations puis export **non géré** de la solution (version 1.0.0.2) | `GestionDesTemps_1_0_0_2.zip` (45 Ko) ajouté dans `dataverse/solution/`. Le dossier décompressé passe à la 1.0.0.2 |
| 22:28 | GitHub | PR #19 fusionnée, Issue #6 terminée. Branche `dataverse/securite`, Issue #7 lancée | |
| ~22:30 | Power Apps > Solutions | Rôle **TPS Employé** créé dans la solution : Saisie de temps en « Privé » (niveau Utilisateur), lecture et « Ajouter à » sur Projet, Tâche, Ressource, lecture sur Client | Enregistré |
| ~22:33 | Power Apps > Solutions | Rôle **TPS Chef de projet** (copie d'Employé) : lecture et écriture de toutes les saisies, écriture de ses projets, gestion des tâches | Enregistré |
| ~22:35 | Power Apps > Solutions | Rôle **TPS Comptable** (copie de Chef de projet) : accès complet sur Client, Projet, Ressource, Tâche | Enregistré |
| ~22:37 | API Web Dataverse | Requêtes OData : projets, saisies approuvées avec `$expand`, agrégation FetchXML, liste des rôles | 19 h sur Refonte du site web, comme le cumul. Les essais `$apply` sur une recherche échouent (documenté). La date stockée en UTC explique le décalage d'un jour |
| ~22:40 | Documentation | `dataverse/configuration/securite-odata.md`, section OData du README Dataverse | |
| 22:43 | Power Apps > Solutions | Publication puis export **non géré** de la solution (version 1.0.0.3) | `GestionDesTemps_1_0_0_3.zip` (46 Ko) ajouté. Les 3 rôles TPS sont dans l'export |

| ~23:00 | GitHub | PR #20 fusionnée, Issue #7 terminée. Branche `powerapps/application`, Issue #8 lancée | |
| ~23:05 | Power Apps Studio | Application Canvas **Gestion des temps** (téléphone) créée dans la solution. Écrans Accueil (mode démo : ressource et profil), Mes saisies, Saisie | Formules en syntaxe française (`;`, `;;`) |
| ~23:30 | Power Apps Studio | Écran **À valider** : galerie filtrée selon le profil, boutons Approuver, Rejeter (RG05) et Marquer comme facturée | Erreurs corrigées : `tps_approbateur` pointe vers l'utilisateur système (retiré), `.Text` au lieu de `.Value` |
| ~23:50 | Power Apps Studio | Écran **Projets** : numéro, client, statut, heures et % du budget | 19 h / 200 h (10 %) sur Refonte du site web, conforme au cumul |

## 15/12/2026

| Heure | Outil | Action | Résultat |
|---|---|---|---|
| ~09:20 | Power Apps Studio | 4 boutons de navigation sur l'accueil (2 visibles seulement hors profil Employé) | Une première série de propriétés appliquée par erreur à l'écran a été remise aux valeurs par défaut |
| ~09:30 | Power Apps Studio | Listes Ressource et Profil passées en sélection unique, OnChange de Profil renseigné | Le changement de profil met bien à jour les boutons |
| ~09:33 | Power Apps Studio (aperçu) | Tests : profils Employé et Comptable, navigation Projets et À facturer | Conformes (détail dans `powerapps/README.md`) |
| 09:36 | Power Apps Studio | Enregistrement puis publication de l'application | Publiée |
| 09:42 | Power Apps > Solutions | Publication puis export **non géré** de la solution (version 1.0.0.4) | `GestionDesTemps_1_0_0_4.zip` (219 Ko) ajouté. L'application se trouve dans `CanvasApps/` (fichier `.msapp`) |
| ~10:00 | Power Automate | Flux **Approbation des heures** : déclencheur Power Apps (`SaisieId`), lecture Dataverse, approbation « Premier à répondre », condition sur le résultat | Création hors solution, ajouté ensuite à la solution automatiquement |
| ~10:15 | Power Automate | Branches Approuvé (statut + date) et Rejeté (statut + date + commentaire, RG05) | Copier-coller bloqué par le navigateur : action recréée à la main |
| ~10:25 | Power Automate | Notification e-mail du résultat (connecteur Courrier, conditions SendGrid acceptées par l'étudiant) | Flux enregistré sans erreur |
| 10:33 | Power Apps > Solutions | Publication puis export **non géré** (version 1.0.0.5) | `GestionDesTemps_1_0_0_5.zip` ajouté ; flux dans `Workflows/` |
| ~10:55 | Power Automate | Tests du flux sur TPS-0004 (approbation) et TPS-0005 (rejet), l'étudiant décide dans Approbations | Statuts, dates et e-mail conformes |
| ~11:10 | API Web OData | Tests RG05 (refus 400) et RG03 (modification acceptée sur une saisie Facturée, remise à 4 h) | RG03 non appliquée côté serveur, notée comme limite |
| 11:15 | docs | Rédaction de `docs/tests.md` | 7 scénarios, 1 écart |
| 11:30 | Rapport | Rédaction de `rapport/rapport.html` et export PDF (Microsoft Edge), 5 pages | `rapport-gestion-des-temps.pdf` |
| 11:40 | Présentation | Création de 10 diapositives (python-pptx) | `presentation-gestion-des-temps.pptx`. Vidéo non réalisée |
| 12:00 | Documentation | Guide utilisateur, documentation technique, README (installation, comptes de démonstration, sources) | Sections « À compléter » du README remplies ; captures non ajoutées |
| 12:05 | Power BI Desktop | Connexion Dataverse (authentification par l'étudiant), chargement des 5 tables, mesures DAX (heures validées, revenu, coût, marge) et 4 visuels | `powerbi/tableau-de-bord.pbix` ; première formule fausse (colonne `Statut` au lieu de `tps_statut`), corrigée |
| 16:10 | Power BI Desktop | Refonte de la page : renommée, mise en page 1280×720, segments projet/employé et bouton d'effacement à gauche, 5 cartes, rôle de sécurité « Employé » | `powerbi/tableau-de-bord.pbix` ; rôle non testé (nécessite la publication) |
| ~16:30 | Navigateur (Playwright) | Enregistrement des séquences de démonstration avec curseur visible : saisie TPS-0010 (Karim), approbation, rejet de TPS-0009 avec commentaire, facturation, flux et approbations | Clips vidéo ; TPS-0010 Facturé, TPS-0009 Rejeté |
| 17:00 | Power BI Desktop | Relation active saisie → ressource activée, relation projet → chef de projet désactivée (le coût utilisait le taux du chef de projet) ; enregistrement des filtres | Coût 1 050 € au lieu de 1 530 €, marge 53 % |
| ~17:05 | Captures | Écrans de l'application, flux, Power BI. Pendant ce passage, le script a soumis TPS-0007 (Ines) pour remplir l'écran « À valider » | TPS-0007 au statut Soumis |
| 17:10 | Rapport, présentation, vidéo | Rapport refait avec captures (12 pages), présentation de 12 diapositives, montage de la vidéo (5 min 30) | `rapport/`, `presentation/` |
| 17:30 | Conception | Diagrammes dessinés en SVG (cas d'utilisation, BPMN, cycle de vie, modèle de données, architecture, séquence) ; sources Mermaid ajoutées pour l'architecture et la séquence | `docs/diagrammes/images/`, partie « Conception » du rapport (16 pages) et 6 diapositives |
| 17:45 | Documentation | Diagrammes ajoutés aux README (principal, dataverse, powerapps, powerautomate) et aux documents (cahier des charges, documentation technique, guide utilisateur) | Liens d'images vérifiés |

> Les heures précédées de « ~ » sont approximatives, notées après coup.
