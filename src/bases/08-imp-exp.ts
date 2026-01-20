import { heroes, type Hero, type Owner } from '../data/heroes.data'; 

const getHeroeById = (id: number): Hero | undefined => {
  const hero = heroes.find( (hero) => {
     return hero.id === id
  });

  // if (!hero) {
  //   throw new Error(`Heroe no encontrado con el id ${id}`);
  // }
  return hero;
};

//console.log(getHeroeById(6));




// tarea
export const getHeroesByOwner = (owner: Owner): Hero[] | undefined => {
  let result: Hero[] = []
  heroes.find( (hero) => {
    if (hero.owner === owner) {
      result.push(hero)
    }
  });

  return result
}