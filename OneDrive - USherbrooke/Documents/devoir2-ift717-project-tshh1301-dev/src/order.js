
document.addEventListener('DOMContentLoaded', () => {
    const user = localStorage.getItem('user'); // Assurez-vous que l'userId est stocké après la connexion

    if (!user) {
        alert('Vous devez être connecté pour afficher vos commandes.');
        return;
    }

    const userJson = JSON.parse(user);
    fetchUserOrders(userJson._id);
});

document.addEventListener('DOMContentLoaded', () => {
const placeOrderBtn = document.getElementById('placeOrderBtn');
placeOrderBtn.addEventListener('click', placeOrder);

fetchAllOrders();
});

async function fetchAllOrders() {
    const response = await fetch('https://localhost:3000/orders', {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      if (!response.ok) {
        throw new Error(`Erreur serveur : ${response.statusText}`);
      }

      const result = await response.json();
      responseMessage.textContent = `Commande créée avec succès ! ID : ${result.orderId}`;
      responseMessage.className = "success"

function fetchUserOrders(userId) {
fetch(`http://localhost:3000/orders/users/${userId}`, {
method: 'GET',
headers: {
    'Authorization': `Bearer ${localStorage.getOrder('token')}`
}
})
.then(response => {
if (!response.ok) {
    throw new Error('Erreur lors de la récupération des commande de lutilisateur.');
}
return response.json();
})
.then(data => {
displayMenuItems(data);
})
.catch(error => console.error(error));
}

function fetchOrderById(orderId) {
    fetch(`http://localhost:3000/orders/${orderId}`, {
    method: 'GET',
    headers: {
        'Authorization': `Bearer ${localStorage.getOrder('token')}`
    }
    })
    .then(response => {
    if (!response.ok) {
        throw new Error('Erreur lors de la récupération des commande de lutilisateur.');
    }
    return response.json();
    })
    .then(data => {
    displayMenuItems(data);
    })
    .catch(error => console.error(error));
    }

    function fetchssDeliveryPartnerByOrderId(orderId) {
    fetch(`http://localhost:3000/orders/${orderId}/assign`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${localStorage.getOrder('token')}`
            }
            })
            .then(response => {
            if (!response.ok) {
                throw new Error('Erreur lors de lassignation de la commande.');
            }
            return response.json();
            })
            .then(data => {
                displayMessage('votre commande a été assigné avec succès', 'success');
            })
            .catch(error => console.error(error));
}

function fetchOrderStatusByDeliveryPartner(orderId) {
    fetch(`http://localhost:3000/orders/${orderId}/deliveryStatus`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${localStorage.getOrder('token')}`
            }
            })
            .then(response => {
            if (!response.ok) {
                throw new Error('Erreur lors de lassignation de la commande.');
            }
            return response.json();
            })
            .then(data => {
                displayMessage('votre commande a été assigné avec succès', 'success');
            })
            .catch(error => console.error(error));
}

function fetchOrderByDeliveryPartnerId(deliveryPartnerId) {
    fetch(`http://localhost:3000/delivery-partner/${deliveryPartnerId}/orders`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${localStorage.getOrder('token')}`
            }
            })
        
            .then(response => {
            if (!response.ok) {
                throw new Error('Erreur lors de lassignation de la commande.');
            }
            return response.json();
            })
            .then(data => {
                displayMessage('votre commande a été assigné avec succès', 'success');
            })
            .catch(error => console.error(error));
}