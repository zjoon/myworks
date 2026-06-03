
console.log("Ayscronous shopper")
let ordernow = document.querySelector("button")

ordernow.addEventListener("click", () => {
    let randomSeconds = Math.random() * 4 + 1
    async function orderplaced() {


        let p = new Promise((resolve, reject) => {

            setTimeout(() => {

                resolve(alert("food ready"))

            }, randomSeconds * 1000);


        });







        return p;

    };

    orderplaced()




})


