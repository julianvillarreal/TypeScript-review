import './style.css'
//import './bases/03-object-literal';
//import './bases/04-arrays';
//import './bases/05-functions';
//import './bases/06-obj-destructuring';
//import './bases/07-array-destructuring';
import { getHeroesByOwner} from './bases/08-imp-exp';
import { Owner } from './data/heroes.data'; 

//import './bases/09-promises'
//import './bases/10-fetch-api'
import './bases/11-async-await'


document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <h1>Hola Mundo</h1>
  </div>
`

//console.log(getHeroesByOwner(Owner.MARVEL))