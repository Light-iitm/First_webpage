const products = [
    {
        id: 1,
        name: "HP Laptop i7 6335U",
        category: "Electronics",
        image: "img/Laptop.jpg",
        description: '16GB RAM • 512GB SSD • 14" FHD',
        oldprice: "1,44,499",
        price: "99,445",
        badge: "Today Offer",
        rating: "4.4 ★ (8,432)",
        message: "Free delivery by Tomorrow",
        messageclass: "delivery-text"
    },
    {
        id: 2,
        name: "Smart TV @Discounted Price",
        category: "Electronics",
        image: "img/TV.jpg",
        description: '55" 4K Ultra HD • Dolby Audio • Smart OS',
        oldprice: "1,14,999",
        price: "63,999",
        badge: "",
        rating: "4.6 ★ (26,883)",
        message: "₹60,799 with Bank offer",
        messageclass: "offer-text"
    },
    {
        id: 3,
        name: "RGB Mechanical Keyboard with Customization",
        category: "Electronics",
        image: "img/Keyboard.jpg",
        description: "Blue Switches • USB-C • 10 RGB Modes",
        oldprice: "275",
        price: "233",
        badge: "",
        rating: "4.2 ★ (12,422)",
        message: "Only 4 left in stock",
        messageclass: "stock-text"
    },
    {
        id: 4,
        name: "Branded SmartWatch",
        category: "Electronics",
        image: "img/SmartWatch.jpg",
        description: "AMOLED Display • Bluetooth Calling • IP68",
        oldprice: "999",
        price: "300",
        badge: "Today Price",
        rating: "4.1 ★ (7,318)",
        message: "Free delivery by Tomorrow",
        messageclass: "delivery-text"
    },
    {
        id: 5,
        name: "Earbuds with Ultra Pro Noise Cancellation",
        category: "Electronics",
        image: "img/Earbuds.jpg",
        description: "Active Noise Cancellation • 20-Day Backup",
        oldprice: "975",
        price: "833",
        badge: "",
        rating: "3.9 ★ (24,982)",
        message: "Free delivery by Tomorrow",
        messageclass: "delivery-text"
    },
    {
        id: 6,
        name: "DSLR AI Camera with 8K Picture Resolution",
        category: "Electronics",
        image: "img/Camera.jpg",
        description: "8K Video • Built-in Stereo Mic • Wi-Fi",
        oldprice: "1,89,999",
        price: "1,59,445",
        badge: "Today Offer",
        rating: "4.7 ★ (3,216)",
        message: "Only 2 left in stock",
        messageclass: "stock-text"
    },
    {
        id: 7,
        name: "Energy-Efficient Air Fryer",
        category: "Kitchen Appliances",
        image: "img/Airfrier.jpg",
        description: "5 L basket • Digital timer • Adjustable temperature",
        oldprice: "40,345",
        price: "34,897",
        badge: "",
        rating: "4.5 ★ (56,934)",
        message: "Only 12 left in stock",
        messageclass: "stock-text"
    },
    {
        id: 8,
        name: "HEPA Room Air Purifier",
        category: "Home Appliances",
        image: "img/Airpurifier.jpg",
        description: "Air quality display • Sleep mode • 3 fan speeds",
        oldprice: "12,999",
        price: "8,499",
        badge: "Weekend Deal",
        rating: "4.4 ★ (3,872)",
        message: "₹7,999 with bank offer",
        messageclass: "offer-text"
    },
    {
        id: 9,
        name: "Everyday Laptop Backpack",
        category: "Bags & Travel",
        image: "img/Bagpack.jpg",
        description: "28 L capacity • Padded laptop sleeve • Rain cover",
        oldprice: "2,199",
        price: "1,199",
        badge: "",
        rating: "4.3 ★ (16,247)",
        message: "Free delivery by Tomorrow",
        messageclass: "delivery-text"
    },
    {
        id: 10,
        name: "Portable Bluetooth Speaker",
        category: "Electronics",
        image: "img/Bluetooth_speaker.jpg",
        description: "20 W stereo sound • 12-hour playback • USB-C",
        oldprice: "3,499",
        price: "1,999",
        badge: "Best Seller",
        rating: "4.5 ★ (21,886)",
        message: "Only 7 left in stock",
        messageclass: "stock-text"
    },
    {
        id: 11,
        name: "Drip Coffee Maker",
        category: "Kitchen Appliances",
        image: "img/Coffee_Maker.jpg",
        description: "6-cup glass carafe • Reusable filter • Keep-warm plate",
        oldprice: "3,299",
        price: "2,199",
        badge: "",
        rating: "4.2 ★ (2,461)",
        message: "Free delivery in 2 days",
        messageclass: "delivery-text"
    },
    {
        id: 12,
        name: "Ceramic Coffee Mug",
        category: "Home & Living",
        image: "img/Cup.jpg",
        description: "350 ml • Wide handle • Microwave safe",
        oldprice: "499",
        price: "249",
        badge: "",
        rating: "4.6 ★ (1,275)",
        message: "Free delivery by Tomorrow",
        messageclass: "delivery-text"
    },
    {
        id: 13,
        name: "Reclining Gaming Chair",
        category: "Gaming",
        image: "img/GamingChair.jpg",
        description: "Adjustable armrests • Lumbar cushion • 155° recline",
        oldprice: "18,999",
        price: "12,499",
        badge: "Limited Deal",
        rating: "4.3 ★ (4,528)",
        message: "Only 3 left in stock",
        messageclass: "stock-text"
    },
    {
        id: 14,
        name: "Wireless Over-Ear Headphones",
        category: "Electronics",
        image: "img/Headphones.jpg",
        description: "Noise cancellation • 40 mm drivers • Foldable design",
        oldprice: "5,999",
        price: "3,499",
        badge: "",
        rating: "4.5 ★ (32,674)",
        message: "₹3,199 with bank offer",
        messageclass: "offer-text"
    },
    {
        id: 15,
        name: "Kitchen Mixer Grinder",
        category: "Kitchen Appliances",
        image: "img/Mixer.jpg",
        description: "750 W motor • 3 steel jars • Pulse mode",
        oldprice: "5,199",
        price: "3,299",
        badge: "",
        rating: "4.2 ★ (9,634)",
        message: "Free delivery in 2 days",
        messageclass: "delivery-text"
    },
    {
        id: 16,
        name: "Silent Wireless Mouse",
        category: "Electronics",
        image: "img/Mouse.jpg",
        description: "Quiet clicks • Adjustable DPI • USB receiver",
        oldprice: "999",
        price: "549",
        badge: "Today Offer",
        rating: "4.3 ★ (17,592)",
        message: "Free delivery by Tomorrow",
        messageclass: "delivery-text"
    },
    {
        id: 17,
        name: "Dimmable LED Night Lamp",
        category: "Home & Living",
        image: "img/NightLamp.jpg",
        description: "Touch controls • Warm light • 3 brightness levels",
        oldprice: "1,299",
        price: "699",
        badge: "",
        rating: "4.4 ★ (6,198)",
        message: "Only 8 left in stock",
        messageclass: "stock-text"
    },
    {
        id: 18,
        name: "Amber & Cedar Eau de Parfum",
        category: "Beauty & Personal Care",
        image: "img/Perfume.jpg",
        description: "100 ml • Citrus top notes • Warm woody finish",
        oldprice: "1,999",
        price: "1,099",
        badge: "",
        rating: "4.1 ★ (8,327)",
        message: "Free delivery by Tomorrow",
        messageclass: "delivery-text"
    },
    {
        id: 19,
        name: "Fast-Charging Power Bank",
        category: "Electronics",
        image: "img/PowerBank.jpg",
        description: "20,000 mAh • 22.5 W output • USB-C port",
        oldprice: "2,999",
        price: "1,699",
        badge: "Best Seller",
        rating: "4.4 ★ (36,412)",
        message: "₹1,599 with bank offer",
        messageclass: "offer-text"
    },
    {
        id: 20,
        name: "Lightweight Running Shoes",
        category: "Sports & Fitness",
        image: "img/Shoes.jpg",
        description: "Breathable mesh • Cushioned sole • Lace-up fit",
        oldprice: "3,499",
        price: "1,899",
        badge: "",
        rating: "4.2 ★ (14,569)",
        message: "Free delivery in 2 days",
        messageclass: "delivery-text"
    },
    {
        id: 21,
        name: "5G Smartphone",
        category: "Electronics",
        image: "img/SmartPhone.jpg",
        description: "8 GB RAM • 128 GB storage • 50 MP camera",
        oldprice: "27,999",
        price: "23,500",
        badge: "Today Offer",
        rating: "4.5 ★ (42,819)",
        message: "₹22,000 with bank offer",
        messageclass: "offer-text"
    },
    {
        id: 22,
        name: "Hard-Shell Cabin Suitcase",
        category: "Bags & Travel",
        image: "img/Suitcase.jpg",
        description: "55 cm • 4 spinner wheels • Combination lock",
        oldprice: "5,999",
        price: "3,499",
        badge: "",
        rating: "4.4 ★ (5,963)",
        message: "Only 5 left in stock",
        messageclass: "stock-text"
    },
    {
        id: 23,
        name: "Polarised Sunglasses",
        category: "Fashion",
        image: "img/SunGlasses.jpg",
        description: "UV400 lenses • Lightweight frame • Carry case",
        oldprice: "1,499",
        price: "800",
        badge: "",
        rating: "4.1 ★ (7,396)",
        message: "Free delivery by Tomorrow",
        messageclass: "delivery-text"
    },
    {
        id: 24,
        name: "10.5-inch Wi-Fi Tablet",
        category: "Electronics",
        image: "img/Tablet.jpg",
        description: "Full HD display • 128 GB storage • Quad speakers",
        oldprice: "22,999",
        price: "17,499",
        badge: "Weekend Deal",
        rating: "4.3 ★ (11,568)",
        message: "₹16,499 with bank offer",
        messageclass: "offer-text"
    },
    {
        id: 25,
        name: "Compact Vacuum Cleaner",
        category: "Home Appliances",
        image: "img/VaccumCleaner.jpg",
        description: "1600 W motor • Washable filter • Crevice tool",
        oldprice: "8,999",
        price: "5,699",
        badge: "",
        rating: "4.2 ★ (3,846)",
        message: "Free delivery in 2 days",
        messageclass: "delivery-text"
    },
    {
        id: 26,
        name: "Slim Bifold Wallet",
        category: "Fashion",
        image: "img/Wallet.jpg",
        description: "6 card slots • Coin pocket • Dual cash compartments",
        oldprice: "1,299",
        price: "800",
        badge: "",
        rating: "4.3 ★ (9,172)",
        message: "Free delivery by Tomorrow",
        messageclass: "delivery-text"
    },
    {
        id: 27,
        name: "Classic Analogue Watch",
        category: "Fashion",
        image: "img/Watch.jpg",
        description: "Quartz movement • Steel case • Date window",
        oldprice: "2,499",
        price: "1,200",
        badge: "Today Offer",
        rating: "4.5 ★ (12,853)",
        message: "Only 6 left in stock",
        messageclass: "stock-text"
    },
    {
        id: 28,
        name: "Insulated Steel Water Bottle",
        category: "Home & Living",
        image: "img/Waterbottle.jpg",
        description: "1 L capacity • Double-wall insulation • Screw cap",
        oldprice: "1,199",
        price: "649",
        badge: "",
        rating: "4.6 ★ (19,387)",
        message: "Free delivery by Tomorrow",
        messageclass: "delivery-text"
    },
    {
        id: 29,
        name: "Non-Slip Yoga Mat",
        category: "Sports & Fitness",
        image: "img/YogaMat.jpg",
        description: "6 mm cushioning • Textured grip • Carry strap",
        oldprice: "1,499",
        price: "799",
        badge: "",
        rating: "4.4 ★ (8,571)",
        message: "Free delivery in 2 days",
        messageclass: "delivery-text"
    },
    {
        id: 30,
        name: "Digital Air Fryer with Rapid Air Technology",
        category: "Kitchen Appliances",
        image: "img/Airfrier.jpg",
        description: "6.5 L capacity • 8 cooking presets • Touch display",
        oldprice: "12,999",
        price: "7,499",
        badge: "Best Seller",
        rating: "4.6 ★ (18,742)",
        message: "₹6,999 with bank offer",
        messageclass: "offer-text"
    }
];

