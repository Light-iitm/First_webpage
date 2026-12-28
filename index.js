const products = [
    {
        id: 1,
        name: "HP Laptop i7 6335U",
        image: "img/Laptop.jpg",
        description: '16GB RAM • 512GB SSD • 14" FHD',
        oldprice: "1,44,499",
        price: "99,445",
        badge: "Today Offer",
        rating: "",
        message: "Free delivery by Tomorrow",
        messageclass: "delivery-text"
    },
    {
        id: 2,
        name: "Smart TV @Discounted Price",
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
        image: "img/SmartWatch.jpg",
        description: "AMOLED Display • Bluetooth Calling • IP68",
        oldprice: "999",
        price: "300",
        badge: "Today Price",
        rating: "",
        message: "Free delivery by Tomorrow",
        messageclass: "delivery-text"
    },
    {
        id: 5,
        name: "Earbuds with Ultra Pro Noise Cancellation",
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
        image: "img/Camera.jpg",
        description: "8K Video • Built-in Stereo Mic • Wi-Fi",
        oldprice: "1,89,999",
        price: "1,59,445",
        badge: "Today Offer",
        rating: "",
        message: "Only 2 left in stock",
        messageclass: "stock-text"
    },
    {
        id: 7,
        name: "None"
    }
];




function showproducts(productlist) {

    const productgrid = document.querySelector(".product-grid");

    productgrid.innerHTML = "";

    productlist.forEach(product => {

        productgrid.innerHTML += `

            <div class="product-card">

                <div class="image-wrapper">

                    ${product.badge
                        ? `<span class="badge-top">${product.badge}</span>`
                        : ""}

                    <img src="${product.image}" alt="${product.name}">

                    ${product.rating
                        ? `<span class="rating-pill">${product.rating}</span>`
                        : ""}

                </div>

                <p class="product-title">
                    ${product.name}
                </p>

                <div class="product-meta">
                    ${product.description}
                </div>

                <div class="price-row">

                    <span class="old-price">
                        ₹${product.oldprice}
                    </span>

                    <span class="${product.badge ? "price-pill" : "new-price"}">
                        ₹${product.price}
                    </span>

                </div>

                <div class="${product.messageclass}">
                    ${product.message}
                </div>

            </div>
        `;
    });
}

showproducts(products);


const searchform = document.querySelector(".search-form");
const searchinput = document.querySelector(".search-input");

searchform.addEventListener("submit", function(event) {

    event.preventDefault();

    const targetproduct = searchinput.value.toLowerCase().trim();

    const filteredproducts = products.filter(product =>
        product.name.toLowerCase().includes(targetproduct)
    );

    if (filteredproducts.length === 0) {
        alert("Product not found");
        return;
    }

    showproducts(filteredproducts);
});





