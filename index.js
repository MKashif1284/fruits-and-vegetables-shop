function goToMain() {
    localStorage.setItem("name", document.getElementById("name").value);
    localStorage.setItem("email", document.getElementById("email").value);

    window.location.href = "main.html";
}
let count = 1
const products = [
    { id: 1, name: "Apple", price: 120, image: `./images/fruits/${count++}.jpg` },
    { id: 2, name: "Banana", price: 60, image: `./images/fruits/${count++}.jpg` },
    { id: 3, name: "Orange", price: 100, image: `./images/fruits/${count++}.jpg` },
    { id: 4, name: "Mango", price: 200, image: `./images/fruits/${count++}.jpg` },
    { id: 5, name: "Grapes", price: 150, image: `./images/fruits/${count++}.jpg` },
    { id: 6, name: "Pineapple", price: 180, image: `./images/fruits/${count++}.jpg` },
    { id: 7, name: "Strawberry", price: 250, image: `./images/fruits/${count++}.jpg` },
    { id: 8, name: "Watermelon", price: 90, image: `./images/fruits/${count++}.jpg` },
    { id: 9, name: "Papaya", price: 70, image: `./images/fruits/${count++}.jpg` },
    { id: 10, name: "Kiwi", price: 300, image: `./images/fruits/${count++}.jpg` },
    { id: 11, name: "Peach", price: 220, image: `./images/fruits/${count++}.jpg` },
    { id: 12, name: "Pear", price: 140, image: `./images/fruits/${count++}.jpg` },
    { id: 13, name: "Cherry", price: 400, image: `./images/fruits/${count++}.jpg` },
    { id: 14, name: "Pomegranate", price: 260, image: `./images/fruits/${count++}.jpg` },
    { id: 15, name: "Guava", price: 80, image: `./images/fruits/${count++}.jpg` },
    { id: 16, name: "Lychee", price: 350, image: `./images/fruits/${count++}.jpg` },
    { id: 17, name: "Blueberry", price: 500, image: `./images/fruits/${count++}.jpg` },
    { id: 18, name: "Avocado", price: 280, image: `./images/fruits/${count++}.jpg` },
    { id: 19, name: "Fig", price: 320, image: `./images/fruits/${count++}.jpg` },
    { id: 20, name: "Coconut", price: 110, image: `./images/fruits/${count++}.jpg` },
    { id: 21, name: "Tomato", price: 50, image: `./images/vegetables/${count++}.jpg` },
    { id: 22, name: "Potato", price: 40, image: `./images/vegetables/${count++}.jpg` },
    { id: 23, name: "Onion", price: 60, image: `./images/vegetables/${count++}.jpg` },
    { id: 24, name: "Carrot", price: 70, image: `./images/vegetables/${count++}.jpg` },
    { id: 25, name: "Cucumber", price: 55, image: `./images/vegetables/${count++}.jpg` },
    { id: 26, name: "Spinach", price: 30, image: `./images/vegetables/${count++}.jpg` },
    { id: 27, name: "Cabbage", price: 45, image: `./images/vegetables/${count++}.jpg` },
    { id: 28, name: "Cauliflower", price: 65, image: `./images/vegetables/${count++}.jpg` },
    { id: 29, name: "Broccoli", price: 120, image: `./images/vegetables/${count++}.jpg` },
    { id: 30, name: "Capsicum", price: 90, image: `./images/vegetables/${count++}.jpg` },
    { id: 31, name: "Eggplant", price: 75, image: `./images/vegetables/${count++}.jpg` },
    { id: 32, name: "Garlic", price: 100, image: `./images/vegetables/${count++}.jpg` },
    { id: 33, name: "Ginger", price: 130, image: `./images/vegetables/${count++}.jpg` },
    { id: 34, name: "Radish", price: 35, image: `./images/vegetables/${count++}.jpg` },
    { id: 35, name: "Lettuce", price: 85, image: `./images/vegetables/${count++}.jpg` },
    { id: 36, name: "Pumpkin", price: 95, image: `./images/vegetables/${count++}.jpg` },
    { id: 37, name: "Peas", price: 110, image: `./images/vegetables/${count++}.jpg` },
    { id: 38, name: "Green Beans", price: 80, image: `./images/vegetables/${count++}.jpg` },
    { id: 39, name: "Corn", price: 60, image: `./images/vegetables/${count++}.jpg` },
    { id: 40, name: "Turnip", price: 50, image: `./images/vegetables/${count++}.jpg` }
];


document.getElementById("user").innerText =
    "Welcome " + localStorage.getItem("name") +
    " || " + localStorage.getItem("email");

let cart = [];

function display(data) {
    let html = "";

    data.forEach(p => {
        html += `
      <div class="card">
        <img src="${p.image}" />
        <h4>${p.name}</h4>
        <p>Rs: ${p.price}</p>
        <button onclick="addCart(${p.id})">Add to Cart</button>
      </div>
    `;
    });

    document.getElementById("List").innerHTML = html;
}

display(products);


function search() {
    let val = document.getElementById("searchBox").value.toLowerCase();

    let filtered = products.filter(p =>
        p.name.toLowerCase().includes(val)
    );

    display(filtered);
}

function addCart(id) {
    let item = products.find(p => p.id === id);

    cart.push(item);
    renderCart();
}

function renderCart() {
    let html = "";

    cart.forEach(c => {
        html += `<li>${c.name} - Rs ${c.price}</li>`;
    });

    document.getElementById("cart").innerHTML = html;
}