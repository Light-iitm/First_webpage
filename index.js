    const categorySections = document.getElementById("category-sections");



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

    productCard.addEventListener("click", function () {

    openProductPopup(product);

});

    return productCard;

}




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


         </div>


            <div class="product-grid"
                 id="product-row-${index}"
                 role="region"
                 tabindex="0"
                 aria-labelledby="category-title-${index}">

            </div>

        `;



        const productRow = section.querySelector(".product-grid");



        categoryProducts.forEach(product => {

            const productCard = createProductCard(product);

            productRow.appendChild(productCard);

        });



        categorySections.appendChild(section);    

    });

}


if (categorySections) {
    displayCategorySections(products);
}   