//import { Routes, navigateTo} from './routes.js';


// Fonction pour vérifier si le token JWT a expiré
function isTokenExpired(token) {
    const payload = JSON.parse(atob(token.split('.')[1])); // Décoder la partie payload du token
    const currentTime = Math.floor(Date.now() / 1000); // Temps actuel en secondes
    return payload.exp < currentTime; // Comparer avec l'expiration du token
}

document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    if (!token) {
        alert('Vous devez être connecté pour accéder à cette page.');
        window.location.href = 'login.html'; // Rediriger vers la page de connexion
    } else if (isTokenExpired(token)) {
        alert('Votre session a expiré, veuillez vous reconnecter.');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = 'login.html';
    }

    document.getElementById('logout-btn').addEventListener('click', () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = 'login.html'; // Rediriger vers la page de connexion
    });


    const user = JSON.parse(localStorage.getItem('user'));
    const userInfoDiv = document.getElementById('user-info');

    if (user && userInfoDiv) {
        userInfoDiv.innerHTML = `<div class="btn btn-white shadow-warning text-warning"> <i class="fas fa-user me-2"></i>${user.name}</div`;
    } else {
        userInfoDiv.innerHTML = `<a href="login.html" class="btn btn-white shadow-warning text-warning"> <i class="fas fa-user me-2"></i>Login</a>`;
    }

});


