const productContainer = document.querySelector("#product-container");
const categoryContainer = document.querySelector("#category-container");
const selectedcategory = document.querySelector("#selected-category");
const categories = ["All products", ...new Set(products.map(product => product.category))];
const sortproducts = document.querySelector("#sort-products");

let currentproducts = products;

const minPrice = document.querySelector("#min-price");
const maxPrice = document.querySelector("#max-price");
const applyPrice = document.querySelector("#apply-price");
const resetPrice = document.querySelector("#reset-price");

let minimumPrice = 0;
let maximumPrice = Infinity;


categories.forEach(category => {

    const button = document.createElement("button");

    button.innerText = category;
    button.className = "category-btn";

    if (category === "All products") {

        button.classList.add("active");

    }

    button.addEventListener("click", () => {

        document.querySelectorAll(".category-btn").forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        selectedcategory.innerText = category;

        filterProducts(category);

    });

    categoryContainer.appendChild(button);

});


function displayproducts(productlists) {

    productContainer.innerHTML = "";

    productlists = productlists.filter(product => {

        const price = Number(product.price.replaceAll(",", ""));

        return price >= minimumPrice && price <= maximumPrice;

    });

    if (productlists.length === 0) {

        productContainer.innerHTML = `

            <p class="no-products">
                No products found in this price range.
            </p>

        `;

        return;

    }

    productlists.forEach(product => {

        const productcard = document.createElement("div");

        productcard.className = "product-card";

        productcard.innerHTML = `

            <div class="image-wrapper">

                ${product.badge ?
                    `<span class="badge-top">
                        ${product.badge}
                    </span>`
                    : ""
                }

                <img src="../${product.image}"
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

        productContainer.appendChild(productcard);

    });

}


function filterProducts(category) {

    if (category === "All products") {

        currentproducts = products;

    } else {

        currentproducts = products.filter(product =>
            product.category === category
        );

    }

    sortProductList();

}


function sortProductList() {

    const sortValue = sortproducts.value;

    const sortedProducts = [...currentproducts];

    if (sortValue === "low-high") {

        sortedProducts.sort((a, b) => {

            const priceA = Number(a.price.replaceAll(",", ""));

            const priceB = Number(b.price.replaceAll(",", ""));

            return priceA - priceB;

        });

    }

    else if (sortValue === "high-low") {

        sortedProducts.sort((a, b) => {

            const priceA = Number(a.price.replaceAll(",", ""));

            const priceB = Number(b.price.replaceAll(",", ""));

            return priceB - priceA;

        });

    }

    else if (sortValue === "rating") {

        sortedProducts.sort((a, b) => {

            const ratingA = parseFloat(a.rating) || 0;

            const ratingB = parseFloat(b.rating) || 0;

            return ratingB - ratingA;

        });

    }

    displayproducts(sortedProducts);

}


sortproducts.addEventListener("change", function () {

    sortProductList();

});


displayproducts(products);


applyPrice.addEventListener("click", function () {

    const min = minPrice.value === ""
        ? 0
        : Number(minPrice.value);

    const max = maxPrice.value === ""
        ? Infinity
        : Number(maxPrice.value);

    if (minPrice.validity.badInput || maxPrice.validity.badInput) {

        alert("Please enter a valid price!");

        return;

    }

    if (min < 0 || max < 0) {

        alert("Price cannot be negative!");

        return;

    }

    if (min > max) {

        alert("Minimum price cannot exceed maximum price!");

        return;

    }

    minimumPrice = min;

    maximumPrice = max;

    sortProductList();

});


resetPrice.addEventListener("click", function () {

    minPrice.value = "";

    maxPrice.value = "";

    minimumPrice = 0;

    maximumPrice = Infinity;

    sortProductList();

});