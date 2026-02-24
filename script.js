class Product {
    constructor(code, name, description, quantity, cost) {
        this.code = code;
        this.name = name;
        this.description = description;
        this.quantity = quantity;
        this.cost = cost;
    }
}

class Inventory {
    constructor() {
        this.products = new Map();
    }
    addProduct(product) {
        if (this.products.has(product.code)) {
            throw new Error("Error: This product code already exists.");
        }
        if (product.quantity <= 0 || product.cost <= 0) {
            throw new Error("Error: Quantity and Cost must be greater than 0.");
        }
        this.products.set(product.code, product);
        return true;
    }
}

const myInventory = new Inventory();
const form = document.getElementById("productForm");
const messageBox = document.getElementById("message");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const code = document.getElementById("code").value;
    const name = document.getElementById("name").value;
    const description = document.getElementById("description").value;
    const quantity = Number(document.getElementById("quantity").value);
    const cost = Number(document.getElementById("cost").value);

    const newProduct = new Product(code, name, description, quantity, cost);

    try {
        myInventory.addProduct(newProduct);
        displayMessage("Product added successfully!", "success");
        form.reset();
        
        console.log("Current Inventory:", Array.from(myInventory.products.values()));
    } catch (error) {
        displayMessage(error.message, "error");
    }
});

function displayMessage(text, type) {
    messageBox.textContent = text;
    
    messageBox.classList.remove("success", "error"); 
    messageBox.classList.add(type);
    
    messageBox.style.display = "block";

    setTimeout(() => {
        messageBox.style.display = "none";
        messageBox.classList.remove(type);
    }, 3000);
}