// ========================================
// BMW SHOWROOM - FULL FRONTEND JAVASCRIPT
// ========================================

const API_BASE_URL = "http://localhost:8080/api";

let cars = [];
let cart = [];
let selectedCar = null;


// ========================================
// FALLBACK BMW CAR DATA
// ========================================

const fallbackCars = [
    {
        id: 1,
        name: "BMW X1",
        category: "SUV",
        price: 5200000,
        rating: 4.6,
        reviews: 128,
        description: "A premium compact SUV with comfort, technology and everyday versatility.",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85"
    },
    {
        id: 2,
        name: "BMW X3",
        category: "SUV",
        price: 6800000,
        rating: 4.7,
        reviews: 156,
        description: "A dynamic luxury SUV designed for performance and adventure.",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85"
    },
    {
        id: 3,
        name: "BMW X5",
        category: "SUV",
        price: 9800000,
        rating: 4.8,
        reviews: 220,
        description: "A powerful luxury SUV combining premium comfort and performance.",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=85"
    },
    {
        id: 4,
        name: "BMW X7",
        category: "Luxury",
        price: 13500000,
        rating: 4.9,
        reviews: 175,
        description: "A flagship luxury SUV offering exceptional space and refinement.",
        image: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=85"
    },
    {
        id: 5,
        name: "BMW 2 Series",
        category: "Sedan",
        price: 4600000,
        rating: 4.5,
        reviews: 112,
        description: "A sporty and stylish BMW designed for an exciting driving experience.",
        image: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1200&q=85"
    },
    {
        id: 6,
        name: "BMW 3 Series",
        category: "Sedan",
        price: 7200000,
        rating: 4.8,
        reviews: 340,
        description: "The iconic sports sedan delivering luxury, technology and performance.",
        image: "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=1200&q=85"
    },
    {
        id: 7,
        name: "BMW 5 Series",
        category: "Sedan",
        price: 7500000,
        rating: 4.7,
        reviews: 265,
        description: "Executive luxury with advanced technology and a refined driving experience.",
        image: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=85"
    },
    {
        id: 8,
        name: "BMW 7 Series",
        category: "Luxury",
        price: 18500000,
        rating: 4.9,
        reviews: 198,
        description: "The ultimate BMW luxury sedan with exceptional comfort and innovation.",
        image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=85"
    },
    {
        id: 9,
        name: "BMW i4",
        category: "Electric",
        price: 7600000,
        rating: 4.7,
        reviews: 189,
        description: "An all-electric BMW Gran Coupe combining sustainability and performance.",
        image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1200&q=85"
    },
    {
        id: 10,
        name: "BMW i5",
        category: "Electric",
        price: 12500000,
        rating: 4.8,
        reviews: 145,
        description: "A modern electric luxury sedan with advanced technology and comfort.",
        image: "https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&w=1200&q=85"
    },
    {
        id: 11,
        name: "BMW i7",
        category: "Electric",
        price: 21000000,
        rating: 4.9,
        reviews: 122,
        description: "A flagship electric luxury sedan with a futuristic driving experience.",
        image: "https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=1200&q=85"
    },
    {
        id: 12,
        name: "BMW iX",
        category: "Electric",
        price: 14500000,
        rating: 4.8,
        reviews: 178,
        description: "A futuristic electric SUV with impressive technology and spacious comfort.",
        image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=85"
    },
    {
        id: 13,
        name: "BMW M2",
        category: "M Series",
        price: 10200000,
        rating: 4.8,
        reviews: 215,
        description: "A compact high-performance sports coupe built for driving enthusiasts.",
        image: "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1200&q=85"
    },
    {
        id: 14,
        name: "BMW M3",
        category: "M Series",
        price: 14500000,
        rating: 4.9,
        reviews: 310,
        description: "Track-inspired engineering combined with everyday practicality.",
        image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=85"
    },
    {
        id: 15,
        name: "BMW M4",
        category: "M Series",
        price: 15500000,
        rating: 4.9,
        reviews: 285,
        description: "A powerful high-performance coupe with aggressive styling.",
        image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1200&q=85"
    },
    {
        id: 16,
        name: "BMW M5",
        category: "M Series",
        price: 20000000,
        rating: 4.9,
        reviews: 275,
        description: "Executive luxury combined with extreme high-performance engineering.",
        image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=85"
    },
    {
        id: 17,
        name: "BMW Z4",
        category: "Luxury",
        price: 9200000,
        rating: 4.7,
        reviews: 167,
        description: "An open-top roadster designed for a pure and exciting driving experience.",
        image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=85"
    },
    {
        id: 18,
        name: "BMW XM",
        category: "Luxury",
        price: 26000000,
        rating: 4.8,
        reviews: 110,
        description: "A bold high-performance luxury SUV with a commanding presence.",
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=85"
    },
    {
        id: 19,
        name: "BMW X4",
        category: "SUV",
        price: 7500000,
        rating: 4.6,
        reviews: 143,
        description: "A sporty coupe-inspired SUV with modern luxury and performance.",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=85"
    },
    {
        id: 20,
        name: "BMW X6",
        category: "SUV",
        price: 11000000,
        rating: 4.8,
        reviews: 198,
        description: "A powerful Sports Activity Coupe combining style and performance.",
        image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=85"
    }
];


