// ================= API URL =================
const API_URL = "http://localhost:5000";

// ================= LOGIN CHECK =================
const currentUser = localStorage.getItem("loggedInUser");

if (!currentUser && !window.location.href.includes("auth.html")) {
    window.location.href = "auth.html";
} else if (currentUser && window.location.href.includes("auth.html")) {
    window.location.href = "index.html";
}

// ================= LOGIN =================
async function loginUser() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    try {
        const res = await fetch(`${API_URL}/api/auth/login`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({ username, password })
        });

        const data = await res.json();

        if (data.success) {
            localStorage.setItem("loggedInUser", username);
            alert("Login Successful ✅");
            window.location.href = "index.html";
        } else {
            alert("Invalid credentials ❌");
        }
    } catch (error) {
        alert("Error connecting to server. Please try again.");
        console.error(error);
    }
}

// ================= SIGNUP =================
async function signupUser() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!username || !password || !confirmPassword) {
        alert("Please fill all fields");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }

    try {
        const res = await fetch(`${API_URL}/api/auth/signup`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({ username, password })
        });

        const data = await res.json();

        alert("Signup Successful ✅");
        toggleForm(); // Switch to login form
    } catch (error) {
        alert("Error connecting to server. Please try again.");
        console.error(error);
    }
}

// ================= AUTH TOGGLE =================


function toggleForm() {
    isLogin = !isLogin;

    const title = document.getElementById("formTitle");
    const btn = document.getElementById("mainBtn");
    const toggleText = document.getElementById("toggleText");
    const confirmPass = document.getElementById("confirmPassword");

    if (isLogin) {
        title.innerText = "Login";
        btn.innerText = "Login";
        confirmPass.style.display = "none";
        toggleText.innerHTML = `Don't have an account? <a href="#" onclick="toggleForm()">Create Account</a>`;
    } else {
        title.innerText = "Create Account";
        btn.innerText = "Sign Up";
        confirmPass.style.display = "block";
        toggleText.innerHTML = `Already have an account? <a href="#" onclick="toggleForm()">Login</a>`;
    }
}

let isLogin = true;

function handleAuth() {
    if (isLogin) {
        loginUser();
    } else {
        signupUser();
    }
}

// ================= BOOKING =================
async function submitform(e) {
    e.preventDefault();

    const username = localStorage.getItem("loggedInUser");
    const place = document.getElementById("place").value;
    const date = document.getElementById("date").value;
    const persons = parseInt(document.getElementById("persons").value, 10) || 1;
    const hotel = document.getElementById("Hotel")?.checked ? document.getElementById("hotelSelect").value : "";
    const guide = document.getElementById("Guide")?.checked ? document.getElementById("guideSelect").value : "";
    const taxi = document.getElementById("Taxi")?.checked ? document.getElementById("taxiSelect").value : "";

    await fetch(`${API_URL}/api/bookings`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ username, place, date, persons, hotel, guide, taxi })
    });

    alert("🎉 Booking saved!");
}

// ================= DISPLAY BOOKINGS =================
async function displayBookings() {
    const username = localStorage.getItem("loggedInUser");
    const bookingList = document.getElementById("bookingList");

    if (!bookingList) return;

    const res = await fetch(`${API_URL}/api/bookings/${username}`);
    const bookings = await res.json();

    if (bookings.length === 0) {
        bookingList.innerHTML = "<p>No bookings found ❌</p>";
        return;
    }

    bookingList.innerHTML = "";

    bookings.forEach((b, index) => {
        const div = document.createElement("div");
        div.classList.add("booking-card");

        div.innerHTML = `
            <h3>Booking ${index + 1}</h3>
            <p><b>Place:</b> ${b.place}</p>
            <p><b>Date:</b> ${b.date}</p>
            <p><b>Persons:</b> ${b.persons || 1}</p>
            ${b.hotel ? `<p><b>Hotel:</b> ${b.hotel}</p>` : ""}
            ${b.guide ? `<p><b>Guide:</b> ${b.guide}</p>` : ""}
            ${b.taxi ? `<p><b>Taxi:</b> ${b.taxi}</p>` : ""}
        `;

        bookingList.appendChild(div);
    });
}

// ================= LOGOUT =================
function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "auth.html";
}

// ================= SEARCH + SUGGEST =================
const searchInput = document.getElementById("searchInput");
const suggestionBox = document.getElementById("suggestions");

const places = [
    "Somnath Temple",
    "Girnar Hills",
    "Gir National Park",
    "Ahmedabad Heritage Walk",
    "Dwarkadhish Temple",
    "Rani Ki Vav",
    "Champaner-Pavagadh Archaeological Park",
    "Dholavira",
    "Laxmi Vilas Palace",
    "Adalaj Stepwell"
];

if (searchInput) {
    searchInput.addEventListener("input", () => {
        const value = searchInput.value.toLowerCase();
        suggestionBox.innerHTML = "";

        if (value === "") return;

        const filtered = places.filter(p =>
            p.toLowerCase().includes(value)
        );

        filtered.forEach(place => {
            const div = document.createElement("div");
            div.classList.add("suggestion-item");
            div.innerText = place;

            div.onclick = () => {
                searchInput.value = place;
                suggestionBox.innerHTML = "";
                filterPlaces(place);
            };

            suggestionBox.appendChild(div);
        });
    });
}

