//import { Routes, navigateTo} from './routes.js';
document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    if (token) {
        window.location.href = 'home.html'; // Rediriger vers la page de connexion
    }
    const registerBtn = document.getElementById('register-btn');
    const loginBtn = document.getElementById('login-btn');

    registerBtn.addEventListener('click', registerUser);
    loginBtn.addEventListener('click', loginUser);
});

function registerUser() {
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;

    //const user = { name, email, password };
    const user = { name:name, email:email, password:password, phone: '123456789', address: '', isAdmin: false };


    fetch('http://localhost:3000/authenticate/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(user)
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Erreur lors de la création du compte.');
            }
            return response.json();
        })
        .then(data => {
            displayMessage('Compte créé avec succès !', 'success');
        })
        .catch(error => displayMessage(error.message, 'danger'));
}

function loginUser() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    console.log('email : ', email,)
    fetch('http://localhost:3000/authenticate/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
    })
        .then(response => {
            console.log('response : ', response);
            if (!response.ok) {
                    throw new Error('Erreur de connexion. Vérifiez vos identifiants.');
            }
            return response.json();
        })
        .then(data => {
            // Stocker le token et les informations utilisateur dans localStorage
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));

            displayMessage('Connexion réussie !', 'success');
            navigateToHome();
            //navigateTo(Routes.home);
            console.log('user : ', data.user, ' -- logged in  ###');

        })
        .catch(error => displayMessage(error.message, 'danger'));
}

function navigateToHome() {
    // Redirection vers une page d'accueil ou de tableau de bord après connexion
    window.location.href = 'home.html';
}



function displayMessage(message, type) {
    const messageDiv = document.getElementById('message');
    messageDiv.innerHTML = `<div class="alert alert-${type}">${message}</div>`;
}
