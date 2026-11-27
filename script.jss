
// Shopping Cart
let total = 0;
let cartItems = 0;

// Add Juice to Cart
function addToCart(name, price) {
    total = total + price;
    cartItems++;

    document.getElementById("cart").innerHTML =
        "Cart Total: ₹" + total;

    document.getElementById("message").innerHTML =
        name + " added to cart successfully!";

    alert(name + " added to cart!");
}

// Explore Juice Menu
function exploreMenu() {
    document.getElementById("menu").scrollIntoView({
        behavior: "smooth"
    });
}

// Welcome Message
window.onload = function() {
    console.log("Welcome to Fresh Juice Shop!");
};
