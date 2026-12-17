# CRA IZENCIA — suivi

## Fait
- v1 PWA : saisie jour par jour (calendrier), pré-remplissage 1 en semaine hors fériés
- Préréglages : journée, ½ journée, congé payé, ½ travail ½ CP, maladie, vide
- Absences (CP, maladie, exceptionnel, sans solde), HS jour/nuit en heures, commentaire
- Totaux du mois + barre « jours ouvrés renseignés »
- Sauvegarde à chaque appui + à la fermeture / mise en arrière-plan, stockage persistant demandé
- Signature client au doigt (optionnelle), insérée dans la zone « Signature client »
- Génération du .xlsx à partir du fichier izencia d'origine : seules les cellules de saisie changent
- Correctif fériés en bleu pour toutes les années (colonne cachée S + règles de mise en forme)
- Option A : fichier dans Téléchargements + mail pré-rempli (toute messagerie : Gmail, Outlook…)
- v2 — Option B : « Envoyer via Gmail » en direct (OAuth Google par redirection, portée gmail.send seule)
- v2 — Récapitulatif avant envoi (destinataires, objet, jours incomplets), erreurs claires, envoi « incertain » signalé
- v2 — Nom de l'app : CRA IZENCIA ; manifest relatif (racine d'un domaine d'organisation ou sous-dossier)
- v2 — Hors ligne : délai réseau 4 s puis version en cache ; polices de secours
- v3 — Sélection de plusieurs jours : appui long ou bouton « Sélection », « Tous les jours ouvrés », modification groupée (préréglages et colonnes)
- v4 — iPhone : plein écran, icône d'accueil dédiée ; correctif appui long (tap suivant avalé si le téléphone n'émet pas de clic après l'appui long)
- v2 — Relecture indépendante du code + correctifs ; tests : générateur, fidélité, MIME, app, Gmail simulé, hors ligne
- 23/10 — Sécurité (audit, origine partagée cra-aulit.github.io) : service worker limité à son propre cache (cra-v5),
  jeton Gmail effacé après envoi réussi et à expiration, bouton Réglages → « Se déconnecter de Gmail » (efface + révoque),
  CSP sur index.html et confidentialite.html, page de confidentialité mise à jour
- 25/10 — Checklist « avant mise en ligne » : page conditions.html, liens Confidentialité/Conditions dans Réglages,
  confidentialité complétée (cookies, Google Fonts), noindex + og:* + 404.html, contrastes WCAG AA corrigés,
  client obligatoire et confirmation en 2 appuis d'un CRA incomplet, cache cra-v6
- 26/10 — Conformité LCEN/RGPD : page mentions-legales.html (éditeur et directeur de la publication Aulit42369, hébergeur GitHub, Inc. complet,
  contact aulit42369@gmail.com), liée depuis Réglages, la confidentialité et les conditions ; confidentialité : « Qui fait quoi », durée de conservation
  (signature comprise), transferts hors UE, droits + CNIL, contact en clair ; polices hébergées dans fonts/ (plus de Google Fonts, CSP resserrée), cache cra-v7

- 27/10 — Tests de non-régression `npm test` (16 tests, `tests/cra.test.mjs`)
- 28/10 — Accessibilité : `<h1>` « CRA IZENCIA : compte rendu d'activité du mois » masqué visuellement (classe `.sr-only` dans style.css) et `<main class="app">` à la place de `<div class="app">`, rendu identique (positions comparées avant/après dans Chromium sans tête, 0 erreur console), cache cra-v8 ; docs de cadrage dans `docs/`

## En cours
- Activation Gmail : projet Google Cloud + ID client dans config.js (GUIDE_GMAIL.md)

## À faire
- Décision d'Olivier : nom « CRA IZENCIA » (marque d'un tiers dans le nom de l'app) — garder, ou renommer partout (manifest, titres, pages)
- « Vider le mois » n'efface pas la signature (documenté dans la confidentialité) : l'effacer aussi ? (à décider)
- Google Cloud : vérification de l'appli OAuth pour gmail.send (portée sensible) si plus de 100 utilisateurs ou pour retirer l'écran « non validée » ;
  lien de confidentialité, conditions et e-mail d'assistance cohérents avec les pages
