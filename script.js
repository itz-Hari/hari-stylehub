// ===== SHOP PAGE ONLY =====

if(document.querySelector(".shop")){

  const cartIcon = document.querySelector(".cart-icon");
  const cart = document.querySelector(".cart");
  const closeCart = document.querySelector(".close-cart");
  const addCartButtons = document.querySelectorAll(".add-to-cart");
  const cartContent = document.querySelector(".cart-content");
  const cartItemCount = document.querySelector(".cart-item-count");
  const totalPrice = document.querySelector(".total-price");
  const buyBtn = document.querySelector(".buy-btn");
  const searchInput = document.getElementById("search-input");


  // ===== LOCAL STORAGE =====

  let cartItems =
    JSON.parse(localStorage.getItem("cartItems")) || [];


  // ===== OPEN CART =====

  if(cartIcon){

    cartIcon.addEventListener("click", () => {

      cart.classList.add("active");

    });

  }


  // ===== CLOSE CART =====

  if(closeCart){

    closeCart.addEventListener("click", () => {

      cart.classList.remove("active");

    });

  }


  // ===== ADD TO CART =====

  addCartButtons.forEach((button) => {

    button.addEventListener("click", (event) => {

      const productBox =
        event.target.closest(".product-box");

      addToCart(productBox);

    });

  });


  function addToCart(productBox){

    const title =
      productBox.querySelector(".product-title").textContent;

    const price =
      productBox.querySelector(".price").textContent;

    const image =
      productBox.querySelector("img").src;


    const existingItem =
      cartItems.find((item) => item.title === title);


    if(existingItem){

      alert("You already selected this item 😄");

      return;

    }


    cartItems.push({

      title,
      price,
      image,
      quantity: 1

    });


    renderCart();

  }


  // ===== RENDER CART =====

  function renderCart(){

    if(!cartContent) return;

    cartContent.innerHTML = "";

    let total = 0;


    cartItems.forEach((item, index) => {

      total +=
        parseInt(item.price.replace("$", "")) *
        item.quantity;


      cartContent.innerHTML += `

        <div class="cart-box">

          <img src="${item.image}">

          <div class="cart-details">

            <div class="cart-product-title">
              ${item.title}
            </div>

            <span class="cart-price">
              ${item.price}
            </span>

            <button onclick="decreaseQty(${index})">-</button>

            <span class="cart-quantity">
              ${item.quantity}
            </span>

            <button onclick="increaseQty(${index})">+</button>

            <button
              class="remove-cart"
              onclick="removeItem(${index})"
            >
              🗑
            </button>

          </div>

        </div>

      `;

    });


    totalPrice.textContent = "$" + total;


    cartItemCount.textContent = cartItems.length;


    cartItemCount.style.visibility =
      cartItems.length > 0 ? "visible" : "hidden";


    localStorage.setItem(
      "cartItems",
      JSON.stringify(cartItems)
    );

  }


  // ===== REMOVE ITEM =====

  function removeItem(index){

    cartItems.splice(index, 1);

    renderCart();

  }


  // ===== INCREASE QUANTITY =====

  window.increaseQty = function(index){

    cartItems[index].quantity++;

    renderCart();

  }


  // ===== DECREASE QUANTITY =====

  window.decreaseQty = function(index){

    if(cartItems[index].quantity > 1){

      cartItems[index].quantity--;

    }else{

      cartItems.splice(index, 1);

    }

    renderCart();

  }


  // ===== BUY BUTTON =====

  if(buyBtn){

    buyBtn.addEventListener("click", () => {

      if(cartItems.length === 0){

        alert("Please select item to purchase 😄");

        return;

      }

      localStorage.clear();


      window.location.href = "Thankyou.html";

    });

  }


  // ===== SEARCH =====

  if(searchInput){

    searchInput.addEventListener("keyup", () => {

      const searchValue =
        searchInput.value.toLowerCase();


      const products =
        document.querySelectorAll(".product-box");


      products.forEach((product) => {

        const productName =
          product.querySelector(".product-title")
          .innerText
          .toLowerCase();


        product.style.display =
          productName.includes(searchValue)
          ? ""
          : "none";

      });

    });

  }


  // ===== LOAD SAVED CART =====

  renderCart();

}


// ===== HAMBURGER MENU =====

const bar = document.getElementById("bar");
const navbar = document.getElementById("navbar");
const close = document.getElementById("close");


if(bar){

  bar.addEventListener("click", () => {

    navbar.classList.toggle("active");

  });

}


if(close){

  close.addEventListener("click", () => {

    navbar.classList.remove("active");

  });

}