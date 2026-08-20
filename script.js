/* =====================================================
   NYSC HOUSELINK
   Frontend Prototype JavaScript
===================================================== */


/* ================= PROPERTY DATA ================= */

const properties = [

  {
    id: 1,
    title: "Modern Self Contain",
    location: "Wuse 2, Abuja",
    price: 450000,
    type: "Self Contain",
    rooms: "1",
    bathrooms: "1",
    distance: "1.8 km",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80",
    verified: true,
    agent: "John Ibrahim",
    agentInitials: "JI",
    rating: "4.8",
    description: "Beautiful and comfortable self-contained apartment located in a peaceful neighbourhood with good road access and reliable water supply.",
    amenities: ["Water", "Parking", "Security", "Prepaid Meter"]
  },

  {
    id: 2,
    title: "Luxury 1 Bedroom Apartment",
    location: "Garki Area 11, Abuja",
    price: 650000,
    type: "1 Bedroom",
    rooms: "1",
    bathrooms: "1",
    distance: "2.4 km",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
    verified: true,
    agent: "Grace Properties",
    agentInitials: "GP",
    rating: "4.9",
    description: "Spacious one-bedroom apartment with modern finishing, secure parking and easy access to major roads and business districts.",
    amenities: ["Water", "Parking", "Security", "Internet"]
  },

  {
    id: 3,
    title: "Executive 2 Bedroom Apartment",
    location: "Maitama, Abuja",
    price: 1200000,
    type: "2 Bedroom",
    rooms: "2",
    bathrooms: "2",
    distance: "3.1 km",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=80",
    verified: true,
    agent: "Mike Homes",
    agentInitials: "MH",
    rating: "4.7",
    description: "Executive apartment with premium finishing, spacious rooms, parking space and excellent security.",
    amenities: ["Water", "Generator", "Parking", "Security"]
  },

  {
    id: 4,
    title: "Affordable Corps Member Room",
    location: "Jabi, Abuja",
    price: 300000,
    type: "Self Contain",
    rooms: "1",
    bathrooms: "1",
    distance: "4.2 km",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    verified: true,
    agent: "Daniel Homes",
    agentInitials: "DH",
    rating: "4.6",
    description: "Affordable accommodation suitable for corps members looking for a comfortable home close to transport routes.",
    amenities: ["Water", "Security", "Kitchen", "Parking"]
  },

  {
    id: 5,
    title: "Premium 3 Bedroom Home",
    location: "Guzape, Abuja",
    price: 1800000,
    type: "3 Bedroom",
    rooms: "3",
    bathrooms: "3",
    distance: "5.1 km",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
    verified: true,
    agent: "Prime Homes",
    agentInitials: "PH",
    rating: "4.9",
    description: "Large premium home suitable for families and professionals. Features modern architecture and a peaceful environment.",
    amenities: ["Water", "Generator", "Parking", "Security"]
  },

  {
    id: 6,
    title: "Comfortable 2 Bedroom Flat",
    location: "Lokogoma, Abuja",
    price: 750000,
    type: "2 Bedroom",
    rooms: "2",
    bathrooms: "2",
    distance: "6.4 km",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
    verified: true,
    agent: "Smart Homes",
    agentInitials: "SH",
    rating: "4.5",
    description: "Well-maintained two-bedroom flat in a quiet and accessible neighbourhood.",
    amenities: ["Water", "Parking", "Security", "Kitchen"]
  }

];


/* ================= APP STATE ================= */

let savedProperties = JSON.parse(
  localStorage.getItem("houseLinkSaved") || "[]"
);

let appointments = JSON.parse(
  localStorage.getItem("houseLinkAppointments") || "[]"
);

let currentProperty = null;

let currentUser = {
  name: "Kareem Abdulazeez",
  email: "kareem@example.com",
  phone: "",
  type: "Corps Member"
};


/* ================= START APP ================= */

document.addEventListener("DOMContentLoaded", () => {

  renderProperties(properties, "recommendedGrid");
  renderProperties(properties, "searchGrid");
  renderSaved();
  renderAppointments();

  const today = new Date().toISOString().split("T")[0];

  const bookingDate = document.getElementById("bookingDate");

  if (bookingDate) {
    bookingDate.min = today;
  }

  loadUser();

});


