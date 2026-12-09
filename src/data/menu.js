import imagen from '../assets/Namie-Sushi.jpg'

// Carta real de Namie Sushi (copiada de la carta en papel, diciembre 2026).
// - precio: número con punto (9.99), no con coma.
// - unidades: piezas que trae una ración (null = no lo dice la carta).
// - alergenos: null = TODAVÍA NO LOS SABEMOS. La carta no dice los alérgenos de cada plato.
//   Cuando los tengas, cambia null por una lista, por ejemplo ['gluten', 'pescado'].
//   Ojo: [] (lista vacía) significaría "no tiene ningún alérgeno".
export const comida = [
    // --- Entrantes ---
    { id: 1, imagen: imagen, nombre: 'Ensalada dinamita', precio: 6.00, categoria: 'Entrantes', alergenos: ['gluten', 'marisco'], ingredientes: ['surimi', 'wakame', 'mayonesa', 'salsa anguila'], unidades: null },
    { id: 2, imagen: imagen, nombre: 'Gyozas de langostinos (al vapor o fritas)', precio: 9.99, categoria: 'Entrantes', alergenos: ['gluten', 'marisco'], ingredientes: ['masa de trigo', 'langostinos'], unidades: 7, opciones: ['vapor', 'fritas'] },
    { id: 3, imagen: imagen, nombre: 'Gyozas de pollo (al vapor o fritas)', precio: 9.99, categoria: 'Entrantes', alergenos: ['gluten'], ingredientes: ['masa de trigo', 'pollo'], unidades: 7, opciones: ['vapor', 'fritas'] },
    { id: 4, imagen: imagen, nombre: 'Edamame', precio: 3.00, categoria: 'Entrantes', alergenos: null, ingredientes: null, unidades: null },
    { id: 5, imagen: imagen, nombre: 'Wakame', precio: 4.00, categoria: 'Entrantes', alergenos: null, ingredientes: null, unidades: null },
    { id: 6, imagen: imagen, nombre: 'Dim sum', precio: 4.00, categoria: 'Entrantes', alergenos: null, ingredientes: null, unidades: 3 },
    { id: 7, imagen: imagen, nombre: 'Yakitori', precio: 4.50, categoria: 'Entrantes', alergenos: null, ingredientes: null, unidades: 2 },
    { id: 8, imagen: imagen, nombre: 'Langostinos tempura', precio: 8.00, categoria: 'Entrantes', alergenos: null, ingredientes: ['salsa miel mostaza'], unidades: 3 },
    { id: 9, imagen: imagen, nombre: 'Pan chino grande', precio: 2.75, categoria: 'Entrantes', alergenos: null, ingredientes: null, unidades: 1 },
    { id: 10, imagen: imagen, nombre: 'Taco gamba', precio: 6.00, categoria: 'Entrantes', alergenos: null, ingredientes: null, unidades: 2 },
    { id: 11, imagen: imagen, nombre: 'Taco tuna', precio: 6.00, categoria: 'Entrantes', alergenos: null, ingredientes: null, unidades: 2 },
    { id: 12, imagen: imagen, nombre: 'Taco salmón', precio: 6.00, categoria: 'Entrantes', alergenos: null, ingredientes: null, unidades: 2 },
    { id: 13, imagen: imagen, nombre: 'Rollito primavera vegetal', precio: 5.00, categoria: 'Entrantes', alergenos: null, ingredientes: null, unidades: 3 },
    { id: 14, imagen: imagen, nombre: 'Rollito primavera pato', precio: 5.00, categoria: 'Entrantes', alergenos: null, ingredientes: null, unidades: 3 },
    { id: 15, imagen: imagen, nombre: 'Empanadilla de bambú', precio: 4.00, categoria: 'Entrantes', alergenos: null, ingredientes: null, unidades: 3 },
    { id: 16, imagen: imagen, nombre: 'Takoyaki', precio: 5.50, categoria: 'Entrantes', alergenos: null, ingredientes: null, unidades: null },

    // --- Poke ---
    { id: 17, imagen: imagen, nombre: 'Poke salmón', precio: 12.00, categoria: 'Poke', alergenos: null, ingredientes: ['salmón', '3 toppings a elegir'], unidades: null, esPoke: true },
    { id: 18, imagen: imagen, nombre: 'Poke atún', precio: 12.00, categoria: 'Poke', alergenos: null, ingredientes: ['atún', '3 toppings a elegir'], unidades: null, esPoke: true },
    { id: 19, imagen: imagen, nombre: 'Poke pollo', precio: 12.00, categoria: 'Poke', alergenos: null, ingredientes: ['pollo', '3 toppings a elegir'], unidades: null, esPoke: true },
    { id: 20, imagen: imagen, nombre: 'Poke gambas', precio: 12.00, categoria: 'Poke', alergenos: null, ingredientes: ['gambas', '3 toppings a elegir'], unidades: null, picante: true, esPoke: true },

    // --- Yakisobas ---
    { id: 21, imagen: imagen, nombre: 'Yakisoba verduras', precio: 7.25, categoria: 'Yakisobas', alergenos: null, ingredientes: ['zanahoria', 'col', 'salsa oriental'], unidades: null },
    { id: 22, imagen: imagen, nombre: 'Yakisoba gambas', precio: 8.95, categoria: 'Yakisobas', alergenos: null, ingredientes: ['zanahoria', 'col', 'gambas', 'salsa oriental'], unidades: null },
    { id: 23, imagen: imagen, nombre: 'Yakisoba pollo', precio: 8.95, categoria: 'Yakisobas', alergenos: null, ingredientes: ['zanahoria', 'col', 'pollo frito', 'salsa oriental'], unidades: null },
    { id: 24, imagen: imagen, nombre: 'Yakisoba ternera', precio: 9.50, categoria: 'Yakisobas', alergenos: null, ingredientes: ['tallarines', 'verduras', 'ternera'], unidades: null },

    // --- Hot dog sushi ---
    { id: 25, imagen: imagen, nombre: 'Hot dog sushi langostino', precio: 12.00, categoria: 'Hot dog sushi', alergenos: null, ingredientes: ['rollo tempura', 'queso crema', 'langostino'], unidades: 1 },
    { id: 26, imagen: imagen, nombre: 'Hot dog sushi atún', precio: 12.00, categoria: 'Hot dog sushi', alergenos: null, ingredientes: ['rollo tempura', 'queso crema', 'atún'], unidades: 1 },
    { id: 27, imagen: imagen, nombre: 'Hot dog sushi salmón', precio: 12.00, categoria: 'Hot dog sushi', alergenos: null, ingredientes: ['rollo tempura', 'queso crema', 'salmón'], unidades: 1 },
    { id: 28, imagen: imagen, nombre: 'Hot dog sushi pollo', precio: 12.00, categoria: 'Hot dog sushi', alergenos: null, ingredientes: ['rollo tempura', 'queso crema', 'pollo'], unidades: 1 },

    // --- Tartar ---
    { id: 29, imagen: imagen, nombre: 'Tartar salmón', precio: 9.00, categoria: 'Tartar', alergenos: null, ingredientes: ['arroz', 'salmón macerado en salsa spicy', 'aceite de sésamo', 'aguacate'], unidades: 1 },
    { id: 30, imagen: imagen, nombre: 'Tartar atún', precio: 9.00, categoria: 'Tartar', alergenos: null, ingredientes: ['arroz', 'atún macerado en salsa de soja o salsa spicy', 'aceite de sésamo'], unidades: 1 },

    // --- Sashimi ---
    { id: 31, imagen: imagen, nombre: 'Sashimi salmón', precio: 8.00, categoria: 'Sashimi', alergenos: null, ingredientes: ['salmón'], unidades: 4 },
    { id: 32, imagen: imagen, nombre: 'Sashimi atún', precio: 9.00, categoria: 'Sashimi', alergenos: null, ingredientes: ['atún'], unidades: 4 },

    // --- Nigiri ---
    { id: 33, imagen: imagen, nombre: 'Nigiri salmón', precio: 3.99, categoria: 'Nigiri', alergenos: null, ingredientes: ['arroz', 'salmón'], unidades: 1 },
    { id: 34, imagen: imagen, nombre: 'Nigiri ebi (langostinos)', precio: 3.99, categoria: 'Nigiri', alergenos: null, ingredientes: ['arroz', 'langostinos'], unidades: 1 },
    { id: 35, imagen: imagen, nombre: 'Nigiri unagi (anguila)', precio: 3.99, categoria: 'Nigiri', alergenos: null, ingredientes: ['arroz', 'anguila'], unidades: 1 },
    { id: 36, imagen: imagen, nombre: 'Nigiri atún', precio: 3.99, categoria: 'Nigiri', alergenos: null, ingredientes: ['arroz', 'atún'], unidades: 1 },

    // --- Gunkan ---
    { id: 37, imagen: imagen, nombre: 'Gunkan masago', precio: 5.99, categoria: 'Gunkan', alergenos: null, ingredientes: ['huevas de pescado'], unidades: 2 },
    { id: 38, imagen: imagen, nombre: 'Gunkan atún', precio: 5.99, categoria: 'Gunkan', alergenos: null, ingredientes: ['atún'], unidades: 2 },
    { id: 39, imagen: imagen, nombre: 'Gunkan salmón spicy', precio: 5.99, categoria: 'Gunkan', alergenos: null, ingredientes: ['salmón spicy'], unidades: 2 },
    { id: 40, imagen: imagen, nombre: 'Gunkan queso', precio: 5.99, categoria: 'Gunkan', alergenos: null, ingredientes: ['salmón spicy', 'queso'], unidades: 2 },
    { id: 41, imagen: imagen, nombre: 'Gunkan salmón flambeado', precio: 5.99, categoria: 'Gunkan', alergenos: null, ingredientes: ['salmón flambeado'], unidades: 2 },

    // --- Maki tempura ---
    { id: 42, imagen: imagen, nombre: 'Maki salmón', precio: 9.99, categoria: 'Maki tempura', alergenos: null, ingredientes: ['salmón desmigado con salsa spicy', 'topping de queso crema', 'salsa teriyaki'], unidades: 8 },
    { id: 43, imagen: imagen, nombre: 'Maki de queso crema', precio: 9.50, categoria: 'Maki tempura', alergenos: null, ingredientes: ['queso crema', 'topping de atún desmigado con salsa spicy'], unidades: 8 },
    { id: 44, imagen: imagen, nombre: 'Maki langostino tempura', precio: 10.00, categoria: 'Maki tempura', alergenos: null, ingredientes: ['langostino tempura', 'topping de salsa anguila', 'queso crema'], unidades: 8 },

    // --- Maki roll ---
    { id: 45, imagen: imagen, nombre: 'Maki roll aguacate', precio: 5.00, categoria: 'Maki roll', alergenos: null, ingredientes: ['aguacate'], unidades: 8 },
    { id: 46, imagen: imagen, nombre: 'Maki roll aguacate queso crema', precio: 5.50, categoria: 'Maki roll', alergenos: null, ingredientes: ['aguacate queso crema'], unidades: 8 },
    { id: 47, imagen: imagen, nombre: 'Maki roll pepino', precio: 5.00, categoria: 'Maki roll', alergenos: null, ingredientes: ['pepino'], unidades: 8 },
    { id: 48, imagen: imagen, nombre: 'Maki roll atún', precio: 7.50, categoria: 'Maki roll', alergenos: null, ingredientes: ['atún'], unidades: 8 },
    { id: 49, imagen: imagen, nombre: 'Maki roll atún spicy', precio: 7.50, categoria: 'Maki roll', alergenos: null, ingredientes: ['atún spicy'], unidades: 8 },
    { id: 50, imagen: imagen, nombre: 'Maki roll salmón', precio: 8.00, categoria: 'Maki roll', alergenos: null, ingredientes: ['salmón'], unidades: 8 },
    { id: 51, imagen: imagen, nombre: 'Maki roll salmón spicy', precio: 8.00, categoria: 'Maki roll', alergenos: null, ingredientes: ['salmón spicy'], unidades: 8 },
    { id: 52, imagen: imagen, nombre: 'Maki roll mango', precio: 8.00, categoria: 'Maki roll', alergenos: null, ingredientes: ['mango'], unidades: 8 },

    // --- Futomaki ---
    { id: 53, imagen: imagen, nombre: 'Futomaki vegetariano', precio: 12.00, categoria: 'Futomaki', alergenos: null, ingredientes: ['aguacate', 'pepino', 'zanahoria', 'con o sin queso crema'], unidades: 10 },
    { id: 54, imagen: imagen, nombre: 'Futomaki langostino tempura', precio: 12.00, categoria: 'Futomaki', alergenos: null, ingredientes: ['langostino tempura', 'aguacate o pepino', 'queso crema'], unidades: 10 },
    { id: 55, imagen: imagen, nombre: 'Futomaki atún', precio: 12.00, categoria: 'Futomaki', alergenos: null, ingredientes: ['atún', 'aguacate', 'pepino'], unidades: 10 },
    { id: 56, imagen: imagen, nombre: 'Sushi roll tempura (nuevo)', precio: 13.99, categoria: 'Futomaki', alergenos: null, ingredientes: ['surimi', 'queso crema', 'langostino en tempura', 'topping de palito de cangrejo frito con salsa Fuji'], unidades: 10 },

    // --- Temaki ---
    { id: 57, imagen: imagen, nombre: 'Temaki salmón', precio: 5.30, categoria: 'Temaki', alergenos: null, ingredientes: ['salmón', 'aguacate o pepino'], unidades: 1 },
    { id: 58, imagen: imagen, nombre: 'Temaki vegetal', precio: 3.20, categoria: 'Temaki', alergenos: null, ingredientes: ['aguacate', 'pepino', 'zanahoria'], unidades: 1 },
    { id: 59, imagen: imagen, nombre: 'Temaki atún', precio: 5.30, categoria: 'Temaki', alergenos: null, ingredientes: ['aguacate', 'atún', 'sésamo', 'salsa spicy'], unidades: 1 },
    { id: 60, imagen: imagen, nombre: 'Temaki california', precio: 5.30, categoria: 'Temaki', alergenos: null, ingredientes: ['surimi', 'pepino', 'aguacate'], unidades: 1 },
    { id: 61, imagen: imagen, nombre: 'Temaki langostino tempura', precio: 5.30, categoria: 'Temaki', alergenos: null, ingredientes: ['aguacate', 'pepino', 'langostino tempura'], unidades: 1 },

    // --- Onigiri ---
    { id: 62, imagen: imagen, nombre: 'Onigiri salmón', precio: 5.50, categoria: 'Onigiri', alergenos: null, ingredientes: ['salmón'], unidades: 2 },
    { id: 63, imagen: imagen, nombre: 'Onigiri atún', precio: 6.50, categoria: 'Onigiri', alergenos: null, ingredientes: ['atún'], unidades: 2 },
    { id: 64, imagen: imagen, nombre: 'Onigiri langostino tempura', precio: 5.55, categoria: 'Onigiri', alergenos: null, ingredientes: ['langostino tempura'], unidades: 2 },

    // --- California ---
    { id: 65, imagen: imagen, nombre: 'California vegetal', precio: 11.50, categoria: 'California', alergenos: null, ingredientes: ['aguacate', 'pepino', 'zanahoria'], unidades: 8 },
    { id: 66, imagen: imagen, nombre: 'California salmón', precio: 11.50, categoria: 'California', alergenos: null, ingredientes: ['aguacate', 'salmón'], unidades: 8 },
    { id: 67, imagen: imagen, nombre: 'California salmón queso crema', precio: 11.50, categoria: 'California', alergenos: null, ingredientes: ['aguacate', 'salmón', 'queso crema'], unidades: 8 },
    { id: 68, imagen: imagen, nombre: 'California atún', precio: 11.50, categoria: 'California', alergenos: null, ingredientes: ['aguacate', 'atún'], unidades: 8 },
    { id: 69, imagen: imagen, nombre: 'California masago', precio: 13.50, categoria: 'California', alergenos: null, ingredientes: ['aguacate', 'salmón', 'queso crema', 'rebozado en masago'], unidades: 8 },
    { id: 70, imagen: imagen, nombre: 'California de pollo', precio: 11.50, categoria: 'California', alergenos: null, ingredientes: ['aguacate', 'pollo'], unidades: 8 },
    { id: 71, imagen: imagen, nombre: 'California de pollo crispy', precio: 11.50, categoria: 'California', alergenos: null, ingredientes: ['aguacate', 'pollo', 'teriyaki', 'salsa spicy', 'cebolla frita'], unidades: 8 },
    { id: 72, imagen: imagen, nombre: 'California flambeado langostino', precio: 13.50, categoria: 'California', alergenos: null, ingredientes: ['aguacate', 'langostino', 'salsa teriyaki', 'salmón flameado'], unidades: 8 },
    { id: 73, imagen: imagen, nombre: 'California tiger', precio: 11.50, categoria: 'California', alergenos: null, ingredientes: ['aguacate', 'langostino tempura', 'salsa teriyaki'], unidades: 8 },
    { id: 74, imagen: imagen, nombre: 'California salmón crispy', precio: 11.50, categoria: 'California', alergenos: null, ingredientes: ['aguacate', 'salmón', 'teriyaki', 'cebolla frita', 'salsa spicy'], unidades: 8 },
    { id: 75, imagen: imagen, nombre: 'California surimi crispy', precio: 11.50, categoria: 'California', alergenos: null, ingredientes: ['aguacate', 'surimi', 'cebolla frita', 'teriyaki', 'salsa picante'], unidades: 8 },
    { id: 76, imagen: imagen, nombre: 'California surimi', precio: 11.50, categoria: 'California', alergenos: null, ingredientes: ['aguacate', 'surimi'], unidades: 8 },
    { id: 77, imagen: imagen, nombre: 'California surimi queso crema', precio: 11.50, categoria: 'California', alergenos: null, ingredientes: ['aguacate', 'queso crema', 'surimi'], unidades: 8 },
    { id: 78, imagen: imagen, nombre: 'California dragón', precio: 13.50, categoria: 'California', alergenos: null, ingredientes: ['aguacate', 'langostino tempura', 'salsa teriyaki'], unidades: 8 },
    { id: 79, imagen: imagen, nombre: 'California de plátano macho', precio: 12.00, categoria: 'California', alergenos: null, ingredientes: ['aguacate', 'pollo', 'salsa de anguila', 'plátano macho'], unidades: 8 },
    { id: 80, imagen: imagen, nombre: 'California salmón mango', precio: 11.50, categoria: 'California', alergenos: null, ingredientes: ['salmón', 'mango'], unidades: 8 },
    { id: 81, imagen: imagen, nombre: 'California fuji', precio: 13.50, categoria: 'California', alergenos: null, ingredientes: ['langostino tempura', 'aguacate', 'topping de gambas con salsa Fuji', 'salsa de anguila'], unidades: 8 },
    { id: 82, imagen: imagen, nombre: 'California acevichado', precio: 12.00, categoria: 'California', alergenos: null, ingredientes: ['aguacate', 'langostino', 'topping de pescado blanco encurtido en limón', 'cebolla morada'], unidades: 8 },
    { id: 83, imagen: imagen, nombre: 'Tobikko', precio: 11.50, categoria: 'California', alergenos: null, ingredientes: ['salmón', 'aguacate', 'tobikko'], unidades: 8 },

    // --- Rollos california tempura ---
    { id: 84, imagen: imagen, nombre: 'California surimi desmigado', precio: 10.00, categoria: 'Rollos california tempura', alergenos: null, ingredientes: ['aguacate', 'surimi desmigado', 'topping salsa spicy'], unidades: null },
    { id: 85, imagen: imagen, nombre: 'California salmón tempura', precio: 12.00, categoria: 'Rollos california tempura', alergenos: null, ingredientes: ['aguacate', 'salmón', 'decorado con ensalada dinamita'], unidades: null },
    { id: 86, imagen: imagen, nombre: 'California de pollo tempura', precio: 10.00, categoria: 'Rollos california tempura', alergenos: null, ingredientes: ['aguacate', 'pollo', 'salsa miel mostaza'], unidades: null },
    { id: 87, imagen: imagen, nombre: 'California langostino tempura', precio: 12.00, categoria: 'Rollos california tempura', alergenos: null, ingredientes: ['aguacate', 'langostino', 'topping de salsa de mango con teriyaki'], unidades: null },

    // --- Postres ---
    { id: 88, imagen: imagen, nombre: 'Mochi chocolate', precio: 4.20, categoria: 'Postres', alergenos: null, ingredientes: null, unidades: 2 },
    { id: 89, imagen: imagen, nombre: 'Mochi fresa', precio: 4.20, categoria: 'Postres', alergenos: null, ingredientes: null, unidades: 2 },
    { id: 90, imagen: imagen, nombre: 'Dorayaki chocolate', precio: 2.50, categoria: 'Postres', alergenos: null, ingredientes: null, unidades: null },

    // --- Bebidas ---
    { id: 91, imagen: imagen, nombre: 'Coca cola zero 33cl', precio: 2.00, categoria: 'Bebidas', alergenos: null, ingredientes: null, unidades: null },
    { id: 92, imagen: imagen, nombre: 'Coca cola 33cl', precio: 2.00, categoria: 'Bebidas', alergenos: null, ingredientes: null, unidades: null },
    { id: 93, imagen: imagen, nombre: 'Fanta naranja 33cl', precio: 2.00, categoria: 'Bebidas', alergenos: null, ingredientes: null, unidades: null },
    { id: 94, imagen: imagen, nombre: 'Sprite 33cl', precio: 2.00, categoria: 'Bebidas', alergenos: null, ingredientes: null, unidades: null },
    { id: 95, imagen: imagen, nombre: 'Agua Bona 500ml', precio: 1.50, categoria: 'Bebidas', alergenos: null, ingredientes: null, unidades: null },
    { id: 96, imagen: imagen, nombre: 'Cerveza Dam 33cl', precio: 2.50, categoria: 'Bebidas', alergenos: null, ingredientes: null, unidades: null },
    { id: 97, imagen: imagen, nombre: 'Cerveza Sapporo 300ml', precio: 3.50, categoria: 'Bebidas', alergenos: null, ingredientes: null, unidades: null },
    { id: 98, imagen: imagen, nombre: 'Cerveza Asahi 330ml', precio: 3.50, categoria: 'Bebidas', alergenos: null, ingredientes: null, unidades: null }

]

