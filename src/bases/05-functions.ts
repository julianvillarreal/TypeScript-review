interface User {
  uid: number;
  username: string;
}

function greet(name: string):string {
  return `Hola ${name}`;
}

// funciones de flecha
const greet2 = (name: string):string => {
  return `Hola ${name}`;
}

const message = greet('Julian');
const message2 = greet2('Andres');

console.log(message);
console.log(message2);

function getUser(): User {
  return {
    uid: 123,
    username: 'Andres'
  };
}

const user = getUser();
console.log(user);

const getUserArrow = () => {
  return {
    uid: 777,
    username: 'Carlos'
  };
}

const userArrow = getUserArrow();
console.log(userArrow);

// funcion de flecha contraida
const greet3 = (name: string):string => `Hola ${name}`;
console.log(greet3('Luis'));

const getUserArrow2 = () => ({
    uid: 333,
    username: 'Pepito'
});

console.log(getUserArrow2());


// ************************************

const myNumbers: number[] = [11,22,33,44,55,66]

// myNumbers.forEach(function (value) {
//   console.log({value});
// });

// myNumbers.forEach((value) => {
//   console.log(value);
// });

myNumbers.forEach((value, index, array) => {
  console.log({value, index, array});
});