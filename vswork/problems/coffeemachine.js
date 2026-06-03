console.log("Enter you coffee you wanna make")




let ordernow = document.querySelector("button")

ordernow.addEventListener("click", () => {

    let randomSeconds = Math.random() * 4 + 1
    async function brewCoffee(coffeetype) {


        let p = new Promise((resolve, reject) => {

            setTimeout(() => {

                resolve(`Your ${coffeetype} is ready! Enjoy your coffee ☕`)

            }, randomSeconds * 1000);


        });







        return p;

    };


    async function main() {

        let result = await brewCoffee("Lattee").then(msg => console.log(msg))

    }

    main()  // Call karo




})


