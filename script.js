/***********************
 * AUTH (Login / Signup)
 ***********************/
function getSavedCreds() {
  return {
    user: (localStorage.getItem("savedUsername") || "").toLowerCase().trim(),
    pass: (localStorage.getItem("savedPassword") || "").trim()
  };
}

function login() {
  const inputUser = document.getElementById("username").value.toLowerCase().trim();
  const inputPass = document.getElementById("password").value.trim();

  if (!inputUser || !inputPass) {
    alert("Please enter username and password!");
    return;
  }

  const { user, pass } = getSavedCreds();

  if (!user || !pass) {
    alert("No account found. Please sign up first.");
    showSignup();
    return;
  }

  if (inputUser === user && inputPass === pass) {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("signupPage").style.display = "none";
    const home = document.getElementById("homePage");
    home.style.display = "flex";
    setTimeout(() => home.classList.add("show"), 10);
  } else {
    alert("Incorrect username/password!");
  }
}

function signup() {
  const newUser = document.getElementById("newUsername").value.toLowerCase().trim();
  const newPass = document.getElementById("newPassword").value.trim();

  if (!newUser || !newPass) {
    alert("Fill all fields!");
    return;
  }

  localStorage.setItem("savedUsername", newUser);
  localStorage.setItem("savedPassword", newPass);

  alert("Signup successful! Please login now.");
  showLogin();
}

function showSignup() {
  document.getElementById("loginPage").style.display = "none";
  document.getElementById("signupPage").style.display = "block";
}

function showLogin() {
  document.getElementById("signupPage").style.display = "none";
  document.getElementById("loginPage").style.display = "block";
}

/************************
 * IMAGE DETECTION (Demo)
 ************************/
function detectImage() {
  const fileInput = document.getElementById("imageUpload");
  const file = fileInput.files[0];
  const resultElem = document.getElementById("result");

  if (!file) {
    alert("Please upload an image!");
    return;
  }

  const isReal = Math.random() > 0.5;
  const resultText = isReal ? "Real" : "AI-Generated";

  resultElem.innerText = `This image is ${resultText}`;
  resultElem.className = isReal ? "result-text green" : "result-text red";

  const history = JSON.parse(localStorage.getItem("imageHistory") || "[]");
  history.push({
    filename: file.name,
    date: new Date().toLocaleString(),
    result: resultText
  });
  localStorage.setItem("imageHistory", JSON.stringify(history));
}

/****************
 * HISTORY VIEW
 ****************/
function showHistory() {
  const list = document.getElementById("historyList");
  list.innerHTML = "";

  const history = JSON.parse(localStorage.getItem("imageHistory") || "[]");

  if (history.length === 0) {
    list.innerHTML = "<li>No uploads yet</li>";
  } else {
    history.forEach((item) => {
      const li = document.createElement("li");
      li.innerText = `${item.date} → ${item.filename} → ${item.result}`;
      list.appendChild(li);
    });
  }

  document.getElementById("historySection").scrollIntoView({ behavior: "smooth" });
}

/****************
 * FEEDBACK / CONTACT
 ****************/
function submitFeedback() {
  const fb = document.getElementById("feedback").value.trim();
  if (fb) {
    alert("Thanks for your feedback!");
    document.getElementById("feedback").value = "";
  } else {
    alert("Please write feedback first!");
  }
}

function submitContact(e) {
  e.preventDefault();
  alert("Message sent successfully!");
  document.getElementById("contactName").value = "";
  document.getElementById("contactEmail").value = "";
  document.getElementById("contactMessage").value = "";
}

/****************
 * SIDE NAV SCROLL
 ****************/
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".side-nav a").forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href").substring(1);
      document.getElementById(targetId).scrollIntoView({ behavior: "smooth" });
    });
  });
});
