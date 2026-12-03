/* =========================================================
   ROYAL HOTEL — REALISTIC AUTH & SINGLE-HOTEL APPLICATION
   ========================================================= */

const ROYAL_ROOMS = [
  {
    id: "classic-deluxe",
    name: "Classic Deluxe Room",
    category: "Room",
    size: "340 sq.ft",
    bed: "1 Queen Bed",
    maxGuests: "2 Adults",
    view: "City View",
    rating: 4.5,
    price: 3200,
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Warm contemporary interiors with plush cotton linens, an ergonomic work desk, rain shower, and peaceful views of central Bhopal.",
    amenities: ["Free High-Speed WiFi", "Complimentary Breakfast", "Smart 43\" TV", "Tea & Coffee Maker", "Air Conditioning", "Electronic Safe"]
  },
  {
    id: "heritage-lakeview",
    name: "Heritage Lake View Room",
    category: "Room",
    size: "420 sq.ft",
    bed: "1 King Bed",
    maxGuests: "2 Adults, 1 Child",
    view: "Upper Lake View",
    rating: 4.7,
    price: 4500,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Featuring a private sit-out balcony overlooking the serene lakes, handcrafted teak furniture, and marble bath fittings.",
    amenities: ["Private Balcony", "Lake View", "Free High-Speed WiFi", "Complimentary Breakfast", "Mini Bar", "24/7 Room Service"]
  },
  {
    id: "executive-garden-suite",
    name: "Executive Garden Suite",
    category: "Suite",
    size: "540 sq.ft",
    bed: "1 King Bed + Lounge",
    maxGuests: "3 Adults",
    view: "Pool & Courtyard Garden",
    rating: 4.8,
    price: 6800,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Spacious two-zone luxury suite with a separate living lounge, soaking bathtub, evening turndown service, and direct courtyard views.",
    amenities: ["Separate Living Room", "Luxury Bathtub", "Pool & Garden View", "Complimentary Breakfast", "Evening Refreshments", "Free Airport Drop"]
  },
  {
    id: "poolside-premier",
    name: "Poolside Premier Room",
    category: "Room",
    size: "460 sq.ft",
    bed: "1 King Bed",
    maxGuests: "2 Adults, 1 Child",
    view: "Infinity Pool Deck",
    rating: 4.6,
    price: 5400,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Step straight out onto the sun-lit pool terrace from your private veranda, complete with cozy loungers and bespoke hospitality.",
    amenities: ["Direct Pool Access", "Private Terrace", "Complimentary Breakfast", "Smart TV", "Bathrobes & Slippers", "Free WiFi"]
  },
  {
    id: "family-grand-suite",
    name: "Family Grand Suite",
    category: "Suite",
    size: "720 sq.ft",
    bed: "1 King + 2 Twin Beds",
    maxGuests: "4 Adults, 2 Children",
    view: "Panoramic City & Garden",
    rating: 4.8,
    price: 8900,
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Interconnected two-bedroom sanctuary tailored for families, featuring a cozy dining nook, kids' welcome kit, and twin marble baths.",
    amenities: ["2 Interconnected Bedrooms", "Dining Area", "2 Bathrooms", "Kids Welcome Amenities", "Complimentary Breakfast", "Valet Parking"]
  },
  {
    id: "maharaja-royal-villa",
    name: "Maharaja Royal Villa",
    category: "Villa",
    size: "1,150 sq.ft",
    bed: "1 Royal Canopy King Bed",
    maxGuests: "4 Adults",
    view: "Private Plunge Pool & Garden",
    rating: 4.9,
    price: 13500,
    image: "https://images.unsplash.com/photo-1596436889106-be35e843f974?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Our crown jewel residence featuring a private plunge pool, dedicated 24-hour butler service, private dining courtyard, and complimentary spa ritual.",
    amenities: ["Private Plunge Pool", "24/7 Personal Butler", "Complimentary Spa Session", "Chauffeur Airport Transfer", "Private Courtyard", "All-Day Lounge Access"]
  }
];

/* ================= STORAGE KEYS (CLEAN, PRIVATE PER USER) ================= */
const STORAGE_KEYS = {
  USERS: "royalHotel_users_v3",
  BOOKINGS: "royalHotel_bookings_v3",
  SESSION: "royalHotel_sessionEmail_v3"
};

let activeDetailRoomId = ROYAL_ROOMS[0].id;
let calcDraft = null;
let lastBookedGuestEmail = "";

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

function getBookings() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKINGS)) || [];
  } catch {
    return [];
  }
}

function saveBookings(bookings) {
  localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
}

function getCurrentUser() {
  const email = localStorage.getItem(STORAGE_KEYS.SESSION) || sessionStorage.getItem(STORAGE_KEYS.SESSION);
  if (!email) return null;
  return getUsers().find((u) => u.email.toLowerCase() === email.toLowerCase()) || null;
}

