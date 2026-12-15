# Tests de bout en bout

Tests réalisés le 15/12/2026 sur l'environnement « Gestion des temps - Dev » (Dataverse, Power Automate, API Web). Statuts : Brouillon 932870000, Soumis 932870001, Approuvé 932870002, Rejeté 932870003, Facturé 932870004.

## Synthèse

| # | Scénario | Résultat |
|---|---|---|
| T1 | Flux d'approbation : approbation (TPS-0004) | Conforme |
| T2 | Flux d'approbation : rejet (TPS-0005) | Conforme, avec une réserve (commentaire) |
| T3 | Notification par e-mail du résultat | Conforme |
| T4 | RG05 : rejet sans commentaire refusé côté serveur (TPS-0007) | Conforme |
| T5 | RG03 : modification d'une saisie Facturée via l'API (TPS-0003) | **Non conforme** (limite connue) |
| T6 | Application Canvas : profils Employé et Comptable, navigation, filtres, saisie, approbation, rejet, facturation | Conforme (tests faits dans Power Apps Studio, voir `powerapps/README.md`) |
| T7 | Calcul du % du budget et vue Rentabilité projet | Conforme (19 h sur 200 h = 10 % sur Refonte du site web) |

## Détail des tests du flux

**T1, approbation.** Exécution manuelle du flux « Approbation des heures » avec le `SaisieId` de TPS-0004 (Soumis). Le déclencheur et la lecture Dataverse réussissent, la demande d'approbation arrive dans « Approbations reçues », l'approbateur clique Approuver. Résultat lu par l'API Web : `tps_statut = 932870002` (Approuvé), `tps_datededecision = 2026-12-15T09:54:17Z`.

**T2, rejet.** Même procédure avec TPS-0005 (Soumis), l'approbateur clique Rejeter avec un commentaire. Résultat : `tps_statut = 932870003` (Rejeté), `tps_datededecision = 2026-12-15T10:00:43Z`, `tps_commentaire` rempli. La règle RG05 est donc respectée.

*Réserve :* le commentaire enregistré est le « Résumé de la réponse » (approbateur, réponse « Reject », dates). Le texte saisi par l'approbateur n'y figure pas. Amélioration : utiliser le champ de commentaires de la réponse d'approbation (`responses/comments`).

**T3, notification.** L'e-mail « Gestion des temps : décision sur votre saisie » est reçu après la décision (confirmé par l'étudiant, pour l'approbation et pour le rejet).

## Règles de gestion testées par l'API

**T4, RG05.** `PATCH` de TPS-0007 (Brouillon) avec `tps_statut = Rejeté` sans commentaire. Réponse 400 : « RG05 : un commentaire est obligatoire en cas de rejet. » La règle est appliquée côté serveur.

**T5, RG03.** `PATCH` des heures de TPS-0003 (Facturé) de 4 à 9 : réponse 204, la modification est acceptée (valeur remise à 4 ensuite). Le verrouillage hors Brouillon/Rejeté n'agit donc que dans les formulaires et dans l'application, pas sur l'API. **Correction possible :** convertir la règle en plug-in ou en flux de contrôle côté serveur. Non faite faute de temps.

## État des données après les tests

TPS-0004 est passé à Approuvé et TPS-0005 à Rejeté. TPS-0003 est inchangé (4 h, Facturé). Les autres saisies de démonstration (TPS-0001 à TPS-0008) n'ont pas été modifiées.

## Limites

- Le test du flux a été lancé depuis Power Automate : l'appel depuis un bouton de l'application n'est pas branché (voir `powerautomate/README.md`).
- Pas de branche « run after : has failed » ni de test d'erreur.
- Relance hebdomadaire et alerte budget non réalisées.
