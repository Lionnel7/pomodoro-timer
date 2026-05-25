// 1. On cible les éléments du HTML pour pouvoir les modifier plus tard
const statusDisplay = document.getElementById('status');
const timerDisplay = document.getElementById('timer');

const startBtn = document.getElementById('start');
const pauseBtn = document.getElementById('pause');
const resetBtn = document.getElementById('reset');

// 2. On crée les variables dans la mémoire du JavaScript
let minutes = 25;        // Le temps commence à 25 minutes
let secondes = 0;        // et 0 seconde
let isWorkingMode = true; // On est bien en mode "Travail" au début
let timerId = null;       // Cette boîte est vide pour l'instant, elle servira pour le chrono

// 3. La fonction qui prend les variables et les affiche sur l'écran HTML
function updateDisplay() {
    let minStr = String(minutes).padStart(2, '0');
    let secStr = String(secondes).padStart(2, '0');
    
    // On change le texte du HTML par notre chrono recalculé
    timerDisplay.textContent = `${minStr}:${secStr}`;
}

// On exécute la fonction une fois pour que "25:00" s'affiche dès le départ
updateDisplay();

// 4. LA LOGIQUE DU COMPTE À REBOURS


// Cette fonction gère les mathématiques du temps qui passe
function countdown() {
    // Cas 1 : On est arrivé à 00:00 (Fin du cycle)
    // Cas 1 : On est arrivé à 00:00 (Fin du cycle)
    if (minutes === 0 && secondes === 0) {
        switchMode(); // On appelle la fonction de bascule automatique
        return;
    }
    // Cas 2 : Les secondes arrivent à 0 (ex: 24:00 -> on passe à 23:59)
    if (secondes === 0) {
        minutes--;      // On baisse les minutes de 1
        secondes = 59;  // On remet les secondes à 59
    } 
    // Cas 3 : On baisse juste les secondes normalement (ex: 24:59 -> 24:58)
    else {
        secondes--;
    }

    // À chaque seconde qui change, on met à jour l'affichage sur l'écran
    updateDisplay();
}

// Cette fonction déclenche le compte à rebours toutes les secondes
function startTimer() {
    // Sécurité : On vérifie si le chrono ne tourne pas déjà (pour éviter qu'il accélère)
    if (timerId === null) {
        timerId = setInterval(countdown, 1000); // Lance countdown() toutes les 1000ms (1s)
    }
}


// 5. LIER LA FONCTION AU BOUTON START

// Dès qu'on clique sur le bouton Start, on appelle notre fonction startTimer
startBtn.addEventListener('click', startTimer);

// 7. ÉVÉNEMENTS SUR LES BOUTONS PAUSE ET RESET


// Quand on clique sur "Pause"
pauseBtn.addEventListener('click', () => {
    // On arrête le décompte
    clearInterval(timerId);
    // On remet timerId à null pour indiquer que le chrono ne tourne plus
    timerId = null;
});

// Quand on clique sur "Reset"
resetBtn.addEventListener('click', () => {
    // 1. On arrête le chrono au cas où il tournait
    clearInterval(timerId);
    timerId = null;
    
    // 2. On remet le temps à sa valeur initiale (25 minutes)
    minutes = 25;
    secondes = 0;
    
    // 3. On met à jour l'écran pour réafficher "25:00"
    updateDisplay();
});

// 7. FONCTION DE BASCULEMENT DE MODE

function switchMode() {
    isWorkingMode = !isWorkingMode;

    // LIGNE BONUS : Ajoute "pause-theme" si isWorkingMode est faux, l'enlève si c'est vrai
    document.body.classList.toggle('pause-theme', !isWorkingMode);

    if (isWorkingMode) {
        minutes = 25;
        statusDisplay.textContent = "Travail";
    } else {
        minutes = 5;
        statusDisplay.textContent = "Pause";
    }

    secondes = 0;
    updateDisplay();
}


// 8. CORRECTION DU BOUTON RESET (POUR LE MODE EN COURS)

// On écrase l'ancien événement Reset pour qu'il prenne en compte le mode actif
resetBtn.addEventListener('click', () => {
    clearInterval(timerId);
    timerId = null;
    
    // Si on est en mode travail, Reset remet 25, sinon il remet 5
    minutes = isWorkingMode ? 25 : 5;
    secondes = 0;
    
    updateDisplay();
});