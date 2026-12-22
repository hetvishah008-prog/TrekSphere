
document.addEventListener("DOMContentLoaded", function () {

    const authPage = document.getElementById("authPage");
    const mainWebsite = document.getElementById("mainWebsite");

    const welcomeUser = document.getElementById("welcomeUser");

    // OPEN MAIN WEBSITE
    function openHomepage() {

        const currentUser = JSON.parse(
            localStorage.getItem("treksphereCurrentUser")
        );

        if (!currentUser) {
            return;
        }

        authPage.style.display = "none";
        mainWebsite.classList.remove("hidden");

        welcomeUser.textContent = "Hi, " + currentUser.name + "!";

        window.scrollTo(0, 0);
    }

    // Show homepage after successful login
    window.addEventListener("treksphere:login", openHomepage);

    // Restore existing login session after refresh
    if (localStorage.getItem("treksphereCurrentUser")) {
        openHomepage();
    }

    // LOGOUT
    document.getElementById("logoutButton").addEventListener("click", function () {

        const confirmLogout = confirm(
            "Are you sure you want to logout?"
        );

        if (confirmLogout) {

            localStorage.removeItem("treksphereCurrentUser");

            mainWebsite.classList.add("hidden");
            authPage.style.display = "flex";

            document.getElementById("loginForm").reset();

            window.scrollTo(0, 0);
        }

    });

    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    // Close mobile menu after clicking a link
    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });

    });

    // BACK TO TOP
    const backToTop = document.getElementById("backToTop");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }

    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // DESTINATION DEMO DETAILS
    document.querySelectorAll(".explore-card-btn").forEach(function (button) {

        button.addEventListener("click", function () {

            const destination = button.dataset.destination;

            alert(
                destination +
                "\n\nDestination details and booking options will be added in our next development steps."
            );

        });

    });

});


/* ===================================
   TREKSPHERE - SEARCH AND FILTERS
=================================== */

document.addEventListener("DOMContentLoaded", function () {

    const trekSearch = document.getElementById("trekSearch");
    const difficultyFilter = document.getElementById("difficultyFilter");
    const priceFilter = document.getElementById("priceFilter");
    const durationFilter = document.getElementById("durationFilter");
    const resetButton = document.getElementById("resetTrekFilters");
    const noTreksMessage = document.getElementById("noTreksMessage");

    const trekCards = document.querySelectorAll(
        "#treks .destination-card"
    );

    if (!trekSearch || !difficultyFilter || !priceFilter ||
        !durationFilter || !resetButton) {
        return;
    }

    function filterTreks() {

        const searchValue = trekSearch.value.toLowerCase().trim();
        const selectedDifficulty = difficultyFilter.value;
        const selectedPrice = priceFilter.value;
        const selectedDuration = durationFilter.value;

        let visibleCount = 0;

        trekCards.forEach(function (card) {

            const name = (card.dataset.name || "").toLowerCase();
const location = (card.dataset.location || "").toLowerCase();
            const difficulty = card.dataset.difficulty;
            const price = Number(card.dataset.price);
            const duration = Number(card.dataset.duration);

            const matchesSearch =
                name.includes(searchValue) ||
                location.includes(searchValue);

            const matchesDifficulty =
                !selectedDifficulty ||
                difficulty === selectedDifficulty;

            let matchesPrice = true;

            if (selectedPrice === "low") {
                matchesPrice = price < 3000;
            } else if (selectedPrice === "medium") {
                matchesPrice = price >= 3000 && price <= 6000;
            } else if (selectedPrice === "high") {
                matchesPrice = price > 6000;
            }

            let matchesDuration = true;

            if (selectedDuration === "short") {
                matchesDuration = duration >= 1 && duration <= 3;
            } else if (selectedDuration === "medium") {
                matchesDuration = duration >= 4 && duration <= 5;
            } else if (selectedDuration === "long") {
                matchesDuration = duration >= 6;
            }

            const shouldDisplay =
                matchesSearch &&
                matchesDifficulty &&
                matchesPrice &&
                matchesDuration;

            card.style.display = shouldDisplay ? "" : "none";

            if (shouldDisplay) {
                visibleCount++;
            }

        });

        if (noTreksMessage) {
    noTreksMessage.style.display =
        visibleCount === 0 ? "block" : "none";
}
    }

    trekSearch.addEventListener("input", filterTreks);
    difficultyFilter.addEventListener("change", filterTreks);
    priceFilter.addEventListener("change", filterTreks);
    durationFilter.addEventListener("change", filterTreks);

    resetButton.addEventListener("click", function () {

        trekSearch.value = "";
        difficultyFilter.value = "";
        priceFilter.value = "";
        durationFilter.value = "";

        filterTreks();

    });

    filterTreks();

});

