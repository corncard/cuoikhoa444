const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const btnSubmit = document.querySelector("#btn-submit");

btnSubmit.addEventListener("click", (e) => {
  e.preventDefault();

  // 1. Get the registered account from LocalStorage
  const account = JSON.parse(localStorage.getItem("account"));

  // 2. Check if an account exists
  if (!account) {
    Toastify({
      text: "No account found. Please sign up first.",
      duration: 3000,
      gravity: "top",
      position: "right",
      style: { background: "#e74c3c" },
    }).showToast();
    return;
  }

  // 3. Validate credentials
  if (
    emailInput.value === account.email &&
    passwordInput.value === account.password
  ) {
    // Save the logged-in user session
    localStorage.setItem("currentUser", account.email);

    // 4. Show Success and Redirect
    Toastify({
      text: "Login successful ✅ Welcome back!",
      duration: 1500,
      gravity: "top",
      position: "right",
      style: { background: "#00b09b" },
      callback: () => {
        // Since Signin.html and index.html are in the same folder:
        window.location.href = "index.html"; 
      },
    }).showToast();
  } else {
    // 5. Show Error
    Toastify({
      text: "Wrong email or password ❌",
      duration: 3000,
      gravity: "top",
      position: "right",
      style: { background: "#f39c12" },
    }).showToast();
  }
});

