const myArray: number[] = [1, 2, 3, 4, 5];
const myArray2 = [...myArray];

myArray.push(6);
myArray.push(7);

myArray2.push(8);

console.log(myArray);
console.log(myArray2);

for (const myNumber of myArray) {
  console.log(myNumber + 10);
}