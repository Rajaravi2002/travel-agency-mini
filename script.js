document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const msg = document.getElementById("formMsg");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (!name || !email || !message) {
        msg.textContent = "Please fill out all fields.";
        msg.style.color = "red";
        return;
      }

      msg.textContent = `Thank you, ${name}! Your message has been sent.`;
      msg.style.color = "green";
      form.reset();
    });
  }
});
function bookVehicle(vehicleName) {
  // Store selected vehicle in local storage
  localStorage.setItem("selectedVehicle", vehicleName);

  // Show quick confirmation
  alert(`You selected: ${vehicleName}\nRedirecting to Destinations...`);

  // Redirect to destination page
  window.location.href = "destinations.html";
}
function showPackage(place) {
  const details = document.getElementById("packageDetails");
  const title = document.getElementById("packageTitle");
  const info = document.getElementById("packageInfo");

  let data = "";

  if (place === "courtallam") {
    title.textContent = "Courtallam Tour Package";
    data = `
      🌊 5 Days / 4 Nights<br>
      🏨 Stay: Deluxe Waterfall View Hotel<br>
      🚗 Includes: Local sightseeing, Spa, Cab transfers<br>
      💰 Price: ₹1299 per person
    `;
  } else if (place === "kodaikanal") {
    title.textContent = "Kodaikanal Hill Getaway";
    data = `
      🌄 7 Days / 6 Nights<br>
      🏨 Stay: Kodai Lake Resort<br>
      🚗 Includes: Boating, Trekking, Guided tour<br>
      💰 Price: ₹1999 per person
    `;
  } else if (place === "srivilliputhur") {
    title.textContent = "Srivilliputhur Temple Visit";
    data = `
      🛕 1 Day<br>
      🏨 Stay: Not required<br>
      🚗 Includes: Temple visit & Heritage walk<br>
      💰 Price: ₹1099 per person
    `;
  } else if (place === "ooty") {
    title.textContent = "Ooty & Mysore Experience";
    data = `
      🌸 8 Days / 7 Nights<br>
      🏨 Stay: Mountain View Resort<br>
      🚗 Includes: Ooty Lake, Mysore Palace, Botanical Garden<br>
      💰 Price: ₹1399 per person
    `;
  }

  info.innerHTML = data;
  details.style.display = "block";
  window.scrollTo({ top: details.offsetTop - 50, behavior: "smooth" });
}

function closePackage() {
  document.getElementById("packageDetails").style.display = "none";
}

function bookVehicle(name, price) {
  localStorage.setItem("selectedVehicle", name);
  localStorage.setItem("vehiclePrice", price);
  alert(`🚗 You selected: ${name} (₹${price}/day)\nNow choose your destination!`);
  window.location.href = "destinations.html";
}

function showPackage(place) {
  const details = document.getElementById("packageDetails");
  const title = document.getElementById("packageTitle");
  const info = document.getElementById("packageInfo");

  let data = "";
  let price = 0;

  if (place === "courtallam") {
    title.textContent = "Courtallam Tour Package";
    data = `5 Days / 4 Nights • Deluxe Hotel • Waterfall Visit`;
    price = 1299;
  } else if (place === "kodaikanal") {
    title.textContent = "Kodaikanal Hill Getaway";
    data = `7 Days / 6 Nights • Kodai Lake Resort • Boating & Trekking`;
    price = 1999;
  } else if (place === "srivilliputhur") {
    title.textContent = "Srivilliputhur Temple Visit";
    data = `1 Day • Temple & Heritage Walk`;
    price = 1099;
  } else if (place === "ooty") {
    title.textContent = "Ooty & Mysore Experience";
    data = `8 Days / 7 Nights • Mountain View Resort • City Tour`;
    price = 1399;
  }

  info.innerHTML = `${data}<br><br><b>Package Cost:</b> ₹${price}`;
  details.style.display = "block";
  localStorage.setItem("selectedDestination", title.textContent);
  localStorage.setItem("destinationPrice", price);
  window.scrollTo({ top: details.offsetTop - 50, behavior: "smooth" });
}

function closePackage() {
  document.getElementById("packageDetails").style.display = "none";
}

function proceedToPayment() {
  const vehicle = localStorage.getItem("selectedVehicle");
  if (!vehicle) {
    alert("🚗 Please choose a rental vehicle first!");
    window.location.href = "rental.html";
    return;
  }
  window.location.href = "payment.html";
}
function registerUser(event) {
  event.preventDefault();
  
  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value.trim();

  if (!name || !email || !password) {
    alert("Please fill out all fields!");
    return;
  }

  // Save user in localStorage
  localStorage.setItem("user", JSON.stringify({ name, email, password }));
  alert("✅ Account created successfully! Please log in.");
  window.location.href = "login.html";
}
function loginUser(event) {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();
  const storedUser = JSON.parse(localStorage.getItem("user"));

  if (!storedUser) {
    alert("No user found! Please sign up first.");
    window.location.href = "signin.html";
    return;
  }

  if (email === storedUser.email && password === storedUser.password) {
    localStorage.setItem("isLoggedIn", "true");
    alert(`Welcome back, ${storedUser.name}!`);
  
    const redirect = localStorage.getItem("redirectAfterLogin");
    if (redirect) {
      localStorage.removeItem("redirectAfterLogin");
      window.location.href = redirect;
    } else {
      window.location.href = "index.html";
    }
  }
  
}
function logoutUser() {
  localStorage.removeItem("isLoggedIn");
  alert("You have been logged out.");
  window.location.href = "index.html";
}
if (email === storedUser.email && password === storedUser.password) {
  localStorage.setItem("isLoggedIn", "true");
  alert(`Welcome back, ${storedUser.name}!`);

  // Check if there's a saved redirect
  const redirect = localStorage.getItem("redirectAfterLogin");
  if (redirect) {
    localStorage.removeItem("redirectAfterLogin");
    window.location.href = redirect;
  } else {
    window.location.href = "index.html";
  }
} else {
  alert("Invalid email or password!");
}
function proceedToPayment() {
  // Check if user is logged in
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  if (!isLoggedIn) {
    alert("⚠️ Please log in before making a payment.");
    localStorage.setItem("redirectAfterLogin", "payment.html");
    window.location.href = "login.html";
    return;
  }

  // Check if a vehicle was selected
  const vehicle = localStorage.getItem("selectedVehicle");
  if (!vehicle) {
    alert("🚗 Please choose a rental vehicle first!");
    window.location.href = "rental.html";
    return;
  }

  // Proceed to payment if logged in and vehicle is selected
  window.location.href = "payment.html";
}