- Décider de l'origine : garder https://cra-aulit.github.io/Cra/ (n'avoir AUCUN autre dépôt Pages dans Cra-AUlit)
  ou passer au dépôt `cra-aulit.github.io` (app à la racine) — voir PIEGES.md
- Google Cloud (quand Gmail sera activé) : renseigner aussi le lien des conditions
  `https://cra-aulit.github.io/Cra/conditions.html` dans l'écran de consentement (facultatif)
- Les anciens tests `verif/` (navigateur Playwright, fidélité Python) ont été retirés du dépôt (commit « suppr verif ») : ils restent dans l'historique git ; seuls les tests Node de `tests/` sont maintenus
- Test sur un vrai iPhone (installation, saisie, appui long, envoi) — impossible à tester ici

## Décisions prises
- PWA seule, pas d'application Android native
- Français uniquement : pas de fichier i18n
- Données uniquement sur le téléphone, rien de personnel dans le dépôt (modèle anonymisé)
- Maladie : 1 uniquement (consigne du fichier izencia) ; autres colonnes 1 ou 0,5 ; HS par pas de 0,5 h
- Chrome Android refuse le partage direct de .xlsx → option A conservée pour toutes les messageries
- Gmail : projet Google « En production » non validé → pas de liste de comptes, écran « non validée » une fois, 100 utilisateurs max
- Outlook : pas d'envoi direct (option A) ; ajout Microsoft seulement si demandé
- Le .xlsx n'est créé qu'au moment d'envoyer : un fichier par mois (aucun avec Gmail)
- Nom du fichier : CRA_izencia_AAAA-MM_Nom_Prenom.xlsx
- Collègues : même lien, chacun ses réglages et ses données
- Changer VERSION dans sw.js à chaque livraison
- Outil personnel : noindex sur toutes les pages, pas de sitemap, pas d'analytics, pas de bannière cookies (aucun cookie)
- CRA incomplet : pas de blocage dur (arrivée/départ en cours de mois possible) mais 2e appui obligatoire
- Hébergement : organisation Cra-AUlit, dépôt Cra → https://cra-aulit.github.io/Cra/
- Sélection multiple : HS et commentaires restent jour par jour
- iPhone : « Autre messagerie » ouvre le partage iOS avec le fichier déjà joint (destinataire à saisir) ; installation depuis Safari

- **29/10** : `id: "/Cra/"` ajouté au manifest, `sitemap.xml` (4 pages) ajouté, test commun `tests/manifest-sw.test.js` (22 tests au total), cache `cra-v9`. Reste à déclarer le sitemap dans Search Console (voir A_FAIRE_OLIVIER).
- **29/10** : ÉCHO a déménagé sur https://echo-jeu.github.io/ : test commun `manifest-sw` recopié (identité ÉCHO `/`), PIEGES mis à jour.
- **17/12/2026** : changement de téléphone : Réglages → « Exporter mes données » (fichier `cra-sauvegarde-AAAA-MM-JJ.json` partagé ou téléchargé : réglages + tous les mois + signature, jamais `cra.gtoken`/`cra.pending`) et « Importer une sauvegarde » (2 appuis, remplace les mêmes clés, rechargement sans réécriture). `sauvegarde.js` + test, cache `cra-v10`, confidentialité complétée. Essai réel dans Chrome (import, rechargement, jeton non copié).
- **17/12/2026 (2)** : import impossible sur le nouveau téléphone d'Olivier (rien ne s'ouvrait après les 2 appuis) : « Importer une sauvegarde » est maintenant un `<label>` qui ouvre le sélecteur lui-même (un appui), sans filtre `accept` (Android grise un .json reçu sans type) ; cache `cra-v11`.
- **17/12/2026 (3)** : import « rechargé mais vide » sur le Redmi : reproduit sur l'émulateur (Android tue Chrome pendant le sélecteur, le fichier est perdu). Message clair au redémarrage + confirmation « ✓ Sauvegarde importée : réglages et N mois » ; cache `cra-v12`. Voir PIEGES.md.
- **17/12/2026 (4)** : jours de maladie affichés en vert « Travaillé » : le mois prérempli (w:1) gardait le travaillé quand on mettait « 1 » dans la ligne Maladie (jour compté 2 fois). Un « 1 » dans une ligne remplace maintenant les autres types du jour ; « ½ » garde le reste. Cache `cra-v13`.