function startSession(email, remember = true) {
  const cleanEmail = email.toLowerCase();
  localStorage.removeItem(STORAGE_KEYS.SESSION);
  sessionStorage.removeItem(STORAGE_KEYS.SESSION);
  if (remember) {
    localStorage.setItem(STORAGE_KEYS.SESSION, cleanEmail);
  } else {
    sessionStorage.setItem(STORAGE_KEYS.SESSION, cleanEmail);
  }
}

function endSession() {
  localStorage.removeItem(STORAGE_KEYS.SESSION);
  sessionStorage.removeItem(STORAGE_KEYS.SESSION);
}

/* ================= FORMAT & MODAL HELPERS ================= */
function formatINR(val) {
  return "₹" + Math.round(Number(val) || 0).toLocaleString("en-IN");
}

function formatReadableDate(iso) {
  if (!iso) return "--";
  return new Date(iso + "T00:00:00").toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

function getTodayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function getNextDayISO(baseISO) {
  const d = baseISO ? new Date(baseISO + "T00:00:00") : new Date();
  d.setDate(d.getDate() + 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function escapeHTML(str) {
  return String(str || "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[ch]));
}

function openModal(id) {
  document.getElementById(id).classList.add("active");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("active");
}

function openAuthModal(mode = "login", prefillEmail = "") {
  const tabsBar = document.getElementById("authTabsBar");
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const forgotForm = document.getElementById("forgotForm");

  // Clear messages
  ["loginError", "registerError", "forgotError", "forgotSuccess"].forEach((id) => {
    document.getElementById(id).textContent = "";
  });

  if (mode === "forgot") {
    tabsBar.classList.add("hidden");
    loginForm.classList.add("hidden");
    registerForm.classList.add("hidden");
    forgotForm.classList.remove("hidden");
  } else {
    tabsBar.classList.remove("hidden");
    forgotForm.classList.add("hidden");
    const isLogin = mode === "login";
    loginForm.classList.toggle("hidden", !isLogin);
    registerForm.classList.toggle("hidden", isLogin);

    document.querySelectorAll(".auth-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.authTab === mode);
    });

    if (prefillEmail) {
      if (isLogin) document.getElementById("loginEmail").value = prefillEmail;
      else document.getElementById("regEmail").value = prefillEmail;
    }
  }

  openModal("authModal");
}

/* ================= INITIALIZE APPLICATION ================= */
document.addEventListener("DOMContentLoaded", () => {
  // Mobile Menu Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  // Modal Closers
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });
  document.querySelectorAll(".modal-overlay").forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) overlay.classList.remove("active");
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-overlay.active").forEach((m) => m.classList.remove("active"));
    }
  });

  setupRoomListing();
  setupCalculator();
  setupBookingForm();
  setupProfileAndHistory();
  setupAuthModal();
  setupContactForm();

  // Sync UI with current auth state (starts logged out until user signs in)
  syncAuthUI();
});

/* ================= CENTRAL AUTH UI SYNCHRONIZATION ================= */
function syncAuthUI() {
  const user = getCurrentUser();
  const navAuth = document.getElementById("navAuthArea");
  const bookingBanner = document.getElementById("bookingAuthBanner");
  const loggedOutView = document.getElementById("profileLoggedOutView");
  const loggedInView = document.getElementById("profileLoggedInView");

  if (user) {
    const firstName = escapeHTML(user.name.split(" ")[0]);

    // 1. Navbar shows user name + Logout
    navAuth.innerHTML = `
      <a href="#profile" class="btn nav-action-btn">👤 ${firstName}</a>
      <button type="button" class="nav-outline-btn" id="navLogoutBtn">Logout</button>
    `;
    document.getElementById("navLogoutBtn").addEventListener("click", handleLogout);

    // 2. Booking banner confirms logged-in checkout
    bookingBanner.innerHTML = `
      <span>Signed in as <strong>${escapeHTML(user.name)}</strong> (${escapeHTML(user.email)}). Reservations are saved directly to your account.</span>
    `;

    // 3. Auto-fill forms for convenience
    document.getElementById("bookGuestName").value = user.name || "";
    document.getElementById("bookGuestEmail").value = user.email || "";
    document.getElementById("bookGuestPhone").value = user.phone || "";
    document.getElementById("calcGuestName").value = user.name || "";
    document.getElementById("contactName").value = user.name || "";
    document.getElementById("contactEmail").value = user.email || "";
    document.getElementById("contactPhone").value = user.phone || "";

    // 4. Unlock Profile & Booking History Section
    loggedOutView.classList.add("hidden");
    loggedInView.classList.remove("hidden");
    renderProfileDetails(user);
    renderBookingHistory(user);
    setProfileEditing(false);
  } else {
    // 1. Navbar shows Login & Register
    navAuth.innerHTML = `
      <button type="button" class="btn nav-action-btn" id="navLoginBtn">Login</button>
      <button type="button" class="nav-outline-btn" id="navRegisterBtn">Register</button>
    `;
    document.getElementById("navLoginBtn").addEventListener("click", () => openAuthModal("login"));
    document.getElementById("navRegisterBtn").addEventListener("click", () => openAuthModal("register"));

    // 2. Booking banner offers optional sign-in
    bookingBanner.innerHTML = `
      <span>Booking as a guest. Sign in for faster checkout and instant access to your booking history.</span>
      <button type="button" class="text-link-btn" id="bannerLoginBtn">Sign In / Register</button>
    `;
    document.getElementById("bannerLoginBtn").addEventListener("click", () => openAuthModal("login"));

    // 3. Lock Profile & Booking History Section — nothing private shown
    loggedInView.classList.add("hidden");
    loggedOutView.classList.remove("hidden");
    setProfileEditing(false);
  }
}

