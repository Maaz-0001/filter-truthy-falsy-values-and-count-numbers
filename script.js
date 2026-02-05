// var mix = ["", 1, "0", undefined, "22", false, true, null, 0, 29];

// function filt() {
// var newArray =  mix.filter(function(num) {
//   return num 
// })
// console.log(newArray)
// }

// filt();



let numbersArray = [0, 1, 2, 3, 4, 5, 0, 0, 1, 4, 5, 22, 9];

let seenValues = {};
for (let i = 0; i < numbersArray.length; i++) {
  const element = numbersArray[i];

  if (seenValues[element]) {
    seenValues[element] += 1;
  } else {
    seenValues[element] = 1;
  }
}
console.log(seenValues);