document.addEventListener("DOMContentLoaded", function () {

    const modal = document.getElementById("trekDetailsModal");
    const closeModal = document.getElementById("closeTrekModal");

    
const trekDetails = {

    "Kedarkantha Trek": {
        location: "📍 Uttarakhand, India",
        difficulty: "Moderate",
        duration: "5 Days",
        distance: "12 km",
        price: "₹5,999",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000",
        description: "Experience the beauty of the Himalayas through peaceful forest trails and stunning mountain scenery.",
        highlights: [
            "Beautiful Himalayan mountain views",
            "Scenic forest trekking trails",
            "Memorable mountain camping experience"
        ]
    },

    "Triund Trek": {
        location: "📍 Himachal Pradesh, India",
        difficulty: "Easy",
        duration: "2 Days",
        distance: "9 km",
        price: "₹2,499",
        image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1000",
        description: "Enjoy a memorable mountain adventure with beautiful views of the Dhauladhar range.",
        highlights: [
            "Panoramic Dhauladhar mountain views",
            "Beautiful sunset viewpoints",
            "Scenic mountain camping experience"
        ]
    },

    "Valley of Flowers": {
        location: "📍 Uttarakhand, India",
        difficulty: "Challenging",
        duration: "6 Days",
        distance: "17 km",
        price: "₹7,499",
        image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1000",
        description: "Discover spectacular Himalayan scenery and colourful seasonal alpine landscapes.",
        highlights: [
            "Beautiful seasonal alpine flowers",
            "Stunning Himalayan scenery",
            "Nature and photography opportunities"
        ]
    },


    // =================================
    // CAMPING PACKAGES
    // =================================

    "Riverside Camping": {
        location: "📍 Rishikesh, Uttarakhand",
        difficulty: "Easy",
        duration: "2 Days / 1 Night",
        distance: "Riverside Stay",
        price: "₹1,999",
        image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=1000",
        description: "Enjoy a peaceful riverside camping experience with beautiful natural surroundings, comfortable tents and memorable evenings.",
        highlights: [
            "Beautiful riverside camping location",
            "Evening bonfire experience",
            "Comfortable tent accommodation",
            "Scenic natural surroundings"
        ]
    },

    "Mountain Camping": {
        location: "📍 Manali, Himachal Pradesh",
        difficulty: "Moderate",
        duration: "3 Days / 2 Nights",
        distance: "Mountain Stay",
        price: "₹2,999",
        image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1000",
        description: "Experience mountain camping surrounded by beautiful Himalayan scenery, comfortable tents and peaceful mountain views.",
        highlights: [
            "Beautiful Himalayan mountain views",
            "Comfortable camping tents",
            "Memorable campfire evenings",
            "Scenic nature experience"
        ]
    },

    "Luxury Glamping": {
        location: "📍 Jaisalmer, Rajasthan",
        difficulty: "Easy",
        duration: "2 Days / 1 Night",
        distance: "Luxury Tent Stay",
        price: "₹4,499",
        image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=1000",
        description: "Enjoy a premium glamping experience with comfortable accommodation and the beautiful atmosphere of the desert.",
        highlights: [
            "Premium luxury tent accommodation",
            "Beautiful desert surroundings",
            "Comfortable stay experience",
            "Memorable evening atmosphere"
        ]
    }


};


    document.querySelectorAll(".details-btn").forEach(button => {
        button.addEventListener("click", function () {

            
const trekName = this.dataset.destination;
const trek = trekDetails[trekName];

if (!trek || !modal) return;

selectedTrek = trek;

document.getElementById("modalTrekName").textContent = trekName;
document.getElementById("modalTrekLocation").textContent = trek.location;
document.getElementById("modalDifficulty").textContent = trek.difficulty;
document.getElementById("modalDuration").textContent = trek.duration;
document.getElementById("modalDistance").textContent = trek.distance;
document.getElementById("modalPrice").textContent = trek.price;
document.getElementById("modalTrekDescription").textContent = trek.description;

document.getElementById("modalTrekImage").src = trek.image;

const highlights = document.getElementById("modalHighlights");
highlights.innerHTML = "";

trek.highlights.forEach(function (item) {
    const li = document.createElement("li");
    li.textContent = item;
    highlights.appendChild(li);
});

modal.classList.add("active");

               });
    });

        // CLOSE POPUP USING X BUTTON
    if (closeModal) {
        closeModal.addEventListener("click", function () {
            modal.classList.remove("active");
        });
    }

    // CLOSE POPUP WHEN CLICKING OUTSIDE
    if (modal) {
        modal.addEventListener("click", function (event) {
            if (event.target === modal) {
                modal.classList.remove("active");
            }
        });
    }


// =====================================
// TREK BOOKING FUNCTIONALITY
// =====================================

const bookingModal = document.getElementById("bookingModal");
const modalBookButton = document.getElementById("modalBookButton");
const closeBookingModal = document.getElementById("closeBookingModal");

const bookingForm = document.getElementById("trekBookingForm");

let selectedTrek = null;

// BOOK NOW FROM VIEW DETAILS POPUP

if (modalBookButton) {

    modalBookButton.addEventListener("click", function () {

        if (!selectedTrek) {
            alert("Please select a trek first.");
            return;
        }

        const trekName = Object.keys(trekDetails).find(
            name => trekDetails[name] === selectedTrek
        );

        document.getElementById("bookingDestination").value = trekName;

        document.getElementById("bookingName").value = "";
        

        const message = document.getElementById("bookingMessage");

        if (message) {
            message.textContent = "";
        }

        document.getElementById("travellers").value = 1;

        modal.classList.remove("active");
        bookingModal.classList.add("active");

        updateBookingTotal();

    });

}


// Set today's date as the earliest selectable date
const bookingDateInput = document.getElementById("bookingDate");

function setMinimumBookingDate() {
    const today = new Date();
    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    bookingDateInput.min = localDate;
}

setMinimumBookingDate();


// OPEN BOOKING FORM DIRECTLY FROM BOOK NOW

document.querySelectorAll(".book-btn").forEach(function (button) {

    button.addEventListener("click", function () {

        const trekName = this.dataset.destination;

        selectedTrek = trekDetails[trekName];

        if (!selectedTrek) {
            alert("Trek details not found!");
            return;
        }

        document.getElementById("bookingDestination").value = trekName;

        document.getElementById("bookingName").value = "";
        
        const bookingMessage = document.getElementById("bookingMessage");

if (bookingMessage) {
    bookingMessage.textContent = "";
}
        document.getElementById("travellers").value = 1;

        bookingModal.classList.add("active");

        modal.classList.remove("active");

        updateBookingTotal();

    });

});


// =====================================
// COMPLETE BOOKING PRICE CALCULATION
// =====================================

function updateBookingTotal() {

    if (!selectedTrek) return;

    const peopleInput = document.getElementById("travellers");

    let people = Number(peopleInput.value);

    if (!Number.isInteger(people) || people < 1) {
        people = 1;
    }

    if (people > 10) {
        people = 10;
    }

    const price = Number(
        selectedTrek.price.replace(/[₹,]/g, "")
    );

    // DEMO TAX AND CHARGES
    const gstRate = 0.05;
    const additionalCharges = 0;

    // CALCULATIONS
    const baseAmount = price * people;
    const gstAmount = Math.round(baseAmount * gstRate);
    const grandTotal = baseAmount + gstAmount + additionalCharges;
    const perPersonTotal = Math.round(grandTotal / people);

    // FORMAT CURRENCY
    function formatPrice(amount) {
        return "₹" + amount.toLocaleString("en-IN");
    }

    // DISPLAY BREAKDOWN
    document.getElementById("pricePerPerson").textContent =
        formatPrice(price);

    document.getElementById("totalMembers").textContent =
        people + (people === 1 ? " Person" : " Persons");

    document.getElementById("baseAmount").textContent =
        formatPrice(baseAmount);

    document.getElementById("gstAmount").textContent =
        formatPrice(gstAmount);

    document.getElementById("additionalCharges").textContent =
        formatPrice(additionalCharges);

    document.getElementById("bookingTotal").textContent =
        formatPrice(grandTotal);

    document.getElementById("perPersonTotal").textContent =
        formatPrice(perPersonTotal);
}


// UPDATE PRICE WHEN TRAVELLERS CHANGE
document.getElementById("travellers").addEventListener("input", updateBookingTotal);

// CLOSE BOOKING FORM
if (closeBookingModal) {
    closeBookingModal.addEventListener("click", function () {
        bookingModal.classList.remove("active");
    });
}

// SUBMIT BOOKING
bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("bookingName").value.trim();
    const currentUser = JSON.parse(
    localStorage.getItem("treksphereCurrentUser") || "null"
);

if (!currentUser || !currentUser.email) {
    alert("Please log in before making a booking.");
    return;
}

const email = currentUser.email.trim().toLowerCase();
    const date = document.getElementById("bookingDate").value;
    const people = Number(document.getElementById("travellers").value);
    const destination = document.getElementById("bookingDestination").value;

    const acceptTerms = document.getElementById("acceptTerms");
    const message = document.getElementById("bookingMessage");


const paymentChoice = document.querySelector(
    'input[name="paymentMethod"]:checked'
);

if (!paymentChoice) {
    alert("Please select a payment method.");
    return;
}

const paymentMethod = paymentChoice.value;


    if (!acceptTerms || !acceptTerms.checked) {
        alert("Please accept the Terms & Conditions before booking.");
        return;
    }

    if (
    !name ||
    !date ||
    !destination ||
    !Number.isInteger(people) ||
    people < 1 ||
    people > 10
) {
    alert("Please enter valid booking details.");
    return;
}
    const selectedDate = new Date(date + "T00:00:00");

    if (selectedDate < new Date(new Date().toDateString())) {
        alert("Please select a valid upcoming travel date.");
        return;
    }

    if (!selectedTrek) {
        alert("Please select a trek first.");
        return;
    }

    // Calculate complete price including GST
    const price = Number(selectedTrek.price.replace(/[₹,]/g, ""));
    const baseAmount = price * people;
    const gstAmount = Math.round(baseAmount * 0.05);
    const additionalCharges = 0;
    const grandTotal = baseAmount + gstAmount + additionalCharges;

    // Generate booking
    const booking = {
    id: "TS" + Date.now(),
    destination: destination,
    name: name,
    email: email,
    date: date,
    people: people,
    baseAmount: baseAmount,
    gst: gstAmount,
    total: grandTotal,
    paymentMethod: paymentMethod,
    paymentStatus: "Demo - Not Processed",
    status: "Confirmed",
    termsAccepted: true,
    createdAt: new Date().toISOString()
};
    const bookings = JSON.parse(
        localStorage.getItem("treksphereBookings") || "[]"
    );

    bookings.push(booking);

    localStorage.setItem(
        "treksphereBookings",
        JSON.stringify(bookings)
    );


// =====================================
// GENERATE BOOKING RECEIPT
// =====================================

function setReceiptValue(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}

function formatReceiptPrice(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
}

// Fill receipt information
setReceiptValue("receiptId", booking.id);
setReceiptValue("receiptName", booking.name);
setReceiptValue("receiptEmail", booking.email);
setReceiptValue("receiptDestination", booking.destination);
setReceiptValue("receiptDate", booking.date);
setReceiptValue("receiptPeople", booking.people);

setReceiptValue("receiptBase", formatReceiptPrice(booking.baseAmount));
setReceiptValue("receiptGST", formatReceiptPrice(booking.gst));
setReceiptValue("receiptTotal", formatReceiptPrice(booking.total));

setReceiptValue("receiptPayment", booking.paymentMethod);
setReceiptValue("receiptPaymentStatus", booking.paymentStatus);

// Show receipt
const receipt = document.getElementById("receiptContainer");

if (receipt) {
    receipt.classList.remove("hidden");
    receipt.style.display = "block";
}

// Hide booking form after successful booking
bookingModal.classList.remove("active");

// Scroll to receipt
receipt.scrollIntoView({
    behavior: "smooth",
    block: "start"
});


// =====================================
// DISPLAY BOOKING RECEIPT
// =====================================

const receiptContainer = document.getElementById("receiptContainer");

function setReceiptValue(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}

function formatReceiptPrice(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
}

// Fill receipt details
setReceiptValue("receiptId", booking.id);
setReceiptValue("receiptName", booking.name);
setReceiptValue("receiptEmail", booking.email);
setReceiptValue("receiptDestination", booking.destination);
setReceiptValue("receiptDate", booking.date);
setReceiptValue("receiptPeople", booking.people);

setReceiptValue("receiptBase", formatReceiptPrice(booking.baseAmount));
setReceiptValue("receiptGST", formatReceiptPrice(booking.gst));
setReceiptValue("receiptTotal", formatReceiptPrice(booking.total));

setReceiptValue("receiptPayment", booking.paymentMethod);
setReceiptValue("receiptPaymentStatus", booking.paymentStatus);

// Show receipt
if (receiptContainer) {
    receiptContainer.classList.remove("hidden");

    receiptContainer.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
} else {
    console.error("Receipt container not found!");
}


message.innerHTML = `
    <div class="booking-success">

        <h3>🎉 Booking Successful!</h3>

        <p>Your booking has been confirmed successfully.</p>

        <hr>

        <p><strong>Booking ID:</strong> ${booking.id}</p>
        <p><strong>Destination:</strong> ${destination}</p>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Travel Date:</strong> ${date}</p>
        <p><strong>Members:</strong> ${people}</p>

        <hr>

        <p><strong>Base Amount:</strong> ₹${baseAmount.toLocaleString("en-IN")}</p>
        <p><strong>GST:</strong> ₹${gstAmount.toLocaleString("en-IN")}</p>
        <p><strong>Total Amount:</strong> ₹${grandTotal.toLocaleString("en-IN")}</p>

        <hr>

        <h4>💳 Payment Details</h4>

        <p><strong>Payment Method:</strong> ${paymentMethod}</p>
        <p><strong>Payment Status:</strong> Demo - Not Processed</p>

        <h4>Thank you for choosing TrekSphere! 🏔️</h4>

    </div>
`;

message.scrollIntoView({
    behavior: "smooth",
    block: "center"
});

bookingForm.reset();

document.getElementById("bookingTotal").textContent = "₹0";

});

});

