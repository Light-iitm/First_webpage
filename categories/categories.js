const productContainer = document.querySelector("#product-container");
const categoryContainer = document.querySelector("#category-container");
const selectedcategory = document.querySelector("#selected-category");
const categories = ["All products", ...new Set(products.map(product => product.category))];

categories.forEach(category => 
{
    const button = document.createElement("button");
    button.innerText = category ;
    button.className = "category-btn" ;

    if ( category === "All products")
    {
        button.classList.add("active") ; 
    
    }

    button.addEventListener("click",() => {

        document.querySelectorAll(".category-btn").forEach(btn => {

            btn.classList.remove("active");

        
    });

        button.classList.add("active");

        selectedcategory.innerText = category;
                filterProducts(category);

      
    });
        categoryContainer.appendChild(button);


}
);


function displayproducts(productlists){

productContainer.innerHTML="";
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

        displayproducts(products);

    } else {

        const filteredProducts = products.filter(product =>
            product.category === category
        );

        displayproducts(filteredProducts);

    }

}



displayproducts(products);  