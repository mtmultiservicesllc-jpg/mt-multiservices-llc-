# MT Multiservices LLC — V4 (mise à jour de V3.1)

Cette archive est un **correctif**, pas un site complet : elle suppose que la V3.1 est en ligne et que le dossier assets existant est intact.

## 1. Créer une branche de test
Dans votre dépôt GitHub, sélectionnez **main** (qui contient V3.1), puis créez la branche **global-trade-v4** depuis main. N'effectuez aucun changement directement sur main avant validation.

## 2. Importer les fichiers
Décompressez le ZIP. À la racine de global-trade-v4, utilisez Add file > Upload files pour les 8 fichiers racine : index.html, trade.html, land.html, government.html, technology.html, vercel.json, sitemap.xml et README_DEPLOIEMENT_FR.md.
Validez le commit sur global-trade-v4.
Puis ouvrez le dossier assets sur GitHub et importez uniquement le fichier modern.css situé dans assets du ZIP. Validez le commit sur global-trade-v4.
Ne supprimez pas les images, les vidéos, robots.txt, common.js, site-config.js, inquiries.js ou trade.js déjà présents. Le correctif ne remplace pas les paramètres de messagerie.

## 3. Tester la prévisualisation Vercel
Dans Vercel, ouvrez le déploiement Preview de global-trade-v4 le plus récent. Testez /, /trade, /government, /technology, /land.
Vérifiez les liens, l'anglais et le français, le menu mobile, le retour à l'accueil et les formulaires.
Sans identifiant Formspree configuré, les formulaires ouvrent un brouillon d'email; l'utilisateur doit l'envoyer lui-même. Vérifiez la réception d'un message test. Pour activer l'envoi direct, il faudra configurer et tester séparément le formulaire Formspree et son destinataire (mt.multiservices.llc@gmail.com).

## 4. Publier seulement après validation
Ouvrez une pull request de global-trade-v4 vers main, examinez les fichiers et fusionnez après vérification. Attendez le déploiement Production Ready puis testez le domaine officiel.
Conservez V3.1 comme version de secours.

## Ce qui change
- Deux nouvelles pages : Government Contracting et AI, Technology & GRC.
- Navigation et sitemap alignés sur les cinq URL (accueil + quatre divisions).
- Les liens .html existants restent utilisables. Les principales anciennes ancres de l'accueil restent accessibles.
- Deux nouveaux formulaires ciblés, avec le même système email V3.1. Aucun numéro personnel.
- Contenus de services formulés sans présenter des marchés cibles comme des contrats gagnés. SafeMine AI présenté comme projet interne en développement.
- Alignement visuel des cartes produits, conservation du design et des images existantes.

## Vérifications locales
Liens, ancres, fichiers, IDs HTML et éléments des six formulaires vérifiés statiquement. Syntaxe JavaScript vérifiée. Douze simulations de brouillons (EN/FR, aucun envoi réel) réussies.
Pas de rendu navigateur testé : le navigateur installé n'a pas son binaire. La prévisualisation Vercel et les tests sur téléphone restent indispensables. Aucun changement effectué sur GitHub/Vercel par l'assistant.
