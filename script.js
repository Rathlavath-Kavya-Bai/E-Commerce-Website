// ===============================
// ShopEasy E-Commerce JavaScript
// ===============================


// Get existing cart from Local Storage

let cart = JSON.parse(localStorage.getItem("cart")) || [];


// ===============================
// Add Product To Cart
// ===============================

function addToCart(productName, productPrice, productImage){

    let product = {

        name: productName,
        price: productPrice,
        image: productImage,
        quantity: 1

    };


    // Check if product already exists

    let existingProduct = cart.find(
        item => item.name === productName
    );


    if(existingProduct){

        existingProduct.quantity++;

    }

    else{

        cart.push(product);

    }


    saveCart();


    alert(productName + " added to cart 🛒");

}



// ===============================
// Save Cart
// ===============================

function saveCart(){

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}



// ===============================
// Display Cart Items
// ===============================
// ===============================
// Display Cart Items
// ===============================

function displayCart(){

    let cartContainer = document.getElementById("cart-items");

    let totalElement = document.getElementById("total-price");


    // Check if cart page exists
    if(!cartContainer){
        return;
    }


    // Clear previous items
    cartContainer.innerHTML = "";


    let total = 0;


    // Empty cart condition

    if(cart.length === 0){

        cartContainer.innerHTML =
        `
        <h3 style="text-align:center;">
        Your cart is empty 🛒
        </h3>
        `;


        if(totalElement){
            totalElement.innerHTML = "$0";
        }


        return;
    }



    // Display cart products

    cart.forEach((item,index)=>{


        total += item.price * item.quantity;



        cartContainer.innerHTML +=

        `

        <div class="cart-item">


            <div>

                <h3>${item.name}</h3>

                <p>
                Price: $${item.price}
                </p>

                <p>
                Quantity: ${item.quantity}
                </p>

            </div>


            <button 
            class="remove-btn"
            onclick="removeItem(${index})">

            Remove

            </button>


        </div>

        `;


    });



    // Display total price

    totalElement.innerHTML =
    "$" + total;


}



    cart.forEach((item,index)=>{


        total += item.price * item.quantity;



        let cartItem =
        document.createElement("div");


        cartItem.classList.add("cart-item");



        cartItem.innerHTML = `

        <div>

        <h3>${item.name}</h3>

        <p>
        Price: $${item.price}
        </p>

        <p>
        Quantity: ${item.quantity}
        </p>

        </div>


        <button 
        class="remove-btn"
        onclick="removeItem(${index})">

        Remove

        </button>

        `;



        cartContainer.appendChild(cartItem);



    });



    totalElement.innerHTML =
    "$" + total;



}



// ===============================
// Remove Product
// ===============================


function removeItem(index){


    cart.splice(index,1);


    saveCart();


    displayCart();


}



// ===============================
// Clear Entire Cart
// ===============================


function clearCart(){


    cart=[];


    saveCart();


    displayCart();


}



// ===============================
// Load Cart Automatically
// ===============================


window.onload=function(){

    displayCart();

};