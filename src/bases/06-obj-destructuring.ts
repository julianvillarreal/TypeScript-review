const person = {
    name: 'Julian',
    age: 25,
    key: 'ironman',
    rank: 'Capitan'
}

const { age, name: ironName, key } = person;

console.log(ironName, age, key);

interface Hero {
  name: string;
  age: number;
  key: string;
  rank?: string;
}

const useContext = ({ key, name, age, rank }: Hero) => {
  return {
    keyName: key,
    user: {
      name,
      age
    },
    rank
  }
}

const { keyName, rank, user: { name } } = useContext(person);

console.log({keyName, rank, name});

