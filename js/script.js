// Select all Add to Cart buttons

const buttons = document.querySelectorAll(".product-card button");

// Add click event to each button

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        alert("✅ Product added to cart!");

    });

});