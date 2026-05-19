const api = "http://localhost:5000/products";

async function getProducts() {

    const res = await fetch(api);

    const products = await res.json();

    const productList =
        document.getElementById("productList");

    productList.innerHTML = "";

    products.forEach(product => {

        const div = document.createElement("div");

        div.className = "product";

        div.innerHTML = `
            <h3>${product.name}</h3>
            <p>Price: ₹${product.price}</p>
            <button>Add to Cart</button>
        `;

        productList.appendChild(div);
    });
}

async function addProduct() {

    const name =
        document.getElementById("name").value;

    const price =
        document.getElementById("price").value;

    await fetch(api, {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name,
            price
        })
    });

    getProducts();
}

getProducts();