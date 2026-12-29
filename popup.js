const popupOverlay = document.querySelector("#popup-overlay");
const closePopup = document.querySelector("#close-popup");
const popupImage = document.querySelector("#popup-image");
const popupTitle = document.querySelector("#popup-title");
const popupDescription = document.querySelector("#popup-description");
const popupRating = document.querySelector("#popup-rating");
const popupOldPrice = document.querySelector("#popup-oldprice");
const popupPrice = document.querySelector("#popup-price");
const popupMessage = document.querySelector("#popup-message");

const popupBasePath = new URL(".", document.currentScript.src);

function openProductPopup(selectedProduct) {

    popupImage.src = new URL(selectedProduct.image, popupBasePath).href;

    popupImage.alt = selectedProduct.name;

    popupTitle.innerText = selectedProduct.name;

    popupDescription.innerText = selectedProduct.description;

    popupRating.innerText = selectedProduct.rating;

    popupOldPrice.innerText = "₹" + selectedProduct.oldprice;

    popupPrice.innerText = "₹" + selectedProduct.price;

    popupMessage.innerText = selectedProduct.message;

    popupMessage.className = selectedProduct.messageclass;

    popupOverlay.classList.remove("closing");

    popupOverlay.hidden = false;

    document.body.style.overflow = "hidden";

}


function closeProductPopup() {

    if (popupOverlay.hidden ||
        popupOverlay.classList.contains("closing")) {

        return;

    }

    popupOverlay.classList.add("closing");

}


popupOverlay.addEventListener("animationend", function (event) {

    if (event.target === popupOverlay &&
        event.animationName === "overlayClose") {

        popupOverlay.hidden = true;

        popupOverlay.classList.remove("closing");

        document.body.style.overflow = "";

    }

});


closePopup.addEventListener("click", closeProductPopup);


popupOverlay.addEventListener("click", function (event) {

    if (event.target === popupOverlay) {

        closeProductPopup();

    }

});


document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && !popupOverlay.hidden) {

        closeProductPopup();

    }

});