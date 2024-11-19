const Routes = {
    login: 'login.html', // Nouveau chemin pour la page de connexion
    home: 'index.html',
    //home: 'home.html',
    dashboard: 'dashboard.html',
    profile: 'user.html',
    notFound: '404.html'
};

const navigateTo = (route) => {
    if (Routes[route]) {
        window.location.href = Routes[route];
    } else {
        window.location.href = Routes.notFound; // Rediriger vers la page 404 si la route n'existe pas
    }
};

export { Routes, navigateTo };