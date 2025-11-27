window.onload = function() {
  viewProducts();
   totalCart();
}
const list_products = [
{id:0, name:"clock", unitPrice:195, inStock:50,imagePath :'clock.jpg'},
{id:1, name:"shoes", unitPrice:186, inStock:100,imagePath :'shoes.jpg'},
{id:2, name:"NVIDIA RTX 3050 MSI VENTUS 2X", unitPrice:48900.00, inStock:100,imagePath :'RTX.jpg'},
{id:3, name:"Apple iPhone 16 Pro", unitPrice:760, inStock:100,imagePath :'iphone.jpg'},
{id:4, name:"Processeur pour PC de bureau AMD Ryzen™ 5 5600X", unitPrice:28000, inStock:100,imagePath :'ryzene.jpg'},
{id:5, name:"iPhone 17 orange", unitPrice:799, inStock:100,imagePath :'iPhone-17-Orange-.jpg'},
{id:5, name:"SAMSUNG GALAXY S25 ULTRA", unitPrice:799, inStock:100,imagePath :'samsung s21 ultra.jpg'},


];
let cart = [];

function addToCart(product_name, quantity) {
    const product = list_products.find(p => p.name === product_name);
    if (product && product.inStock > 0) {
        cart.push({name: product.name, quantity,price: product.unitPrice*quantity});
        product.inStock -= quantity;
        console.log(cart);
        viewCart(); 
    } else {
        alert("Sorry, this product is out of stock.");
     }
}

function viewCart() {
    const cartSection = document.querySelector('.cart-items');
    cartSection.innerHTML = ''; 
    for(const item of cart){
        cartSection.innerHTML += `
         <div class="cart-row">
        <span class="item-name">${item.name}</span>
        <span class="item-quantity">${item.quantity}</span>
        <span class="item-price">$${item.price}</span>
        <button class="remove-item"
        onclick="removeItemFromCart('${item.name}')"
        >Remove</button>
      </div>
        
        `;
    }
    totalCart() ;
}


function totalCart() {
    let total = 0;
    for(const item of cart){
      total += item.price;
    }
    console.log(total);
    const cartTotalElement = document.querySelector('.cart-total');
    cartTotalElement.textContent = `Total: $${total}`;
}

function viewProducts() {
    const productsSection = document.querySelector('.products');
    productsSection.innerHTML = ''; 
    for (const product of list_products) {
      productsSection.innerHTML += `
      <article class="product">
      <div class="product-image">
        <img src="${product.imagePath}" alt="">
      </div>
      <div class="product-info">
       <div class="info"> 
        <h2>${product.name}</h2>
        <span class="price">$${product.unitPrice}</span>
        </div>
        <div class="actions">
          <div class="quantity">
            <label for="quantity-${product.id}">Quantity:</label>
            <input type="number" class="quantity" id="quantity-${product.id}" min="1" value="1" 
            onkeydown="
            if(event.key==='Enter'){
             addToCart('${product.name}', parseInt(document.querySelector('#quantity-${product.id}').value))"
            }"
  
            >
          </div>
          <button class="add-to-cart"
          onclick="addToCart('${product.name}', parseInt(document.querySelector('#quantity-${product.id}').value))"
          >Add</button>
          </div>
        </div>
      </div>
      </article>
      `
    }
}

function clearCart() {
    cart = [];
    viewCart();
    totalCart();
}

function removeItemFromCart(itemName) {
    const itemIndex = cart.findIndex(item => item.name === itemName);
    if (itemIndex !== -1) {
        const item = cart[itemIndex];
        const product = list_products.find(p => p.name === item.name);
        if (product) {
            product.inStock += item.quantity;
        }
        cart.splice(itemIndex, 1);
        viewCart();
        totalCart();
    }
}

function payNow() {
    if (cart.length === 0) {
        alert("Your cart is empty. Please add items to your cart before proceeding to payment.");
    }
    else {
      const element=document.querySelector('.cart');
      element.innerHTML=`<div class="payment">
      <h2>Payment <h2>
      <div class="card-image">
      <img src="edahabia.jpg" alt="Card Image"/>
      </div>
      <div class="card-details">
      <label for="card-number">Card Number:</label>
      <input type="text" placeholder="Card Number" maxlength="16" id="card-number"/>
      <label for="expiry-date">Expiry Date:</label>
      <input type="date" placeholder="Expiry Date" id="expiry-date"/>
      <label for="cvv">CVV:</label>
      <input type="text" placeholder="CVV" maxlength="3" id="cvv"/>
      </div>
      <button class="pay-btn" onclick="confirmPayment()">Confirm</button>
      
      </div>`;
    }
}

function confirmPayment() {
       cart = [];
    const element=document.querySelector('.cart');
    element.innerHTML=`
    <h2>LE PAYEMENT EST EFFECTUE</h2>
    `;
} 
