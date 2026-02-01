// write a function which takes array as a string, return copunt of vowels from that string
function countVowels(str) {
    let vowels = 'aeiouAEIOU';
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        if (vowels.indexOf(str[i]) !== -1) {
            count++;
        }
    }
    return count;
}

let inputString = "Hello World!";
let vowelCount = countVowels(inputString);
console.log(`Number of vowels in "${inputString}":`, vowelCount);