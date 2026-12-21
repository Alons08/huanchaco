// Array completo de productos
const products = [
    // --- PERUVIAN BREAKFAST ---
    {
        id: 50,
        name: "Plato Peruano Desayuno",
        category: "peruvian-breakfast",
        price: 25.00,
        description: "Traditional Peruvian breakfast platter served with tamal, crispy pork, fried sweet potato, onion relish and fresh bread.",
        image: "./images/menu/plato-peruano-desayuno.jpg",
        available: true
    },
    {
        id: 51,
        name: "Pan con Chicharrón",
        category: "peruvian-breakfast",
        price: 12.50,
        description: "Traditional Peruvian sandwich with crispy pork, sweet potato and onion relish.",
        image: "./images/menu/pan-con-chicharron.jpg",
        available: true
    },
    {
        id: 52,
        name: "Pan con Pollo",
        category: "peruvian-breakfast",
        price: 10.00,
        description: "Peruvian chicken sandwich with shredded chicken and creamy sauce.",
        image: "./images/menu/pan-con-pollo.jpg",
        available: true
    },
    {
        id: 53,
        name: "Humitas",
        category: "peruvian-breakfast",
        price: 6.00,
        description: "Sweet Peruvian corn tamales wrapped in corn husks.",
        image: "./images/menu/humitas.jpg",
        available: true
    },
    {
        id: 54,
        name: "Tamales",
        category: "peruvian-breakfast",
        price: 10.00,
        description: "Traditional Peruvian tamales filled with seasoned pork.",
        image: "./images/menu/tamales.jpg",
        available: true
    },
    {
        id: 55,
        name: "Chicharrón con Mote y Zarza",
        category: "peruvian-breakfast",
        price: 18.00,
        description: "Crispy fried pork served with Peruvian corn and onion salad.",
        image: "./images/menu/chicharron-con-mote-y-zarza.jpg",
        available: true
    },
    {
        id: 56,
        name: "Salchipapa",
        category: "peruvian-breakfast",
        price: 10.42,
        description: "French fries topped with sliced hot dogs and sauces.",
        image: "./images/menu/salchipapa.jpg",
        available: true
    },
    {
        id: 57,
        name: "Salchipollo",
        category: "peruvian-breakfast",
        price: 18.75,
        description: "French fries topped with crispy chicken and house sauces.",
        image: "./images/menu/salchipollo.jpg",
        available: true
    },
    {
        id: 58,
        name: "Salchihuevo",
        category: "peruvian-breakfast",
        price: 15.63,
        description: "French fries with hot dogs and fried eggs.",
        image: "./images/menu/salchihuevo.jpg",
        available: true
    },

    // --- APPETIZERS ---
    {
        id: 59,
        name: "Papa a la Huancaína",
        category: "appetizers",
        price: 12.50,
        description: "Boiled potatoes topped with creamy Peruvian yellow pepper cheese sauce.",
        image: "./images/menu/papa-a-la-huancaina.jpg",
        available: true
    },
    {
        id: 60,
        name: "Papa Rellena",
        category: "appetizers",
        price: 12.50,
        description: "Stuffed potato filled with seasoned beef and fried until crispy.",
        image: "./images/menu/papa-rellena.jpg",
        available: true
    },
    {
        id: 61,
        name: "Causa Limeña",
        category: "appetizers",
        price: 12.50,
        description: "Layered cold potato dish with chicken or seafood filling.",
        image: "./images/menu/causa-limena.jpg",
        available: true
    },
    {
        id: 62,
        name: "Yuca Frita",
        category: "appetizers",
        price: 7.29,
        description: "Crispy fried cassava served with dipping sauce.",
        image: "./images/menu/yuca-frita.jpg",
        available: true
    },
    {
        id: 63,
        name: "Yuca con Huancaína",
        category: "appetizers",
        price: 15.63,
        description: "Fried cassava topped with creamy huancaína sauce.",
        image: "./images/menu/yuca-con-huancaina.jpg",
        available: true
    },
    {
        id: 64,
        name: "Empanadas",
        category: "appetizers",
        price: 8.33,
        description: "Golden baked pastries stuffed with beef or chicken.",
        image: "./images/menu/empanadas.jpg",
        available: true
    },
    {
        id: 65,
        name: "Plátanos Fritos",
        category: "appetizers",
        price: 6.25,
        description: "Sweet fried plantains served hot.",
        image: "./images/menu/platanos-fritos.jpg",
        available: true
    },
    {
        id: 2,
        name: "Peruvian Anticuchos",
        category: "appetizers",
        price: 12.50,
        description: "Authentic Peruvian-style grilled beef heart skewers, marinated in our signature spices and flame-grilled to perfection. Served with potatoes and Peruvian corn. A true taste of Peru.",
        image: "./images/menu/anticuchos.jpg",
        available: true
    },
    {
        id: 5,
        name: "Picarones",
        category: "appetizers",
        price: 10.00,
        description: "Freshly made Peruvian sweet potato & squash donuts drizzled with homemade chancaca syrup. Crispy outside, soft inside — the perfect sweet treat at  Huanchaco Peruvian Food.",
        image: "./images/menu/picarones.jpg",
        available: true
    },

    // --- SEAFOOD ---
    {
        id: 66,
        name: "Ceviche de Pescado",
        category: "seafood",
        price: 22.92,
        description: "Fresh fish marinated in lime juice with onions, cilantro, corn and sweet potato.",
        image: "./images/menu/ceviche-pescado.jpg",
        available: true
    },
    {
        id: 67,
        name: "Ceviche Mixto",
        category: "seafood",
        price: 26.04,
        description: "Fresh fish and seafood marinated in lime juice with traditional Peruvian flavors.",
        image: "./images/menu/ceviche-mixto.jpg",
        available: true
    },
    {
        id: 68,
        name: "Leche de Tigre",
        category: "seafood",
        price: 22.00,
        description: "Traditional spicy ceviche juice served with fresh seafood.",
        image: "./images/menu/leche-tigre.jpg",
        available: true
    },
    {
        id: 69,
        name: "Jalea",
        category: "seafood",
        price: 31.25,
        description: "Crispy mixed seafood served with yuca and salsa criolla.",
        image: "./images/menu/jalea.jpg",
        available: true
    },
    {
        id: 70,
        name: "Trío Marino",
        category: "seafood",
        price: 31.25,
        description: "Combination of ceviche, seafood rice and fried seafood.",
        image: "./images/menu/trio-marino-pescado.jpg",
        available: true
    },
    {
        id: 71,
        name: "Parihuela",
        category: "seafood",
        price: 30.00,
        description: "Traditional Peruvian seafood soup with rich coastal flavors.",
        image: "./images/menu/parihuela.jpg",
        available: true
    },
    {
        id: 72,
        name: "Pescado Frito",
        category: "seafood",
        price: 22.92,
        description: "Crispy fried fish served with rice, yuca and tartar sauce.",
        image: "./images/menu/pescado-frito.jpg",
        available: true
    },
    {
        id: 73,
        name: "Causa Acevichada",
        category: "seafood",
        price: 30.00,
        description: "Peruvian causa topped with fresh ceviche.",
        image: "./images/menu/causa-acevichada.jpg",
        available: true
    },
    {
        id: 1,
        name: "Arroz con Mariscos",
        category: "seafood",
        price: 31.25,
        description: "Peruvian seafood paella.",
        image: "./images/menu/arroz-con-mariscos.jpg",
        available: true
    },

    // --- PERUVIAN CLASSICS ---
    {
        id: 74,
        name: "Lomo Saltado",
        category: "peruvian-classics",
        price: 26.04,
        description: "Traditional Peruvian filet mignon stir-fried with onions, tomatoes, fries and rice.",
        image: "./images/menu/lomo-saltado.jpg",
        available: true
    },
    {
        id: 75,
        name: "Tallarines Verdes con Milanesa",
        category: "peruvian-classics",
        price: 22.00,
        description: "Peruvian pesto pasta served with crispy breaded chicken.",
        image: "./images/menu/tallarines-verdes-milanesa.jpg",
        available: true
    },
    {
        id: 76,
        name: "Tallarines Saltados",
        category: "peruvian-classics",
        price: 26.04,
        description: "Peruvian-style stir-fried noodles. Choice of chicken, steak, or seafood.",
        image: "./images/menu/tallarin-saltado.jpg",
        available: true,
        options: ["Chicken", "Steak", "Seafood"]
    },
    {
        id: 77,
        name: "Tallarines Verdes con Bistec",
        category: "peruvian-classics",
        price: 26.04,
        description: "Peruvian pesto pasta served with steak.",
        image: "./images/menu/tallarin-verde-bistec.jpg",
        available: true
    },
    {
        id: 78,
        name: "Ají de Gallina",
        category: "peruvian-classics",
        price: 22.00,
        description: "Shredded chicken in creamy yellow pepper sauce served with rice and potatoes.",
        image: "./images/menu/aji-de-gallina.jpg",
        available: true
    },
    {
        id: 79,
        name: "Pollo Saltado",
        category: "peruvian-classics",
        price: 20.00,
        description: "Peruvian stir-fried chicken with onions, tomatoes, fries and rice.",
        image: "./images/menu/pollo-saltado.jpg",
        available: true
    },
    {
        id: 80,
        name: "Pollada",
        category: "peruvian-classics",
        price: 20.00,
        description: "Peruvian-style roasted chicken served with rice and salad.",
        image: "./images/menu/pollada.jpg",
        available: true
    },
    {
        id: 81,
        name: "Mostrito",
        category: "peruvian-classics",
        price: 26.04,
        description: "Peruvian chaufa rice served with crispy chicken.",
        image: "./images/menu/mostrito.jpg",
        available: true
    },
    {
        id: 82,
        name: "Milanesa",
        category: "peruvian-classics",
        price: 18.75,
        description: "Breaded crispy chicken served with fries and rice.",
        image: "./images/menu/milanesa.jpg",
        available: true
    },
    {
        id: 83,
        name: "Lomo a lo Pobre",
        category: "peruvian-classics",
        price: 28.13,
        description: "Steak served with rice, fries, fried egg and sweet plantains.",
        image: "./images/menu/lomo-a-lo-pobre.jpg",
        available: true
    },
    {
        id: 84,
        name: "Bistec a lo Pobre",
        category: "peruvian-classics",
        price: 28.13,
        description: "Traditional steak topped with fried egg, fries and rice.",
        image: "./images/menu/bistec-pobre.jpg",
        available: true
    },
    {
        id: 85,
        name: "Tallarín a la Huancaína con Lomo",
        category: "peruvian-classics",
        price: 25.00,
        description: "Creamy huancaína pasta served with lomo steak.",
        image: "./images/menu/tallarin-a-la-huancaina-con-lomo.jpg",
        available: true
    },
    {
        id: 3,
        name: "Arroz Chaufa",
        category: "peruvian-classics",
        price: 26.04,
        description: "Peruvian fried rice. Choice of chicken, steak, or seafood.",
        image: "./images/menu/chaufa-pollo.jpg",
        available: true,
        options: ["Chicken", "Steak", "Seafood"]
    },

    // --- TRADITIONAL SPECIALS ---
    {
        id: 86,
        name: "Arroz con Pato",
        category: "traditional-specials",
        price: 25.00,
        description: "Traditional Peruvian cilantro rice slowly cooked with duck and rich northern flavors.",
        image: "./images/menu/arroz-con-pato.jpg",
        available: true
    },
    {
        id: 87,
        name: "Arroz con Chancho",
        category: "traditional-specials",
        price: 22.00,
        description: "Seasoned Peruvian rice served with tender slow-cooked pork and salsa criolla.",
        image: "./images/menu/arroz-con-chancho.jpg",
        available: true
    },
    {
        id: 88,
        name: "Seco a la Norteña",
        category: "traditional-specials",
        price: 26.04,
        description: "Slow-cooked beef stew with cilantro served with beans and rice.",
        image: "./images/menu/seco-a-la-nortena.jpg",
        available: true
    },

    // --- POLLO A LA BRASA ---
    {
        id: 89,
        name: "Pollo a la Brasa (Whole)",
        category: "pollo-a-la-brasa",
        price: 37.99,
        description: "Whole Peruvian rotisserie chicken served with fries and salad.",
        image: "./images/menu/pollo-a-la-brasa-whole.jpg",
        available: true
    },
    {
        id: 90,
        name: "Pollo a la Brasa (Half)",
        category: "pollo-a-la-brasa",
        price: 24.99,
        description: "Half Peruvian rotisserie chicken served with fries and salad.",
        image: "./images/menu/pollo-a-la-brasa-half.jpg",
        available: true
    },
    {
        id: 91,
        name: "Pollo a la Brasa (Quarter)",
        category: "pollo-a-la-brasa",
        price: 13.99,
        description: "Quarter Peruvian rotisserie chicken served with fries and salad.",
        image: "./images/menu/pollo-a-la-brasa-quarter.jpg",
        available: true
    },

    // --- DESSERTS ---
    {
        id: 92,
        name: "Tres Leches",
        category: "desserts",
        price: 8.33,
        description: "Classic sponge cake soaked in three kinds of milk.",
        image: "./images/menu/tres-leches.jpg",
        available: true
    },
    {
        id: 93,
        name: "Churros",
        category: "desserts",
        price: 8.33,
        description: "Warm fried dough sticks coated with cinnamon sugar.",
        image: "./images/menu/churros.jpg",
        available: true
    },
    {
        id: 94,
        name: "Lucuma Ice Cream",
        category: "desserts",
        price: 8.00,
        description: "Traditional Peruvian lucuma flavored ice cream.",
        image: "./images/menu/lucuma-ice-cream.jpg",
        available: true
    },
    {
        id: 95,
        name: "Alfajores (Box of 6)",
        category: "desserts",
        price: 10.00,
        description: "Peruvian cookies filled with dulce de leche.",
        image: "./images/menu/alfajores.jpg",
        available: true
    },

    // --- KIDS MENU ---
    {
        id: 96,
        name: "Tallarín Verde Niño",
        category: "kids-menu",
        price: 15.00,
        description: "Kids size Peruvian pesto pasta.",
        image: "./images/menu/tallarin-verde-nino.jpg",
        available: true
    },
    {
        id: 97,
        name: "Pescadito Kids",
        category: "kids-menu",
        price: 15.00,
        description: "Kids fried fish served with fries.",
        image: "./images/menu/pescadito-kids.jpg",
        available: true
    },
    {
        id: 98,
        name: "Pollito con Papas",
        category: "kids-menu",
        price: 12.00,
        description: "Chicken and fries kids combo.",
        image: "./images/menu/pollito-con-papas.jpg",
        available: true
    },

    // --- DRINKS ---
    {
        id: 99,
        name: "Chicha Morada",
        category: "drinks",
        price: 6.25,
        description: "Traditional Peruvian purple corn drink with pineapple and spices.",
        image: "./images/menu/chicha-morada-vaso.jpg",
        available: true
    },
    {
        id: 100,
        name: "Jarra de Chicha",
        category: "drinks",
        price: 20.83,
        description: "Large pitcher of traditional Peruvian purple corn drink.",
        image: "./images/menu/jarra-chicha-morada.jpg",
        available: true
    },
    {
        id: 101,
        name: "Maracuyá Juice",
        category: "drinks",
        price: 5.21,
        description: "Fresh passion fruit juice.",
        image: "./images/menu/maracuya-juice-vaso.jpg",
        available: true
    },
    {
        id: 102,
        name: "Jarra de Maracuya",
        category: "drinks",
        price: 20.83,
        description: "Large pitcher of passion fruit juice.",
        image: "./images/menu/jarra-de-maracuya.jpg",
        available: true
    },
    {
        id: 103,
        name: "Papaya Juice",
        category: "drinks",
        price: 7.00,
        description: "Fresh papaya smoothie style juice.",
        image: "./images/menu/papaya-juice-vaso.jpg",
        available: true
    },
    {
        id: 200,
        name: "Pineapple Juice",
        category: "drinks",
        price: 8.00,
        description: "Fresh passion pineapple juice.",
        image: "./images/menu/pineapple-juice.jpg",
        available: true
    },
    {
        id: 201,
        name: "Strawberry Juice",
        category: "drinks",
        price: 7.00,
        description: "Fresh passion strawberry juice.",
        image: "./images/menu/strawberry-juice.jpg",
        available: true
    },
    {
        id: 104,
        name: "Strawberry Milk Juice",
        category: "drinks",
        price: 8.00,
        description: "Fresh strawberry drink blended with milk.",
        image: "./images/menu/strawberry-milk-juice.jpg",
        available: true
    },
    {
        id: 105,
        name: "Fresh Juice",
        category: "drinks",
        price: 8.00,
        description: "Fresh blended fruit juice.",
        image: "./images/menu/fresh-juice.jpg",
        available: true
    },
    {
        id: 106,
        name: "Inca Kola",
        category: "drinks",
        price: 3.13,
        description: "Popular Peruvian golden soda.",
        image: "./images/menu/gaseosa-inka-500ml.jpg",
        available: true
    },
    {
        id: 107,
        name: "Inca Kola Large",
        category: "drinks",
        price: 6.25,
        description: "Large bottle of popular Peruvian golden soda.",
        image: "./images/menu/gaseosa-inka-1l.jpg",
        available: true
    },
    {
        id: 108,
        name: "Jarritos",
        category: "drinks",
        price: 4.00,
        description: "Mexican fruit flavored soda.",
        image: "./images/menu/jarritos.jpg",
        available: true
    },
    {
        id: 109,
        name: "Kola Inglesa",
        category: "drinks",
        price: 5.00,
        description: "Traditional Peruvian red soda.",
        image: "./images/menu/kola-inglesa.jpg",
        available: true
    },
    {
        id: 203,
        name: "Coke",
        category: "drinks",
        price: 3.00,
        description: "Classic Coca-Cola soda.",
        image: "./images/menu/coke.jpg",
        available: true
    },
    {
        id: 204,
        name: "Diet Coke",
        category: "drinks",
        price: 3.00,
        description: "Sugar-free Coca-Cola soda.",
        image: "./images/menu/coke-diet.jpg",
        available: true
    },
    {
        id: 205,
        name: "Sprite",
        category: "drinks",
        price: 3.00,
        description: "Crisp lemon-lime soda.",
        image: "./images/menu/sprite.jpg",
        available: true
    },
    {
        id: 206,
        name: "Dr Pepper",
        category: "drinks",
        price: 3.00,
        description: "Unique blend of 23 flavors soda.",
        image: "./images/menu/dr-peper.jpg",
        available: true
    },
    {
        id: 207,
        name: "Guarana",
        category: "drinks",
        price: 3.00,
        description: "Soda with Amazonian guaraná flavor.",
        image: "./images/menu/guarana.jpg",
        available: true
    },
    {
        id: 114,
        name: "Fish Ceviche",
        category: "gluten-free-options",
        price: 22.00,
        description: "Fish Ceviche",
        image: "./images/menu/ceviche-pescado.jpg",
        available: true
    },
    {
        id: 115,
        name: "Mixed Seafood Ceviche",
        category: "gluten-free-options",
        price: 25.00,
        description: "Mixed Seafood Ceviche",
        image: "./images/menu/ceviche-mixto.jpg",
        available: true
    },
    {
        id: 116,
        name: "Causa Limeña",
        category: "gluten-free-options",
        price: 15.00,
        description: "Causa Limeña",
        image: "./images/menu/causa-limena.jpg",
        available: true
    },
    {
        id: 117,
        name: "Gluten-Free Lomo Saltado",
        category: "gluten-free-options",
        price: 26.00,
        description: "Prepared without soy sauce using our gluten-free house seasoning.",
        image: "./images/menu/lomo-saltado.jpg",
        available: true
    },
    {
        id: 118,
        name: "Gluten-Free Chicken Saltado",
        category: "gluten-free-options",
        price: 25.00,
        description: "Prepared without soy sauce using our gluten-free house seasoning.",
        image: "./images/menu/lomo-saltado-pollo.jpg",
        available: true
    },
    {
        id: 119,
        name: "Bistec a lo Pobre",
        category: "gluten-free-options",
        price: 27.00,
        description: "Bistec a lo Pobre",
        image: "./images/menu/bistec-pobre.jpg",
        available: true
    },
    {
        id: 120,
        name: "Grilled Fish with Rice & Salad",
        category: "gluten-free-options",
        price: 25.00,
        description: "Grilled Fish with Rice & Salad",
        image: "./images/menu/pescado-frito.jpg",
        available: true
    },
    {
        id: 121,
        name: "Arroz Chaufa Gluten-Free",
        category: "gluten-free-options",
        price: 25.00,
        description: "Prepared without soy sauce.",
        image: "./images/menu/chaufa-pollo.jpg",
        available: true
    },
    {
        id: 122,
        name: "Trio Marino Gluten-Free",
        category: "gluten-free-options",
        price: 30.00,
        description: "Trio Marino Gluten-Free",
        image: "./images/menu/trio-marino-pescado.jpg",
        available: true
    },
    {
        id: 123,
        name: "Vegan Causa",
        category: "vegan-options",
        price: 15.00,
        description: "Traditional Peruvian yellow potato layered with avocado, tomatoes, and fresh vegetables.",
        image: "./images/menu/causa-limena.jpg",
        available: true
    },
    {
        id: 124,
        name: "Vegan Tallarines Verdes",
        category: "vegan-options",
        price: 18.00,
        description: "Peruvian basil and spinach pasta made without dairy.",
        image: "./images/menu/tallarin-verde-bistec.jpg",
        available: true
    },
    {
        id: 125,
        name: "House Salad with Avocado",
        category: "vegan-options",
        price: 12.00,
        description: "Fresh mixed greens, tomatoes, onions, cucumber, and avocado.",
        image: "./images/menu/house-salad-avocado.jpg",
        available: true
    },
    {
        id: 126,
        name: "Yuca Fries",
        category: "vegan-options",
        price: 10.00,
        description: "Golden crispy cassava served with salsa criolla.",
        image: "./images/menu/yuca-frita.jpg",
        available: true
    },
    {
        id: 127,
        name: "French Fries & Salsa Criolla",
        category: "vegan-options",
        price: 8.00,
        description: "French Fries & Salsa Criolla",
        image: "./images/menu/french-fries-salsa-criolla.jpg",
        available: true
    },

    // --- EXTRAS & SIDES ---
    {
        id: 110,
        name: "Extra Ají",
        category: "extras-sides",
        price: 1.50,
        description: "Side of homemade spicy Peruvian sauce.",
        image: "./images/menu/extra-aji.jpg",
        available: true
    },
    {
        id: 111,
        name: "Side of Rice",
        category: "extras-sides",
        price: 5.00,
        description: "Steamed white rice.",
        image: "./images/menu/side-of-rice.jpg",
        available: true
    },
    {
        id: 112,
        name: "Side of Huancaína",
        category: "extras-sides",
        price: 7.00,
        description: "Extra creamy huancaína sauce.",
        image: "./images/menu/side-of-huancaina.jpg",
        available: true
    },
    {
        id: 113,
        name: "French Fries",
        category: "extras-sides",
        price: 5.21,
        description: "Side of crispy fries.",
        image: "./images/menu/french-fries.jpg",
        available: true
    }
];

