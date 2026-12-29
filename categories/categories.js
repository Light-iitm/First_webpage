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

const filterButton = document.querySelector("#filter-button");
const filterPanel = document.querySelector("#filter-panel");
const closeFilter = document.querySelector("#close-filter");
const filterDropdown = document.querySelector(".filter-dropdown");
const filterCount = document.querySelector("#filter-count");

const searchInput = document.querySelector(".search-input");
const searchForm = document.querySelector(".search-form");

let searchText = "";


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

    productlists = productlists.filter(product => {

        return product.name.toLowerCase().includes(searchText) ||
               product.category.toLowerCase().includes(searchText) ||
               product.description.toLowerCase().includes(searchText);

    });

    if (productlists.length === 0) {

        if (searchText !== "") {

            productContainer.innerHTML = `

                <p class="no-products">
                    No products found matching your search.
                </p>

            `;

        } else {

            productContainer.innerHTML = `

                <p class="no-products">
                    No products found in this price range.
                </p>

            `;

        }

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

        productcard.addEventListener("click", function () {

            openProductPopup(product);

        });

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


function openFilterPanel() {

    filterPanel.hidden = false;

    filterButton.classList.add("active");

    filterButton.setAttribute("aria-expanded", "true");

}


function closeFilterPanel() {

    filterPanel.hidden = true;

    filterButton.classList.remove("active");

    filterButton.setAttribute("aria-expanded", "false");

}


filterButton.addEventListener("click", function () {

    if (filterPanel.hidden) {

        openFilterPanel();

    } else {

        closeFilterPanel();

    }

});


closeFilter.addEventListener("click", function () {

    closeFilterPanel();

    filterButton.focus();

});


document.addEventListener("click", function (event) {

    if (!filterDropdown.contains(event.target)) {

        closeFilterPanel();

    }

});


document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && !filterPanel.hidden) {

        closeFilterPanel();

        filterButton.focus();

    }

});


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

    if (minimumPrice > 0 || maximumPrice !== Infinity) {

        filterButton.classList.add("applied");

        filterCount.hidden = false;

    } else {

        filterButton.classList.remove("applied");

        filterCount.hidden = true;

    }

    sortProductList();

    closeFilterPanel();

    filterButton.focus();

});


resetPrice.addEventListener("click", function () {

    minPrice.value = "";

    maxPrice.value = "";

    minimumPrice = 0;

    maximumPrice = Infinity;

    filterButton.classList.remove("applied");

    filterCount.hidden = true;

    sortProductList();

    closeFilterPanel();

    filterButton.focus();

});


function searchProducts() {

    searchText = searchInput.value.toLowerCase().trim();

    sortProductList();

}


searchInput.addEventListener("input", function () {

    searchProducts();

});


searchForm.addEventListener("submit", function (event) {

    event.preventDefault();

    searchProducts();

});