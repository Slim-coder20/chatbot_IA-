# 🤖 ChatBot IA

Une application de chatbot interactif utilisant l'API OpenAI GPT-4o pour créer une expérience de conversation fluide et intuitive.

## 📋 Description

Cette application est un chatbot web moderne qui permet aux utilisateurs d'avoir des conversations naturelles avec une intelligence artificielle. L'interface est élégante, responsive et offre une expérience utilisateur agréable avec des animations de frappe et un design moderne.

## ✨ Fonctionnalités

- 💬 **Conversation en temps réel** avec l'IA GPT-4o
- 🎨 **Interface utilisateur moderne** avec design responsive
- ⌨️ **Indicateur de frappe** pour montrer que l'IA est en train de répondre
- 📱 **Design responsive** qui s'adapte à tous les écrans
- 🔄 **Historique de conversation** maintenu pour un contexte cohérent
- ⚡ **Gestion d'erreurs** avec messages d'erreur clairs
- 🎯 **Statut en temps réel** affichant l'état du chatbot

## 🛠️ Technologies utilisées

- **HTML5** - Structure de la page
- **CSS3** - Styling et animations
- **JavaScript (ES6+)** - Logique métier et interactions
- **OpenAI API** - Modèle GPT-4o pour les réponses de l'IA

## 📁 Structure du projet

```
chatbot/
├── index.html          # Structure HTML de l'application
├── style.css           # Styles et animations CSS
├── script.js           # Logique JavaScript et intégration API
├── config.js.example   # Template de configuration (à copier en config.js)
├── config.js           # Configuration avec clé API (non versionné, à créer)
├── README.md           # Documentation du projet
└── .gitignore          # Fichiers à ignorer par Git
```

## 🚀 Installation et utilisation

### Prérequis

- Un navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Une clé API OpenAI valide

### Configuration

1. **Cloner ou télécharger le projet**

2. **Configurer la clé API OpenAI**
   
   **Étape importante** : Vous devez configurer votre clé API avant d'utiliser l'application.
   
   - Obtenez votre clé API sur [OpenAI Platform](https://platform.openai.com/api-keys)
   - **Copiez le fichier template** : `config.js.example` en `config.js`
     ```bash
     cp config.js.example config.js
     ```
   - Ouvrez le fichier `config.js` (ce fichier n'est PAS versionné dans Git)
   - Remplacez `"VOTRE_CLE_API_ICI"` par votre vraie clé API :
   
   ```javascript
   const CONFIG = {
     OPENAI_API_KEY: "sk-proj-votre-vraie-clé-api-ici"
   };
   ```
   
   > ✅ **Avantages de cette méthode** :
   > - Le fichier `config.js` est dans `.gitignore` et ne sera jamais commité
   > - Votre clé API reste privée et sécurisée
   > - Facile à configurer sans modifier le code principal
   > 
   > ⚠️ **Sécurité importante** : 
   > - Ne partagez jamais votre clé API publiquement
   > - Ne commitez jamais le fichier `config.js` (il est déjà dans `.gitignore`)
   > - En production, utilisez un serveur backend pour gérer l'API

3. **Ouvrir l'application**
   
   - Ouvrez le fichier `index.html` dans votre navigateur
   - Ou utilisez un serveur local (ex: Live Server dans VS Code, ou `python -m http.server`)

## 💻 Utilisation

1. **Démarrer une conversation**
   - Tapez votre message dans le champ de saisie en bas de l'interface
   - Cliquez sur le bouton "Envoyer" ou appuyez sur la touche **Entrée**

2. **Lire les réponses**
   - Les messages de l'utilisateur apparaissent à droite (en bleu)
   - Les réponses de l'IA apparaissent à gauche (en gris)
   - Un indicateur de frappe s'affiche pendant que l'IA génère sa réponse

3. **Statut du chatbot**
   - Le statut en haut de l'interface indique l'état actuel :
     - "Prêt à discuter" : Le chatbot est disponible
     - "L'IA réfléchit..." : L'IA est en train de générer une réponse
     - "Erreur" : Une erreur s'est produite

## 🔧 Fonctionnalités techniques

### Gestion de l'historique

- L'application maintient un historique des 20 derniers messages
- Cet historique est envoyé à l'API pour maintenir le contexte de la conversation
- Les anciens messages sont automatiquement supprimés pour optimiser les performances

### Paramètres de l'API

- **Modèle** : GPT-4o
- **Temperature** : 0.7 (équilibre entre créativité et cohérence)
- **Max tokens** : 1000 (longueur maximale des réponses)

### Gestion des erreurs

- Affichage de messages d'erreur clairs en cas de problème
- Désactivation temporaire des contrôles pendant le traitement
- Réactivation automatique après chaque interaction

## 🎨 Personnalisation

### Modifier les styles

Éditez le fichier `style.css` pour personnaliser :
- Les couleurs du thème
- La taille et la police des textes
- Les animations et transitions
- Le layout et la disposition

### Modifier le comportement

Éditez le fichier `script.js` pour ajuster :
- Les paramètres de l'API (temperature, max_tokens)
- La limite de l'historique de conversation
- Les messages d'état
- Le message de bienvenue

## 📝 Notes importantes

- ⚠️ **Sécurité** : Ne partagez jamais votre clé API publiquement
- 💰 **Coûts** : L'utilisation de l'API OpenAI peut engendrer des coûts selon votre plan
- 🌐 **CORS** : Pour un déploiement en production, vous devrez utiliser un serveur backend pour éviter les problèmes CORS

## 🐛 Dépannage

### L'application ne fonctionne pas

1. Vérifiez que votre clé API est correcte et valide
2. Vérifiez la console du navigateur (F12) pour les erreurs
3. Assurez-vous que vous avez une connexion Internet active
4. Vérifiez que vous avez des crédits disponibles sur votre compte OpenAI

### Les messages ne s'affichent pas

1. Vérifiez que tous les fichiers sont dans le même dossier
2. Vérifiez que les IDs des éléments HTML correspondent à ceux dans le JavaScript
3. Ouvrez la console du navigateur pour voir les erreurs éventuelles

## 📄 Licence

Ce projet est fourni à des fins éducatives et de démonstration.

## 👨‍💻 Auteur

Développé avec ❤️ pour créer une expérience de chatbot interactive et moderne.

---

**Bon chat ! 🚀**

