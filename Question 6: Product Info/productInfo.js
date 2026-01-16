function createProduct(name, price, inStock) {
    return {
        name: name,
        price: price,
        inStock: inStock,
        display: `₹${price}`,
        status: inStock === true ? 'Available' :
            'Out of Stock',
    };
}
console.log(createProduct("Laptop", 50000, true));
console.log(createProduct("Mouse", 500, false));


/* output :

{
  name: 'Laptop',
  price: 50000,
  inStock: true,
  display: '₹50000',
  status: 'Available'
}
{
  name: 'Mouse',
  price: 500,
  inStock: false,
  display: '₹500',
  status: 'Out of Stock'
}

*/