// Hacer el array accesible globalmente
window.restaurantProducts = products;

function renderProducts(category = 'all', isInitialLoad = false) {
    const menuItemsContainer = document.getElementById('menu-items');
    if (!menuItemsContainer) return;

    menuItemsContainer.innerHTML = '';

    // Obtener término de búsqueda
    const searchInput = document.getElementById('menu-search');
    const searchQuery = searchInput ? searchInput.value.trim().toLowerCase() : '';

    // Si category es 'all', mostrar todos; si no, filtrar
    let filteredProducts = category === 'all'
        ? products
        : products.filter(product => product.category === category);

    // Filtrar adicionalmente por búsqueda si hay texto
    if (searchQuery) {
        filteredProducts = filteredProducts.filter(product => 
            product.name.toLowerCase().includes(searchQuery) || 
            product.description.toLowerCase().includes(searchQuery)
        );
    }

    if (filteredProducts.length === 0) {
        menuItemsContainer.innerHTML = `
            <div class="no-products" role="status">
                <i class="fas fa-utensils" aria-hidden="true"></i>
                <p>${searchQuery ? 'No products match your search' : 'No products available in this category'}</p>
            </div>
        `;
        announceToScreenReader(searchQuery ? 'No products match your search.' : 'No products available in this category.');
        return;
    }

    filteredProducts.forEach(product => {
        const productElement = document.createElement('div');
        productElement.className = 'menu-item';
        productElement.setAttribute('role', 'listitem');

        productElement.innerHTML = `
            <div class="item-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy" aria-hidden="true">
                ${!product.available ? `<span class="sold-out" aria-label="Sold out">Sold Out</span>` : ''}
            </div>
            <div class="item-info">
                <h3>${product.name}</h3>
                <p class="description">${product.description}</p>
                <span class="price" aria-label="Price: $${product.price.toFixed(2)}">$ ${product.price.toFixed(2)}</span>
                ${product.available ? `
                <div class="item-actions">
                    <div class="quantity-control" role="group" aria-label="Quantity for ${product.name}">
                        <button class="quantity-btn minus" data-id="${product.id}"
                                aria-label="Decrease quantity of ${product.name}">
                            <span aria-hidden="true">-</span>
                        </button>
                        <input type="number" class="quantity-input" value="1" min="1" data-id="${product.id}"
                               aria-label="Quantity of ${product.name}">
                        <button class="quantity-btn plus" data-id="${product.id}"
                                aria-label="Increase quantity of ${product.name}">
                            <span aria-hidden="true">+</span>
                        </button>
                    </div>
                    <button class="add-to-cart" data-id="${product.id}"
                            aria-label="Add ${product.name} to cart">
                        Add to cart
                    </button>
                </div>
                ` : `<p class="sr-only">This item is currently unavailable.</p>`}
            </div>
        `;
        menuItemsContainer.appendChild(productElement);
    });

    // Announce results to screen readers (solo si no es la carga inicial)
    if (!isInitialLoad) {
        const categoryLabel = category === 'all' ? 'all categories' : category.replace(/-/g, ' ');
        announceToScreenReader(`Showing ${filteredProducts.length} item${filteredProducts.length !== 1 ? 's' : ''} for ${categoryLabel}.`);
    }

    // Update filter status for the visible sr-only element too
    const filterStatus = document.getElementById('filter-status');
    if (filterStatus) {
        filterStatus.textContent = `Showing ${filteredProducts.length} item${filteredProducts.length !== 1 ? 's' : ''}.`;
    }
}