function handleLogout() {
  endSession();
  // Clear personal form values so no private data remains on screen
  [
    "bookGuestName", "bookGuestEmail", "bookGuestPhone",
    "calcGuestName", "contactName", "contactEmail", "contactPhone"
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
  document.getElementById("profileStatusMsg").textContent = "";
  syncAuthUI();
}

/* ================= ROOMS LISTING, SEARCH & DETAIL MODAL ================= */
function setupRoomListing() {
  const searchInput = document.getElementById("roomSearchInput");
  const categoryFilter = document.getElementById("roomCategoryFilter");
  const priceFilter = document.getElementById("roomPriceFilter");
  const sortFilter = document.getElementById("roomSortFilter");
  const container = document.getElementById("roomContainer");
  const countEl = document.getElementById("roomCount");
  const emptyEl = document.getElementById("noRoomsMsg");

  function renderRooms() {
    const q = searchInput.value.toLowerCase().trim();
    const category = categoryFilter.value;
    const maxPrice = Number(priceFilter.value) || Infinity;
    const sortBy = sortFilter.value;

    let filtered = ROYAL_ROOMS.filter((room) => {
      const searchable = `${room.name} ${room.view} ${room.bed} ${room.description} ${room.amenities.join(" ")}`.toLowerCase();
      const matchText = searchable.includes(q);
      const matchCat = !category || room.category === category;
      const matchPrice = room.price <= maxPrice;
      return matchText && matchCat && matchPrice;
    });

    if (sortBy === "priceLow") filtered.sort((a, b) => a.price - b.price);
    if (sortBy === "priceHigh") filtered.sort((a, b) => b.price - a.price);
    if (sortBy === "ratingHigh") filtered.sort((a, b) => b.rating - a.rating);

    countEl.textContent = `Showing ${filtered.length} Room${filtered.length === 1 ? "" : "s"} & Suites at Royal Hotel`;

    if (filtered.length === 0) {
      container.innerHTML = "";
      emptyEl.classList.remove("hidden");
      return;
    }

    emptyEl.classList.add("hidden");
    container.innerHTML = filtered
      .map((room) => `
        <article class="room-card">
          <div class="room-img-wrap">
            <img src="${room.image}" alt="${escapeHTML(room.name)}" />
            <span class="category-pill">${escapeHTML(room.category)}</span>
            <span class="rating-pill">★ ${room.rating} / 5</span>
          </div>
          <div class="room-card-body">
            <h3>${escapeHTML(room.name)}</h3>
            <p class="room-meta">${escapeHTML(room.size)} • ${escapeHTML(room.bed)} • ${escapeHTML(room.view)}</p>
            <p class="room-desc">${escapeHTML(room.description)}</p>
            <div class="room-price-row">
              <span class="price-text">${formatINR(room.price)}</span>
              <small>/ night</small>
            </div>
            <div class="card-btn-group">
              <button type="button" class="btn btn-dark" onclick="showRoomDetail('${room.id}')">View Details</button>
              <button type="button" class="btn" onclick="selectRoomForBooking('${room.id}')">Book Room</button>
            </div>
          </div>
        </article>
      `)
      .join("");
  }

  function resetFilters() {
    searchInput.value = "";
    categoryFilter.value = "";
    priceFilter.value = "";
    sortFilter.value = "default";
    renderRooms();
  }

  document.getElementById("heroSearchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    searchInput.value = document.getElementById("heroSearchInput").value.trim();
    categoryFilter.value = document.getElementById("heroCategorySelect").value;
    priceFilter.value = document.getElementById("heroBudgetSelect").value;
    renderRooms();
    document.getElementById("rooms").scrollIntoView({ behavior: "smooth" });
  });

  [searchInput, categoryFilter, priceFilter, sortFilter].forEach((el) => {
    el.addEventListener("input", renderRooms);
    el.addEventListener("change", renderRooms);
  });

  document.getElementById("resetRoomFilters").addEventListener("click", resetFilters);
  document.getElementById("clearRoomSearchBtn").addEventListener("click", resetFilters);

  document.getElementById("detailBookNowBtn").addEventListener("click", () => {
    closeModal("roomDetailModal");
    selectRoomForBooking(activeDetailRoomId);
  });

  renderRooms();
}

