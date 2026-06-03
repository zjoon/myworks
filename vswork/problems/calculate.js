console.log("lets calculate total")

function calculateTotal(products) {
    let totalcost = 0;

    for (let index = 0; index < products.length; index++) {
        let item = products[index]
        let p = products[index].price
        let q = products[index].quantity

        let total = p * q;
        totalcost += total;





    }

    return totalcost;

}


let allProducts = [
    { name: "Biryani", category: "food", price: 500, quantity: 1 },
    { name: "Shirt", category: "clothing", price: 5000, quantity: 3 },
    { name: "Pizza", category: "food", price: 800, quantity: 2 }
];

let foodtotal = calculateTotal(allProducts);
console.log(foodtotal);