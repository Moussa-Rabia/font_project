let emails = [
'john@example.com',
'jane@example.net',
'bob@example.com',
'alice@example.org',
'david@example.com'
];

let products = [
{ name: 'Smartphone', price: 399.99, category: 'Electronics', inventory: 10 },
{ name: 'Laptop', price: 999.99, category: 'Electronics', inventory: 0 },
{ name: 'Bookshelf', price: 49.99, category: 'Furniture', inventory: 5 },
{ name: 'Headphones', price: 79.99, category: 'Electronics', inventory: 3 },
{ name: 'Desk Lamp', price: 19.99, category: 'Home & Garden', inventory: 8 }
];

const cart = [
{ name: 'Shirt', price: 20, quantity: 2, discount: 0.1 },
{ name: 'Jeans', price: 40, quantity: 1, discount: 0 },
{ name: 'Shoes', price: 60, quantity: 1, discount: 0.2 },
{ name: 'Hat', price: 10, quantity: 3, discount: 0 },
{ name: 'Socks', price: 5, quantity: 2, discount: 0.05 }
];



function exo1() {
  emails = emails.filter(email => email.endsWith('.com'));
}

function exo2() {
  products = products.filter(product => product.category === 'Electronics' && product.inventory < 100);
}
function exo3() {
  let total = cart.reduce((acc, item) => 
    (acc+(item.price * item.quantity))* (1 - item.discount), 0);
  return total;
  
}
function exo4() {

 }
