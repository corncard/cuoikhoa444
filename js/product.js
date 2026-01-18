import { products } from "../js/data.js"

console.log(products);
// Select DOM elements
const productContainer = document.getElementById("product-container");
const categoryButtons = document.querySelectorAll(".cat-item");

// 1. Function to display products
function displayProducts(items) {
    // Clear current content
    productContainer.innerHTML = "";

    if (items.length === 0) {
        productContainer.innerHTML = `<p class="text-white">No products found in this category.</p>`;
        return;
    }

    // Loop through items and create HTML string
    items.forEach(product => {
        // Format price to VND or USD
        const formattedPrice = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price);

        const productHTML = `
            <div class="col-md-4 col-sm-6 fade-in">
                <div class="product-card">
                    <img src="${product.img}" alt="${product.title}">
                    <h5>${product.title}</h5>
                    <p class="text-muted small">${product.description}</p>
                    <div class="d-flex justify-content-between align-items-center mt-3">
                        <span class="text-primary fw-bold">${formattedPrice}</span>
                        <button class="btn btn-sm btn-primary">Add</button>
                    </div>
                </div>
            </div>
        `;
        productContainer.innerHTML += productHTML;
    });
}

// 2. Filter Function
function filterProducts(category) {
    // Remove 'active' class from all buttons
    categoryButtons.forEach(btn => btn.classList.remove("active"));

    // Find the button that was clicked and make it active
    const activeButton = document.querySelector(`.cat-item[data-category="${category}"]`);
    if(activeButton) activeButton.classList.add("active");

    // Logic: If 'all', show everything. Else, filter array.
    if (category === "all") {
        displayProducts(products);
    } else {
        const filtered = products.filter(item => item.category === category);
        displayProducts(filtered);
    }
}

// 3. Add Event Listeners to Sidebar Buttons
categoryButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        const category = e.target.getAttribute("data-category");
        filterProducts(category);
    });
});

// 4. Initial Load (Show all products by default)
displayProducts(products);