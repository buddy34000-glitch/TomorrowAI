# Tomorrow AI — Refonte (version de préparation)

Site statique multipage, sans installation ni compilation. Ouvrir index.html pour prévisualiser. Pour un aperçu fidèle avec le chatbot, utiliser un serveur local ou une URL de test HTTPS. Le chatbot utilise le vrai service Tomorrow AI et doit être testé sur un domaine Cloudflare Turnstile autorisé. Ne pas envoyer de demandes réelles lors de la prévisualisation.

## Déploiement GitHub Pages — après validation
1. Garder TomorrowAI-main.zip en sauvegarde.
2. Compléter les mentions légales et la confidentialité, confirmer le numéro et les tarifs, et tester les liens/conditions commerciales.
3. Copier le CONTENU du dossier TomorrowAI-refonte à la racine du dépôt GitHub Pages existant, pas le dossier en tant que sous-dossier. Remplacer index.html et sw.js ; ajouter les pages et le dossier assets. Conserver CNAME et logo.svg. Le chatbot.html est identique à la sauvegarde.
4. Si présent, l'ancien manifest.json peut rester inutilisé ou être retiré du dépôt (la nouvelle version ne l'appelle pas). Le nouveau sw.js désactive l'ancien cache pour éviter de servir indéfiniment l'ancienne page.
5. Vérifier le site et le chatbot sur le domaine officiel (HTTPS, navigation mobile, contact, réservation). La mise en ligne n'est pas réalisée par cet archive.

Les simulations de la page Démonstrations sont des exemples locaux fictifs : elles ne déclenchent ni Make ni un e-mail. L'assistant réel reste inchangé. Aucun secret serveur n'est ajouté au code.
