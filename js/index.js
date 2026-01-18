// --- SELECT ELEMENTS ---
const productCards = document.querySelectorAll(".product-card");
const searchInput = document.querySelector(".search-bar input");
const searchBtn = document.querySelector(".search-bar button");

// --- SIMPLE SEARCH FUNCTION --- 

const performSearch = () => {
  // 1. Get what the user typed
  const query = searchInput.value.toLowerCase().trim();
  
  // 2. Select all cards currently on the page
  const allCards = document.querySelectorAll(".product-card");

  allCards.forEach((card) => {
    // 3. Get the name of the product in this card
    const productName = card.querySelector(".product-name").textContent.toLowerCase();

    // 4. If name matches query, show it. Otherwise, hide it.
    if (productName.includes(query)) {
      card.style.display = "flex"; // Use flex to keep your alignment
    } else {
      card.style.display = "none";
    }
  });
};

// --- LISTENERS ---
// Search when clicking the magnifying glass
searchBtn.addEventListener("click", performSearch);

// Search instantly while typing
searchInput.addEventListener("input", performSearch);

// Search when pressing 'Enter'
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") performSearch();
});
// --- AUTHENTICATION UI ---
const loginBtn = document.querySelector(".btn-login");
const signupBtn = document.querySelector(".btn-signup");
const currentUser = localStorage.getItem("currentUser");

if (currentUser) {
  loginBtn.textContent = `User: ${currentUser.split("@")[0]}`;
  signupBtn.textContent = "Logout";
  signupBtn.onclick = () => {
    localStorage.removeItem("currentUser");
    location.reload();
  };
} else {
  if (loginBtn) loginBtn.onclick = () => (window.location.href = "Signin.html");
  if (signupBtn)
    signupBtn.onclick = () => (window.location.href = "SignUp.html");
}


// Initialize the News Slider
const newsSlider = setupSlider("#newsCarousel");
window.moveSlide = (n) => newsSlider.move(n);

// Initialize the Product Slider (This makes it 1 item at a time)
const productSlider = setupSlider("#productCarousel");
window.moveProductSlide = (n) => productSlider.move(n);

// Keep your Search and Auth logic at the top as it was...

// --- BOOTSTRAP SWIPE INITIALIZATION ---
// This ensures that even on mobile, users can swipe with their fingers
$(document).ready(function () {
  $("#productCarousel").swiperight(function () {
    $(this).carousel("prev");
  });
  $("#productCarousel").swipeleft(function () {
    $(this).carousel("next");
  });
});

