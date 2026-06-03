console.log("CONSOLE ALL THE VOWELS IN A STRING ")

function vowels(str) {
    let vowelList = 'aeiouAEIOU';
    let count = 0;
    for (let char of str) {
        if (vowelList.includes(char)) {

            count++;
        }
    }
    return count;
}
console.log(vowels("hello world")) // 3
console.log(vowels("AEIOU")) // 5
console.log(vowels("JavaScript")) // 3