function activity(number){
    if (number %3 ===0){
    console.log("Fizz");
} else if(number %5 ===0){
    console.log("Buzz");
}

    else if(number %3===0 && number %5===0) {
    console.log("FizzBuzz");}
    
    else{
    console.log("What number even is this?");}
}


// write a function which takes arrary as a parameter, return only even numbers from that array
// write a function which takes array as a string, return copunt of vowels from that string