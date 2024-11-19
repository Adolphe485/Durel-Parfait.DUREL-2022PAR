self.addEventListener('push', event => {
    const data = event.data ? event.data.json() : {};

    const options = {
        body: data.body,
        icon: '../public/assets/img/icons/quick-delivery.png',
        actions: [
            { action: 'view', title: 'Voir les détails' },
            { action: 'dismiss', title: 'Fermer' }
        ]
    };

    event.waitUntil(
        self.registration.showNotification(data.title, options)
    );
});

self.addEventListener('notificationclick', event => {
    event.notification.close();

    if (event.action === 'view') {
        event.waitUntil(
            clients.openWindow('/order-details')
        );
    }
});

self.addEventListener('message', event => {
    if (event.data && event.data.type === 'showNotification') {
        const { title, body } = event.data;
        self.registration.showNotification(title, {
            body: body,
            icon: '../public/assets/img/icons/quick-delivery.png',
            actions: [
                { action: 'view', title: 'Voir les détails' },
                { action: 'dismiss', title: 'Fermer' }
            ]
        });
    }
});
