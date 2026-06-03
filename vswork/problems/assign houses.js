console.log("Hello, World!");
let names = [
    "Ali",
    "Fatima",
    "Abdullah",
    "Sara",
    "Zainab",
    "Rafay",
    "Abdur Rehman",
    "Hermione"
];
names.forEach((name) => {




    const length = name.length;
    let house;
    if (length < 6) {
        house = "Gryffindor";
    } else if (length < 8) {
        house = "Hufflepuff";
    } else if (length < 12) {
        house = "Ravenclaw";
    } else {
        house = "Slytherin";
    }
    console.log(`${name} belongs to ${house}`);
});