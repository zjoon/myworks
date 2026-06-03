console.log("The arrary filter")


function filterProducts(product, criterion) {

    let finalcertain = [];

    for (let index = 0; index < product.length; index++) {
        let products = product[index]

        if (products.category == criterion) {
            finalcertain.push(products)

        }



    }

    return finalcertain;
}
let allProducts = [
    { name: "Biryani", category: "food", price: 500 },
    { name: "Shirt", category: "clothing", price: 1000 },
    { name: "Pizza", category: "food", price: 800 }
];

let foodItems = filterProducts(allProducts, "clothing");
console.log(foodItems);
// Output: [{ name: "Biryani", category: "food" }, { name: "Pizza", category: "food" }]