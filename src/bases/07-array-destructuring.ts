const charactersNames = ['Gandalf', 'Frodo', 'Legolas'];
const [, , p3] = charactersNames;
//console.log({ p3 });

const returnsArrayFn = () => {
  return ['ABC', 123] as const;
}

const [letters, numbers] = returnsArrayFn();
//console.log(numbers + 100);

// tarea

const useState = (name: string) =>{
  return [name, (name: string) => { console.log(`Imprime ${name}`) }] as const;
}

const [name, setName] = useState('Superman');
console.log(name);
setName('Frodo');