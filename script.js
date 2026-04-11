// ============================================
// API CHAT (production)
// ============================================
// Les requêtes passent par /api/chat sur Vercel : la clé OpenAI reste côté serveur.
// En local : lancez `npx vercel dev` à la racine du projet (pas file://).

// ============================================
// RÉCUPÉRATION DES ÉLÉMENTS DU DOM
// ============================================
// On récupère tous les éléments HTML nécessaires pour interagir avec l'interface
// Ces éléments sont récupérés une seule fois au chargement de la page pour optimiser les performances

// Conteneur principal des messages de chat
const chatMessages = document.getElementById("chatMessages");

// Champ de saisie où l'utilisateur tape son message
const userInput = document.getElementById("userInput");

// Bouton d'envoi du message
const sendBtn = document.getElementById("sendBtn");

// Indicateur visuel qui s'affiche pendant que l'IA "écrit" sa réponse
const typingIndicator = document.getElementById("typingIndicator");

// Texte de statut qui indique l'état actuel du chatbot (ex: "Prêt à discuter", "L'IA réfléchit...")
const statusText = document.getElementById("statusText");

// ============================================
// VARIABLES GLOBALES
// ============================================
// Tableau qui stocke l'historique de la conversation
// Chaque élément contient un objet avec 'role' (user/assistant) et 'content' (le message)
// Cet historique est envoyé à l'API pour maintenir le contexte de la conversation
let conversationHistory = [];

// ============================================
// FONCTIONS UTILITAIRES
// ============================================

/**
 * Fonction pour ajouter un message dans l'interface de chat
 * @param {string} message - Le contenu du message à afficher
 * @param {boolean} isUser - true si le message vient de l'utilisateur, false si c'est du bot
 * @param {boolean} isError - true si c'est un message d'erreur (optionnel, défaut: false)
 */
function addMessage(message, isUser, isError = false) {
  // Création d'un élément div pour contenir le message
  const messageDiv = document.createElement("div");

  // Attribution de la classe CSS appropriée selon le type de message
  // - "user" pour les messages de l'utilisateur (affichés à droite)
  // - "error" pour les messages d'erreur (affichés en rouge)
  // - "bot" pour les messages du bot (affichés à gauche)
  messageDiv.className = ` message ${
    isUser ? "user" : isError ? "error" : "bot"
  }`;

  // Création d'un élément div pour le contenu du message
  const messageContent = document.createElement("div");
  messageContent.className = "message-content";
  // Insertion du texte du message dans l'élément
  messageContent.textContent = message;

  // Ajout du contenu dans le conteneur du message
  messageDiv.appendChild(messageContent);

  // Insertion du message dans le conteneur de chat, juste avant l'indicateur de frappe
  // Cela permet de garder l'indicateur toujours en bas
  chatMessages.insertBefore(messageDiv, typingIndicator);

  // Défilement automatique vers le bas pour afficher le nouveau message
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

/**
 * Fonction pour afficher l'indicateur de frappe (typing indicator)
 * Cet indicateur montre à l'utilisateur que l'IA est en train de générer une réponse
 */
function showTyping() {
  // Ajout de la classe "active" pour rendre l'indicateur visible
  typingIndicator.classList.add("active");
  // Défilement vers le bas pour s'assurer que l'indicateur est visible
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

/**
 * Fonction pour masquer l'indicateur de frappe
 * Appelée une fois que la réponse de l'IA est reçue
 */
function hideTyping() {
  // Retrait de la classe "active" pour cacher l'indicateur
  typingIndicator.classList.remove("active");
}

// ============================================
// FONCTION D'APPEL À L'API OPENAI
// ============================================

/**
 * Fonction asynchrone pour envoyer un message à l'API OpenAI et récupérer la réponse
 * @param {string} message - Le message de l'utilisateur à envoyer à l'IA
 * @returns {Promise<string>} - La réponse générée par l'IA
 */
async function callGPT4o(message) {
  conversationHistory.push({
    role: "user",
    content: message,
  });

  let ok = false;
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: conversationHistory,
      }),
    });

    let data = {};
    try {
      data = await response.json();
    } catch {
      data = {};
    }

    if (!response.ok) {
      throw new Error(data.error || "Erreur API");
    }

    const assistantMessage = data.content;
    if (!assistantMessage) {
      throw new Error("Réponse vide du serveur");
    }

    conversationHistory.push({
      role: "assistant",
      content: assistantMessage,
    });

    if (conversationHistory.length > 20) {
      conversationHistory = conversationHistory.slice(-20);
    }

    ok = true;
    return assistantMessage;
  } finally {
    if (!ok) {
      const last = conversationHistory[conversationHistory.length - 1];
      if (last && last.role === "user" && last.content === message) {
        conversationHistory.pop();
      }
    }
  }
}

