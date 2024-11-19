document.addEventListener('DOMContentLoaded', () => {
    // Charger les restaurants au démarrage
    fetchRestaurants();

    // Ajouter un nouveau restaurant
    document.getElementById('add-restaurant').addEventListener('click', addRestaurant);
});

// Fonction pour récupérer les restaurants
function fetchRestaurants() {
    fetch('http://localhost:3000/restaurants')
        .then(response => {
            if (!response.ok) {
                throw new Error('Erreur lors du chargement des restaurants.');
            }
            return response.json();
        })
        .then(data => {
            const restaurantList = document.getElementById('restaurant-list');
            restaurantList.innerHTML = '';
            data.forEach(restaurant => {
                restaurantList.innerHTML += `
                    <li id="res-${restaurant.id}" class="list-group-item d-flex justify-content-between align-items-center">
                        ${restaurant.name} - ${restaurant.address} (${restaurant.cuisine})
                        <button class="btn btn-danger btn-sm" onclick="deleteRestaurant('${restaurant.id}')">Supprimer</button>
                    </li>`;
            });
        })
        .catch(error => console.error('Erreur:', error));
}

// Fonction pour ajouter un restaurant
function addRestaurant() {
    const name = document.getElementById('name').value;
    const address = document.getElementById('address').value;
    const cuisine = document.getElementById('cuisine').value;

    const newRestaurant = { name, address, cuisine };

    fetch('http://localhost:3000/restaurants', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newRestaurant)
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Erreur lors de l\'ajout du restaurant.');
            }
            return response.json();
        })
        .then(data => {
            alert('Restaurant ajouté avec succès !');
            fetchRestaurants(); // Rafraîchir la liste
        })
        .catch(error => console.error('Erreur:', error));
}

// Fonction pour supprimer un restaurant
function deleteRestaurant(id) {
    fetch(`http://localhost:3000/restaurants/${id}`, {
        method: 'DELETE'
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Erreur lors de la suppression du restaurant.');
            }
            return response.json();
        })
        .then(data => {
            alert('Restaurant supprimé avec succès !');
            fetchRestaurants(); // Rafraîchir la liste
        })
        .catch(error => console.error('Erreur:', error));
}