/* ================= AUTH ================= */

function showRegister() {

  document.getElementById("loginForm").classList.add("hidden");
  document.getElementById("registerForm").classList.remove("hidden");

}


function showLogin() {

  document.getElementById("registerForm").classList.add("hidden");
  document.getElementById("loginForm").classList.remove("hidden");

}


function demoLogin() {

  showToast("Google login demo activated");

}


function showForgot() {

  const email = prompt("Enter your email address:");

  if (email) {
    showToast("Password reset link sent to " + email);
  }

}


document.getElementById("loginFormElement").addEventListener("submit", function(e) {

  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  if (!email || !password) {
    showToast("Please fill in all fields");
    return;
  }

  currentUser.email = email;

  enterApp();

});


document.getElementById("registerFormElement").addEventListener("submit", function(e) {

  e.preventDefault();

  currentUser.name = document.getElementById("regName").value;
  currentUser.email = document.getElementById("regEmail").value;
  currentUser.phone = document.getElementById("regPhone").value;
  currentUser.type = document.getElementById("accountType").value;

  localStorage.setItem(
    "houseLinkUser",
    JSON.stringify(currentUser)
  );

  showToast("Account created successfully!");

  setTimeout(() => {
    enterApp();
  }, 700);

});


function enterApp() {

  document.getElementById("authPage").classList.add("hidden");
  document.getElementById("app").classList.remove("hidden");

  updateUserInterface();

  showPage("home");

}


function logout() {

  document.getElementById("app").classList.add("hidden");
  document.getElementById("authPage").classList.remove("hidden");

  showLogin();

  showToast("You have been signed out");

}


function loadUser() {

  const stored = localStorage.getItem("houseLinkUser");

  if (stored) {

    try {
      currentUser = JSON.parse(stored);
    } catch (error) {
      console.log("User data error");
    }

  }

}


function updateUserInterface() {

  const name = currentUser.name || "User";

  const initials = name
    .split(" ")
    .map(word => word.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();

  document.getElementById("topName").textContent =
    name.split(" ")[0];

  document.getElementById("topAvatar").textContent = initials;

  document.getElementById("profileAvatar").textContent = initials;

  document.getElementById("profileName").textContent = name;

}


/* ================= PASSWORD ================= */

function togglePassword(id) {

  const input = document.getElementById(id);

  if (input.type === "password") {
    input.type = "text";
  } else {
    input.type = "password";
  }

}


/* ================= NAVIGATION ================= */

function showPage(page, clickedButton = null) {

  const pages = [
    "home",
    "search",
    "map",
    "saved",
    "appointments",
    "messages",
    "profile"
  ];

  pages.forEach(name => {

    const element = document.getElementById(name + "Page");

    if (element) {
      element.classList.add("hidden");
    }

  });


  const target = document.getElementById(page + "Page");

  if (target) {
    target.classList.remove("hidden");
  }


  document.querySelectorAll(".nav-item").forEach(button => {
    button.classList.remove("active");
  });


  if (clickedButton) {
    clickedButton.classList.add("active");
  }


  if (page === "search") {
    renderProperties(properties, "searchGrid");
  }

  if (page === "saved") {
    renderSaved();
  }

  if (page === "appointments") {
    renderAppointments();
  }


  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });


  closeSidebar();

}


/* ================= SIDEBAR ================= */

function toggleSidebar() {

  document.querySelector(".sidebar").classList.toggle("open");

}


function closeSidebar() {

  document.querySelector(".sidebar").classList.remove("open");

}


/* ================= PROPERTY CARDS ================= */

