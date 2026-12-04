import MenuList from '../components/MenuList'
export default function Home() {
  return (
    <>
      <div className="relative py-20 text-left bg-namie-negro w-full mb-4 "> 
        <div className="flex flex-col items-start max-w-6xl mx-auto px-2 gap-5">
          <span className="text-namie-crema">
            Sushi <span className="text-namie-rojo">auténtico</span>
          </span>
          <span className="text-namie-crema font-titulo text-7xl md:text-7xl uppercase ">
            Elaborado cada día, a tu mesa o a tu puerta
          </span>
          <span className="text-namie-crema font-texto text-[14px]">
            Haz tu pedido online y paga con tarjeta. Recoge tu pedido en Geltoki Kalea 15 o te lo llevamos a tu casa.
          </span>
        </div>
      </div>
        <h1 className="text-4xl font-bold mb-4">
         Menú
        </h1>
      <div className="flex gap-5">
        <div className="border-2 border-grey-50 rounded-full p-1">Entrantes</div>
        <div>Poke</div>
        <div>Yakisoba</div>
        <div>Bandejas Personalizadas</div>
      </div>
      <div>
        <MenuList/>
      </div>
    </>
  )
}