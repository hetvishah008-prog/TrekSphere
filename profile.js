
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // CHECK LOGGED-IN USER
    // =====================================

    const currentUser = JSON.parse(
        localStorage.getItem("treksphereCurrentUser") || "null"
    );

    if (!currentUser) {
        alert("Please log in to view your profile.");
        window.location.href = "index.html";
        return;
    }

    const profileKey =
        "treksphereProfile_" + currentUser.email.toLowerCase();

    const savedProfile = JSON.parse(
        localStorage.getItem(profileKey) || "{}"
    );

    // =====================================
    // PROFILE ELEMENTS
    // =====================================

    const nameInput = document.getElementById("profileName");
    const emailInput = document.getElementById("profileEmail");
    const phoneInput = document.getElementById("profilePhone");
    const cityInput = document.getElementById("profileCity");
    const aboutInput = document.getElementById("profileAbout");
    const message = document.getElementById("profileMessage");

    // Load saved profile information
    nameInput.value = savedProfile.name || currentUser.name || "";
    emailInput.value = currentUser.email || "";
    phoneInput.value = savedProfile.phone || currentUser.phone || "";
    cityInput.value = savedProfile.city || "";
    aboutInput.value = savedProfile.about || "";

    // =====================================
    // SAVE PROFILE
    // =====================================

    document.getElementById("profileForm")
        .addEventListener("submit", function (event) {

            event.preventDefault();

            const updatedProfile = {
                name: nameInput.value.trim(),
                phone: phoneInput.value.trim(),
                city: cityInput.value.trim(),
                about: aboutInput.value.trim()
            };

            if (!updatedProfile.name) {
                alert("Please enter your name.");
                return;
            }

            localStorage.setItem(
                profileKey,
                JSON.stringify(updatedProfile)
            );

            currentUser.name = updatedProfile.name;
            currentUser.phone = updatedProfile.phone;

            localStorage.setItem(
                "treksphereCurrentUser",
                JSON.stringify(currentUser)
            );

            message.textContent =
                "✓ Profile updated successfully!";
        });


    // =====================================
    // LOAD MY BOOKINGS
    // =====================================

    function loadProfileBookings() {


    // =====================================
    // GENERATE AND PRINT BOOKING BILL
    // =====================================

    function escapeBillText(value) {
        return String(value ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    function generateBookingBill(booking) {

        const totalAmount = Number(booking.total || 0);
        const cancellationCharge =
            Number(booking.cancellationCharge || 0);

        const refundAmount =
            booking.refundAmount !== undefined
                ? Number(booking.refundAmount)
                : totalAmount;

        const isCancelled =
            (booking.status || "Confirmed").toLowerCase() === "cancelled";

        const billNumber = booking.id || "TS-" + Date.now();

        const billWindow = window.open("", "_blank");

        if (!billWindow) {
            alert("Please allow pop-ups to print or download your bill.");
            return;
        }

        billWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>TrekSphere Booking Bill</title>

                <style>
                    body {
                        font-family: Arial, sans-serif;
                        background: #f5f3e9;
                        padding: 30px;
                        color: #354338;
                    }

                    .bill {
                        max-width: 750px;
                        margin: auto;
                        background: white;
                        padding: 40px;
                        border-radius: 12px;
                    }

                    .bill-header {
                        text-align: center;
                        border-bottom: 2px solid #183b2a;
                        padding-bottom: 20px;
                    }

                    .bill-header h1 {
                        color: #183b2a;
                        margin-bottom: 5px;
                    }

                    .bill-section {
                        margin-top: 25px;
                    }

                    .bill-row {
                        display: flex;
                        justify-content: space-between;
                        gap: 15px;
                        padding: 10px 0;
                        border-bottom: 1px solid #ddd;
                    }

                    .bill-total {
                        font-size: 20px;
                        font-weight: bold;
                        color: #183b2a;
                    }

                    .bill-footer {
                        text-align: center;
                        margin-top: 35px;
                        color: #78875a;
                    }

                    @media print {
                        body {
                            background: white;
                            padding: 0;
                        }

                        .bill {
                            box-shadow: none;
                            border-radius: 0;
                        }
                    }
                </style>
            </head>

            <body>

                <div class="bill">

                    <div class="bill-header">
                        <h1>🏕️ TrekSphere</h1>
                        <p>Your Adventure, Your Journey</p>
                        <h2>BOOKING BILL</h2>
                    </div>

                    <div class="bill-section">
                        <div class="bill-row">
                            <strong>Bill Number</strong>
                            <span>${escapeBillText(billNumber)}</span>
                        </div>

                        <div class="bill-row">
                            <strong>Customer Name</strong>
                            <span>${escapeBillText(currentUser.name || "Customer")}</span>
                        </div>

                        <div class="bill-row">
                            <strong>Email</strong>
                            <span>${escapeBillText(currentUser.email)}</span>
                        </div>

                        <div class="bill-row">
                            <strong>Booking Date</strong>
                            <span>${new Date().toLocaleDateString("en-IN")}</span>
                        </div>
                    </div>

                    <div class="bill-section">
                        <h3>Adventure Details</h3>

                        <div class="bill-row">
                            <strong>Destination</strong>
                            <span>${escapeBillText(booking.destination || "Adventure")}</span>
                        </div>

                        <div class="bill-row">
                            <strong>Travel Date</strong>
                            <span>${escapeBillText(booking.date || "N/A")}</span>
                        </div>

                        <div class="bill-row">
                            <strong>Travellers</strong>
                            <span>${escapeBillText(booking.people || "N/A")}</span>
                        </div>

                        <div class="bill-row">
                            <strong>Booking Status</strong>
                            <span>${isCancelled ? "Cancelled" : "Confirmed"}</span>
                        </div>
                    </div>

                    <div class="bill-section">
                        <h3>Payment Summary</h3>

                        <div class="bill-row">
                            <strong>Total Booking Amount</strong>
                            <span>₹${totalAmount.toLocaleString("en-IN")}</span>
                        </div>

                        <div class="bill-row">
                            <strong>Payment Method</strong>
                            <span>${escapeBillText(booking.paymentMethod || "Not specified")}</span>
                        </div>

                        <div class="bill-row">
                            <strong>Payment Status</strong>
                            <span>${escapeBillText(booking.paymentStatus || "Demo")}</span>
                        </div>

                        ${isCancelled ? `
                            <div class="bill-row">
                                <strong>Cancellation Charge</strong>
                                <span>₹${cancellationCharge.toLocaleString("en-IN")}</span>
                            </div>

                            <div class="bill-row">
                                <strong>Estimated Refund</strong>
                                <span>₹${refundAmount.toLocaleString("en-IN")}</span>
                            </div>

                            <div class="bill-row">
                                <strong>Cancellation Date</strong>
                                <span>${escapeBillText(booking.cancelledOn || "Not recorded")}</span>
                            </div>
                        ` : ""}
                    </div>

                    <div class="bill-section bill-total">
                        <div class="bill-row">
                            <strong>${isCancelled ? "Estimated Refund" : "Total Amount"}</strong>
                            <span>₹${(isCancelled ? refundAmount : totalAmount).toLocaleString("en-IN")}</span>
                        </div>
                    </div>

                    <div class="bill-footer">
                        <h3>Thank you for choosing TrekSphere!</h3>
                        <p>Have a wonderful adventure.</p>
                        <p><small>Demo booking receipt. Not a tax invoice or proof of actual payment.</small></p>
                    </div>

                </div>

            </body>
            </html>
        `);

        billWindow.document.close();
        billWindow.focus();

        billWindow.onload = function () {
            billWindow.print();
        };
    }


        const container = document.getElementById(
            "profileBookingsContainer"
        );

        if (!container) {
            console.error("profileBookingsContainer not found.");
            return;
        }

        const allBookings = JSON.parse(
            localStorage.getItem("treksphereBookings") || "[]"
        );

        // Get bookings belonging to the logged-in user
        const myBookings = allBookings.filter(function (booking) {
            return booking.email &&
                booking.email.toLowerCase() ===
                currentUser.email.toLowerCase();
        });

        container.innerHTML = "";

        // Show message if there are no bookings
        if (myBookings.length === 0) {

            container.innerHTML = `
                <div class="profile-empty-bookings">
                    <div style="font-size:45px;">🏕️</div>
                    <h3>No Bookings Yet</h3>
                    <p>Your next adventure is waiting for you!</p>
                    <a href="index.html">Explore Adventures →</a>
                </div>
            `;

            return;
        }

        // Display latest bookings first
        myBookings.slice().reverse().forEach(function (booking) {

            const card = document.createElement("div");
            card.className = "profile-booking-card";

            // Booking title
            const title = document.createElement("h3");
            title.textContent =
                "🏔️ " + (booking.destination || "Adventure");

            card.appendChild(title);

            // Booking status
            const status = document.createElement("span");
            status.className = "profile-booking-status";

            const bookingStatus = booking.status || "Confirmed";
            status.textContent = bookingStatus;

            if (bookingStatus.toLowerCase() === "cancelled") {
                status.classList.add("cancelled");
            }

            card.appendChild(status);

            // Booking details
            const details = [
                ["Booking ID", booking.id],
                ["Travel Date", booking.date],
                ["Travellers", booking.people],
                [
                    "Total Amount",
                    "₹" + Number(booking.total || 0).toLocaleString("en-IN")
                ],
                ["Payment Method", booking.paymentMethod || "Not specified"],
                ["Payment Status", booking.paymentStatus || "Demo"]
            ];

            details.forEach(function (item) {

                const paragraph = document.createElement("p");

                paragraph.textContent =
                    item[0] + ": " + (item[1] ?? "N/A");

                card.appendChild(paragraph);
            });

            
// =====================================
// CANCELLED BOOKING INFORMATION
// =====================================

if (bookingStatus.toLowerCase() === "cancelled") {

    const cancellationInfo = document.createElement("div");
    cancellationInfo.className = "cancellation-info";

    const cancellationDate = document.createElement("p");
    cancellationDate.textContent =
        "Cancellation Date: " + (booking.cancelledOn || "Not recorded");

    const charge = document.createElement("p");
    charge.textContent =
        "Cancellation Charge: ₹" +
        Number(booking.cancellationCharge || 0).toLocaleString("en-IN");

    const percentage = document.createElement("p");
    percentage.textContent =
        "Cancellation Rate: " +
        (booking.cancellationPercentage ?? 0) + "%";

    const refund = document.createElement("p");
    refund.textContent =
        "Estimated Refund: ₹" +
        Number(booking.refundAmount || 0).toLocaleString("en-IN");

    cancellationInfo.appendChild(cancellationDate);
    cancellationInfo.appendChild(charge);
    cancellationInfo.appendChild(percentage);
    cancellationInfo.appendChild(refund);

    card.appendChild(cancellationInfo);
}



// =====================================
// CANCEL BOOKING WITH CHARGES
// =====================================

if (bookingStatus.toLowerCase() !== "cancelled") {

    const cancelButton = document.createElement("button");

    cancelButton.type = "button";
    cancelButton.textContent = "Cancel Booking";
    cancelButton.className = "profile-cancel-btn";

    cancelButton.addEventListener("click", function () {

        const travelDate = new Date(booking.date);
        const today = new Date();

        today.setHours(0, 0, 0, 0);
        travelDate.setHours(0, 0, 0, 0);

        const daysRemaining = Math.ceil(
            (travelDate - today) / (1000 * 60 * 60 * 24)
        );

        let cancellationPercentage;

        if (daysRemaining > 7) {
            cancellationPercentage = 10;
        } else if (daysRemaining >= 3) {
            cancellationPercentage = 25;
        } else if (daysRemaining >= 1) {
            cancellationPercentage = 50;
        } else {
            cancellationPercentage = 100;
        }

        const totalAmount = Number(booking.total || 0);

        const cancellationCharge = Math.round(
            totalAmount * cancellationPercentage / 100
        );

        const refundAmount = totalAmount - cancellationCharge;

        const confirmed = confirm(
            "CANCEL BOOKING\n\n" +
            "Booking: " + (booking.destination || "Adventure") + "\n" +
            "Travel Date: " + (booking.date || "N/A") + "\n\n" +
            "Total Amount: ₹" + totalAmount + "\n" +
            "Cancellation Charge (" + cancellationPercentage + "%): ₹" +
            cancellationCharge + "\n" +
            "Estimated Refund: ₹" + refundAmount + "\n\n" +
            "Do you want to continue?"
        );

        if (!confirmed) return;

        const latestBookings = JSON.parse(
            localStorage.getItem("treksphereBookings") || "[]"
        );

        const bookingIndex = latestBookings.findIndex(function (item) {
            return item.id === booking.id &&
                item.email?.toLowerCase() ===
                currentUser.email.toLowerCase();
        });

        if (bookingIndex === -1) {
            alert("Booking could not be found.");
            return;
        }

        if (
            (latestBookings[bookingIndex].status || "Confirmed")
                .toLowerCase() === "cancelled"
        ) {
            alert("This booking is already cancelled.");
            loadProfileBookings();
            return;
        }

        // Save cancellation details
        latestBookings[bookingIndex].status = "Cancelled";

        latestBookings[bookingIndex].cancelledOn =
            new Date().toLocaleDateString("en-IN");

        latestBookings[bookingIndex].cancellationCharge =
            cancellationCharge;

        latestBookings[bookingIndex].cancellationPercentage =
            cancellationPercentage;

        latestBookings[bookingIndex].refundAmount =
            refundAmount;

        localStorage.setItem(
            "treksphereBookings",
            JSON.stringify(latestBookings)
        );

        alert(
            "Booking cancelled successfully!\n\n" +
            "Cancellation Charge: ₹" + cancellationCharge + "\n" +
            "Estimated Refund: ₹" + refundAmount
        );

        loadProfileBookings();
    });

    
                card.appendChild(cancelButton);
            }

            // Add booking card to the container
            container.appendChild(card);

            // =====================================
// DOWNLOAD / PRINT BILL BUTTON
// =====================================

const billButton = document.createElement("button");

billButton.type = "button";
billButton.textContent = "📄 Download / Print Bill";
billButton.className = "profile-bill-btn";

billButton.addEventListener("click", function () {
    generateBookingBill(booking);
});

card.appendChild(billButton);

        }); // End of forEach

    } // End of loadProfileBookings


    // =====================================
    // INITIALIZE BOOKINGS
    // =====================================

    loadProfileBookings();


    // =====================================
    // DEBUG INFORMATION
    // =====================================

    const bookings = JSON.parse(
        localStorage.getItem("treksphereBookings") || "[]"
    );

    console.log("Total saved bookings:", bookings.length);
    console.log("Logged-in email:", currentUser.email);

    console.log(
        "Matching bookings:",
        bookings.filter(function (booking) {
            return booking.email?.toLowerCase() ===
                currentUser.email.toLowerCase();
        }).length
    );

}); // End of DOMContentLoaded
