document.addEventListener('DOMContentLoaded', () => {
    // Charger les restaurants au démarrage
    fetchRestaurants();

    // Ajouter un nouveau restaurant
    //document.getElementById('add-restaurant').addEventListener('click', addRestaurant);
});

// Fonction pour récupérer les restaurants
function fetchRestaurants() {

    fetch('http://localhost:3000/restaurants', {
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
            const restaurantList = document.getElementById('restaurant-list');
            const restaurantHomeList = document.getElementById('restaurant-list-main');
            if(restaurantList){
                restaurantList.innerHTML = '';
                data.forEach(restaurant => {
                    const isOpen = Math.random() >= 0.1;
                    const statusText = isOpen ? 'Open Now' : 'Opens Tomorrow';
                    const statusClass = isOpen ? 'text-success' : 'text-danger';
                    restaurantList.innerHTML += `
                     <div class="col-sm-6 col-md-4 col-lg-3 h-100 mb-5">
                      <div onclick="displayRestaurants(${JSON.stringify(restaurant).replace(/'/g, "\\'")}})" id="res-${restaurant._id}" class="card card-span h-100 text-white rounded-3">
                        <img class="img-fluid rounded-3 h-100" src="assets/img/gallery/taco-bell.png" alt="..." />
                        <div class="card-img-overlay ps-0"><span class="badge bg-primary ms-2 me-1 p-2"><i class="fas fa-clock me-1 fs-0"></i><span class="fs-0">Fast</span></span></div>
                        <div class="card-body ps-0">
                          <div class="d-flex align-items-center mb-3"><img class="img-fluid" src="assets/img/gallery/taco-bell-logo.png" alt="" />
                            <div class="flex-1 ms-3">
                              <h5 class="mb-0 fw-bold text-1000">${restaurant.name}</h5>
                              <span class="text-primary fs--1 me-1"><i class="fas fa-star"></i></span>
                              <span class="mb-0 text-primary">${restaurant.rating}</span>
                            </div>
                          </div><span class="badge bg-soft-success p-2"><span class="fw-bold fs-1 ${statusClass}">${statusText}</span></span>
                        </div>
                      </div>
                    </div>
                `;
                });
            }


            if (restaurantHomeList){
                restaurantHomeList.innerHTML = '';

                for(let i = 0; i < 4 ; i+=1) {
                    const isOpen = Math.random() >= 0.1;
                    const statusText = isOpen ? 'Open Now' : 'Opens Tomorrow';
                    const statusClass = isOpen ? 'text-success' : 'text-danger';
                    let restaurant = data[i];
                    restaurantHomeList.innerHTML += `
                         <div class="col-sm-6 col-md-4 col-lg-3 h-100 mb-5">
                          <div id="res-${restaurant._id}" onclick='displayRestaurants(${JSON.stringify(restaurant)})' class="card card-span h-100 text-white rounded-3"><img class="img-fluid rounded-3 h-100" src="assets/img/gallery/taco-bell.png" alt="..." />
                            <div class="card-img-overlay ps-0"><span class="badge bg-danger p-2 ms-3"><i class="fas fa-tag me-2 fs-0"></i><span class="fs-0">10% off</span></span><span class="badge bg-primary ms-2 me-1 p-2"><i class="fas fa-clock me-1 fs-0"></i><span class="fs-0">Fast</span></span></div>
                            <div class="card-body ps-0">
                              <div class="d-flex align-items-center mb-3"><img class="img-fluid" src="assets/img/gallery/taco-bell-logo.png" alt="" />
                                <div class="flex-1 ms-3">
                                  <h5 class="mb-0 fw-bold text-1000">${restaurant.name}</h5>
                                  <span class="text-primary fs--1 me-1"><i class="fas fa-star"></i></span>
                                  <span class="mb-0 text-primary">${restaurant.rating}</span>
                                </div>
                              </div><span class="badge bg-soft-success p-2"><span class="fw-bold fs-1 ${statusClass}">${statusText}</span></span>
                            </div>
                          </div>
                        </div>
                    `;
                }
            }


            console.log("fetchRestaurants => done well #################");

        })
        .catch(error => console.error('Erreur:', error));
}



function displayRestaurants(restaurant) {
    console.log("#### restaurant : ", restaurant);
    // Créer ou sélectionner la modal si elle existe déjà
    let modalContainer = document.getElementById('restaurant-modal');
    if (!modalContainer) {
        modalContainer = document.createElement('div');
        modalContainer.id = 'restaurant-modal';
        modalContainer.classList.add('modal', 'fade');
        modalContainer.tabIndex = -1;
        modalContainer.innerHTML = `
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="restaurant-modal-title"></h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <div id="menu-items-id" class="row"></div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Fermer</button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modalContainer);
    }

    // Mettre à jour le titre de la modal
    document.getElementById('restaurant-modal-title').innerText = `Menu de ${restaurant.name}`;
    document.getElementById('cuisine-type-title').innerText = `Cuisine: ${restaurant.cuisine[0]}`;

    // Charger les items de menu du restaurant
    fetchMenuItemsByRestaurant(restaurant._id);

    // Afficher la modal
    const modal = new bootstrap.Modal(modalContainer);
    modal.show();
}



function fetchMenuItemsByRestaurant(restaurantId) {
    console.log("fetchMenuItemsByRestaurant => restaurantId : ", restaurantId);
    fetch(`http://localhost:3000/menu-items/restaurant/${restaurantId}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Erreur lors de la récupération des menus du restaurant.');
            }
            return response.json();
        })
        .then(data => {
            displayMenuItems(data);
        })
        .catch(error => {
            console.error(error);
            document.getElementById('menu-items-id').innerHTML = `
                <div class="alert alert-danger" role="alert">
                    Impossible de récupérer les menus. Veuillez réessayer plus tard.
                </div>`;
        });
}

function displayMenuItems(menuItems) {
    const menuItemsDiv = document.getElementById('menu-items-id');
    if (!menuItemsDiv) return;
    menuItemsDiv.innerHTML = ''; // Efface le contenu actuel

    menuItems.forEach(item => {
        // Crée un élément div pour chaque menu item
        const menuItemDiv = document.createElement('div');
        //menuItemDiv.classList.add('menu-item', 'mb-3', 'p-3', 'border', 'rounded');
        menuItemDiv.classList.add('menu-item','border', 'rounded');

        // Contenu de chaque item avec Bootstrap
        menuItemDiv.innerHTML = `
            
            
            <li class="list-group-item d-flex justify-content-between align-items-center">
              <div>
                <h5 class="mb-1">${item.name}</h5>
                <p class="mb-1">${item.description || "Pas de description disponible"}</p>
                <small class="text-muted">Catégorie: ${item.category}</small>
              </div>
              <span class="badge bg-primary rounded-pill">\$${item.price.toFixed(2)} CAD</span>
            </li>
        `;

        // Ajoute l'élément à la liste
        menuItemsDiv.appendChild(menuItemDiv);
    });
}
