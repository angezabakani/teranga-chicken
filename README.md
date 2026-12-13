# Teranga Chicken · Site vitrine

Site web d'une entreprise avicole sénégalaise (production, transformation et distribution de poulet local).
Projet de cours réalisé à l'AFI-UE (Dakar). **Mon rôle : la conception du site.**

## Fonctionnalités

- 4 pages : accueil, à propos, contact et carrière
- Bannière d'accueil défilante (6 images, flèches et points de navigation, changement automatique toutes les 15 secondes)
- Menu hamburger pour les petits écrans, avec lien de la page active mis en évidence
- Section services, chiffres clés et galerie photos
- Formulaire de contact avec vérification des champs et envoi d'e-mail
- Formulaire de candidature (poste souhaité, lettre de motivation, lien vers le CV) avec envoi d'e-mail
- Site adapté au téléphone (responsive)

## Technologies

- HTML5
- CSS3 (fichiers séparés par page : `global.css`, `accueil.css`, `apropos.css`, `forms.css`)
- JavaScript (`nav.js`, `slider.js`, `forms.js`)
- [EmailJS](https://www.emailjs.com) pour l'envoi des e-mails depuis les formulaires, sans serveur

## Structure du projet

```
teranga_v2/
├── accueil.html
├── apropos.html
├── contact.html
├── carriere.html
├── css/
│   ├── global.css
│   ├── accueil.css
│   ├── apropos.css
│   └── forms.css
├── js/
│   ├── nav.js        (menu hamburger, lien actif)
│   ├── slider.js     (bannière défilante)
│   └── forms.js      (formulaires + EmailJS)
└── image/            (logos et photos)
```

## Lancer le site en local

Aucune installation n'est nécessaire : ouvrez le fichier `accueil.html` dans votre navigateur.

## Configurer l'envoi d'e-mails

Les formulaires utilisent EmailJS. Pour utiliser votre propre compte, modifiez les constantes en haut de `js/forms.js` :

```js
const EMAILJS_PUBLIC_KEY        = 'VOTRE_CLE_PUBLIQUE';
const EMAILJS_SERVICE_ID        = 'VOTRE_SERVICE_ID';
const EMAILJS_TEMPLATE_CONTACT  = 'VOTRE_TEMPLATE_CONTACT';
const EMAILJS_TEMPLATE_CARRIERE = 'VOTRE_TEMPLATE_CARRIERE';
```

Dans vos modèles EmailJS, le champ « To email » doit contenir `{{to_email}}`.
Variables utilisées : `prenom`, `nom`, `email`, `telephone`, `sujet`, `message` (contact) et `poste`, `motivation`, `cv_fichier` (candidature, `cv_fichier` contient le lien vers le CV).

Le plan gratuit d'EmailJS n'autorise pas les pièces jointes : c'est pourquoi la candidature demande un lien vers le CV plutôt qu'un fichier.

## À noter

- Les images sont utilisées à titre illustratif dans le cadre d'un projet de cours.
- Teranga Chicken est un projet pédagogique, pas une entreprise en activité.

## Auteur

**Ange Rochadin Zabakani**
Étudiant en Licence Informatique et Réseau (Génie Logiciel) · AFI-UE, Dakar
GitHub : [@angezabakani](https://github.com/angezabakani)