// ============================================
// FONCTION PRINCIPALE D'ENVOI DE MESSAGE
// ============================================

/**
 * Fonction asynchrone principale qui gère l'envoi d'un message et l'affichage de la réponse
 * Cette fonction est appelée quand l'utilisateur clique sur "Envoyer" ou appuie sur Entrée
 */
async function sendMessage() {
  // Récupération et nettoyage du message saisi par l'utilisateur
  // trim() supprime les espaces au début et à la fin
  const message = userInput.value.trim();

  // Si le message est vide, on ne fait rien
  if (message === "") return;

  // Désactivation des contrôles pour éviter l'envoi de plusieurs messages simultanément
  userInput.disabled = true; // Désactivation du champ de saisie
  sendBtn.disabled = true; // Désactivation du bouton d'envoi

  // Ajout du message de l'utilisateur dans l'interface
  addMessage(message, true);

  // Vidage du champ de saisie après l'envoi
  userInput.value = "";

  // Affichage de l'indicateur de frappe pour montrer que l'IA travaille
  showTyping();
  // Mise à jour du statut pour informer l'utilisateur
  statusText.textContent = "L'IA réfléchit...";

  // Tentative d'envoi du message à l'API et récupération de la réponse
  try {
    // Appel de la fonction qui communique avec l'API OpenAI
    const response = await callGPT4o(message);

    // Masquage de l'indicateur de frappe une fois la réponse reçue
    hideTyping();

    // Ajout de la réponse de l'IA dans l'interface
    addMessage(response, false);

    // Mise à jour du statut pour indiquer que le chatbot est prêt
    statusText.textContent = "Prêt à discuter";
  } catch (error) {
    // En cas d'erreur (problème réseau, erreur API, etc.)
    // Masquage de l'indicateur de frappe
    hideTyping();

    // Affichage d'un message d'erreur dans le chat
    addMessage(`Erreur: ${error.message}`, false, true);

    // Mise à jour du statut pour indiquer une erreur
    statusText.textContent = "Erreur";

    // Affichage de l'erreur dans la console pour le débogage
    console.error("Erreur", error);
  }

  // Réactivation des contrôles une fois le traitement terminé (succès ou erreur)
  userInput.disabled = false; // Réactivation du champ de saisie
  sendBtn.disabled = false; // Réactivation du bouton d'envoi

  // Remise du focus sur le champ de saisie pour permettre d'écrire directement
  userInput.focus();
}

// ============================================
// CONFIGURATION DES ÉVÉNEMENTS
// ============================================

// Ajout d'un écouteur d'événement sur le bouton "Envoyer"
// Quand l'utilisateur clique sur le bouton, la fonction sendMessage est appelée
sendBtn.addEventListener("click", sendMessage);

// Ajout d'un écouteur d'événement sur le champ de saisie pour la touche Entrée
// Quand l'utilisateur appuie sur Entrée, le message est envoyé
userInput.addEventListener("keypress", (e) => {
  // Vérification que la touche pressée est Entrée et que le champ n'est pas désactivé
  if (e.key === "Enter" && !userInput.disabled) {
    sendMessage(); // Envoi du message
  }
});

// Mise du focus sur le champ de saisie au chargement de la page
// Cela permet à l'utilisateur de commencer à taper directement sans cliquer
userInput.focus();
