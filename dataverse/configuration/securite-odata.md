# Sécurité et API Web OData

Cette partie a été réalisée le 14/12/2026 (Issue #7). Les rôles font partie de la solution **Gestion des temps**.

## Rôles de sécurité

Les 3 rôles sont créés dans la division racine. Ils incluent les privilèges « Lanceur d'application » : ce sont les droits de base pour ouvrir une application pilotée par modèle ou une application canevas.

Toutes les tables ont la propriété **Utilisateur ou équipe**. Chaque enregistrement a donc un propriétaire, et c'est ce qui permet de limiter un utilisateur à ses propres données.

Niveaux d'accès utilisés :

- **Utilisateur :** seulement les enregistrements dont l'utilisateur est propriétaire ;
- **Organisation :** tous les enregistrements ;
- **Aucun :** pas d'accès.

### TPS Employé

| Table | Créer | Lire | Écrire | Supprimer | Ajouter | Ajouter à | Attribuer | Partager |
|---|---|---|---|---|---|---|---|---|
| Saisie de temps (réglage « Privé ») | Utilisateur | Utilisateur | Utilisateur | Utilisateur | Utilisateur | Utilisateur | Utilisateur | Utilisateur |
| Projet | Aucun | Organisation | Aucun | Aucun | Aucun | Organisation | Aucun | Aucun |
| Tâche | Aucun | Organisation | Aucun | Aucun | Aucun | Organisation | Aucun | Aucun |
| Ressource | Aucun | Organisation | Aucun | Aucun | Aucun | Organisation | Aucun | Aucun |
| Client (réglage « Référence ») | Aucun | Organisation | Aucun | Aucun | Aucun | Aucun | Aucun | Aucun |

- L'employé ne voit et ne modifie que **ses** saisies (RG09, BF03, BF04).
- « Ajouter à » sur Projet, Tâche et Ressource lui permet de rattacher sa saisie à ces enregistrements, sans pouvoir les modifier.

### TPS Chef de projet

C'est une copie de TPS Employé, avec en plus :

| Table | Changement | Pourquoi |
|---|---|---|
| Saisie de temps | Lire, Écrire et Ajouter → Organisation | Consulter, approuver ou rejeter les saisies (BF06, BF07) |
| Projet | Écrire → Utilisateur | Modifier les projets dont il est propriétaire |
| Tâche | Créer, Écrire, Supprimer et Ajouter → Organisation | Gérer les tâches des projets |

### TPS Comptable

C'est une copie de TPS Chef de projet, avec en plus :

| Table | Changement | Pourquoi |
|---|---|---|
| Client, Projet, Ressource, Tâche | Réglage « Accès complet » (tout en Organisation) | Données de base et affectations (BF01, BF02) |
| Saisie de temps | Inchangé : lecture et écriture sur toute l'organisation | Passer les saisies approuvées au statut Facturé (BF10) |

## Ce que la sécurité Dataverse ne couvre pas seule

- **Le chef de projet voit toutes les saisies, pas seulement celles de ses projets.** Pour limiter l'accès aux saisies de ses projets (RG09), il faudrait que chaque saisie appartienne à une équipe propre à son projet, ce qui est trop lourd pour ce projet. La restriction se fera dans l'application (#8), avec un filtre sur `Projet.Chef de projet = utilisateur connecté`.
- **RG04 (seul le chef du projet approuve)** est appliquée par le flux d'approbation (#9). Il envoie la demande au chef de projet du projet et enregistre l'approbateur.
- **Le verrouillage hors Brouillon / Rejeté (RG03)** se fait dans les formulaires (règle métier, #6) et dans l'application. Le rôle Employé garde le droit d'écrire sur ses saisies, sinon il ne pourrait pas corriger une saisie rejetée.

## Utilisateurs de démonstration

Pour tester les rôles avec de vrais comptes, il faut 3 utilisateurs Microsoft Entra ID ajoutés à l'environnement :

| Utilisateur | Rôle | Ressource liée |
|---|---|---|
| Employé de démonstration | TPS Employé | Leila Ben Salah |
| Chef de projet de démonstration | TPS Chef de projet | Chef de projet de Refonte du site web |
| Comptable de démonstration | TPS Comptable | |

> État au 14/12/2026 : les comptes de démonstration ne sont **pas encore créés**. Leur création demande des droits d'administration sur le tenant et l'accord du propriétaire du compte. Le compte de développement a le rôle Administrateur système, qui passe outre les rôles TPS. Il ne peut donc pas servir à tester les restrictions.

## API Web OData

Dataverse expose chaque table en **OData v4** sans développement :

```
https://org47c35f5c.crm4.dynamics.com/api/data/v9.2/
```

Les noms à utiliser dans l'API :

| Table | Jeu d'entités (URL) | Navigation vers les tables liées |
|---|---|---|
| Client | `tps_clients` | |
| Projet | `tps_projets` | `tps_Client`, `tps_Chefdeprojet` |
| Ressource | `tps_ressources` | `tps_Utilisateur` |
| Tâche | `tps_taches` | `tps_Projet` |
| Saisie de temps | `tps_saisietempses` | `tps_Projet`, `tps_Tache`, `tps_Ressource`, `tps_Approbateur` |

Valeurs de la colonne Statut (`tps_statut`) :

| Brouillon | Soumis | Approuvé | Rejeté | Facturé |
|---|---|---|---|---|
| 932870000 | 932870001 | 932870002 | 932870003 | 932870004 |

### Authentification

L'API utilise OAuth 2.0 avec Microsoft Entra ID.

- **Dans le navigateur :** une fois connecté à Power Apps, la session suffit, et on peut ouvrir les URL ci-dessous directement.
- **Pour une application externe (Postman, script) :** il faut enregistrer une application dans Entra ID et obtenir un jeton pour la ressource `https://org47c35f5c.crm4.dynamics.com/.default`. Le jeton est ensuite envoyé dans l'en-tête `Authorization: Bearer <jeton>`.

### Requêtes testées le 14/12/2026

#### 1. Avancement des projets

```
GET /api/data/v9.2/tps_projets?$select=tps_name,tps_budgetenheures,tps_heuresconsommees,tps_pourcentagebudget&$orderby=tps_name
```

Résultat (extrait) :

```json
{ "tps_name": "Refonte du site web", "tps_budgetenheures": 200.0, "tps_heuresconsommees": 19.0, "tps_pourcentagebudget": 9.50 }
```

Les 4 projets sont renvoyés. Les 3 autres ont `tps_heuresconsommees = null` tant que le calcul automatique du cumul n'est pas passé.

#### 2. Saisies approuvées ou facturées, avec projet et ressource

```
GET /api/data/v9.2/tps_saisietempses?$select=tps_name,tps_date,tps_heures,tps_statut
    &$expand=tps_Projet($select=tps_name),tps_Ressource($select=tps_name)
    &$filter=tps_statut eq 932870002 or tps_statut eq 932870004
    &$orderby=tps_date
```

Résultat : TPS-0001 (7 h), TPS-0002 (8 h) et TPS-0003 (4 h, Facturé), sur Refonte du site web, avec les noms des ressources (Leila Ben Salah, Sami Trabelsi).

> `$expand` attend le **nom de navigation** (`tps_Projet`, avec une majuscule), pas le nom logique de la colonne (`tps_projet`). Avec `tps_projet`, l'API renvoie l'erreur 0x80060888.

#### 3. Total des heures par projet (agrégation FetchXML)

```
GET /api/data/v9.2/tps_saisietempses?fetchXml=<fetch aggregate="true">…</fetch>   (encodé dans l'URL)
```

```xml
<fetch aggregate="true">
  <entity name="tps_saisietemps">
    <attribute name="tps_projet" alias="projet" groupby="true" />
    <attribute name="tps_heures" alias="heures_total" aggregate="sum" />
    <attribute name="tps_saisietempsid" alias="nb_saisies" aggregate="count" />
    <filter>
      <condition attribute="tps_statut" operator="in">
        <value>932870002</value>
        <value>932870004</value>
      </condition>
    </filter>
  </entity>
</fetch>
```

Résultat : `{"heures_total": 19.0, "nb_saisies": 3, "projet": "68d2efa1-…"}`. C'est la même valeur que la colonne cumul Heures consommées.

> Les essais avec `$apply=groupby(...)` sur la colonne de recherche Projet ont échoué (erreurs 0x80041103 et 0x80060888). FetchXML est la méthode fiable pour agréger par une table liée.

#### 4. Rôles de sécurité

```
GET /api/data/v9.2/roles?$select=name,roleid&$filter=startswith(name,'TPS')&$orderby=name
```

Résultat : TPS Chef de projet, TPS Comptable, TPS Employé.

### Écriture (pour information)

Pour créer une saisie, on envoie un `POST` vers `tps_saisietempses`. Les tables liées sont rattachées avec `@odata.bind` :

```json
{
  "tps_date": "2026-12-14",
  "tps_heures": 7.5,
  "tps_description": "Développement de la page d'accueil",
  "tps_facturable": true,
  "tps_Projet@odata.bind": "/tps_projets(68d2efa1-e1f7-f111-a2d0-0022488766d9)",
  "tps_Ressource@odata.bind": "/tps_ressources(cec0ee23-e1f7-f111-a2d0-0022488766d9)"
}
```

Les règles côté serveur s'appliquent aussi aux appels API :

- les bornes de `tps_heures` (0,25 à 12) ;
- RG05 (portée Entité) ;
- les rôles de sécurité de l'appelant.

Cette écriture n'a pas été exécutée pendant le test, pour ne pas modifier les données de démonstration.

## Remarque : décalage des dates

La requête 2 renvoie `"tps_date": "2026-11-30T23:00:00Z"` pour TPS-0001, saisie au 01/12/2026. Ce n'est pas une donnée fausse. Les colonnes Date ont le comportement **Local de l'utilisateur** : Dataverse a enregistré le 01/12 à 00:00 heure de Tunis (UTC+1), soit le 30/11 à 23:00 en UTC.

Le formulaire Dataverse affiche 30/11 parce que le fuseau horaire choisi dans les options personnelles Dataverse n'est pas celui de Tunis. Cela confirme l'hypothèse notée dans `logique-metier.md`. Deux corrections sont possibles :

- régler le fuseau horaire des utilisateurs sur (GMT+01:00) ;
- passer les colonnes Date au comportement « Date uniquement ».

Ce point sera traité avec l'application (#8).