function showRoomDetail(roomId) {
  const room = ROYAL_ROOMS.find((r) => r.id === roomId);
  if (!room) return;
  activeDetailRoomId = room.id;

  document.getElementById("detailMainImg").src = room.image;
  document.getElementById("detailSideImg1").src = room.gallery[0];
  document.getElementById("detailSideImg2").src = room.gallery[1];
  document.getElementById("detailRoomCategory").textContent = `Royal Hotel • ${room.category}`;
  document.getElementById("detailRoomName").textContent = room.name;
  document.getElementById("detailRoomSpecs").textContent = `${room.size} • ${room.bed} • ${room.maxGuests} • ${room.view}`;
  document.getElementById("detailRoomRating").textContent = `★ ${room.rating} / 5`;
  document.getElementById("detailRoomPrice").textContent = `${formatINR(room.price)} / night`;
  document.getElementById("detailRoomDesc").textContent = room.description;

  document.getElementById("detailAmenities").innerHTML = room.amenities
    .map((item) => `<span class="amenity-tag">✓ ${escapeHTML(item)}</span>`)
    .join("");

  openModal("roomDetailModal");
}

function selectRoomForBooking(roomId) {
  document.getElementById("bookRoomType").value = roomId;
  updateBookingRoomUI();
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
}

/* ================= STAY PRICE CALCULATOR ================= */
function setupCalculator() {
  const nameEl = document.getElementById("calcGuestName");
  const roomEl = document.getElementById("calcRoomType");
  const inEl = document.getElementById("calcCheckIn");
  const outEl = document.getElementById("calcCheckOut");
  const guestsEl = document.getElementById("calcGuests");
  const extraEl = document.getElementById("calcExtraBed");
  const mealEl = document.getElementById("calcMealPlan");
  const errEl = document.getElementById("calcError");
  const applyBtn = document.getElementById("applyCalcToBookingBtn");

  roomEl.innerHTML =
    `<option value="">Select a room at Royal Hotel</option>` +
    ROYAL_ROOMS.map((r) => `<option value="${r.id}">${escapeHTML(r.name)} — ${formatINR(r.price)} / night</option>`).join("");

  inEl.min = getTodayISO();
  outEl.min = getNextDayISO(getTodayISO());

  inEl.addEventListener("change", () => {
    if (!inEl.value) return;
    const minOut = getNextDayISO(inEl.value);
    outEl.min = minOut;
    if (outEl.value && outEl.value < minOut) outEl.value = "";
  });

  document.getElementById("calculatePriceBtn").addEventListener("click", () => {
    errEl.textContent = "";
    const name = nameEl.value.trim();
    const roomId = roomEl.value;
    const start = inEl.value;
    const end = outEl.value;
    const guests = Number(guestsEl.value);
    const extraBedRate = Number(extraEl.value);
    const mealRate = Number(mealEl.value);

    if (!name) return (errEl.textContent = "Please enter your name.");
    if (!roomId) return (errEl.textContent = "Please select a Royal Hotel room.");
    if (!start || !end) return (errEl.textContent = "Please select check-in and check-out dates.");
    if (end <= start) return (errEl.textContent = "Check-out date must be after check-in date.");
    if (!Number.isInteger(guests) || guests < 1 || guests > 8) {
      return (errEl.textContent = "Please enter between 1 and 8 guests.");
    }

    const room = ROYAL_ROOMS.find((r) => r.id === roomId);
    const nights = Math.round((new Date(end + "T00:00:00") - new Date(start + "T00:00:00")) / (1000 * 60 * 60 * 24));
    const roomCharges = room.price * nights;
    const addonCharges = (extraBedRate + mealRate) * nights;
    const subtotal = roomCharges + addonCharges;
    const tax = Math.round(subtotal * 0.12);
    const total = subtotal + tax;

    document.getElementById("calcSumName").textContent = name;
    document.getElementById("calcSumRoom").textContent = room.name;
    document.getElementById("calcSumNights").textContent = nights;
    document.getElementById("calcSumGuests").textContent = guests;
    document.getElementById("calcRoomCharges").textContent = formatINR(roomCharges);
    document.getElementById("calcExtraCharges").textContent = formatINR(addonCharges);
    document.getElementById("calcTaxAmount").textContent = formatINR(tax);
    document.getElementById("calcTotalAmount").textContent = formatINR(total);

    calcDraft = { name, roomId, checkIn: start, checkOut: end };
    applyBtn.classList.remove("hidden");
  });

  applyBtn.addEventListener("click", () => {
    if (!calcDraft) return;
    document.getElementById("bookRoomType").value = calcDraft.roomId;
    document.getElementById("bookCheckIn").value = calcDraft.checkIn;
    document.getElementById("bookCheckOut").min = getNextDayISO(calcDraft.checkIn);
    document.getElementById("bookCheckOut").value = calcDraft.checkOut;
    if (!document.getElementById("bookGuestName").value) {
      document.getElementById("bookGuestName").value = calcDraft.name;
    }
    updateBookingRoomUI();
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("resetCalcBtn").addEventListener("click", () => {
    const user = getCurrentUser();
    nameEl.value = user ? user.name : "";
    roomEl.value = "";
    inEl.value = "";
    outEl.value = "";
    guestsEl.value = 2;
    extraEl.value = "0";
    mealEl.value = "0";
    errEl.textContent = "";
    calcDraft = null;
    applyBtn.classList.add("hidden");

    ["calcSumName", "calcSumRoom"].forEach((id) => (document.getElementById(id).textContent = "-"));
    ["calcSumNights", "calcSumGuests"].forEach((id) => (document.getElementById(id).textContent = "0"));
    ["calcRoomCharges", "calcExtraCharges", "calcTaxAmount", "calcTotalAmount"].forEach(
      (id) => (document.getElementById(id).textContent = "₹0")
    );
  });
}

/* ================= BOOKING FORM & LIVE FARE SUMMARY ================= */
function updateBookingRoomUI() {
  const roomId = document.getElementById("bookRoomType").value;
  const room = ROYAL_ROOMS.find((r) => r.id === roomId) || ROYAL_ROOMS[2];

  document.getElementById("bookingRoomTitle").textContent = room.name;
  document.getElementById("bookingRoomMeta").textContent = `Royal Hotel, Bhopal • ${room.size} • ${room.view}`;
  document.getElementById("bookingSummaryImg").src = room.image;

  const checkIn = document.getElementById("bookCheckIn").value;
  const checkOut = document.getElementById("bookCheckOut").value;
  const roomsCount = Number(document.getElementById("bookRoomCount").value);
  const adults = document.getElementById("bookAdults").value;
  const children = document.getElementById("bookChildren").value;

  const inDate = new Date(checkIn + "T00:00:00");
  const outDate = new Date(checkOut + "T00:00:00");
  const nights = Math.max(1, Math.round((outDate - inDate) / (1000 * 60 * 60 * 24)));

  const baseTotal = room.price * nights * roomsCount;
  const tax = Math.round(baseTotal * 0.12);
  const grandTotal = baseTotal + tax;

  document.getElementById("bookingSummaryRoom").textContent = `${room.name} (${room.bed})`;
  document.getElementById("sumCheckIn").textContent = formatReadableDate(checkIn);
  document.getElementById("sumCheckOut").textContent = formatReadableDate(checkOut);
  document.getElementById("sumRate").textContent = formatINR(room.price);
  document.getElementById("sumNights").textContent = nights;
  document.getElementById("sumBaseTotal").textContent = formatINR(baseTotal);
  document.getElementById("sumRoomsCount").textContent = `${roomsCount} ${roomsCount > 1 ? "Rooms" : "Room"}`;
  document.getElementById("sumGuestsCount").textContent = `${adults} Adults, ${children} Children`;
  document.getElementById("sumTax").textContent = formatINR(tax);
  document.getElementById("sumGrandTotal").textContent = formatINR(grandTotal);

  return { room, nights, roomsCount, adults, children, grandTotal };
}

function setupBookingForm() {
  const roomSelect = document.getElementById("bookRoomType");
  roomSelect.innerHTML = ROYAL_ROOMS.map(
    (r) => `<option value="${r.id}">${escapeHTML(r.name)} (${formatINR(r.price)} / night)</option>`
  ).join("");
  roomSelect.value = "executive-garden-suite";

  const checkInEl = document.getElementById("bookCheckIn");
  const checkOutEl = document.getElementById("bookCheckOut");

  const today = getTodayISO();
  const tomorrow = getNextDayISO(today);
  checkInEl.min = today;
  checkInEl.value = today;
  checkOutEl.min = tomorrow;
  checkOutEl.value = tomorrow;

  checkInEl.addEventListener("change", () => {
    const next = getNextDayISO(checkInEl.value);
    checkOutEl.min = next;
    if (checkOutEl.value <= checkInEl.value) checkOutEl.value = next;
    updateBookingRoomUI();
  });

  ["bookCheckOut", "bookRoomType", "bookRoomCount", "bookAdults", "bookChildren"].forEach((id) => {
    document.getElementById(id).addEventListener("change", updateBookingRoomUI);
  });

  updateBookingRoomUI();

  document.getElementById("hotelBookingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    ["bookCheckInError", "bookCheckOutError", "bookNameError", "bookEmailError", "bookPhoneError"].forEach(
      (id) => (document.getElementById(id).textContent = "")
    );

    const guestName = document.getElementById("bookGuestName").value.trim();
    const guestEmail = document.getElementById("bookGuestEmail").value.trim().toLowerCase();
    const guestPhone = document.getElementById("bookGuestPhone").value.trim();

    let valid = true;
    if (guestName.length < 2) {
      document.getElementById("bookNameError").textContent = "Please enter a valid full name.";
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail)) {
      document.getElementById("bookEmailError").textContent = "Please enter a valid email address.";
      valid = false;
    }
    if (!/^[6-9]\d{9}$/.test(guestPhone)) {
      document.getElementById("bookPhoneError").textContent = "Enter a valid 10-digit Indian mobile number.";
      valid = false;
    }
    if (checkOutEl.value <= checkInEl.value) {
      document.getElementById("bookCheckOutError").textContent = "Check-out must be after check-in.";
      valid = false;
    }
    if (!valid) return;

    const summary = updateBookingRoomUI();
    const bookingId = "RH-" + Math.floor(100000 + Math.random() * 900000);
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    const loggedUser = getCurrentUser();

    // Link booking to logged-in user email if signed in, otherwise guest email
    const ownerEmail = loggedUser ? loggedUser.email.toLowerCase() : guestEmail;
    lastBookedGuestEmail = ownerEmail;

    const newBooking = {
      bookingId,
      userEmail: ownerEmail,
      roomName: summary.room.name,
      checkIn: checkInEl.value,
      checkOut: checkOutEl.value,
      nights: summary.nights,
      rooms: summary.roomsCount,
      guests: `${summary.adults} Adults, ${summary.children} Children`,
      guestName,
      guestEmail,
      guestPhone,
      paymentMethod,
      totalAmount: summary.grandTotal,
      status: "Confirmed"
    };

    const all = getBookings();
    all.unshift(newBooking);
    saveBookings(all);

    if (loggedUser) {
      renderBookingHistory(loggedUser);
    }

    document.getElementById("confirmGuestName").textContent = guestName;
    document.getElementById("confirmBookingId").textContent = bookingId;
    document.getElementById("confirmRoomName").textContent = `${newBooking.roomName} (${newBooking.rooms} Room${newBooking.rooms > 1 ? "s" : ""})`;
    document.getElementById("confirmDates").textContent = `${formatReadableDate(newBooking.checkIn)} to ${formatReadableDate(newBooking.checkOut)}`;
    document.getElementById("confirmTotal").textContent = formatINR(newBooking.totalAmount);

    const actionBtn = document.getElementById("confirmActionBtn");
    const guestHint = document.getElementById("confirmGuestHint");
    if (loggedUser) {
      actionBtn.textContent = "View My Bookings";
      guestHint.classList.add("hidden");
    } else {
      actionBtn.textContent = "Sign In / Register to Track";
      guestHint.classList.remove("hidden");
    }

    openModal("confirmationModal");
  });

  document.getElementById("confirmActionBtn").addEventListener("click", () => {
    closeModal("confirmationModal");
    if (getCurrentUser()) {
      document.getElementById("profile").scrollIntoView({ behavior: "smooth" });
    } else {
      const existing = getUsers().some((u) => u.email.toLowerCase() === lastBookedGuestEmail);
      openAuthModal(existing ? "login" : "register", lastBookedGuestEmail);
    }
  });
}

