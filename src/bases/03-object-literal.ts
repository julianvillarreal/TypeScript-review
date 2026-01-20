interface Person {
  firstName: string;
  lastName: string;
  age: number;
  address?: Address;
}

interface Address {
  postalCode: number;
  city: string;
}

const ironman: Person = {
  firstName: 'Tony',
  lastName: 'Stark',
  age: 25,
  address: {
    postalCode: 12345,
    city: 'New York'
  }
};

const spiderman: Person = {
  firstName: "Peter",
  lastName: "Parker",
  age: 17
};

console.log(ironman, spiderman);




// const spiderman = ironman; // apunta al mismo espacio de memoria, no se debe hacer esto
// const spiderman = { ...ironman }; // apunta a un nuevo espacio de memoria
// const spiderman = structuredClone(ironman);

// spiderman.firstName = 'Peter';
// spiderman.lastName = 'Parker';
// spiderman.age = 17;
// spiderman.address.city = 'San Francisco';

// console.log(spiderman, ironman);