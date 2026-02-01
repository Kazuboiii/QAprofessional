// write a function which takes arrary as a parameter, return only even numbers from that array

function getEvenNumbers(arr){
    let evenNumbers = [];
    for(let i=0; i<arr.length; i++){
        if(arr[i] % 2 === 0){
            evenNumbers.push(arr[i]);
        }
    }
    return evenNumbers;
}
let numbersArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let evens = getEvenNumbers(numbersArray);
console.log('Even numbers:', evens); 