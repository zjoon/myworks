


async function multiplyByTwo(arr) {

    let p = new Promise((resolve, reject) => {

        setTimeout(() => {
            resolve(arr.map(arr => arr * 2))

        }, 5000);
    });
    return p;

};


async function main() {
    let result = await multiplyByTwo([1, 2, 3])
    console.log(result)
}

main()  // Call karo