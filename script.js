let cart = [];

const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

const buttons = document.querySelectorAll(".product-card button");

buttons.forEach((button) => {

    button.addEventListener("click", function() {

        let card = button.parentElement;

        let name = card.querySelector("h3").innerText;

        let price = Number(
            card.querySelector(".price").innerText
            .replace("Rs.", "")
            .replace(",", "")
            .trim()
        );

        let product = cart.find(item => item.name === name);

        if (product) {
            product.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();

    });

});


function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {

        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div>
                <p>
                    ${item.name} - Rs. ${item.price}
                    x ${item.quantity}
                    <button onclick="removeItem(${index})">
                        Remove
                    </button>
                </p>
            </div>
        `;

    });

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty.";
    }

    cartCount.innerText = count;
    cartTotal.innerText = total;

}


function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}


document.getElementById("checkout-btn")
.addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    document.getElementById("checkout-form").style.display = "block";

});


function placeOrder() {

    let name = document.getElementById("customer-name").value;

    let phone = document.getElementById("customer-phone").value;

    let address = document.getElementById("customer-address").value;

    if (name === "" || phone === "" || address === "") {

        alert("Please fill in all details!");

        return;

    }

    alert(
        "Thank you " + name +
        "! Your order has been placed successfully. 💗"
    );

    cart = [];

    updateCart();

    document.getElementById("checkout-form").style.display = "none";

    document.getElementById("customer-name").value = "";
    document.getElementById("customer-phone").value = "";
    document.getElementById("customer-address").value = "";

}