const categorySections = document.getElementById("category-sections");


// ========================================
// CREATING INDIVIDUAL PRODUCT CARDS
// ========================================

function createProductCard(product) {

    const productCard = document.createElement("div");

    productCard.className = "product-card";

    productCard.dataset.id = product.id;


    productCard.innerHTML = `

        <div class="image-wrapper">

            ${product.badge ?
                `<span class="badge-top">
                    ${product.badge}
                </span>`
                : ""
            }

            <img src="${product.image}"
                 alt="${product.name}"
                 loading="lazy">

            ${product.rating ?
                `<span class="rating-pill">
                    ${product.rating}
                </span>`
                : ""
            }

        </div>


        <h3 class="product-title">
            ${product.name}
        </h3>


        <p class="product-description">
            ${product.description}
        </p>


        <div class="price-row">

            <span class="old-price">
                ₹${product.oldprice}
            </span>

            <span class="new-price">
                ₹${product.price}
            </span>

        </div>


        <p class="${product.messageclass}">
            ${product.message}
        </p>

    `;

    return productCard;

}


//category section

function displayCategorySections(productList) {

    categorySections.innerHTML = "";


    const categories = [
        ...new Set(productList.map(product => product.category))
    ];


    categories.forEach((category, index) => {

        const categoryProducts = productList.filter(product =>
            product.category === category
        );

        const section = document.createElement("section");

        section.className = "category-section";


        section.innerHTML = `

            <div class="category-header">

                <div class="category-title">

                    <h2 id="category-title-${index}">
                        ${category}
                    </h2>

                    <span class="category-count">
                        ${categoryProducts.length}
                        ${categoryProducts.length === 1
                            ? "Product"
                            : "Products"}
                    </span>

                </div>


                <div class="scroll-buttons">

                    <button
                        type="button"
                        class="scroll-btn left-btn"
                        aria-label="Scroll ${category} left"
                        aria-controls="product-row-${index}">

                        <svg viewBox="0 0 24 24"
                             aria-hidden="true">

                            <path d="M15 18L9 12L15 6"></path>

                        </svg>

                    </button>


                    <button
                        type="button"
                        class="scroll-btn right-btn"
                        aria-label="Scroll ${category} right"
                        aria-controls="product-row-${index}">

                        <svg viewBox="0 0 24 24"
                             aria-hidden="true">

                            <path d="M9 18L15 12L9 6"></path>

                        </svg>

                    </button>

                </div>

            </div>


            <div class="product-grid"
                 id="product-row-${index}"
                 role="region"
                 tabindex="0"
                 aria-labelledby="category-title-${index}">

            </div>

        `;


        // Selecting the product row inside this section

        const productRow = section.querySelector(".product-grid");


        // Creating and adding the product cards

        categoryProducts.forEach(product => {

            const productCard = createProductCard(product);

            productRow.appendChild(productCard);

        });


        // Adding the entire section to the homepage

        categorySections.appendChild(section);


        // Enabling arrow button functionality

        setupScrollButtons(section);

    });

}


