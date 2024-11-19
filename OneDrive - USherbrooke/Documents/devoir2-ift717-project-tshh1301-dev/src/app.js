



document.addEventListener('DOMContentLoaded', () => {
    if (!('Notification' in window)) {
        console.error('Les notifications ne sont pas prises en charge dans ce navigateur.');
        return;
    }

    // Vérifier la permission pour les notifications
    if (Notification.permission === 'default') {
        Notification.requestPermission().then(permission => {
            if (permission !== 'granted') {
                console.error('Permission de notification refusée.');
            }
        });
    }

    const socket = new WebSocket('ws://localhost:3000'); // Remplace par l'URL de ton WebSocket

    socket.addEventListener('open', () => {
        console.log('WebSocket connection established.');
    });

    socket.addEventListener('message', event => {
        try {
            const data = JSON.parse(event.data);
            if (data.type === 'orderStatusUpdate') {
                const { orderId, status } = data;

                if (Notification.permission === 'granted') {
                    showNotification(`Commande ${orderId}`, `Statut mis à jour : ${status}`);
                    /*if (navigator.serviceWorker.controller) {
                        navigator.serviceWorker.controller.postMessage({
                            type: 'showNotification',
                            title: `Commande ${orderId}`,
                            body: `Statut mis à jour : ${status}`
                        });
                    } else {
                        showNotification(`Commande ${orderId}`, `Statut mis à jour : ${status}`);
                    }*/
                }
            }
        } catch (error) {
            console.error('Erreur lors du traitement du message WebSocket:', error);
        }
    });

    socket.addEventListener('close', () => {
        console.log('WebSocket connection closed.');
    });

    socket.addEventListener('error', error => {
        console.error('WebSocket error:', error);
    });
});

function showNotification(title, body) {
    if (Notification.permission === 'granted') {
        new Notification(title, {
            body: body,
            icon: '../public/assets/img/icons/quick-delivery.png', // Optionnel, ajoute une icône pour la notification
        });
    } else {
        console.log('Notifications désactivées.');
    }
}









