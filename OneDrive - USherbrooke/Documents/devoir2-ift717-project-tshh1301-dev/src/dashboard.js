

// JavaScript to handle the click event and update the content


document.addEventListener('DOMContentLoaded', () => {


    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();

            // Remove active class from all nav links
            document.querySelectorAll('.nav-link').forEach(nav => nav.classList.remove('active'));

            // Add active class to the clicked nav link
            this.classList.add('active');

            // Hide all content sections
            document.querySelectorAll('.content-section').forEach(section => section.classList.add('d-none'));

            // Show the target content section
            const target = this.getAttribute('data-target');
            document.getElementById(target).classList.remove('d-none');
        });
    });

    fetchRestaurants(); // Charger les restaurants au chargement de la page
    fetchOrders(); // Charger les commandes au chargement de la page
    fetchUsers(); // Charger les utilisateurs au chargement de la page
    fetchDeliveryPartners(); // Charger les livreurs au chargement de la page
    //fetchAllMenuItems(); // Charger les éléments de menu au chargement de la page

    addOrder(); // Ajouter une commande
    addUser(); // Ajouter un utilisateur


});

function fetchRestaurants() {
    fetch('http://localhost:3000/restaurants',{
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Erreur lors du chargement des restaurants.');
            }
            return response.json();
        })
        .then(data => {
            const restaurantTableBody = document.getElementById('restaurant-table-body');
            if (!restaurantTableBody) return;

            restaurantTableBody.innerHTML = ''; // Vide le contenu de la table avant de la remplir

            data.forEach(restaurant => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${restaurant.name}</td>
                    <td>${restaurant.cuisine}</td>
                    <td>${restaurant.phone}</td>
                    <td>${restaurant.rating}</td>
                    <td>${restaurant.ownerName || 'N/A'}</td>
                    <td>
                        <button class="btn btn-danger btn-sm" onclick="deleteRestaurant('${restaurant.id}')"> Supprimer</button>
                    </td>
                `;
                restaurantTableBody.appendChild(row);
            });
            console.log("fetchAllRestaurants() => well done (admin) #################");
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
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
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





function fetchOrders() {
    fetch('http://localhost:3000/orders', {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Erreur lors du chargement des commandes.');
            }
            return response.json();
        })
        .then(data => {
            const orderTableBody = document.getElementById('order-table-body');
            if (!orderTableBody) return;

            orderTableBody.innerHTML = ''; // Clear table before filling

            data.forEach(order => {
                const row = document.createElement('tr');
                row.innerHTML = `
                <td>${order.userName || 'N/A'}</td>
                <td>$${order.total_price.toFixed(2)}</td>
                <td>${order.delivery_address}</td>
                <td>${order.status}</td>
                <td>${new Date(order.created_at).toLocaleString()}</td>
                <td>${order.restaurantName || 'N/A'}</td>
            `;
                orderTableBody.appendChild(row);
            });
        })
        .catch(error => console.error('Erreur:', error));
}



function addOrder() {
    document.getElementById('add-delivery-partner-form').addEventListener('submit', function (event) {
        event.preventDefault();

        const newPartner = {
            name: document.getElementById('partner-name').value,
            email: document.getElementById('partner-email').value,
            phone: document.getElementById('partner-phone').value,
            vehicle: document.getElementById('partner-vehicle').value,
            status: document.getElementById('partner-status').value
        };

        fetch('http://localhost:3000/delivery-partners', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify(newPartner)
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Erreur lors de l\'ajout du livreur.');
                }
                return response.json();
            })
            .then(data => {
                alert('Livreur ajouté avec succès !');
                document.getElementById('add-delivery-partner-form').reset();
                fetchDeliveryPartners(); // Rafraîchir la liste des livreurs
            })
            .catch(error => console.error('Erreur:', error));
    });

}




function fetchUsers() {
    fetch('http://localhost:3000/users', {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Erreur lors du chargement des utilisateurs.');
            }
            return response.json();
        })
        .then(data => {
            const userTableBody = document.getElementById('user-table-body');
            if (!userTableBody) return;

            userTableBody.innerHTML = ''; // Clear table before filling

            data.forEach(user => {
                const row = document.createElement('tr');
                row.innerHTML = `
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.phone}</td>
                <td>${user.address}</td>
                <td>${user.restaurantCount || 0}</td>
            `;
                userTableBody.appendChild(row);
            });
        })
        .catch(error => console.error('Erreur:', error));
}

function addUser(){
    document.getElementById('add-user-form').addEventListener('submit', function (event) {
        event.preventDefault();

        const newUser = {
            name: document.getElementById('user-name').value,
            email: document.getElementById('user-email').value,
            phone: document.getElementById('user-phone').value,
            address: document.getElementById('user-address').value,
            password: document.getElementById('user-password').value,
        };

        fetch('http://localhost:3000/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify(newUser)
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Erreur lors de l\'ajout de l\'utilisateur.');
                }
                return response.json();
            })
            .then(data => {
                alert('Utilisateur ajouté avec succès !');
                document.getElementById('add-user-form').reset();
                fetchUsers(); // Rafraîchir la liste des utilisateurs
            })
            .catch(error => console.error('Erreur:', error));
    });

}




function fetchDeliveryPartners() {
    fetch('http://localhost:3000/delivery-partners', {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Erreur lors du chargement des livreurs.');
            }
            return response.json();
        })
        .then(data => {
            const deliveryPartnerTableBody = document.getElementById('delivery-partner-table-body');
            if (!deliveryPartnerTableBody) return;

            deliveryPartnerTableBody.innerHTML = ''; // Clear table before filling

            data.forEach(partner => {
                const row = document.createElement('tr');
                row.innerHTML = `
                <td>${partner.name}</td>
                <td>${partner.email}</td>
                <td>${partner.vehicle}</td>
                <td>${partner.phone}</td>
                <td>${partner.status}</td>
            `;
                deliveryPartnerTableBody.appendChild(row);
            });
        })
        .catch(error => console.error('Erreur:', error));
}





function addMenuItem() {
    const name = document.getElementById('menu-name').value;
    const description = document.getElementById('menu-description').value;
    const price = document.getElementById('menu-price').value;
    const category = document.getElementById('menu-category').value;
    const image = document.getElementById('menu-image').value;

    const menuItem = { name, description, price, category, image };

    fetch('http://localhost:3000/menu-items', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(menuItem)
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Erreur lors de l’ajout de l’élément de menu.');
            }
            return response.json();
        })
        .then(data => {
            alert('Élément de menu ajouté avec succès !');
            fetchAllMenuItems(); // Recharger les éléments de menu
        })
        .catch(error => console.error(error));
}


