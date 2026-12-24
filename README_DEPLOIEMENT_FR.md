# MT Multiservices LLC — Global Trade V3

Version candidate, fondée sur la V2 validée par Moussa. Ne pas remplacer la production avant le test Preview. Le catalogue, la vidéo du fournisseur, les activités publiques, IA/GRC et immobilières sont conservés. Les nouveaux visuels sont générés à titre illustratif, pas des photos des installations ou des employés de MT.

## Déploiement sans interrompre le site

1. Dans GitHub, ouvrir le dépôt mt-multiservices-llc- et créer une branche global-trade-v3 à partir de main (si main contient bien la V2 actuellement en production).
2. Décompresser ce ZIP. Téléverser ses fichiers à la racine du dépôt, sans remettre le ZIP ni le dossier parent. Les fichiers du dossier assets doivent rester dans assets/.
3. Vérifier dans Vercel > projet > Deployments que le déploiement Preview correspond à la branche global-trade-v3.
4. Tester sur téléphone et ordinateur : menu EN/FR, les 4 divisions, catalogue, lecture vidéo, sélection produit, formulaire acheteur et fournisseur, contact général, immobilier, lien retour, formulaire en mode brouillon.
5. Si tout fonctionne, créer une Pull Request de global-trade-v3 vers main, vérifier le diff et fusionner. Vérifier le nouveau déploiement Production et le domaine officiel. Conserver le déploiement précédent pour retour arrière.

## Activer l’envoi direct (facultatif, pas encore activé)

Le mode brouillon actuel est conservé quand formId est vide. Aucun message n’est envoyé automatiquement et aucune nouvelle donnée n’est stockée par ce mode.

1. Créer un compte sur https://formspree.io/ avec l’adresse de réception voulue (Gmail actuellement).
2. Créer un formulaire et configurer/valider l’adresse de réception dans Formspree. Démarrer avec un seul formulaire qui reçoit les trois types de demandes; le champ inquiry_type permet de distinguer les messages.
3. Dans assets/site-config.js, remplacer formId: "" par l'identifiant public du formulaire (partie après /f/ dans l’URL). Ne pas mettre une clé secrète.
4. Vérifier les paramètres anti-spam, limitations et règles de conservation des données du service. Restreindre les domaines autorisés si l’option est disponible; inclure le domaine Preview pour les tests et le domaine officiel.
5. Tester les trois formulaires depuis Preview avec de fausses coordonnées, vérifier les messages reçus et les réponses client. Dès que l’ID est renseigné, les formulaires affichent « Envoyer la demande ». Le lien de brouillon est toujours disponible en secours.
6. Vérifier également les erreurs réseau et les soumissions répétées; le bouton est désactivé durant l’envoi.
7. Le formulaire immobilier historique reste autonome (brouillon à son ancienne adresse). Il n’est pas migré silencieusement vers le nouveau destinataire.

Documentation : https://help.formspree.io/articles/building-your-form/submit-forms-with-javascript-ajax ; https://help.formspree.io/articles/form-and-project-settings/system-limits/

## WhatsApp
Le numéro personnel fourni par Moussa est préconfiguré au format international +1 (États-Unis). Il deviendra public dans le code si cette version est déployée. Tester le lien WhatsApp avant fusion ; confirmer que le compte est actif et que Moussa souhaite toujours rendre son numéro personnel public. Pour masquer le bouton, vider whatsappNumber dans assets/site-config.js. Le bouton apparaît sur l’accueil et le commerce uniquement.

## Référencement
Balises description, canonical, Open Graph, sitemap.xml et robots.txt inclus. Après mise en ligne, soumettre https://mtmultiservicesllc.com/sitemap.xml dans Google Search Console. Le mode français est interactif via JavaScript : l’indexation indépendante des pages linguistiques nécessiterait des URL FR statiques distinctes; ce n’est pas implémenté ici.

## Limites
Les nouvelles photographies ont des transitions CSS au survol et le bandeau conserve son animation, ce ne sont pas de nouvelles vidéos. La vidéo fournisseur n'atteste pas du stock actuel, des certifications ou de l’autorisation d’export. Aucun stock, prix ou délai garanti. L'activation de Formspree, WhatsApp et la vérification réelle dans Vercel sont à faire avec le propriétaire. La V2 n’a pas été modifiée à distance.
