document.addEventListener("DOMContentLoaded", () => {
  // DOM Elements
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const bookingForm = document.getElementById("hotelBookingForm");

  const checkInInput = document.getElementById("checkIn");
  const checkOutInput = document.getElementById("checkOut");
  const roomTypeSelect = document.getElementById("roomType");
  const roomCountSelect = document.getElementById("roomCount");
  const adultsSelect = document.getElementById("adults");
  const childrenSelect = document.getElementById("children");

  const guestNameInput = document.getElementById("guestName");
  const guestEmailInput = document.getElementById("guestEmail");
  const guestPhoneInput = document.getElementById("guestPhone");

  // Summary Elements
  const summaryRoomLabel = document.getElementById("summaryRoomLabel");
  const summaryCheckIn = document.getElementById("summaryCheckIn");
  const summaryCheckOut = document.getElementById("summaryCheckOut");
  const ratePerNightEl = document.getElementById("ratePerNight");
  const totalNightsEl = document.getElementById("totalNights");
  const baseRoomTotalEl = document.getElementById("baseRoomTotal");
  const summaryRoomsCountEl = document.getElementById("summaryRoomsCount");
  const summaryGuestsCountEl = document.getElementById("summaryGuestsCount");
  const taxAmountEl = document.getElementById("taxAmount");
  const grandTotalEl = document.getElementById("grandTotal");

  // Modal Elements
  const confirmationModal = document.getElementById("confirmationModal");
  const closeModalBtn = document.getElementById("closeModalBtn");

  // Mobile Menu Toggle
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  // ---------------------------------------------------------
  // 1. TEAM INTEGRATION: Load Hotel Data (from Vaishnavi's Page)
  // ---------------------------------------------------------
  const selectedHotel = JSON.parse(localStorage.getItem("selectedHotel"));
  if (selectedHotel) {
    if (selectedHotel.name) {
      document.getElementById("displayHotelName").textContent = selectedHotel.name;
      document.getElementById("modalHotelName").textContent = selectedHotel.name;
    }
    if (selectedHotel.location) {
      document.getElementById("displayHotelLocation").textContent = selectedHotel.location;
    }
    if (selectedHotel.image) {
      document.getElementById("summaryHotelImg").src = selectedHotel.image;
    }
  }

  // ---------------------------------------------------------
  // 2. TEAM INTEGRATION: Auto-fill Logged-In User (from Ankita's Page)
  // ---------------------------------------------------------
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (loggedInUser) {
    if (loggedInUser.name) guestNameInput.value = loggedInUser.name;
    if (loggedInUser.email) guestEmailInput.value = loggedInUser.email;
    if (loggedInUser.phone) guestPhoneInput.value = loggedInUser.phone;
  }

  // ---------------------------------------------------------
  // 3. Date Initialization (Prevent Past Dates)
  // ---------------------------------------------------------
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const formatDateISO = (dateObj) => dateObj.toISOString().split("T")[0];

  checkInInput.min = formatDateISO(today);
  checkInInput.value = formatDateISO(today);

  checkOutInput.min = formatDateISO(tomorrow);
  checkOutInput.value = formatDateISO(tomorrow);

  checkInInput.addEventListener("change", () => {
    const selectedIn = new Date(checkInInput.value);
    const nextDay = new Date(selectedIn);
    nextDay.setDate(nextDay.getDate() + 1);
    checkOutInput.min = formatDateISO(nextDay);

    if (new Date(checkOutInput.value) <= selectedIn) {
      checkOutInput.value = formatDateISO(nextDay);
    }
    updatePriceSummary();
  });

  // ---------------------------------------------------------
  // 4. TEAM INTEGRATION: Live Price Calculator (Asmit's Logic)
  // ---------------------------------------------------------
  function formatCurrency(amount) {
    return "₹" + amount.toLocaleString("en-IN");
  }

  function formatDisplayDate(dateStr) {
    if (!dateStr) return "--";
    const options = { day: "2-digit", month: "short", year: "numeric" };
    return new Date(dateStr).toLocaleDateString("en-IN", options);
  }

  function updatePriceSummary() {
    const selectedOption = roomTypeSelect.options[roomTypeSelect.selectedIndex];
    const roomRate = parseInt(selectedOption.getAttribute("data-price"), 10);
    const roomLabel = selectedOption.text.split("(")[0].trim();

    const roomsCount = parseInt(roomCountSelect.value, 10);
    const adults = adultsSelect.value;
    const children = childrenSelect.value;

    const inDate = new Date(checkInInput.value);
    const outDate = new Date(checkOutInput.value);
    const diffTime = outDate - inDate;
    const nights = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

    const baseTotal = roomRate * nights * roomsCount;
    const tax = Math.round(baseTotal * 0.12); // 12% GST
    const grandTotal = baseTotal + tax;

    // Update Summary UI
    summaryRoomLabel.textContent = roomLabel;
    summaryCheckIn.textContent = formatDisplayDate(checkInInput.value);
    summaryCheckOut.textContent = formatDisplayDate(checkOutInput.value);
    ratePerNightEl.textContent = formatCurrency(roomRate);
    totalNightsEl.textContent = nights;
    baseRoomTotalEl.textContent = formatCurrency(baseTotal);
    summaryRoomsCountEl.textContent = `${roomsCount} ${roomsCount > 1 ? "Rooms" : "Room"}`;
    summaryGuestsCountEl.textContent = `${adults} Adults, ${children} Children`;
    taxAmountEl.textContent = formatCurrency(tax);
    grandTotalEl.textContent = formatCurrency(grandTotal);

    return { roomLabel, nights, roomsCount, adults, children, grandTotal };
  }

  // Trigger calculation on input change
  [checkOutInput, roomTypeSelect, roomCountSelect, adultsSelect, childrenSelect].forEach((el) => {
    el.addEventListener("change", updatePriceSummary);
  });

  // Initial calculation on load
  updatePriceSummary();

  // ---------------------------------------------------------
  // 5. Form Validation & Save to Rakshita's Booking History
  // ---------------------------------------------------------
  function validateForm() {
    let isValid = true;

    // Reset errors
    document.querySelectorAll(".error-msg").forEach((el) => (el.textContent = ""));

    if (guestNameInput.value.trim().length < 3) {
      document.getElementById("nameError").textContent = "Please enter a valid full name.";
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(guestEmailInput.value.trim())) {
      document.getElementById("emailError").textContent = "Please enter a valid email address.";
      isValid = false;
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(guestPhoneInput.value.trim())) {
      document.getElementById("phoneError").textContent = "Enter a valid 10-digit Indian mobile number.";
      isValid = false;
    }

    if (new Date(checkOutInput.value) <= new Date(checkInInput.value)) {
      document.getElementById("checkOutError").textContent = "Check-out must be after check-in date.";
      isValid = false;
    }

    return isValid;
  }

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const summary = updatePriceSummary();
    const bookingId = "BK-" + Math.floor(100000 + Math.random() * 900000);
    const hotelName = document.getElementById("displayHotelName").textContent;
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;

    const newBooking = {
      bookingId,
      hotelName,
      roomType: summary.roomLabel,
      checkIn: checkInInput.value,
      checkOut: checkOutInput.value,
      nights: summary.nights,
      rooms: summary.roomsCount,
      guests: `${summary.adults} Adults, ${summary.children} Children`,
      guestName: guestNameInput.value.trim(),
      guestEmail: guestEmailInput.value.trim(),
      guestPhone: guestPhoneInput.value.trim(),
      specialRequests: document.getElementById("specialRequests").value.trim(),
      paymentMethod,
      totalAmount: summary.grandTotal,
      status: "Confirmed",
      bookedAt: new Date().toISOString()
    };

    // Save to localStorage array for Rakshita's Booking History page
    const existingHistory = JSON.parse(localStorage.getItem("bookingHistory")) || [];
    existingHistory.unshift(newBooking);
    localStorage.setItem("bookingHistory", JSON.stringify(existingHistory));

    // Populate Confirmation Modal
    document.getElementById("modalGuestName").textContent = newBooking.guestName;
    document.getElementById("modalBookingId").textContent = newBooking.bookingId;
    document.getElementById("modalHotelName").textContent = newBooking.hotelName;
    document.getElementById("modalStayDates").textContent = `${formatDisplayDate(newBooking.checkIn)} to ${formatDisplayDate(newBooking.checkOut)}`;
    document.getElementById("modalTotalAmount").textContent = formatCurrency(newBooking.totalAmount);

    confirmationModal.classList.add("active");
  });

  closeModalBtn.addEventListener("click", () => {
    confirmationModal.classList.remove("active");
  });
});