// ========================================
// LEFT AND RIGHT ARROW FUNCTIONALITY
// ========================================

function setupScrollButtons(section) {

    const productRow = section.querySelector(".product-grid");

    const leftButton = section.querySelector(".left-btn");

    const rightButton = section.querySelector(".right-btn");


    // Calculating how far to scroll

    function getScrollAmount() {

        const card = productRow.querySelector(".product-card");

        if (!card) {
            return 0;
        }

        const cardWidth = card.getBoundingClientRect().width;

        const gap = parseFloat(
            getComputedStyle(productRow).columnGap
        ) || 0;

        const totalCardWidth = cardWidth + gap;

        const visibleCards = Math.max(
            1,
            Math.floor(productRow.clientWidth / totalCardWidth)
        );

        return totalCardWidth * visibleCards;

    }


    // Left arrow button

    leftButton.addEventListener("click", function () {

        productRow.scrollBy({

            left: -getScrollAmount()

        });

    });


    // Right arrow button

    rightButton.addEventListener("click", function () {

        productRow.scrollBy({

            left: getScrollAmount()

        });

    });


    // Enabling and disabling arrow buttons

    function updateButtons() {

        const maximumScroll =
            productRow.scrollWidth - productRow.clientWidth;

        leftButton.disabled = productRow.scrollLeft <= 1;

        rightButton.disabled =
            productRow.scrollLeft >= maximumScroll - 1;

    }


    // Updating arrows whenever the user scrolls

    productRow.addEventListener("scroll", updateButtons);


    // Updating arrows when the row changes size

    const resizeObserver = new ResizeObserver(updateButtons);

    resizeObserver.observe(productRow);


    // Initial button state

    updateButtons();

}


// ========================================
// DISPLAYING ALL CATEGORY SECTIONS
// ========================================

if (categorySections) {
    displayCategorySections(products);
}   