/* ================= PRIVATE PROFILE & BOOKING HISTORY ================= */
const PROFILE_FIELD_IDS = ["profName", "profPhone", "profDob", "profGender", "profCity", "profAddress"];

function renderProfileDetails(user) {
  document.getElementById("welcomeUserName").textContent = user.name.split(" ")[0];
  document.getElementById("profileDisplayName").textContent = user.name;
  document.getElementById("profileDisplayEmail").textContent = user.email;
  document.getElementById("avatarInitial").textContent = user.name.charAt(0).toUpperCase();

  document.getElementById("profName").value = user.name || "";
  document.getElementById("profEmail").value = user.email || "";
  document.getElementById("profPhone").value = user.phone || "";
  document.getElementById("profDob").value = user.dob || "";
  document.getElementById("profGender").value = user.gender || "Prefer not to say";
  document.getElementById("profCity").value = user.city || "";
  document.getElementById("profAddress").value = user.address || "";
}

function setProfileEditing(enabled) {
  PROFILE_FIELD_IDS.forEach((id) => (document.getElementById(id).disabled = !enabled));
  document.getElementById("profileFormActions").classList.toggle("hidden", !enabled);
  document.getElementById("editProfileBtn").classList.toggle("hidden", enabled);
}

function renderBookingHistory(user) {
  const currentUser = user || getCurrentUser();
  if (!currentUser) return;

  const userBookings = getBookings().filter(
    (b) => (b.userEmail || "").toLowerCase() === currentUser.email.toLowerCase()
  );

  document.getElementById("statTotal").textContent = userBookings.length;
  document.getElementById("statConfirmed").textContent = userBookings.filter((b) => b.status === "Confirmed").length;
  document.getElementById("statCancelled").textContent = userBookings.filter((b) => b.status === "Cancelled").length;

  const query = document.getElementById("historySearchInput").value.toLowerCase().trim();
  const status = document.getElementById("historyStatusFilter").value;

  const filtered = userBookings.filter((b) => {
    const matchText =
      b.roomName.toLowerCase().includes(query) ||
      b.bookingId.toLowerCase().includes(query);
    const matchStatus = status === "All" || b.status === status;
    return matchText && matchStatus;
  });

  const listEl = document.getElementById("bookingHistoryList");
  if (userBookings.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1; box-shadow: none; background: var(--light-bg);">
        <h3>No Reservations Yet</h3>
        <p>You haven't booked a stay at Royal Hotel yet. Explore our rooms to make your first reservation.</p>
        <a href="#rooms" class="btn">Explore Rooms &amp; Suites</a>
      </div>
    `;
    return;
  }

  if (filtered.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1; box-shadow: none; background: var(--light-bg);">
        <h3>No Matching Reservations</h3>
        <p>Try a different Booking ID, room name, or status filter.</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = filtered
    .map((b) => `
      <div class="history-card">
        <div>
          <div class="history-card-top">
            <h3>${escapeHTML(b.roomName)}</h3>
            <span class="status-pill ${b.status.toLowerCase()}">${escapeHTML(b.status)}</span>
          </div>
          <p><strong>Hotel:</strong> Royal Hotel, Bhopal</p>
          <p><strong>Booking ID:</strong> ${escapeHTML(b.bookingId)}</p>
          <p><strong>Stay:</strong> ${formatReadableDate(b.checkIn)} to ${formatReadableDate(b.checkOut)} (${b.nights} Night${b.nights > 1 ? "s" : ""})</p>
          <p><strong>Rooms &amp; Guests:</strong> ${b.rooms} Room${b.rooms > 1 ? "s" : ""} • ${escapeHTML(String(b.guests))}</p>
          <p><strong>Payment:</strong> ${escapeHTML(b.paymentMethod || "Pay at Hotel")}</p>
        </div>
        <div class="history-card-bottom">
          <span class="price-text">${formatINR(b.totalAmount)}</span>
          ${
            b.status !== "Cancelled"
              ? `<button type="button" class="btn btn-dark" style="padding:8px 14px;font-size:14px;" onclick="cancelBookingById('${escapeHTML(b.bookingId)}')">Cancel Booking</button>`
              : ""
          }
        </div>
      </div>
    `)
    .join("");
}

function cancelBookingById(bookingId) {
  const user = getCurrentUser();
  if (!user) return;
  if (!confirm("Are you sure you want to cancel this reservation at Royal Hotel?")) return;

  const all = getBookings();
  const item = all.find(
    (b) => b.bookingId === bookingId && (b.userEmail || "").toLowerCase() === user.email.toLowerCase()
  );
  if (item) {
    item.status = "Cancelled";
    saveBookings(all);
    renderBookingHistory(user);
  }
}

function setupProfileAndHistory() {
  document.getElementById("gateLoginBtn").addEventListener("click", () => openAuthModal("login"));
  document.getElementById("gateRegisterBtn").addEventListener("click", () => openAuthModal("register"));
  document.getElementById("profileLogoutBtn").addEventListener("click", handleLogout);

  document.getElementById("editProfileBtn").addEventListener("click", () => {
    document.getElementById("profileStatusMsg").textContent = "";
    setProfileEditing(true);
  });

  document.getElementById("cancelProfileEditBtn").addEventListener("click", () => {
    const user = getCurrentUser();
    if (user) renderProfileDetails(user);
    setProfileEditing(false);
  });

  document.getElementById("profileForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const user = getCurrentUser();
    if (!user) return;

    const phone = document.getElementById("profPhone").value.trim();
    if (!/^[6-9]\d{9}$/.test(phone)) {
      alert("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    const updatedUser = {
      ...user,
      name: document.getElementById("profName").value.trim(),
      phone,
      dob: document.getElementById("profDob").value,
      gender: document.getElementById("profGender").value,
      city: document.getElementById("profCity").value.trim(),
      address: document.getElementById("profAddress").value.trim()
    };

    const updatedList = getUsers().map((u) =>
      u.email.toLowerCase() === updatedUser.email.toLowerCase() ? updatedUser : u
    );
    saveUsers(updatedList);
    syncAuthUI();
    document.getElementById("profileStatusMsg").textContent = "Your profile has been updated.";
  });

  document.getElementById("historySearchInput").addEventListener("input", () => renderBookingHistory());
  document.getElementById("historyStatusFilter").addEventListener("change", () => renderBookingHistory());
}

/* ================= LOGIN, REGISTER & PASSWORD RESET ================= */
function setupAuthModal() {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const forgotForm = document.getElementById("forgotForm");

  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => openAuthModal(tab.dataset.authTab));
  });

  document.getElementById("openForgotBtn").addEventListener("click", () => openAuthModal("forgot"));
  document.getElementById("backToLoginBtn").addEventListener("click", () => openAuthModal("login"));

  document.querySelectorAll("[data-toggle-pass]").forEach((icon) => {
    icon.addEventListener("click", () => {
      const input = document.getElementById(icon.dataset.togglePass);
      if (input.type === "password") {
        input.type = "text";
        icon.textContent = "🙈";
      } else {
        input.type = "password";
        icon.textContent = "👁";
      }
    });
  });

  // Login Submit
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const remember = document.getElementById("rememberMe").checked;
    const errEl = document.getElementById("loginError");
    errEl.textContent = "";

    const matched = getUsers().find((u) => u.email.toLowerCase() === email && u.password === password);
    if (!matched) {
      errEl.textContent = "Incorrect email or password. Please try again or create an account.";
      return;
    }

    startSession(matched.email, remember);
    loginForm.reset();
    closeModal("authModal");
    syncAuthUI();
    document.getElementById("profile").scrollIntoView({ behavior: "smooth" });
  });

  // Register Submit
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const phone = document.getElementById("regPhone").value.trim();
    const password = document.getElementById("regPassword").value;
    const confirmPassword = document.getElementById("regConfirmPassword").value;
    const errEl = document.getElementById("registerError");
    errEl.textContent = "";

    if (name.length < 2) {
      errEl.textContent = "Please enter your full name.";
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
      errEl.textContent = "Please enter a valid 10-digit Indian mobile number.";
      return;
    }
    if (password.length < 8) {
      errEl.textContent = "Password must be at least 8 characters long.";
      return;
    }
    if (password !== confirmPassword) {
      errEl.textContent = "Passwords do not match.";
      return;
    }

    const users = getUsers();
    if (users.some((u) => u.email.toLowerCase() === email)) {
      errEl.textContent = "An account with this email already exists. Please sign in instead.";
      return;
    }

    const newUser = {
      name,
      email,
      phone,
      password,
      dob: "",
      gender: "Prefer not to say",
      city: "",
      address: ""
    };

    users.push(newUser);
    saveUsers(users);
    startSession(newUser.email, true);
    registerForm.reset();
    closeModal("authModal");
    syncAuthUI();
    document.getElementById("profile").scrollIntoView({ behavior: "smooth" });
  });

  // Forgot Password Submit
  forgotForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("forgotEmail").value.trim().toLowerCase();
    const phone = document.getElementById("forgotPhone").value.trim();
    const newPass = document.getElementById("forgotNewPass").value;
    const errEl = document.getElementById("forgotError");
    const okEl = document.getElementById("forgotSuccess");
    errEl.textContent = "";
    okEl.textContent = "";

    if (newPass.length < 8) {
      errEl.textContent = "New password must be at least 8 characters long.";
      return;
    }

    const users = getUsers();
    const idx = users.findIndex((u) => u.email.toLowerCase() === email && u.phone === phone);
    if (idx === -1) {
      errEl.textContent = "No account matched that email and mobile number combination.";
      return;
    }

    users[idx].password = newPass;
    saveUsers(users);
    forgotForm.reset();
    okEl.textContent = "Password updated! You can now sign in with your new password.";
  });
}

/* ================= CONTACT FORM (WHATSAPP) ================= */
function setupContactForm() {
  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const phone = document.getElementById("contactPhone").value.trim();
    const subject = document.getElementById("contactSubject").value;
    const message = document.getElementById("contactMessage").value.trim();

    if (!name || !email || !phone || !subject || !message) {
      alert("Please fill in all required fields.");
      return;
    }

    const hotelNumber = "917001519561";
    const text =
      `ROYAL HOTEL ENQUIRY\n\n` +
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Phone: ${phone}\n` +
      `Subject: ${subject}\n` +
      `Message: ${message}`;

    const url = `https://wa.me/${hotelNumber}?text=${encodeURIComponent(text)}`;
    document.getElementById("contactStatusMsg").textContent = "Opening WhatsApp with your enquiry...";
    window.open(url, "_blank");
    e.target.reset();
  });
}