// Announce a message to screen readers via the live region
function announceToScreenReader(message) {
    const liveRegion = document.getElementById('aria-live-region');
    if (liveRegion) {
        liveRegion.textContent = '';
        // Small delay to ensure screen readers pick up the change
        setTimeout(() => {
            liveRegion.textContent = message;
        }, 50);
    }
}

function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('menu-search');
    const clearBtn = document.getElementById('clear-search');

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
            });
            this.classList.add('active');
            this.setAttribute('aria-pressed', 'true');

            // Limpiar la barra de búsqueda al cambiar de categoría
            if (searchInput) {
                searchInput.value = '';
            }
            if (clearBtn) {
                clearBtn.style.display = 'none';
            }

            renderProducts(this.dataset.category);

            // En vista móvil, hacer scroll hasta los productos del menú
            if (window.innerWidth <= 768) {
                const menuItems = document.getElementById('menu-items');
                if (menuItems) {
                    setTimeout(() => {
                        const navbar = document.querySelector('.navbar');
                        const navbarHeight = navbar ? navbar.offsetHeight : 75;
                        const gap = 12; // pequeño margen visual encima de los productos
                        const elementTop = menuItems.getBoundingClientRect().top + window.scrollY;
                        window.scrollTo({ top: elementTop - navbarHeight - gap, behavior: 'smooth' });
                    }, 80);
                }
            }
        });
    });
}