/* =====================================
   TREKSPHERE - MY BOOKINGS DASHBOARD
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const bookingsContainer =
        document.getElementById("myBookingsContainer");

    function displayMyBookings() {

        if (!bookingsContainer) return;

        const bookings = JSON.parse(
            localStorage.getItem("treksphereBookings") || "[]"
        );

        bookingsContainer.innerHTML = "";

        if (bookings.length === 0) {
            bookingsContainer.innerHTML = `
                <div class="empty-bookings">
                    <div style="font-size:55px;">🏕️</div>
                    <h3>No Adventures Booked Yet!</h3>
                    <p>Your next adventure is waiting for you.</p>
                    <a href="#treks" class="primary-btn">
                        Explore Adventures →
                    </a>
                </div>
            `;
            return;
        }

        bookings.slice().reverse().forEach(function (booking) {

            const card = document.createElement("div");
            card.className = "booking-card";

            const status = booking.status || "Confirmed";

            card.innerHTML = `
                <div class="booking-card-header">
                    <div>
                        <span class="booking-label">BOOKING ID</span>
                        <h3>${booking.id}</h3>
                    </div>

                    <span class="booking-status ${status.toLowerCase()}">
                        ${status}
                    </span>
                </div>

                <div class="booking-card-body">

                    <h2>🏔️ ${booking.destination}</h2>

                    <p>👤 ${booking.name}</p>
                    <p>📧 ${booking.email}</p>
                    <p>📅 Travel Date: ${booking.date}</p>
                    <p>👥 Travellers: ${booking.people}</p>

                    <div class="booking-price">
                        <span>Total Amount</span>
                        <strong>
                            ₹${Number(booking.total || 0).toLocaleString("en-IN")}
                        </strong>
                    </div>

                    <p>💳 Payment: ${booking.paymentMethod || "Not specified"}</p>

                    <p>
                        Payment Status:
                        ${booking.paymentStatus || "Demo"}
                    </p>

                    ${status === "Cancelled" ? `

                        <div class="cancellation-details">

                            <h3>❌ Cancellation Summary</h3>

                            <p>
                                Cancellation Date:
                                <strong>${booking.cancelledOn || "N/A"}</strong>
                            </p>

                            <p>
                                Cancellation Percentage:
                                <strong>${booking.cancellationRate ?? 0}%</strong>
                            </p>

                            <p>
                                Cancellation Charges:
                                <strong class="cancel-charge">
                                    ₹${Number(booking.cancellationCharge || 0).toLocaleString("en-IN")}
                                </strong>
                            </p>

                            <p>
                                Refund Amount:
                                <strong class="refund-amount">
                                    ₹${Number(booking.refundAmount || 0).toLocaleString("en-IN")}
                                </strong>
                            </p>

                            <small>
                                Demo calculation only. No actual refund is processed.
                            </small>

                        </div>

                    ` : ""}

                </div>

                <div class="booking-card-footer">

    <button class="download-receipt-btn"
        data-id="${booking.id}">
        📄 Download Receipt
    </button>

    ${
        status !== "Cancelled"
        ? `
            <button class="cancel-booking-btn"
                data-id="${booking.id}">
                Cancel Booking
            </button>
        `
        : `<span>Booking Cancelled</span>`
    }

</div>
            `;

            bookingsContainer.appendChild(card);

        });

        // CANCEL BOOKING

        bookingsContainer.querySelectorAll(".cancel-booking-btn")
            .forEach(function (button) {

                button.addEventListener("click", function () {

                    const confirmCancel = confirm(
                        "Are you sure you want to cancel this booking?"
                    );

                    if (!confirmCancel) return;

                    const bookingId = this.dataset.id;

                    const updatedBookings = JSON.parse(
                        localStorage.getItem("treksphereBookings") || "[]"
                    );

                    const booking = updatedBookings.find(
                        item => String(item.id) === String(bookingId)
                    );

                    if (!booking) return;

                    // Calculate days remaining

                    const today = new Date();
                    today.setHours(0, 0, 0, 0);

                    const travelDate = new Date(
                        booking.date + "T00:00:00"
                    );

                    const differenceInDays = Math.ceil(
                        (travelDate - today) / (1000 * 60 * 60 * 24)
                    );

                    // Cancellation percentage

                    let cancellationRate;

                    if (differenceInDays > 7) {
                        cancellationRate = 10;
                    } else if (differenceInDays >= 3) {
                        cancellationRate = 25;
                    } else if (differenceInDays >= 1) {
                        cancellationRate = 50;
                    } else {
                        cancellationRate = 100;
                    }

                    // Calculate cancellation charges

                    const cancellationCharge = Math.round(
                        Number(booking.total || 0) *
                        cancellationRate / 100
                    );

                    const refundAmount =
                        Number(booking.total || 0) -
                        cancellationCharge;

                    // Update booking

                    booking.status = "Cancelled";

                    booking.cancellationRate = cancellationRate;

                    booking.cancellationCharge =
                        cancellationCharge;

                    booking.refundAmount = refundAmount;

                    booking.cancelledOn =
                        new Date().toLocaleDateString("en-IN");

                    localStorage.setItem(
                        "treksphereBookings",
                        JSON.stringify(updatedBookings)
                    );


// DOWNLOAD BOOKING RECEIPT

bookingsContainer.querySelectorAll(".download-receipt-btn")
    .forEach(function (button) {

        button.addEventListener("click", function () {

            const bookingId = this.dataset.id;

            const allBookings = JSON.parse(
                localStorage.getItem("treksphereBookings") || "[]"
            );

            const booking = allBookings.find(
                item => String(item.id) === String(bookingId)
            );

            if (!booking) {
                alert("Booking details not found!");
                return;
            }

            const printWindow = window.open("", "_blank");

            if (!printWindow) {
                alert("Please allow pop-ups to download your receipt.");
                return;
            }

            function money(amount) {
                return "₹" + Number(amount || 0)
                    .toLocaleString("en-IN");
            }

            const isCancelled = booking.status === "Cancelled";

            const receiptHTML = `
                <!DOCTYPE html>
                <html>
                <head>
                    <title>TrekSphere Booking Receipt</title>

                    <style>
                        body {
                            font-family: Arial, sans-serif;
                            padding: 35px;
                            color: #26352d;
                            background: #f5f8f5;
                        }

                        .receipt {
                            max-width: 650px;
                            margin: auto;
                            background: white;
                            padding: 35px;
                            border-radius: 12px;
                            border: 1px solid #ddd;
                        }

                        h1 {
                            color: #26734d;
                            text-align: center;
                        }

                        .subtitle {
                            text-align: center;
                            color: #777;
                        }

                        .status {
                            text-align: center;
                            font-weight: bold;
                            color: ${isCancelled ? "#dc3545" : "#198754"};
                            margin: 20px;
                        }

                        hr {
                            border: 0;
                            border-top: 1px solid #ddd;
                            margin: 20px 0;
                        }

                        .detail {
                            display: flex;
                            justify-content: space-between;
                            gap: 15px;
                            margin: 14px 0;
                        }

                        .total {
                            font-size: 20px;
                            font-weight: bold;
                            color: #26734d;
                        }

                        .footer {
                            text-align: center;
                            margin-top: 30px;
                            color: #777;
                        }

                        @media print {
                            body {
                                background: white;
                                padding: 0;
                            }

                            .receipt {
                                border: none;
                            }
                        }
                    </style>
                </head>

                <body>

                    <div class="receipt">

                        <h1>🏔️ TrekSphere</h1>

                        <p class="subtitle">
                            Your Adventure, Your Journey
                        </p>

                        <h2 style="text-align:center;">
                            BOOKING RECEIPT
                        </h2>

                        <p class="status">
                            ${isCancelled ? "CANCELLED BOOKING" : "CONFIRMED BOOKING"}
                        </p>

                        <hr>

                        <div class="detail">
                            <strong>Booking ID</strong>
                            <span>${booking.id}</span>
                        </div>

                        <div class="detail">
                            <strong>Destination</strong>
                            <span>${booking.destination}</span>
                        </div>

                        <div class="detail">
                            <strong>Customer Name</strong>
                            <span>${booking.name}</span>
                        </div>

                        <div class="detail">
                            <strong>Email</strong>
                            <span>${booking.email}</span>
                        </div>

                        <div class="detail">
                            <strong>Travel Date</strong>
                            <span>${booking.date}</span>
                        </div>

                        <div class="detail">
                            <strong>Travellers</strong>
                            <span>${booking.people}</span>
                        </div>

                        <hr>

                        <h3>Payment Summary</h3>

                        <div class="detail">
                            <span>Base Amount</span>
                            <strong>${money(booking.baseAmount)}</strong>
                        </div>

                        <div class="detail">
                            <span>GST</span>
                            <strong>${money(booking.gst)}</strong>
                        </div>

                        <div class="detail total">
                            <span>Total Amount</span>
                            <strong>${money(booking.total)}</strong>
                        </div>

                        <hr>

                        <h3>Payment Details</h3>

                        <div class="detail">
                            <span>Payment Method</span>
                            <strong>${booking.paymentMethod || "N/A"}</strong>
                        </div>

                        <div class="detail">
                            <span>Payment Status</span>
                            <strong>${booking.paymentStatus || "Demo"}</strong>
                        </div>

                        ${isCancelled ? `

                            <hr>

                            <h3>Cancellation Summary</h3>

                            <div class="detail">
                                <span>Cancellation Date</span>
                                <strong>${booking.cancelledOn || "N/A"}</strong>
                            </div>

                            <div class="detail">
                                <span>Cancellation Rate</span>
                                <strong>${booking.cancellationRate ?? 0}%</strong>
                            </div>

                            <div class="detail">
                                <span>Cancellation Charges</span>
                                <strong>${money(booking.cancellationCharge)}</strong>
                            </div>

                            <div class="detail total">
                                <span>Refund Amount</span>
                                <strong>${money(booking.refundAmount)}</strong>
                            </div>

                        ` : ""}

                        <hr>

                        <div class="footer">
                            <h3>Thank You for Choosing TrekSphere!</h3>
                            <p>Explore More. Experience More. 🌄</p>
                            <small>
                                Demo receipt. No actual payment or refund is processed.
                            </small>
                        </div>

                    </div>

                    <script>
                        window.onload = function () {
                            window.print();
                        };
                    <\/script>

                </body>
                </html>
            `;

            printWindow.document.open();
            printWindow.document.write(receiptHTML);
            printWindow.document.close();

        });

    });


                    alert("Booking cancelled successfully!");

                    displayMyBookings();

                });

            });

    }

    // Initial display

    displayMyBookings();

    // Refresh when My Bookings is opened

    document.querySelectorAll('a[href="#myBookings"]')
        .forEach(function (link) {

            link.addEventListener("click", displayMyBookings);

        });

});

// =====================================
// PRINT BOOKING RECEIPT
// =====================================

document.getElementById("printReceipt").addEventListener("click", function () {

    const receiptContent =
        document.getElementById("receiptContent").innerHTML;

    const printWindow = window.open("", "_blank");

    printWindow.document.write(`
        <html>
        <head>
            <title>TrekSphere Booking Receipt</title>

            <style>
                body {
                    font-family: Arial, sans-serif;
                    padding: 30px;
                    color: #222;
                }

                .receipt-header {
                    text-align: center;
                }

                .receipt-status {
                    text-align: center;
                    color: green;
                    font-weight: bold;
                    margin: 20px 0;
                }

                .receipt-details p {
                    padding: 7px;
                    border-bottom: 1px solid #ddd;
                }

                .receipt-total {
                    display: flex;
                    justify-content: space-between;
                    font-size: 22px;
                    font-weight: bold;
                    margin-top: 20px;
                }

                .receipt-footer {
                    text-align: center;
                    margin-top: 30px;
                }
            </style>
        </head>

        <body>
            ${receiptContent}
        </body>
        </html>
    `);

    printWindow.document.close();

    printWindow.onload = function () {
        printWindow.print();
    };

});



// =====================================
// TREKSPHERE - PRINT RECEIPT
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const printButton = document.getElementById("printReceipt");

    if (!printButton) {
        console.error("Print button not found!");
        return;
    }

    printButton.addEventListener("click", function () {

        const receiptContent =
            document.getElementById("receiptContent");

        if (!receiptContent || !receiptContent.innerHTML.trim()) {
            alert("Receipt details are empty!");
            return;
        }

        const printWindow = window.open("", "_blank");

        if (!printWindow) {
            alert("Please allow pop-ups in your browser.");
            return;
        }

        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>TrekSphere Booking Receipt</title>

                <style>
                    body {
                        font-family: Arial, sans-serif;
                        padding: 30px;
                        color: #26352d;
                    }

                    .receipt-header {
                        text-align: center;
                    }

                    .receipt-status {
                        text-align: center;
                        color: green;
                        font-weight: bold;
                        margin: 20px;
                    }

                    .receipt-details p {
                        padding: 8px;
                        border-bottom: 1px solid #ddd;
                    }

                    .receipt-total {
                        display: flex;
                        justify-content: space-between;
                        font-size: 22px;
                        font-weight: bold;
                        margin-top: 20px;
                    }

                    .receipt-footer {
                        text-align: center;
                        margin-top: 30px;
                    }
                </style>
            </head>

            <body>
                ${receiptContent.innerHTML}
            </body>
            </html>
        `);

        printWindow.document.close();

        printWindow.onload = function () {
            printWindow.focus();
            printWindow.print();
        };

    });

});


/* =====================================
   TREKSPHERE - CONTACT FORM
===================================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        if (!name || !email || !subject || !message) {
            return;
        }

        const successMessage = document.getElementById("contactSuccess");

        successMessage.textContent =
            "Thank you, " + name + "! Your message has been received in this demo.";

        contactForm.reset();

    });

}


/* =========================================
   TREKSPHERE - ADVENTURE CHECKLIST
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const checklist = document.getElementById("adventureChecklist");
    const progressBar = document.getElementById("checklistProgress");
    const progressText = document.getElementById("progressText");
    const resetButton = document.getElementById("resetChecklist");

    // Stop if checklist HTML is not available
    if (!checklist || !progressBar || !progressText || !resetButton) {
        return;
    }

    // Get current logged-in user
    function getChecklistKey() {

        const user = JSON.parse(
            localStorage.getItem("treksphereCurrentUser") || "null"
        );

        return "treksphereChecklist_" +
            (user && user.email ? user.email : "guest");

    }

    // Load saved checklist
    function loadChecklist() {

        const savedItems = JSON.parse(
            localStorage.getItem(getChecklistKey()) || "{}"
        );

        checklist.querySelectorAll('input[type="checkbox"]').forEach(
            function (checkbox) {

                checkbox.checked = savedItems[checkbox.id] === true;

            }
        );

        updateProgress();

    }

    // Update and save progress
    function updateProgress() {

        const checkboxes = checklist.querySelectorAll(
            'input[type="checkbox"]'
        );

        const totalItems = checkboxes.length;

        const completedItems = checklist.querySelectorAll(
            'input[type="checkbox"]:checked'
        ).length;

        const percentage = totalItems === 0
            ? 0
            : Math.round((completedItems / totalItems) * 100);

        progressBar.style.width = percentage + "%";

        progressText.textContent =
            completedItems + " / " + totalItems +
            " items completed (" + percentage + "%)";

        // Save checklist
        const savedItems = {};

        checkboxes.forEach(function (checkbox) {
            savedItems[checkbox.id] = checkbox.checked;
        });

        localStorage.setItem(
            getChecklistKey(),
            JSON.stringify(savedItems)
        );

    }

    // Listen for checkbox changes
    checklist.addEventListener("change", function (event) {

        if (event.target.type === "checkbox") {
            updateProgress();
        }

    });

    // Reset checklist
    resetButton.addEventListener("click", function () {

        const confirmReset = confirm(
            "Are you sure you want to reset your adventure checklist?"
        );

        if (confirmReset) {

            checklist.querySelectorAll(
                'input[type="checkbox"]'
            ).forEach(function (checkbox) {

                checkbox.checked = false;

            });

            updateProgress();

        }

    });

    // Initial loading
    loadChecklist();

    // Reload checklist when user changes
    window.addEventListener("treksphere:login", loadChecklist);

});


/* =========================================
   TREKSPHERE - MY PROFILE FUNCTIONALITY
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const profileForm = document.getElementById("profileForm");

    if (!profileForm) return;

    const profileName = document.getElementById("profileName");
    const profileEmail = document.getElementById("profileEmail");
    const profilePhone = document.getElementById("profilePhone");
    const profileCity = document.getElementById("profileCity");
    const profileAbout = document.getElementById("profileAbout");

    const profileDisplayName =
        document.getElementById("profileDisplayName");

    const profileDisplayEmail =
        document.getElementById("profileDisplayEmail");

    const profileMessage =
        document.getElementById("profileMessage");

    const profileAvatar =
        document.getElementById("profileAvatar");

    // Get the currently logged-in user
    function getCurrentUser() {

        return JSON.parse(
            localStorage.getItem("treksphereCurrentUser") || "null"
        );

    }

    // Create a separate profile storage key for each user
    function getProfileKey(user) {

        return "treksphereProfile_" + user.email.toLowerCase();

    }

    // Load profile information
    function loadProfile() {

        const user = getCurrentUser();

        if (!user) {
            profileMessage.textContent =
                "Please log in to view your profile.";
            return;
        }

        const savedProfile = JSON.parse(
            localStorage.getItem(getProfileKey(user)) || "{}"
        );

        // Load information
        const name = savedProfile.name || user.name || "";
        const email = user.email || "";
        const phone = savedProfile.phone || user.phone || "";
        const city = savedProfile.city || "";
        const about = savedProfile.about || "";

        // Fill the form
        profileName.value = name;
        profileEmail.value = email;
        profilePhone.value = phone;
        profileCity.value = city;
        profileAbout.value = about;

        // Keep account email linked to login
        profileEmail.readOnly = true;

        // Update profile header
        profileDisplayName.textContent =
            name || "Adventure Explorer";

        profileDisplayEmail.textContent = email;

        profileAvatar.textContent =
            name ? name.charAt(0).toUpperCase() : "🧑";

        profileMessage.textContent = "";

    }

    // Save profile information
    profileForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const user = getCurrentUser();

        if (!user) {
            alert("Please log in first!");
            return;
        }

        const updatedProfile = {

            name: profileName.value.trim(),
            phone: profilePhone.value.trim(),
            city: profileCity.value.trim(),
            about: profileAbout.value.trim()

        };

        if (!updatedProfile.name) {
            alert("Please enter your full name.");
            return;
        }

        // Save profile separately for this user
        localStorage.setItem(
            getProfileKey(user),
            JSON.stringify(updatedProfile)
        );

        // Update current login information
        user.name = updatedProfile.name;
        user.phone = updatedProfile.phone;

        localStorage.setItem(
            "treksphereCurrentUser",
            JSON.stringify(user)
        );

        // Update welcome message
        const welcomeUser = document.getElementById("welcomeUser");

        if (welcomeUser) {
            welcomeUser.textContent =
                "Hi, " + updatedProfile.name + "!";
        }

        // Update profile heading
        profileDisplayName.textContent = updatedProfile.name;

        profileAvatar.textContent =
            updatedProfile.name.charAt(0).toUpperCase();

        profileMessage.textContent =
            "✓ Your profile has been updated successfully!";

    });

    // Load profile when user logs in
    window.addEventListener("treksphere:login", loadProfile);

    // Load profile when My Profile is opened
    document.querySelectorAll('a[href="#userProfile"]')
        .forEach(function (link) {

            link.addEventListener("click", loadProfile);

        });

    // Initial loading
    loadProfile();

});
