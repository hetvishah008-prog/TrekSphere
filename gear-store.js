document.addEventListener("DOMContentLoaded", function () {

    // =========================================
    // TREKSPHERE GEAR STORE
    // =========================================

    // HTML ELEMENTS
    const productGrid = document.getElementById("productGrid");
    const gearSearch = document.getElementById("gearSearch");
    const gearFilter = document.getElementById("gearFilter");
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartSubtotal = document.getElementById("cartSubtotal");
    const deliveryCharge = document.getElementById("deliveryCharge");
    const cartTotal = document.getElementById("cartTotal");
    const checkoutBtn = document.getElementById("checkoutBtn");

    if (
        !productGrid || !gearSearch || !gearFilter ||
        !cartItems || !cartCount || !cartSubtotal ||
        !deliveryCharge || !cartTotal || !checkoutBtn
    ) {
        console.error("TrekSphere Gear Store: Required HTML elements are missing.");
        return;
    }

    // =========================================
    // PRODUCT DATABASE - 30 PRODUCTS
    // =========================================

    const products = [
        // BACKPACKS
        {
            id: 1,
            name: "Adventure Trekking Backpack",
            category: "Backpacks",
            price: 1499,
            description: "Spacious backpack for outdoor adventures.",
            image: "https://images.unsplash.com/photo-1622260614153-03223fb72052?w=600"
        },
        {
            id: 2,
            name: "Travel Hiking Backpack",
            category: "Backpacks",
            price: 1899,
            description: "Comfortable backpack for long journeys.",
            image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
        },
        {
            id: 3,
            name: "Compact Daypack",
            category: "Backpacks",
            price: 799,
            description: "Lightweight bag for short hikes.",
            image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=600"
        },
        {
            id: 4,
            name: "Waterproof Trek Bag",
            category: "Backpacks",
            price: 2199,
            description: "Water-resistant storage for outdoor trips.",
            image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600"
        },
        {
            id: 5,
            name: "Camping Utility Backpack",
            category: "Backpacks",
            price: 1699,
            description: "Useful compartments for camping gear.",
            image: "https://images.unsplash.com/photo-1622260614153-03223fb72052?w=600"
        },
        {
            id: 6,
            name: "Premium Hiking Rucksack",
            category: "Backpacks",
            price: 2499,
            description: "A practical bag for multi-day treks.",
            image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
        },

        // FOOTWEAR
        {
            id: 7,
            name: "Mountain Trekking Shoes",
            category: "Footwear",
            price: 2299,
            description: "Outdoor footwear for hiking trails.",
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
        },
        {
            id: 8,
            name: "Hiking Trail Shoes",
            category: "Footwear",
            price: 1799,
            description: "Comfortable shoes for walking trails.",
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
        },
        {
            id: 9,
            name: "Outdoor Walking Shoes",
            category: "Footwear",
            price: 1499,
            description: "Everyday outdoor walking footwear.",
            image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=600"
        },
        {
            id: 10,
            name: "Trekking Sandals",
            category: "Footwear",
            price: 899,
            description: "Lightweight sandals for outdoor use.",
            image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600"
        },
        {
            id: 11,
            name: "Camping Slippers",
            category: "Footwear",
            price: 599,
            description: "Comfortable slippers for campsite use.",
            image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600"
        },
        {
            id: 12,
            name: "Adventure Hiking Boots",
            category: "Footwear",
            price: 2799,
            description: "Supportive footwear for hiking.",
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
        },

        // CAMPING
        {
            id: 13,
            name: "Outdoor Camping Tent",
            category: "Camping",
            price: 2999,
            description: "Tent for your outdoor camping experience.",
            image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=600"
        },
        {
            id: 14,
            name: "Sleeping Bag",
            category: "Camping",
            price: 1299,
            description: "Comfortable sleeping bag for camping.",
            image: "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=600"
        },
        {
            id: 15,
            name: "Portable Camping Chair",
            category: "Camping",
            price: 999,
            description: "Foldable chair for outdoor relaxation.",
            image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=600"
        },
        {
            id: 16,
            name: "Camping Cooking Set",
            category: "Camping",
            price: 1199,
            description: "Compact cooking equipment for trips.",
            image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=600"
        },
        {
            id: 17,
            name: "Camping Lantern",
            category: "Camping",
            price: 699,
            description: "Portable light for campsites.",
            image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600"
        },
        {
            id: 18,
            name: "Portable Camping Mat",
            category: "Camping",
            price: 899,
            description: "Useful mat for outdoor camping.",
            image: "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=600"
        },

        // ACCESSORIES
        {
            id: 19,
            name: "Outdoor Compass",
            category: "Accessories",
            price: 399,
            description: "Navigation accessory for outdoor trips.",
            image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600"
        },
        {
            id: 20,
            name: "Insulated Water Bottle",
            category: "Accessories",
            price: 499,
            description: "Reusable bottle for your adventures.",
            image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600"
        },
        {
            id: 21,
            name: "LED Headlamp",
            category: "Accessories",
            price: 599,
            description: "Hands-free lighting for outdoor activities.",
            image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600"
        },
        {
            id: 22,
            name: "Travel First Aid Kit",
            category: "Accessories",
            price: 799,
            description: "Basic first aid supplies for travel.",
            image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=600"
        },
        {
            id: 23,
            name: "Trekking Sunglasses",
            category: "Accessories",
            price: 699,
            description: "Sunglasses for bright outdoor conditions.",
            image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
        },
        {
            id: 24,
            name: "Multi-purpose Travel Pouch",
            category: "Accessories",
            price: 349,
            description: "Organize small travel essentials.",
            image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=600"
        },

        // CLOTHING
        {
            id: 25,
            name: "Outdoor Trekking Jacket",
            category: "Clothing",
            price: 1799,
            description: "Light outdoor jacket for your journey.",
            image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600"
        },
        {
            id: 26,
            name: "Hiking T-Shirt",
            category: "Clothing",
            price: 599,
            description: "Comfortable outdoor T-shirt.",
            image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600"
        },
        {
            id: 27,
            name: "Outdoor Track Pants",
            category: "Clothing",
            price: 999,
            description: "Comfortable pants for outdoor activities.",
            image: "assets/shopping.jpg"
        },
        {
            id: 28,
            name: "Warm Trekking Hoodie",
            category: "Clothing",
            price: 1299,
            description: "Warm layer for cooler conditions.",
            image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600"
        },
        {
            id: 29,
            name: "Outdoor Cap",
            category: "Clothing",
            price: 399,
            description: "Cap for sunny outdoor days.",
            image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600"
        },
        {
            id: 30,
            name: "Trekking Gloves",
            category: "Clothing",
            price: 499,
            description: "Comfortable gloves for outdoor trips.",
            image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
        }
    ];

    // =========================================
    // LOCAL STORAGE
    // =========================================

    function readStorage(key) {
        try {
            const data = JSON.parse(localStorage.getItem(key) || "[]");
            return Array.isArray(data) ? data : [];
        } catch (error) {
            console.error("Could not read " + key, error);
            return [];
        }
    }

    let cart = readStorage("treksphereGearCart")
        .filter(item =>
            item &&
            Number.isFinite(Number(item.id)) &&
            Number.isFinite(Number(item.price)) &&
            Number.isFinite(Number(item.quantity)) &&
            Number(item.quantity) > 0
        );

    let orders = readStorage("treksphereGearOrders");

    // =========================================
    // HELPER FUNCTIONS
    // =========================================

    function formatPrice(amount) {
        const number = Number(amount);
        return "₹" + (Number.isFinite(number) ? number : 0).toLocaleString("en-IN");
    }

    function saveCart() {
        localStorage.setItem(
            "treksphereGearCart",
            JSON.stringify(cart)
        );
    }

    function saveOrders() {
        localStorage.setItem(
            "treksphereGearOrders",
            JSON.stringify(orders)
        );
    }

    // =========================================
    // DISPLAY PRODUCTS
    // =========================================

    function displayProducts(productList) {

        productGrid.innerHTML = "";

        if (productList.length === 0) {
            productGrid.innerHTML =
                "<p>No products found. Try another search.</p>";
            return;
        }

        productList.forEach(product => {

            const card = document.createElement("div");
            card.className = "gear-product-card";

            const image = document.createElement("img");
            image.src = product.image;
            image.alt = product.name;
            image.loading = "lazy";

            image.onerror = function () {
                this.style.display = "none";
            };

            const details = document.createElement("div");
            details.className = "gear-product-details";

            const category = document.createElement("span");
            category.textContent = product.category;

            const name = document.createElement("h3");
            name.textContent = product.name;

            const description = document.createElement("p");
            description.textContent = product.description;

            const price = document.createElement("h4");
            price.textContent = formatPrice(product.price);

            const button = document.createElement("button");
            button.className = "add-to-cart-btn";
            button.textContent = "Add to Cart";

            button.addEventListener("click", function () {
                addToCart(product.id);
            });

            details.append(category, name, description, price, button);
            card.append(image, details);
            productGrid.appendChild(card);

        });
    }

    // =========================================
    // SEARCH AND FILTER
    // =========================================

    function filterProducts() {

        const searchText = gearSearch.value.toLowerCase().trim();
        const selectedCategory = gearFilter.value;

        const filteredProducts = products.filter(product => {

            const matchesSearch =
                product.name.toLowerCase().includes(searchText) ||
                product.category.toLowerCase().includes(searchText) ||
                product.description.toLowerCase().includes(searchText);

            const matchesCategory =
                selectedCategory === "All" ||
                product.category === selectedCategory;

            return matchesSearch && matchesCategory;

        });

        displayProducts(filteredProducts);
    }

    gearSearch.addEventListener("input", filterProducts);
    gearFilter.addEventListener("change", filterProducts);

    document.querySelectorAll(".category-card").forEach(button => {

        button.addEventListener("click", function () {

            gearFilter.value = this.dataset.category;
            filterProducts();

            const productsSection = document.getElementById("products");

            if (productsSection) {
                productsSection.scrollIntoView({
                    behavior: "smooth"
                });
            }

        });

    });

    // =========================================
    // ADD TO CART
    // =========================================

    function addToCart(productId) {

        const product = products.find(item => item.id === productId);

        if (!product) return;

        const existingItem = cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }

        saveCart();
        displayCart();

    }

    // =========================================
    // CHANGE QUANTITY
    // =========================================

    function changeQuantity(productId, change) {

        const item = cart.find(item => item.id === productId);

        if (!item) return;

        item.quantity += change;

        if (item.quantity <= 0) {
            cart = cart.filter(item => item.id !== productId);
        }

        saveCart();
        displayCart();

    }

    // =========================================
    // REMOVE FROM CART
    // =========================================

    function removeFromCart(productId) {

        cart = cart.filter(item => item.id !== productId);

        saveCart();
        displayCart();

    }

    // =========================================
    // DELIVERY CHARGES
    // =========================================

    function calculateDelivery(subtotal) {

        if (subtotal === 0) {
            return 0;
        }

        if (subtotal < 1500) {
            return 149;
        }

        if (subtotal < 3000) {
            return 99;
        }

        return 0;
    }

    // =========================================
    // DISPLAY CART
    // =========================================

    function displayCart() {

        cartItems.innerHTML = "";

        let subtotal = 0;
        let totalQuantity = 0;

        if (cart.length === 0) {

            cartItems.innerHTML = `
                <p class="empty-cart">
                    Your cart is empty. Start exploring our gear!
                </p>
            `;

        } else {

            cart.forEach(item => {

                const itemTotal = Number(item.price) * Number(item.quantity);

                subtotal += itemTotal;
                totalQuantity += Number(item.quantity);

                const cartCard = document.createElement("div");
                cartCard.className = "cart-item";

                const name = document.createElement("h3");
                name.textContent = item.name || "Product";

                const price = document.createElement("p");
                price.textContent = formatPrice(item.price);

                const quantityControls = document.createElement("div");
                quantityControls.className = "quantity-controls";

                const decrease = document.createElement("button");
                decrease.textContent = "−";

                decrease.addEventListener("click", () => {
                    changeQuantity(item.id, -1);
                });

                const quantity = document.createElement("span");
                quantity.textContent = item.quantity;

                const increase = document.createElement("button");
                increase.textContent = "+";

                increase.addEventListener("click", () => {
                    changeQuantity(item.id, 1);
                });

                const remove = document.createElement("button");
                remove.className = "remove-cart-btn";
                remove.textContent = "Remove";

                remove.addEventListener("click", () => {
                    removeFromCart(item.id);
                });

                const itemTotalText = document.createElement("p");
                itemTotalText.textContent =
                    "Item Total: " + formatPrice(itemTotal);

                quantityControls.append(decrease, quantity, increase);

                cartCard.append(
                    name,
                    price,
                    quantityControls,
                    itemTotalText,
                    remove
                );

                cartItems.appendChild(cartCard);

            });

        }

        const delivery = calculateDelivery(subtotal);
        const total = subtotal + delivery;

        cartCount.textContent = totalQuantity;
        cartSubtotal.textContent = formatPrice(subtotal);

        deliveryCharge.textContent =
            delivery === 0 && subtotal > 0
                ? "FREE"
                : formatPrice(delivery);

        cartTotal.textContent = formatPrice(total);

        checkoutBtn.disabled = cart.length === 0;

        if (cart.length === 0) {
            checkoutBtn.style.opacity = "0.5";
            checkoutBtn.style.cursor = "not-allowed";
        } else {
            checkoutBtn.style.opacity = "1";
            checkoutBtn.style.cursor = "pointer";
        }

    }

    // =========================================
    // CHECKOUT SYSTEM
    // =========================================

    checkoutBtn.addEventListener("click", function () {

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        const subtotal = cart.reduce((sum, item) => {
            return sum + (Number(item.price) * Number(item.quantity));
        }, 0);

        const delivery = calculateDelivery(subtotal);
        const total = subtotal + delivery;

        const confirmed = confirm(
            "Confirm your demo order?\n\n" +
            "Subtotal: " + formatPrice(subtotal) + "\n" +
            "Delivery: " +
            (delivery === 0 ? "FREE" : formatPrice(delivery)) + "\n" +
            "Total: " + formatPrice(total)
        );

        if (!confirmed) return;

        const newOrder = {
            orderId: "TS" + Date.now(),
            date: new Date().toISOString(),

            items: cart.map(item => ({
                id: item.id,
                name: item.name,
                price: Number(item.price),
                quantity: Number(item.quantity)
            })),

            subtotal: subtotal,
            delivery: delivery,
            total: total,
            status: "Order Placed"
        };

        orders.push(newOrder);
        saveOrders();

        cart = [];
        saveCart();

        displayCart();
        displayOrderHistory();

        alert(
            "Your demo order has been placed successfully!\n" +
            "Order ID: " + newOrder.orderId
        );

        const historySection = document.getElementById("orderHistory");

        if (historySection) {
            historySection.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

    // =========================================
    // ORDER HISTORY
    // =========================================

    function displayOrderHistory() {

        const historyElement = document.getElementById("orderHistoryList");

        if (!historyElement) return;

        let savedOrders = [];

        try {
            savedOrders = JSON.parse(
                localStorage.getItem("treksphereGearOrders") || "[]"
            );

            if (!Array.isArray(savedOrders)) {
                savedOrders = [];
            }

        } catch (error) {
            console.error("Could not load Gear Store orders:", error);
            savedOrders = [];
        }

        const stages = [
            "Order Placed",
            "Confirmed",
            "Packed",
            "Shipped",
            "Delivered"
        ];

        const money = value => {
            const number = Number(value);

            return Number.isFinite(number)
                ? "₹" + number.toLocaleString("en-IN")
                : "Not available";
        };

        const getOrderDate = order => {

            const rawDate =
                order.date ||
                order.orderDate ||
                order.createdAt ||
                order.purchaseDate ||
                order.timestamp;

            if (!rawDate) {
                return "Date unavailable";
            }

            const parsedDate = new Date(rawDate);

            return Number.isNaN(parsedDate.getTime())
                ? "Date unavailable"
                : parsedDate.toLocaleDateString("en-IN");
        };

        const getItemName = item => {

            const product =
                item.product && typeof item.product === "object"
                    ? item.product
                    : {};

            return (
                item.name ||
                item.productName ||
                item.title ||
                item.gearName ||
                product.name ||
                product.productName ||
                (item.id ? `Product #${item.id}` : "Product name unavailable")
            );
        };

        const getItemPrice = item => {

            return Number(
                item.price ??
                item.unitPrice ??
                item.productPrice ??
                (item.product && item.product.price) ??
                0
            );

        };

        const getItemQuantity = item => {

            const quantity = Number(
                item.quantity ??
                item.qty ??
                item.count ??
                1
            );

            return Number.isFinite(quantity) && quantity > 0
                ? quantity
                : 1;
        };

        if (savedOrders.length === 0) {

            historyElement.innerHTML = `
                <p class="empty-history">
                    You haven't placed any orders yet.
                </p>
            `;

            return;
        }

        historyElement.innerHTML = savedOrders.map(order => {

            const status = order.status || "Order Placed";
            const currentStage = stages.indexOf(status);
            const cancelled = status === "Cancelled";

            const items = Array.isArray(order.items)
                ? order.items
                : [];

            const subtotalValue = Number(
                order.subtotal ??
                order.subTotal ??
                order.itemsTotal ??
                0
            );

            const totalValue = Number(
                order.total ??
                order.grandTotal ??
                subtotalValue
            );

            const storedDelivery =
                order.delivery ??
                order.deliveryCharge ??
                order.deliveryFee ??
                order.shipping ??
                order.shippingCharge;

            const deliveryValue =
                storedDelivery === undefined || storedDelivery === null
                    ? Math.max(0, totalValue - subtotalValue)
                    : Number(storedDelivery);

            const cancellationCharge =
                order.cancellationCharge ??
                order.cancelCharge ??
                order.cancellationFee;

            const refundAmount =
                order.refundAmount ??
                order.refund ??
                (
                    cancellationCharge !== undefined
                        ? totalValue - Number(cancellationCharge)
                        : undefined
                );

            const orderIdentifier = String(
                order.orderId || order.id || "Not available"
            );

            return `
                <div class="gear-order-card">

                    <div class="order-header">

                        <h3>Order #${orderIdentifier}</h3>

                        <span class="order-status ${cancelled ? "cancelled" : "placed"}">
                            ${status}
                        </span>

                    </div>

                    <p>
                        <strong>Date:</strong>
                        ${getOrderDate(order)}
                    </p>

                    <div class="order-products">

                        ${
                            items.length
                                ? items.map(item => {

                                    const quantity = getItemQuantity(item);
                                    const price = getItemPrice(item);

                                    return `
                                        <p>
                                            ${getItemName(item)} × ${quantity}
                                            — ${money(price * quantity)}
                                        </p>
                                    `;

                                }).join("")
                                : "<p>Order item details are unavailable.</p>"
                        }

                    </div>

                    <p>
                        <strong>Subtotal:</strong>
                        ${money(subtotalValue)}
                    </p>

                    <p>
                        <strong>Delivery:</strong>
                        ${
                            deliveryValue === 0
                                ? "FREE"
                                : money(deliveryValue)
                        }
                    </p>

                    <h3>Total: ${money(totalValue)}</h3>

                    ${
                        cancelled
                            ? `

                                <div class="cancellation-details">

                                    <p>
                                        Cancellation Charge:

                                        <strong>
                                            ${
                                                cancellationCharge === undefined
                                                    ? "Not recorded"
                                                    : money(cancellationCharge)
                                            }
                                        </strong>
                                    </p>

                                    <p>
                                        Refund Amount:

                                        <strong>
                                            ${
                                                refundAmount === undefined
                                                    ? "Not recorded"
                                                    : money(refundAmount)
                                            }
                                        </strong>
                                    </p>

                                </div>

                                <p class="cancelled-message">
                                    This order has been cancelled.
                                </p>

                            `
                            : `

                                <h4 class="tracking-heading">
                                    Order Tracking
                                </h4>

                                <div class="tracking-timeline">

                                    ${
                                        stages.map((stage, index) => `

                                            <div class="tracking-step ${
                                                index <= currentStage
                                                    ? "completed"
                                                    : ""
                                            }">

                                                <div class="tracking-dot">
                                                    ${
                                                        index < currentStage
                                                            ? "✓"
                                                            : index + 1
                                                    }
                                                </div>

                                                <span>${stage}</span>

                                            </div>

                                        `).join("")
                                    }

                                </div>

                                ${
                                    currentStage >= 0 && currentStage < 4
                                        ? `

                                            <button
                                                class="demo-status-btn"
                                                onclick="advanceGearOrder('${orderIdentifier.replace(/'/g, "\\'")}')">

                                                Update Demo Status

                                                <i class="fa-solid fa-arrow-right"></i>

                                            </button>

                                        `
                                        : currentStage === 4
                                            ? `

                                                <p class="delivered-message">
                                                    Your order has been delivered!
                                                </p>

                                            `
                                            : ""
                                }

                                ${
                                    currentStage >= 0 && currentStage < 3
                                        ? `

                                            <button
                                                class="cancel-order-btn"
                                                onclick="cancelGearOrder('${orderIdentifier.replace(/'/g, "\\'")}')">

                                                <i class="fa-solid fa-xmark"></i>

                                                Cancel Order

                                            </button>

                                        `
                                        : ""
                                }

                            `
                    }

                </div>
            `;

        }).join("");

    }

    // =========================================
    // UPDATE DEMO ORDER STATUS
    // =========================================

    function advanceGearOrder(orderId) {

        const stages = [
            "Order Placed",
            "Confirmed",
            "Packed",
            "Shipped",
            "Delivered"
        ];

        let savedOrders = [];

        try {

            savedOrders = JSON.parse(
                localStorage.getItem("treksphereGearOrders") || "[]"
            );

            if (!Array.isArray(savedOrders)) {
                savedOrders = [];
            }

        } catch (error) {

            alert("Could not load your orders. Please refresh the page.");
            return;

        }

        const order = savedOrders.find(item =>
            String(item.orderId || item.id) === String(orderId)
        );

        if (!order) {
            alert("Order not found!");
            return;
        }

        const currentIndex = stages.indexOf(
            order.status || "Order Placed"
        );

        if (currentIndex < 0 || currentIndex >= stages.length - 1) {
            return;
        }

        order.status = stages[currentIndex + 1];

        localStorage.setItem(
            "treksphereGearOrders",
            JSON.stringify(savedOrders)
        );

        displayOrderHistory();

    }

    window.advanceGearOrder = advanceGearOrder;

    // =========================================
    // CANCEL ORDER SYSTEM
    // =========================================

    function cancelGearOrder(orderId) {

        let savedOrders = [];

        try {

            savedOrders = JSON.parse(
                localStorage.getItem("treksphereGearOrders") || "[]"
            );

            if (!Array.isArray(savedOrders)) {
                savedOrders = [];
            }

        } catch (error) {

            alert("Could not load your orders. Please refresh the page.");
            return;

        }

        const order = savedOrders.find(item =>
            String(item.orderId || item.id) === String(orderId)
        );

        if (!order) {
            alert("Order not found!");
            return;
        }

        // DEMO CANCELLATION POLICY
        const charges = {
            "Order Placed": 0,
            "Confirmed": 0.05,
            "Packed": 0.10
        };

        const status = order.status || "Order Placed";

        if (!(status in charges)) {

            alert("This order cannot be cancelled at this stage.");
            return;

        }

        const orderTotal = Number(
            order.total ??
            order.grandTotal ??
            0
        );

        const cancellationCharge = Math.round(
            orderTotal * charges[status]
        );

        const refundAmount = orderTotal - cancellationCharge;

        const confirmed = confirm(

            `Order Total: ₹${orderTotal}\n` +
            `Cancellation Charge: ₹${cancellationCharge}\n` +
            `Refund Amount: ₹${refundAmount}\n\n` +
            `Do you want to cancel this demo order?`

        );

        if (!confirmed) return;

        order.status = "Cancelled";
        order.cancellationCharge = cancellationCharge;
        order.refundAmount = refundAmount;

        localStorage.setItem(
            "treksphereGearOrders",
            JSON.stringify(savedOrders)
        );

        displayOrderHistory();

        alert(

            `Demo order cancelled successfully!\n` +
            `Cancellation Charge: ₹${cancellationCharge}\n` +
            `Refund Amount: ₹${refundAmount}`

        );

    }

    window.cancelGearOrder = cancelGearOrder;

    // =========================================
    // INITIALIZE STORE
    // =========================================

    displayProducts(products);
    displayCart();
    displayOrderHistory();

});