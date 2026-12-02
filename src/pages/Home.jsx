export default function Home() {
  return (
    <>
      <div className="relative py-20 text-left bg-namie-negro w-full mb-4 "> 
        <div className="flex flex-col items-start ml-2 max-w-6xl mx-auto px-6">
          <span className="text-namie-crema">
            Sushi <span className="text-namie-rojo">auténtico</span>
          </span>
          <span className="text-namie-crema font-titulo text-5xl md:text-7xl uppercase ">
            Elaborado cada día, a tu mesa o a tu puerta
          </span>
        </div>
      </div>
      <div>
        <h1 className="text-4xl font-bold mb-4">
          Bienvenido a la página de inicio
        </h1>
        <p className="text-lg text-gray-700">
          Esta es la página principal de la aplicación.
        </p>
      </div>
    </>
  )
}