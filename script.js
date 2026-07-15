/*=========================================
        VELVET BREW
        PART 1 - WISHLIST
=========================================*/

const wishlistButtons = document.querySelectorAll(".wishlist");

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

/*=========================
    LOAD HEARTS
=========================*/

wishlistButtons.forEach((button)=>{

    const name = button.dataset.name;

    const exists = wishlist.find(item => item.name === name);

    if(exists){

        button.classList.add("active");

        button.innerHTML = '<i class="fa-solid fa-heart"></i>';

    }

});

/*=========================
    CLICK HEART
=========================*/

wishlistButtons.forEach((button)=>{

button.addEventListener("click",()=>{

const product={

name:button.dataset.name,

price:button.dataset.price,

image:button.dataset.image,

category:button.dataset.category

};

const index=wishlist.findIndex(item=>item.name===product.name);

if(index===-1){

wishlist.push(product);

button.classList.add("active");

button.innerHTML='<i class="fa-solid fa-heart"></i>';

}else{

wishlist.splice(index,1);

button.classList.remove("active");

button.innerHTML='<i class="fa-regular fa-heart"></i>';

}

localStorage.setItem(

"wishlist",

JSON.stringify(wishlist)

);

});

});

/*=========================================
      PART 2 - LOAD WISHLIST PAGE
=========================================*/

const wishlistContainer = document.getElementById("wishlistContainer");

if (wishlistContainer) {

    displayWishlist();

}

function displayWishlist() {

    wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    if (wishlist.length === 0) {

        wishlistContainer.innerHTML = `

        <div class="empty-wishlist">

            <i class="fa-solid fa-heart-circle-plus"></i>

            <h2>Your Wishlist is Empty</h2>

            <p>Click the ❤️ icon on any product to save it here.</p>

            <a href="coffee.html" class="shop-btn">

                Browse Coffee

            </a>

        </div>

        `;

        return;

    }

    wishlistContainer.innerHTML = "";

    wishlist.forEach((product,index)=>{

        wishlistContainer.innerHTML += `

        <div class="wishlist-card">

            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <h4>₹${product.price}</h4>

            <div class="wishlist-buttons">

                <button class="cart-btn"

                onclick="addWishlistToCart(${index})">

                Add to Cart

                </button>

                <button class="remove-btn"

                onclick="removeWishlist(${index})">

                Remove

                </button>

            </div>

        </div>

        `;

    });

}

/*=========================================
        REMOVE PRODUCT
=========================================*/

function removeWishlist(index){

    wishlist.splice(index,1);

    localStorage.setItem(

        "wishlist",

        JSON.stringify(wishlist)

    );

    displayWishlist();

}

/*=========================================
        ADD TO CART
=========================================*/

function addWishlistToCart(index){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(wishlist[index]);

    localStorage.setItem(

        "cart",

        JSON.stringify(cart)

    );

    alert("Product Added To Cart ❤️");

}

/*=========================================
      SEARCH FUNCTION
=========================================*/

const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

const products = [

{
name:"Caramel Latte",
price:"250",
image:"images/image 2.jpg",
page:"coffee.html"
},

{
name:"Cappuccino",
price:"280",
image:"images/image 3.jpg",
page:"coffee.html"
},

{
name:"Espresso",
price:"220",
image:"images/image 4.jpg",
page:"coffee.html"
},

{
name:"Mocha",
price:"290",
image:"images/image 5.jpg",
page:"coffee.html"
},

{
name:"Cold Brew",
price:"300",
image:"images/image 6.jpg",
page:"coffee.html"
},

{
name:"Hazelnut Latte",
price:"320",
image:"images/image 7.jpg",
page:"coffee.html"
},

{
name:"Chocolate Cake",
price:"240",
image:"images/desserts 1.jpg",
page:"desserts.html"
},

{
name:"Blueberry Cheesecake",
price:"280",
image:"images/desserts 2.jpg",
page:"desserts.html"
},

{
name:"Chocolate Brownie",
price:"180",
image:"images/desserts 3.jpg",
page:"desserts.html"
},

{
name:"Butter Croissant",
price:"170",
image:"images/desserts 4.jpg",
page:"desserts.html"
},

{
name:"French Macarons",
price:"260",
image:"images/desserts 5.jpg",
page:"desserts.html"
},

{
name:"Red Velvet Cake",
price:"300",
image:"images/desserts 6.jpg",
page:"desserts.html"
}

];


if(searchInput){

searchInput.addEventListener("keyup",()=>{

const value=searchInput.value.toLowerCase();

const filtered=products.filter(product=>

product.name.toLowerCase().includes(value)

);

displaySearch(filtered);

});

}

function displaySearch(items){

if(!searchResults) return;

searchResults.innerHTML="";

if(items.length===0){

searchResults.innerHTML=`

<h2>No Products Found</h2>

`;

return;

}

items.forEach(product=>{

searchResults.innerHTML+=`

<div class="wishlist-card">

<img src="${product.image}">

<h3>${product.name}</h3>

<h4>₹${product.price}</h4>

</div>

`;

});

}

/*=========================================
            CART
=========================================*/

const cartButtons=document.querySelectorAll(".add-cart");

let cart=JSON.parse(localStorage.getItem("cart"))||[];

cartButtons.forEach(button=>{

button.addEventListener("click",()=>{

const product={

name:button.dataset.name,

price:Number(button.dataset.price),

image:button.dataset.image,

quantity:1

};

const existing=cart.find(item=>item.name===product.name);

if(existing){

existing.quantity++;

}else{

cart.push(product);

}

localStorage.setItem(

"cart",

JSON.stringify(cart)

);

alert(product.name+" added to cart ❤️");

});

});

const cartContainer=document.getElementById("cartContainer");

if(cartContainer){

displayCart();

}

function displayCart(){

cart=JSON.parse(localStorage.getItem("cart"))||[];

const subtotal=document.getElementById("subtotal");

const total=document.getElementById("total");

if(cart.length===0){

cartContainer.innerHTML=`

<div class="empty-cart">

<i class="fa-solid fa-cart-shopping"></i>

<h2>Your Cart is Empty</h2>

<p>Looks like you haven't added anything yet.</p>

<a href="menu.html" class="shop-btn">

Browse Menu

</a>

</div>

`;

subtotal.innerHTML="₹0";

total.innerHTML="₹0";

return;

}

cartContainer.innerHTML="";

let grandTotal=0;

cart.forEach((product,index)=>{

const itemTotal=product.price*product.quantity;

grandTotal+=itemTotal;

cartContainer.innerHTML+=`

<div class="cart-item">

<img src="${product.image}">

<div class="cart-details">

<h3>${product.name}</h3>

<p>₹${product.price}</p>

<div style="margin-top:15px;">

<button onclick="decreaseQty(${index})">-</button>

<span style="padding:0 15px;">${product.quantity}</span>

<button onclick="increaseQty(${index})">+</button>

</div>

</div>

<button class="remove-btn"

onclick="removeCart(${index})">

Remove

</button>

</div>

`;

});

subtotal.innerHTML="₹"+grandTotal;

total.innerHTML="₹"+grandTotal;

}

function increaseQty(index){

cart[index].quantity++;

localStorage.setItem("cart",JSON.stringify(cart));

displayCart();

}

function decreaseQty(index){

if(cart[index].quantity>1){

cart[index].quantity--;

}else{

cart.splice(index,1);

}

localStorage.setItem("cart",JSON.stringify(cart));

displayCart();

}

function removeCart(index){

cart.splice(index,1);

localStorage.setItem("cart",JSON.stringify(cart));

displayCart();

}