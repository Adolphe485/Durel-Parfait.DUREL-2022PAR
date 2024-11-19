document.addEventListener('DOMContentLoaded', () => {
    //const addMenuBtn = document.getElementById('add-menu-btn');
    //addMenuBtn.addEventListener('click', addMenuItem);

    // Charger tous les éléments de menu au chargement de la page
    fetchAllMenuItems();
});

function fetchAllMenuItems() {
    fetch('http://localhost:3000/menu-items', {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Erreur lors de la récupération des éléments de menu.');
            }
            return response.json();
        })
        .then(data => {
            displayHomeMenuItems(data)
            //displayMenuItems(data);
        })
        .catch(error => console.error(error));
}

function fetchMenuItemById(id) {
    fetch(`http://localhost:3000/menu-items/${id}`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Erreur lors de la récupération de l’élément de menu.');
            }
            return response.json();
        })
        .then(data => {
            console.log(data); // Afficher ou utiliser l'élément récupéré
        })
        .catch(error => console.error(error));
}


function displayHomeMenuItems(menuItems) {
    const menuItemsDiv = document.getElementById('menu-items');
    if (!menuItemsDiv) return;
    menuItemsDiv.innerHTML = '';

    // Diviser les éléments de menu en groupes de 5
    for (let i = 0; i < menuItems.length; i += 5) {
        const itemsGroup = menuItems.slice(i, i + 5);
        const isActive = i === 0 ? 'active' : '';

        let carouselItem = `
            <div class="carousel-item ${isActive}" data-bs-interval="10000">
                <div class="row gx-3 h-100 align-items-center">
        `;


        itemsGroup.forEach(item => {
            carouselItem += `
                <div class="col-sm-6 col-md-4 col-xl mb-5 h-100">
                    <div class="card card-span h-100 rounded-3">
                        <img class="img-fluid rounded-3 h-100" src="assets/img/gallery/cheese-burger.png" alt="..." />
                        <div class="card-body ps-0">
                            <h5 class="fw-bold text-1000 text-truncate mb-1">${item.name}</h5>
                            <div><span class="text-warning me-2"><i class="fas fa-map-marker-alt"></i></span><span class="text-primary"><strong>Catégorie:</strong> ${item.category}</span></div>
                            <span class="text-1000 fw-bold">\$${item.price} CAD</span>
                        </div>
                    </div>
                    <div class="d-grid gap-2"><a class="btn btn-lg btn-danger" href="#!" role="button">Ajouter au panier</a></div>
                </div>
            `;
        });

        carouselItem += `
                </div>
            </div>
        `;

        menuItemsDiv.innerHTML += carouselItem;
    }
}