// Título grande y nota gris que salen encima de las tarjetas de cada categoría.
// La clave ('Entrantes', 'Nigiri'...) tiene que ser igual que `categoria` en los platos.
export const infoCategorias = {
    'Entrantes': { titulo: 'Entrantes', nota: 'Las unidades van en cada plato' },
    'Poke': { titulo: 'Poke', nota: 'Arma tu poke bowl. Un ingrediente y tres toppings. Toppings: wakame, cebolla morada, edamame, mango, cebolla frita, zanahoria, tomate cherry, aguacate, masago, maíz, pepino' },
    'Yakisobas': { titulo: 'Yakisobas', nota: 'Fideos salteados' },
    'Hot dog sushi': { titulo: 'Hot dog sushi', nota: '1 unidad · Rollo tempura con queso crema' },
    'Tartar': { titulo: 'Tartar', nota: '1 unidad · Arroz con un ingrediente' },
    'Sashimi': { titulo: 'Sashimi', nota: '4 unidades · Pescado fileteado, corte japonés' },
    'Nigiri': { titulo: 'Nigiri', nota: '1 unidad · Pescado sobre arroz · Flambeado +0,20 €' },
    'Gunkan': { titulo: 'Gunkan', nota: '2 unidades · Base de arroz redonda envuelta en alga nori' },
    'Maki tempura': { titulo: 'Maki tempura', nota: '8 unidades · Roll fino de alga con un ingrediente' },
    'Maki roll': { titulo: 'Maki roll', nota: '8 unidades · Roll fino de alga con un ingrediente' },
    'Futomaki': { titulo: 'Futomaki', nota: '10 unidades · Roll de algas con más de dos ingredientes' },
    'Temaki': { titulo: 'Temaki', nota: '1 unidad · Cono de alga nori con arroz' },
    'Onigiri': { titulo: 'Onigiri', nota: '2 unidades · Triángulo de arroz relleno con una tira de alga nori' },
    'California': { titulo: 'California', nota: '8 unidades' },
    'Rollos california tempura': { titulo: 'Rollos california tempura', nota: 'Rollos california en tempura' },
    'Postres': { titulo: 'Postres', nota: 'El toque dulce' },
    'Bebidas': { titulo: 'Bebidas', nota: 'Refrescos, agua y cerveza' }
}
export const TOPPINGS = ['wakame', 'cebolla morada', 'edamame', 'mango', 'cebolla frita', 'zanahoria', 'tomate cherry', 'aguacate', 'masago', 'maíz', 'pepino']