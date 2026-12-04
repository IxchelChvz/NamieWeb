import DishCard from './DishCard.jsx'
import {comida} from '../data/menu.js'
export default function MenuList() {
  return (
    <>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 m-2">
        {comida.map(item => <DishCard key={item.id} item={item} />)}
    </div>
    </>
  )
}
