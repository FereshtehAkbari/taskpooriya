// script.js
const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

loginTab.addEventListener("click", () => {
  loginTab.classList.add("active");
  signupTab.classList.remove("active");
  loginForm.classList.add("active");
  signupForm.classList.remove("active");
});

signupTab.addEventListener("click", () => {
  signupTab.classList.add("active");
  loginTab.classList.remove("active");
  signupForm.classList.add("active");
  loginForm.classList.remove("active");
});

signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;

  const fields = [
    { input: document.getElementById("firstName"), name: "Name" },
    { input: document.getElementById("lastName"), name: "LastName" },
    {
      input: document.getElementById("signupEmail"),
      name: "Email",
      email: true,
    },
    {
      input: document.getElementById("signupPassword"),
      name: "Password",
      min: 8,
    },
    { input: document.getElementById("phone"), name: "Phone" },
    { input: document.getElementById("currency"), name: "Currency" },
  ];

  fields.forEach((f) => {
    clearState(f.input);

    if (f.email && !isValidEmail(f.input.value)) {
      setError(f.input, "Invalid email");
      valid = false;
    } else if (f.min && f.input.value.length < f.min) {
      setError(f.input, `${f.name} must be at least ${f.min} chars`);
      valid = false;
    } else if (f.input.value.trim() === "") {
      setError(f.input, `${f.name} required`);
      valid = false;
    } else {
      setSuccess(f.input);
    }
  });

  const terms = document.getElementById("terms");
  if (!terms.checked) {
    alert("You must accept the Terms");
    valid = false;
  }

  if (valid) {
    alert("Form submitted successfully!");
    signupForm.reset();
    fields.forEach((f) => clearState(f.input));
  }
});

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("loginEmail");
  const password = document.getElementById("loginPassword");

  clearState(email);
  clearState(password);

  if (!isValidEmail(email.value)) setError(email, "Invalid email");
  else setSuccess(email);

  if (password.value.length < 8)
    setError(password, "Password must be at least 8 chars");
  else setSuccess(password);
});

function setError(input, message) {
  input.classList.add("error");
  input.classList.remove("success");
  const errorSpan = input.nextElementSibling;
  if (errorSpan) {
    errorSpan.innerText = message;
    errorSpan.style.color = "red";
    errorSpan.classList.add("show");
  }
}

function setSuccess(input) {
  input.classList.add("success");
  input.classList.remove("error");
  const errorSpan = input.nextElementSibling;
  if (errorSpan) {
    errorSpan.innerText = "✓";
    errorSpan.style.color = "lightgreen";
    errorSpan.classList.add("show");
  }
}

function clearState(input) {
  input.classList.remove("success", "error");
  const errorSpan = input.nextElementSibling;
  if (errorSpan) errorSpan.classList.remove("show");
}

function isValidEmail(email) {
  return /\S+@\S+\.\S+/.test(email);
}