function setupProductEvents() {
    // Evento delegado para controles de cantidad
    document.addEventListener('click', function (e) {
        // Control de cantidad
        const quantityBtn = e.target.closest('.quantity-btn');
        if (quantityBtn) {
            const input = quantityBtn.parentElement.querySelector('.quantity-input');
            let value = parseInt(input.value);
            const productId = parseInt(quantityBtn.dataset.id);
            const product = window.restaurantProducts ? window.restaurantProducts.find(p => p.id === productId) : null;
            const productName = product ? product.name : 'item';

            if (quantityBtn.classList.contains('minus') && value > 1) {
                value = value - 1;
                input.value = value;
                announceToScreenReader(`Quantity for ${productName}: ${value}`);
            } else if (quantityBtn.classList.contains('plus')) {
                value = value + 1;
                input.value = value;
                announceToScreenReader(`Quantity for ${productName}: ${value}`);
            }
            return; // Salir para no procesar el clic como add-to-cart
        }

        // Evento para añadir al carrito
        const addToCartBtn = e.target.closest('.add-to-cart');
        if (addToCartBtn) {
            const productId = parseInt(addToCartBtn.dataset.id);
            const product = window.restaurantProducts.find(p => p.id === productId);

            if (product) {
                const quantityInput = addToCartBtn.closest('.item-actions').querySelector('.quantity-input');
                const quantity = parseInt(quantityInput.value) || 1;

                // Si el producto tiene opciones (ej. Chicken, Steak, Seafood), mostrar modal de opciones
                if (product.options && Array.isArray(product.options) && typeof window.showOptionModal === 'function') {
                    window.showOptionModal(product, quantity);
                    return;
                }

                // Disparar evento personalizado con la cantidad correcta
                const event = new CustomEvent('productAddedToCart', {
                    detail: { product, quantity }
                });
                document.dispatchEvent(event);

                // Mostrar feedback visual
                const notification = document.createElement('div');
                notification.className = 'add-to-cart-feedback';
                notification.textContent = `+${quantity}`;
                addToCartBtn.appendChild(notification);

                setTimeout(() => {
                    notification.remove();
                }, 1000);
            }
        }
    });
}

function setupSearch() {
    const searchInput = document.getElementById('menu-search');
    const clearBtn = document.getElementById('clear-search');

    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = this.value.trim();
            
            // Mostrar u ocultar botón de limpiar
            if (clearBtn) {
                clearBtn.style.display = query ? 'flex' : 'none';
            }

            // Filtrar productos
            const activeFilter = document.querySelector('.filter-btn.active');
            const category = activeFilter ? activeFilter.dataset.category : 'all';
            renderProducts(category);
        });
    }

    if (clearBtn && searchInput) {
        clearBtn.addEventListener('click', function() {
            searchInput.value = '';
            clearBtn.style.display = 'none';
            searchInput.focus();

            // Renderizar productos con la búsqueda limpia
            const activeFilter = document.querySelector('.filter-btn.active');
            const category = activeFilter ? activeFilter.dataset.category : 'all';
            renderProducts(category);
        });
    }
}

function initProducts() {
    renderProducts('all', true);
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        if (btn.dataset.category === 'all') {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    setupFilters();
    setupSearch();
    setupProductEvents();
}

document.addEventListener('DOMContentLoaded', initProducts);