// ========================================
// LOAD CARS
// ========================================

async function loadCars() {
    try {
        const response = await fetch(`${API_BASE_URL}/cars`);

        if (!response.ok) {
            throw new Error("Backend not available");
        }

        const data = await response.json();

        if (!data || data.length === 0) {
            cars = fallbackCars;
        } else {
            cars = data;
        }

    } catch (error) {
        console.log("Using frontend fallback car data");
        cars = fallbackCars;
    }

    displayCars(cars);
}


// ========================================
// DISPLAY CARS
// ========================================

function displayCars(carList) {
    const container = document.getElementById("carContainer");

    if (!container) return;

    if (!carList || carList.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1/-1; text-align:center; padding:40px;">
                <h2>No BMW models found</h2>
                <p>Try searching for another model.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = carList.map(car => `
        <div class="car-card">

            <div class="car-image">
                <img
                    src="${car.image}"
                    alt="${car.name}"
                    loading="lazy"
                    referrerpolicy="no-referrer"
                    onerror="this.style.display='none';"
                >
            </div>

            <div class="car-details">

                <span class="category">
                    ${car.category}
                </span>

                <h2>${car.name}</h2>

                <p class="car-description">
                    ${car.description}
                </p>

                <div class="price">
                    ₹${Number(car.price).toLocaleString("en-IN")}
                </div>

                <div class="rating">
                    <span>★ ${car.rating}</span>
                    <span>(${car.reviews} Reviews)</span>
                </div>

                <div class="card-buttons">

                    <button
                        class="details-btn"
                        onclick="viewDetails(${car.id})"
                    >
                        View Details
                    </button>

                    <button
                        class="cart-btn"
                        onclick="addToCart(${car.id})"
                    >
                        <i class="fa-solid fa-cart-plus"></i>
                        Add to Cart
                    </button>

                </div>

            </div>

        </div>
    `).join("");
}


// ========================================
// SEARCH
// ========================================

function searchCars() {
    const keyword = document
        .getElementById("searchInput")
        .value
        .trim()
        .toLowerCase();

    const filteredCars = cars.filter(car =>
        car.name.toLowerCase().includes(keyword) ||
        car.category.toLowerCase().includes(keyword)
    );

    displayCars(filteredCars);

    document
        .getElementById("models")
        .scrollIntoView({
            behavior: "smooth"
        });
}


// ========================================
// FILTER CARS
// ========================================

function filterCars(category) {

    document
        .querySelectorAll(".filter-btn")
        .forEach(button => {

            button.classList.remove("active");

            if (
                button.innerText.trim().toLowerCase() ===
                category.toLowerCase()
            ) {
                button.classList.add("active");
            }
        });

    if (category === "All") {
        displayCars(cars);
    } else {

        const filteredCars = cars.filter(car =>
            car.category.toLowerCase() ===
            category.toLowerCase()
        );

        displayCars(filteredCars);
    }

    document
        .getElementById("models")
        .scrollIntoView({
            behavior: "smooth"
        });
}


// ========================================
// VIEW DETAILS
// ========================================

function viewDetails(carId) {

    const car = cars.find(
        car => Number(car.id) === Number(carId)
    );

    if (!car) return;

    const detailsContent =
        document.getElementById("carDetailsContent");

    detailsContent.innerHTML = `

        <img
            class="details-image"
            src="${car.image}"
            alt="${car.name}"
        >

        <span class="category">
            ${car.category}
        </span>

        <h2 style="margin:10px 0;">
            ${car.name}
        </h2>

        <p class="car-description">
            ${car.description}
        </p>

        <h3 class="price">
            ₹${Number(car.price).toLocaleString("en-IN")}
        </h3>

        <div class="rating">
            ★ ${car.rating}
            (${car.reviews} Reviews)
        </div>

        <button
            class="primary-button"
            onclick="closeDetails(); addToCart(${car.id});"
        >
            Add to Cart
        </button>
    `;

    document
        .getElementById("detailsModal")
        .style
        .display = "flex";
}


// ========================================
// CLOSE DETAILS
// ========================================

function closeDetails() {
    document
        .getElementById("detailsModal")
        .style
        .display = "none";
}


// ========================================
// ADD TO CART
// ========================================

async function addToCart(carId) {

    const car = cars.find(
        car => Number(car.id) === Number(carId)
    );

    if (!car) return;

    const alreadyExists = cart.some(
        item => Number(item.id) === Number(car.id)
    );

    if (alreadyExists) {
        alert(`${car.name} is already in your cart`);
        return;
    }

    cart.push(car);

    updateCartCount();

    try {
        await fetch(`${API_BASE_URL}/cart`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(car)
        });
    } catch (error) {
        console.log("Cart stored temporarily in frontend");
    }

    alert(`${car.name} added to cart!`);
}