// ================= FILTER =================
function filterPlaces(value) {
    const cards = document.querySelectorAll(".place-card");

    cards.forEach(card => {
        const title = card.querySelector("h3").innerText.toLowerCase();

        if (title.includes(value.toLowerCase())) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// ================= SLIDER =================
// Slider functionality removed as requested

// ================= ANIMATION =================
const elements = document.querySelectorAll(".place-card, .about");

function slideIn() {
    elements.forEach(el => {
        const pos = el.getBoundingClientRect().top;

        if (pos < window.innerHeight - 100) {
            el.style.opacity = "1";
            el.style.transform = "translateX(0)";
        }
    });
}

window.addEventListener("scroll", slideIn);

// ================= MESSAGE =================
function showMsg(msg) {
    const m = document.getElementById("msg");
    if (m) m.innerText = msg;
}

// ================= HOTEL SUGGESTION =================
const hotelCheckbox = document.getElementById("Hotel");
const guideCheckbox = document.getElementById("Guide");
const taxiCheckbox = document.getElementById("Taxi");
const placeSelect = document.getElementById("place");
const serviceSuggestions = document.getElementById("serviceSuggestions");
const hotelSuggestion = document.getElementById("hotelSuggestion");
const guideSuggestion = document.getElementById("guideSuggestion");
const taxiSuggestion = document.getElementById("taxiSuggestion");
const hotelOptions = document.getElementById("hotelOptions");
const guideOptions = document.getElementById("guideOptions");
const taxiOptions = document.getElementById("taxiOptions");

const hotelNames = {
    "somnath temple": "Somnath Premier Hotel",
    "girnar hills": "Girnar Valley Retreat",
    "gir national park": "Gir Safari Lodge",
    "ahmedabad heritage walk": "Heritage Walk Inn",
    "dwarkadhish temple": "Dwarkadhish Residency",
    "rani ki vav": "Stepwell Heritage Hotel",
    "champaner-pavagadh archaeological park": "Champaner Palace Hotel",
    "dholavira": "Dholavira Desert Camp",
    "laxmi vilas palace": "Laxmi Vilas Heritage Hotel",
    "adalaj stepwell": "Adalaj Stepwell Resort"
};

const guideNames = {
    "somnath temple": "Somnath Heritage Guide",
    "girnar hills": "Girnar Hills Trek Guide",
    "gir national park": "Wildlife Safari Guide",
    "ahmedabad heritage walk": "Old City Walking Guide",
    "dwarkadhish temple": "Temple History Guide",
    "rani ki vav": "Stepwell Architecture Guide",
    "champaner-pavagadh archaeological park": "Archaeological Park Guide",
    "dholavira": "Desert Heritage Guide",
    "laxmi vilas palace": "Palace History Guide",
    "adalaj stepwell": "Stepwell Culture Guide"
};

const taxiNames = {
    "somnath temple": "Somnath Local Taxi Service",
    "girnar hills": "Girnar Hills Shuttle",
    "gir national park": "Safari Taxi Service",
    "ahmedabad heritage walk": "City Heritage Taxi",
    "dwarkadhish temple": "Temple Area Taxi",
    "rani ki vav": "Stepwell Shuttle Service",
    "champaner-pavagadh archaeological park": "Champaner Local Taxi",
    "dholavira": "Desert Camp Taxi",
    "laxmi vilas palace": "Palace Entry Taxi",
    "adalaj stepwell": "Adalaj Local Taxi"
};

function updateServiceSuggestions() {
    if (!serviceSuggestions || !placeSelect) return;

    const place = placeSelect.value.toLowerCase();
    const suggestedHotel = hotelNames[place] || "Heritage View Hotel";
    const suggestedGuide = guideNames[place] || "Local Expert Guide";
    const suggestedTaxi = taxiNames[place] || "City Taxi Service";

    if (hotelSuggestion) {
        hotelSuggestion.innerHTML = `Nearest Hotel: <span class="suggestion-highlight">${suggestedHotel}</span>`;
    }
    if (guideSuggestion) {
        guideSuggestion.innerHTML = `Nearest Guide: <span class="suggestion-highlight">${suggestedGuide}</span>`;
    }
    if (taxiSuggestion) {
        taxiSuggestion.innerHTML = `Nearest Taxi: <span class="suggestion-highlight">${suggestedTaxi}</span>`;
    }

    serviceSuggestions.style.display = (hotelCheckbox?.checked || guideCheckbox?.checked || taxiCheckbox?.checked) ? "block" : "none";
}

function updateBookingOptions() {
    if (hotelOptions) hotelOptions.style.display = hotelCheckbox && hotelCheckbox.checked ? "block" : "none";
    if (guideOptions) guideOptions.style.display = guideCheckbox && guideCheckbox.checked ? "block" : "none";
    if (taxiOptions) taxiOptions.style.display = taxiCheckbox && taxiCheckbox.checked ? "block" : "none";
    updateServiceSuggestions();
}

if (hotelCheckbox) {
    hotelCheckbox.addEventListener("change", updateBookingOptions);
}

if (guideCheckbox) {
    guideCheckbox.addEventListener("change", updateBookingOptions);
}

if (taxiCheckbox) {
    taxiCheckbox.addEventListener("change", updateBookingOptions);
}

if (placeSelect) {
    placeSelect.addEventListener("change", updateServiceSuggestions);
}

updateBookingOptions();
