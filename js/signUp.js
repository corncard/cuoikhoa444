const email = document.querySelector("#email");
const password = document.querySelector("#password");
const cfPassword = document.querySelector("#cf-password");
const btnSubmit = document.querySelector("#btn-submit");

btnSubmit.addEventListener("click", (e) => {
  e.preventDefault();

  if (!email.value || !password.value || !cfPassword.value) {
    Toastify({
      text: "Please fill all fields",
      duration: 3000,
      gravity: "top",
      position: "right",
      style: { background: "#e74c3c" },
    }).showToast();
    return;
  }

  if (password.value !== cfPassword.value) {
    Toastify({
      text: "Passwords do not match",
      duration: 3000,
      gravity: "top",
      position: "right",
      style: { background: "#e74c3c" },
    }).showToast();
    return;
  }

  const account = {
    email: email.value,
    password: password.value,
  };

  localStorage.setItem("account", JSON.stringify(account));

  Toastify({
    text: "Register successful 🎉",
    duration: 2000,
    gravity: "top",
    position: "right",
    style: { background: "#00b09b" },
    callback: () => {
      window.location.href = "./SignIn.html";
    },
  }).showToast();
});
