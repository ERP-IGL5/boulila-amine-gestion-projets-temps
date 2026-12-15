# powerapps

Application Canvas **Gestion des temps** (format téléphone), créée dans la solution « Gestion des temps ».
Elle est exportée **avec la solution** : `dataverse/solution/GestionDesTemps_1_0_0_4.zip` (à partir de la 1.0.0.4).
L'application lit et écrit dans Dataverse avec le connecteur natif. Il n'y a pas de connecteur personnalisé.

## Écrans

Le parcours couvert par l'application suit le processus métier ci-dessous (couloirs Employé, Chef de projet et Comptable).

![Processus métier](../docs/diagrammes/images/bpmn-processus.png)

| Écran | Rôle | Contrôles principaux |
|---|---|---|
| `scrAccueil` | Choix de la ressource et du profil (mode démo), menu | `cmbRessource`, `cmbProfil`, 4 boutons de navigation |
| `scrMesSaisies` | Saisies de la ressource connectée, les plus récentes d'abord | `galMesSaisies`, icônes Accueil et Nouveau |
| `scrSaisie` | Création, modification et soumission d'une saisie | `frmSaisie`, icône Valider, bouton « Soumettre pour validation » |
| `scrAValider` | Chef de projet : approuver ou rejeter. Comptable : marquer comme facturée | `galAValider`, `TextInput1` (commentaire), boutons Approuver, Rejeter et Marquer comme facturée |
| `scrProjets` | Projets avec client, statut, heures consommées et % du budget | `galProjets` |

## Profils et mode démo

Un seul compte est disponible dans l'environnement d'évaluation, et créer d'autres comptes demanderait des licences.
L'accueil propose donc un **mode démo** :

- la liste **Ressource** choisit l'employé simulé (`varRessource`) et en déduit le profil : Chef de projet s'il dirige au moins un projet, sinon Employé ;
- la liste **Profil** force le profil (`varProfil`) : Employé, Chef de projet ou Comptable.

Au démarrage (`App.OnStart`), la ressource est retrouvée par l'email de l'utilisateur. Si aucune ressource ne correspond, l'application prend Leila Ben Salah :

```
Set(varRessource; Coalesce(LookUp(Ressources; tps_email = User().Email); LookUp(Ressources; tps_name = "Leila Ben Salah")));;
Set(varProfil; If(IsEmpty(Filter(Projets; 'Chef de projet'.Ressource = varRessource.Ressource)); "Employé"; "Chef de projet"))
```

En production, ce sont les rôles de sécurité Dataverse (TPS Employé, TPS Chef de projet, TPS Comptable) qui filtrent réellement les données. Le profil de l'application ne règle que l'affichage.

| Profil | Boutons de l'accueil | Écran À valider |
|---|---|---|
| Employé | Mes saisies de temps, Nouvelle saisie | (masqué) |
| Chef de projet | les 4 boutons | saisies **Soumis** de ses projets ; Approuver / Rejeter |
| Comptable | les 4 boutons (« À facturer ») | saisies **Approuvé** ; Marquer comme facturée |

## Formules principales

L'environnement est en français : `;` sépare les arguments et `;;` enchaîne les instructions.

**Mes saisies** (`galMesSaisies.Items`) :
```
Sort(Filter('Saisies de temps'; Ressource.Ressource = varRessource.Ressource); tps_date; SortOrder.Descending)
```

**Soumettre** : passe la saisie au statut `'Statut (Saisies de temps)'.Soumis`.
Le bouton Valider du formulaire n'est visible qu'en création ou pour une saisie Brouillon ou Rejeté. Cela reprend la règle RG03 côté interface.

**À valider** (`galAValider.Items`) :
```
If(varProfil = "Comptable";
   Filter('Saisies de temps'; tps_statut = 'Statut (Saisies de temps)'.Approuvé);
   Filter('Saisies de temps'; tps_statut = 'Statut (Saisies de temps)'.Soumis && Projet.'Chef de projet'.Ressource = varRessource.Ressource))
```

**Rejeter** (RG05 : commentaire obligatoire) :
```
If(IsBlank(galAValider.Selected); Notify("Sélectionnez une saisie"; NotificationType.Warning);
   IsBlank(Trim(TextInput1.Text)); Notify("RG05 : un commentaire est obligatoire pour rejeter"; NotificationType.Error);
   Patch('Saisies de temps'; galAValider.Selected; {tps_statut: 'Statut (Saisies de temps)'.Rejeté; tps_datededecision: Now(); tps_commentaire: TextInput1.Text});;
   Reset(TextInput1);; Notify("Saisie rejetée"; NotificationType.Success))
```
Approuver suit le même modèle sans contrôle du commentaire. « Marquer comme facturée » passe le statut à `Facturé`.

**Projets** (`galProjets.Items`) : un chef de projet ne voit que ses projets, les autres profils voient tout.
```
If(varProfil = "Chef de projet"; Filter(Projets; 'Chef de projet'.Ressource = varRessource.Ressource); Projets)
```
Sous-titre : `Text(ThisItem.tps_statutduprojet) & " - " & Coalesce(ThisItem.tps_heuresconsommees; 0) & " h / " & ThisItem.tps_budgetenheures & " h - " & Text(Coalesce(ThisItem.tps_pourcentagebudget; 0); "0") & " % du budget"`.

## Points techniques rencontrés

- Les valeurs d'un choix s'écrivent `'Statut (Saisies de temps)'.Approuvé` (nom affiché de la colonne et de la table).
- Les recherches se parcourent par nom affiché : `Projet.'Chef de projet'.Ressource`, `ThisItem.Client.tps_name`.
- Une zone de texte classique se lit avec `.Text` (et non `.Value`, réservé aux contrôles modernes).
- Les listes déroulantes modernes autorisent par défaut plusieurs choix. `SelectMultiple` est mis à `false` sur `cmbRessource` et `cmbProfil` pour que le choix remplace la valeur précédente.
- Le cumul et le pourcentage sont vides tant qu'ils n'ont pas été calculés. `Coalesce(…; 0)` affiche alors 0.

## Limites connues

- **Approbateur** : `tps_approbateur` est une recherche vers l'utilisateur système (`systemuser`), pas vers Ressource. L'application ne la renseigne pas. Elle sera alimentée par le flux d'approbation (Issue #9), qui connaît l'utilisateur qui répond.
- **Fuseau horaire** : les dates sont stockées en UTC. Une saisie faite tard le soir peut donc apparaître au jour suivant dans l'API. La question est reportée au flux (#9).
- Le mode démo remplace de vrais comptes de test. Avec de vrais utilisateurs, la liste Profil serait retirée et le profil déduit des rôles.

## Tests manuels (aperçu Studio, 15/12/2026)

| Test | Résultat |
|---|---|
| Profil Employé : seuls « Mes saisies de temps » et « Nouvelle saisie » sont visibles | Conforme |
| Profil Comptable : les boutons « À facturer » et « Projets » apparaissent | Conforme |
| Accueil → Projets : 4 projets avec client, statut, heures et % (Refonte du site web : 19 h / 200 h, 10 %) | Conforme |
| Projets → Accueil → À facturer : les 2 saisies approuvées (TPS-0001, TPS-0002) | Conforme |

Les boutons Approuver, Rejeter et Marquer comme facturée n'ont pas été cliqués en aperçu, pour ne pas modifier les données de test. Le vérificateur d'application ne signale pas d'erreur sur leurs formules. Le test de bout en bout du circuit de validation est prévu dans l'Issue #10.