function renderProperties(list, containerId) {

  const container = document.getElementById(containerId);

  if (!container) return;

  if (list.length === 0) {

    container.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:50px;background:white;border-radius:18px;">
        <div style="font-size:45px;">🏠</div>
        <h3>No properties found</h3>
        <p style="color:#697386;margin-top:8px;">
          Try changing your search or budget.
        </p>
      </div>
    `;

    return;

  }


  container.innerHTML = list.map(property => {

    const isSaved = savedProperties.includes(property.id);

    return `

      <article class="property-card">

        <div class="property-image">

          <img
            src="${property.image}"
            alt="${property.title}"
            loading="lazy"
          >

          ${property.verified
            ? `<span class="verified">✓ VERIFIED</span>`
            : ""
          }

          <button
            class="favorite ${isSaved ? "saved" : ""}"
            onclick="toggleSave(${property.id}, event)"
          >
            ${isSaved ? "♥" : "♡"}
          </button>

        </div>

        <div class="property-content">

          <h3>${property.title}</h3>

          <div class="property-location">
            📍 ${property.location} • ${property.distance}
          </div>

          <div class="property-features">

            <span>🛏 ${property.rooms} Room</span>

            <span>🚿 ${property.bathrooms} Bath</span>

            <span>✓ ${property.type}</span>

          </div>

          <div class="property-bottom">

            <div class="property-price">
              ${formatMoney(property.price)}
              <small>/year</small>
            </div>

            <button
              class="view-btn"
              onclick="openProperty(${property.id})"
            >
              View House
            </button>

          </div>

        </div>

      </article>

    `;

  }).join("");

}


/* ================= SAVE PROPERTY ================= */

function toggleSave(id, event) {

  if (event) {
    event.stopPropagation();
  }

  if (savedProperties.includes(id)) {

    savedProperties =
      savedProperties.filter(item => item !== id);

    showToast("Removed from saved houses");

  } else {

    savedProperties.push(id);

    showToast("House saved ❤️");

  }

  localStorage.setItem(
    "houseLinkSaved",
    JSON.stringify(savedProperties)
  );

  renderProperties(properties, "recommendedGrid");
  renderProperties(properties, "searchGrid");
  renderSaved();

}


function renderSaved() {

  const saved = properties.filter(property =>
    savedProperties.includes(property.id)
  );

  renderProperties(saved, "savedGrid");

}


/* ================= PROPERTY DETAILS ================= */

function openProperty(id) {

  currentProperty = properties.find(
    property => property.id === id
  );

  if (!currentProperty) return;

  const property = currentProperty;

  document.getElementById("propertyDetails").innerHTML = `

    <img
      class="modal-property-image"
      src="${property.image}"
      alt="${property.title}"
    >

    <div class="detail-top">

      <div>

        <span class="verified-badge">
          ✓ Verified Property
        </span>

        <h2>${property.title}</h2>

        <div class="detail-location">
          📍 ${property.location}
        </div>

      </div>

      <div class="detail-price">
        ${formatMoney(property.price)}
        <small>/year</small>
      </div>

    </div>


    <div class="detail-features">

      <div class="detail-feature">
        <strong>🛏 ${property.rooms}</strong>
        <span>Bedrooms</span>
      </div>

      <div class="detail-feature">
        <strong>🚿 ${property.bathrooms}</strong>
        <span>Bathrooms</span>
      </div>

      <div class="detail-feature">
        <strong>📍 ${property.distance}</strong>
        <span>From PPA</span>
      </div>

      <div class="detail-feature">
        <strong>⭐ ${property.rating}</strong>
        <span>Rating</span>
      </div>

    </div>


    <p class="detail-description">
      ${property.description}
    </p>


    <h3 style="margin-top:20px;">Amenities</h3>

    <div class="property-features" style="margin-top:10px;">

      ${property.amenities.map(item =>
        `<span>✓ ${item}</span>`
      ).join("")}

    </div>


    <div class="agent-card">

      <div class="avatar">
        ${property.agentInitials}
      </div>

      <div>

        <strong>${property.agent}</strong>

        <span>
          ✓ Verified Property Agent • ⭐ ${property.rating}
        </span>

      </div>

      <button onclick="startChat('${property.agent}')">
        💬
      </button>

    </div>


    <div class="detail-buttons">

      <button
        class="outline-btn"
        onclick="bookAppointment(${property.id})"
      >
        📅 Inspect
      </button>

      <button
        class="outline-btn"
        onclick="startChat('${property.agent}')"
      >
        💬 Message
      </button>

      <button
        class="primary-btn"
        onclick="openPayment(${property.id})"
      >
        Book Now
      </button>

    </div>

  `;

  document.getElementById("propertyModal")
    .classList.remove("hidden");

}


/* ================= APPOINTMENTS ================= */

function bookAppointment(id) {

  currentProperty = properties.find(
    property => property.id === id
  );

  if (!currentProperty) return;

  closeModal("propertyModal");

  document.getElementById("bookingProperty").innerHTML = `
    <div class="booking-property">
      <strong>${currentProperty.title}</strong><br>
      📍 ${currentProperty.location}<br>
      💰 ${formatMoney(currentProperty.price)}/year
    </div>
  `;

  document.getElementById("bookingName").value =
    currentUser.name || "";

  document.getElementById("bookingPhone").value =
    currentUser.phone || "";

  document.getElementById("bookingModal")
    .classList.remove("hidden");

}


document.getElementById("bookingForm")
  .addEventListener("submit", function(event) {

    event.preventDefault();

    const appointment = {

      id: Date.now(),

      propertyId: currentProperty.id,

      property: currentProperty.title,

      location: currentProperty.location,

      image: currentProperty.image,

      name: document.getElementById("bookingName").value,

      phone: document.getElementById("bookingPhone").value,

      date: document.getElementById("bookingDate").value,

      time: document.getElementById("bookingTime").value,

      type: document.getElementById("appointmentType").value,

      status: "Confirmed"

    };


    appointments.push(appointment);

    localStorage.setItem(
      "houseLinkAppointments",
      JSON.stringify(appointments)
    );


    closeModal("bookingModal");

    showToast("Appointment booked successfully 📅");

    renderAppointments();

  });


function renderAppointments() {

  const container =
    document.getElementById("appointmentsList");

  if (!container) return;


  if (appointments.length === 0) {

    container.innerHTML = `

      <div style="background:white;padding:50px;text-align:center;border-radius:18px;">

        <div style="font-size:45px;">📅</div>

        <h3>No appointments yet</h3>

        <p style="color:#697386;margin-top:8px;">
          Book an inspection from any property.
        </p>

      </div>

    `;

    return;

  }


  container.innerHTML = appointments.map(item => `

    <div class="appointment-card">

      <img
        src="${item.image}"
        alt="${item.property}"
      >

      <div class="appointment-info">

        <h3>${item.property}</h3>

        <p>📍 ${item.location}</p>

        <p>
          📅 ${item.date}
          &nbsp; • &nbsp;
          ⏰ ${item.time}
        </p>

        <p>📋 ${item.type}</p>

      </div>

      <span class="status confirmed">
        ✓ ${item.status}
      </span>

    </div>

  `).join("");

}


/* ================= PAYMENT ================= */

function openPayment(id) {

  currentProperty = properties.find(
    property => property.id === id
  );

  if (!currentProperty) return;

  closeModal("propertyModal");

  const rent = currentProperty.price;

  document.getElementById("paymentProperty").innerHTML = `
    <div class="booking-property">
      <strong>${currentProperty.title}</strong><br>
      📍 ${currentProperty.location}
    </div>
  `;

  document.getElementById("paymentRent").textContent =
    formatMoney(rent);

  document.getElementById("paymentTotal").textContent =
    formatMoney(rent + 5000);

  document.getElementById("paymentModal")
    .classList.remove("hidden");

}


function processPayment() {

  const button =
    document.querySelector("#paymentModal .primary-btn");

  button.disabled = true;

  button.textContent = "Processing...";

  setTimeout(() => {

    button.disabled = false;

    button.textContent = "Pay Securely 🔒";

    closeModal("paymentModal");

    showToast(
      "Payment demo successful! Booking confirmed."
    );

  }, 1800);

}


/* ================= SEARCH ================= */

function filterProperties() {

  const search =
    document.getElementById("searchInput")
      .value
      .toLowerCase()
      .trim();

  const price =
    document.getElementById("priceFilter").value;

  const type =
    document.getElementById("typeFilter").value;


  let filtered = properties.filter(property => {

    const matchesSearch =
      !search ||
      property.title.toLowerCase().includes(search) ||
      property.location.toLowerCase().includes(search) ||
      property.type.toLowerCase().includes(search);


    const matchesPrice =
      price === "all" ||
      property.price <= Number(price);


    const matchesType =
      type === "all" ||
      property.type === type;


    return matchesSearch &&
      matchesPrice &&
      matchesType;

  });


  document.getElementById("resultsTitle").textContent =
    `${filtered.length} Properties Found`;


  renderProperties(filtered, "searchGrid");

}


document.getElementById("searchInput")
  .addEventListener("keyup", function(event) {

    if (event.key === "Enter") {
      filterProperties();
    }

  });


function sortProperties(type) {

  let sorted = [...properties];

  if (type === "low") {

    sorted.sort((a, b) =>
      a.price - b.price
    );

  }

  if (type === "high") {

    sorted.sort((a, b) =>
      b.price - a.price
    );

  }

  renderProperties(sorted, "searchGrid");

}


/* ================= PPA SEARCH ================= */

function findNearPPA() {

  const ppa =
    document.getElementById("ppaInput").value.trim();

  if (!ppa) {

    showToast("Please enter your PPA location");

    return;

  }

  document.getElementById("searchInput").value = ppa;

  showPage("search");

  filterProperties();

  showToast(
    `Showing houses near ${ppa}`
  );

}


/* ================= LOCATION ================= */

function getLocation() {

  if (!navigator.geolocation) {

    showToast(
      "Location is not supported by this browser."
    );

    return;

  }


  showToast("Requesting your location...");


  navigator.geolocation.getCurrentPosition(

    function(position) {

      const lat =
        position.coords.latitude.toFixed(4);

      const lng =
        position.coords.longitude.toFixed(4);

      document.getElementById("currentLocation")
        .textContent =
        `${lat}, ${lng}`;

      showToast(
        "Location detected successfully 📍"
      );

    },

    function(error) {

      console.log(error);

      showToast(
        "Unable to access location. Please allow location permission."
      );

    }

  );

}


/* ================= CHAT ================= */

function startChat(agent) {

  closeModal("propertyModal");

  showPage("messages");

  document.getElementById("chatName")
    .textContent = agent;

  showToast(
    `Chat opened with ${agent}`
  );

}


function selectChat(name) {

  document.getElementById("chatName")
    .textContent = name;

}


function sendMessage(event) {

  event.preventDefault();

  const input =
    document.getElementById("messageInput");

  const message =
    input.value.trim();

  if (!message) return;


  const container =
    document.getElementById("chatMessages");


  const messageElement =
    document.createElement("div");

  messageElement.className =
    "message sent";

  messageElement.innerHTML = `
    ${escapeHTML(message)}
    <small>Just now</small>
  `;


  container.appendChild(messageElement);

  input.value = "";

  container.scrollTop =
    container.scrollHeight;


  setTimeout(() => {

    const reply =
      document.createElement("div");

    reply.className =
      "message received";

    reply.innerHTML = `
      Thanks for your message. I will get back to you shortly.
      <small>Just now</small>
    `;

    container.appendChild(reply);

    container.scrollTop =
      container.scrollHeight;

  }, 1000);

}


/* ================= MODALS ================= */

function closeModal(id) {

  document.getElementById(id)
    .classList.add("hidden");

}


document.querySelectorAll(".modal")
  .forEach(modal => {

    modal.addEventListener("click", function(event) {

      if (event.target === modal) {
        modal.classList.add("hidden");
      }

    });

  });


/* ================= TOAST ================= */

let toastTimer;

function showToast(message) {

  const toast =
    document.getElementById("toast");

  toast.querySelector("p")
    .textContent = message;

  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {

    toast.classList.remove("show");

  }, 3000);

}


/* ================= UTILITIES ================= */

function formatMoney(amount) {

  return new Intl.NumberFormat(
    "en-NG",
    {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0
    }
  ).format(amount);

}


function escapeHTML(text) {

  const div =
    document.createElement("div");

  div.textContent = text;

  return div.innerHTML;

}


/* ================= KEYBOARD ================= */

document.addEventListener("keydown", function(event) {

  if (event.key === "Escape") {

    document.querySelectorAll(".modal")
      .forEach(modal =>
        modal.classList.add("hidden")
      );

  }

});