// ========================================
// UPDATE CART COUNT
// ========================================

function updateCartCount() {

    const cartCount =
        document.getElementById("cartCount");

    if (cartCount) {
        cartCount.innerText = cart.length;
    }
}


// ========================================
// OPEN CART
// ========================================

function openCart() {

    const cartItems =
        document.getElementById("cartItems");

    const cartTotal =
        document.getElementById("cartTotal");

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p style="text-align:center; padding:30px; color:#666;">
                Your cart is empty.
            </p>
        `;

        cartTotal.innerText = "₹0";

    } else {

        cartItems.innerHTML =
            cart.map(car => `

                <div class="cart-item">

                    <img
                        src="${car.image}"
                        alt="${car.name}"
                    >

                    <div class="cart-info">

                        <h3>${car.name}</h3>

                        <p>
                            ₹${Number(car.price)
                                .toLocaleString("en-IN")}
                        </p>

                    </div>

                    <button
                        class="remove-btn"
                        onclick="removeFromCart(${car.id})"
                    >
                        Remove
                    </button>

                </div>

            `).join("");

        const total = cart.reduce(
            (sum, car) =>
                sum + Number(car.price),
            0
        );

        cartTotal.innerText =
            `₹${total.toLocaleString("en-IN")}`;
    }

    document
        .getElementById("cartModal")
        .style
        .display = "flex";
}


// ========================================
// CLOSE CART
// ========================================

function closeCart() {

    document
        .getElementById("cartModal")
        .style
        .display = "none";
}


// ========================================
// REMOVE FROM CART
// ========================================

function removeFromCart(carId) {

    cart = cart.filter(
        car =>
            Number(car.id) !== Number(carId)
    );

    updateCartCount();

    openCart();
}


// ========================================
// PROCEED TO BOOKING
// ========================================

function proceedToBooking() {

    if (cart.length === 0) {

        alert(
            "Your cart is empty. Please add a BMW first."
        );

        return;
    }

    selectedCar = cart[0];

    document
        .getElementById("selectedCarText")
        .innerText =
        `Selected Car: ${selectedCar.name}`;

    closeCart();

    document
        .getElementById("bookingModal")
        .style
        .display = "flex";
}


// ========================================
// CLOSE BOOKING
// ========================================

function closeBooking() {

    document
        .getElementById("bookingModal")
        .style
        .display = "none";
}


// ========================================
// CLEAR ERRORS
// ========================================

function clearErrors() {

    const errorIds = [
        "nameError",
        "emailError",
        "phoneError",
        "addressError",
        "pincodeError",
        "dateError"
    ];

    errorIds.forEach(id => {

        const errorElement =
            document.getElementById(id);

        if (errorElement) {
            errorElement.innerText = "";
        }
    });
}


// ========================================
// SUBMIT BOOKING
// ========================================

async function submitBooking(event) {

    event.preventDefault();

    clearErrors();

    const name =
        document.getElementById("name")
            .value.trim();

    const email =
        document.getElementById("email")
            .value.trim();

    const phone =
        document.getElementById("phone")
            .value.trim();

    const address =
        document.getElementById("address")
            .value.trim();

    const city =
        document.getElementById("city")
            .value.trim();

    const pincode =
        document.getElementById("pincode")
            .value.trim();

    const testDriveDate =
        document.getElementById("testDriveDate")
            .value;

    let isValid = true;

    if (name.length < 3) {

        document
            .getElementById("nameError")
            .innerText =
            "Please enter a valid name.";

        isValid = false;
    }

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        document
            .getElementById("emailError")
            .innerText =
            "Please enter a valid email.";

        isValid = false;
    }

    const phonePattern =
        /^[0-9]{10}$/;

    if (!phonePattern.test(phone)) {

        document
            .getElementById("phoneError")
            .innerText =
            "Phone number must contain 10 digits.";

        isValid = false;
    }

    if (address.length < 10) {

        document
            .getElementById("addressError")
            .innerText =
            "Please enter a complete address.";

        isValid = false;
    }

    const pincodePattern =
        /^[0-9]{6}$/;

    if (!pincodePattern.test(pincode)) {

        document
            .getElementById("pincodeError")
            .innerText =
            "Pincode must contain 6 digits.";

        isValid = false;
    }

    if (!testDriveDate) {

        document
            .getElementById("dateError")
            .innerText =
            "Please select a test drive date.";

        isValid = false;

    } else {

        const selectedDate =
            new Date(testDriveDate);

        const today =
            new Date();

        today.setHours(0, 0, 0, 0);

        if (selectedDate < today) {

            document
                .getElementById("dateError")
                .innerText =
                "Please select a future date.";

            isValid = false;
        }
    }

    if (!isValid) return;

    const bookingData = {
        customerName: name,
        email: email,
        phone: phone,
        address: address,
        city: city,
        pincode: pincode,
        testDriveDate: testDriveDate
    };

    try {

        if (selectedCar) {

            const response =
                await fetch(
                    `${API_BASE_URL}/bookings?carId=${selectedCar.id}`,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body:
                            JSON.stringify(bookingData)
                    }
                );

            if (!response.ok) {
                throw new Error(
                    "Booking API failed"
                );
            }
        }

    } catch (error) {

        console.log(
            "Backend booking unavailable. Frontend validation successful."
        );
    }

    closeBooking();

    document
        .getElementById("successModal")
        .style
        .display = "flex";

    document
        .getElementById("bookingForm")
        .reset();
}


// ========================================
// CLOSE SUCCESS
// ========================================

function closeSuccess() {

    document
        .getElementById("successModal")
        .style
        .display = "none";

    cart = [];
    selectedCar = null;

    updateCartCount();

    document
        .getElementById("models")
        .scrollIntoView({
            behavior: "smooth"
        });
}


// ========================================
// EVENT LISTENERS + INITIAL LOAD
// ========================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const searchInput =
            document.getElementById("searchInput");

        if (searchInput) {

            searchInput.addEventListener(
                "input",
                searchCars
            );

            searchInput.addEventListener(
                "keypress",
                event => {

                    if (event.key === "Enter") {
                        searchCars();
                    }

                }
            );
        }

        loadCars();
    }
);


// ========================================
// CLOSE MODALS WHEN CLICKING OUTSIDE
// ========================================

window.onclick = function(event) {

    const modals = [
        "detailsModal",
        "cartModal",
        "bookingModal",
        "successModal"
    ];

    modals.forEach(id => {

        const modal =
            document.getElementById(id);

        if (event.target === modal) {
            modal.style.display = "none";
        }

    });
};