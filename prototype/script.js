
let products = [];
let totalSales = 0;

function addProduct() {
    const name = document.getElementById("productName").value.trim();
    const quantity = Number(document.getElementById("quantity").value);
    const price = Number(document.getElementById("price").value);

    if (!name || !Number.isInteger(quantity) || quantity < 0 ||
        !Number.isFinite(price) || price <= 0) {
        alert("Enter valid product details and price.");
        return;
    }

    products.push({ name, quantity, price });

    document.getElementById("productName").value = "";
    document.getElementById("quantity").value = "";
    document.getElementById("price").value = "";

    displayProducts();
}

function displayProducts() {
    const list = document.getElementById("productList");
    list.innerHTML = "";

    products.forEach((product, index) => {
        const item = document.createElement("li");

        item.textContent =
            `${product.name} | Stock: ${product.quantity} | Price: ₹${product.price} `;

        const sellButton = document.createElement("button");
        sellButton.textContent = "Sell 1";
        sellButton.onclick = () => sellProduct(index);

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = () => editProduct(index);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteProduct(index);

        item.appendChild(sellButton);
        item.appendChild(editButton);
        item.appendChild(deleteButton);

        list.appendChild(item);
    });

    document.getElementById("products").textContent = products.length;

    document.getElementById("sales").textContent =
        "₹" + totalSales.toFixed(2);

    document.getElementById("stock").textContent =
        products.filter(p => p.quantity <= 5).length;
}

function sellProduct(index) {
    if (products[index].quantity <= 0) {
        alert("Product is out of stock!");
        return;
    }

    products[index].quantity--;
    totalSales += products[index].price;

    displayProducts();
}

function editProduct(index) {
    const name = prompt("Enter product name:", products[index].name);
    if (name === null || !name.trim()) return;

    const quantity = prompt("Enter quantity:", products[index].quantity);
    if (quantity === null || quantity.trim() === "") return;

    const price = prompt("Enter price:", products[index].price);
    if (price === null || price.trim() === "") return;

    const q = Number(quantity);
    const p = Number(price);

    if (!Number.isInteger(q) || q < 0 ||
        !Number.isFinite(p) || p <= 0) {
        alert("Invalid quantity or price.");
        return;
    }

    products[index].name = name.trim();
    products[index].quantity = q;
    products[index].price = p;

    displayProducts();
}

function deleteProduct(index) {
    if (confirm("Delete this product?")) {
        products.splice(index, 1);
        displayProducts();
    }
}
