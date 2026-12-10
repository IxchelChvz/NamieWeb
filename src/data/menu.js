import imagen from '../assets/Namie-Sushi.jpg'

// Carta real de Namie Sushi (copiada de la carta en papel, diciembre 2026).
// Revisada el 10-12-2026 con Nuestra-carta.pdf: nombres, precios y unidades coinciden.
// - precio: número con punto (9.99), no con coma.
// - unidades: piezas que trae una ración (null = no lo dice la carta).
// - imagen: foto del plato. Las fotos están en public/platos/ y se escriben así: '/platos/nombre.webp'.
//   Si un plato no tiene foto todavía, usa `imagen` (el logo de Namie).
// - alergenos: ⚠️ PROVISIONALES (10-12-2026). Los puso Claude según cómo se suele hacer cada plato
//   (teriyaki/anguila = soja+gluten, tempura = gluten+huevo, salsa spicy = huevo, surimi = pescado+gluten+huevo+crustáceos,
//   queso crema = lácteos, california = sésamo...). HAY QUE REVISARLOS con la cocina y la gestoría antes de vender online.
//   Nombres que usamos (los 14 alérgenos oficiales): 'gluten', 'crustaceos', 'huevo', 'pescado', 'cacahuetes', 'soja',
//   'lacteos', 'frutos de cascara', 'apio', 'mostaza', 'sesamo', 'sulfitos', 'altramuces', 'moluscos'.
//   null = no lo sabemos (mirar la etiqueta del envase o preguntar). [] = no tiene ninguno (y sale la etiqueta "Sin gluten").
//   La salsa de soja que va aparte lleva gluten y soja, aunque el plato no los lleve.
// - opciones: el cliente elige una (por ejemplo vapor o fritas).
//   extras: lo que suma cada opción al precio, por ejemplo { flambeado: 0.20 }.
// - soloJueves: true = solo se puede pedir los jueves (pintxo pote).
export const comida = [
    // --- Entrantes ---
    { id: 1, imagen: imagen, nombre: 'Ensalada dinamita', precio: 6.00, categoria: 'Entrantes', alergenos: ['gluten', 'crustaceos', 'huevo', 'pescado', 'soja'], ingredientes: ['surimi', 'wakame', 'mayonesa', 'salsa anguila'], unidades: null },
    { id: 2, imagen: '/platos/gyozas-langostinos.webp', nombre: 'Gyozas de langostinos (al vapor o fritas)', precio: 9.99, categoria: 'Entrantes', alergenos: ['gluten', 'crustaceos', 'soja', 'sesamo'], ingredientes: ['masa de trigo', 'langostinos'], unidades: 7, opciones: ['vapor', 'fritas'] },
    { id: 3, imagen: '/platos/gyozas-pollo.webp', nombre: 'Gyozas de pollo (al vapor o fritas)', precio: 9.99, categoria: 'Entrantes', alergenos: ['gluten', 'soja', 'sesamo'], ingredientes: ['masa de trigo', 'pollo'], unidades: 7, opciones: ['vapor', 'fritas'] },
    { id: 4, imagen: imagen, nombre: 'Edamame', precio: 3.00, categoria: 'Entrantes', alergenos: ['soja'], ingredientes: null, unidades: null },
    { id: 5, imagen: '/platos/wakame.webp', nombre: 'Wakame', precio: 4.00, categoria: 'Entrantes', alergenos: ['gluten', 'soja', 'sesamo'], ingredientes: null, unidades: null },
    { id: 6, imagen: imagen, nombre: 'Dim sum', precio: 4.00, categoria: 'Entrantes', alergenos: null, ingredientes: null, unidades: 3 },
    { id: 7, imagen: imagen, nombre: 'Yakitori', precio: 4.50, categoria: 'Entrantes', alergenos: ['gluten', 'soja'], ingredientes: null, unidades: 2 },
    { id: 8, imagen: imagen, nombre: 'Langostinos tempura', precio: 8.00, categoria: 'Entrantes', alergenos: ['gluten', 'crustaceos', 'huevo', 'mostaza'], ingredientes: ['salsa miel mostaza'], unidades: 3 },
    { id: 9, imagen: imagen, nombre: 'Pan chino grande', precio: 2.75, categoria: 'Entrantes', alergenos: null, ingredientes: null, unidades: 1 },
    { id: 10, imagen: '/platos/taco-gamba.webp', nombre: 'Taco gamba', precio: 6.00, categoria: 'Entrantes', alergenos: ['gluten', 'crustaceos', 'huevo'], ingredientes: null, unidades: 2 },
    { id: 11, imagen: '/platos/taco-tuna.webp', nombre: 'Taco tuna', precio: 6.00, categoria: 'Entrantes', alergenos: ['gluten', 'huevo', 'pescado'], ingredientes: null, unidades: 2 },
    { id: 12, imagen: '/platos/taco-salmon.webp', nombre: 'Taco salmón', precio: 6.00, categoria: 'Entrantes', alergenos: ['gluten', 'huevo', 'pescado'], ingredientes: null, unidades: 2 },
    { id: 13, imagen: '/platos/rollito-primavera-vegetal.webp', nombre: 'Rollito primavera vegetal', precio: 5.00, categoria: 'Entrantes', alergenos: ['gluten', 'soja'], ingredientes: null, unidades: 3 },
    { id: 14, imagen: '/platos/rollito-primavera-pato.webp', nombre: 'Rollito primavera pato', precio: 5.00, categoria: 'Entrantes', alergenos: ['gluten', 'soja'], ingredientes: null, unidades: 3 },
    { id: 15, imagen: imagen, nombre: 'Empanadilla de bambú', precio: 4.00, categoria: 'Entrantes', alergenos: ['gluten', 'soja'], ingredientes: null, unidades: 3 },
    { id: 16, imagen: '/platos/takoyaki.webp', nombre: 'Takoyaki', precio: 5.50, categoria: 'Entrantes', alergenos: ['gluten', 'huevo', 'pescado', 'soja', 'moluscos'], ingredientes: null, unidades: null },

    // --- Menús --- (de la foto "Sushi menú")
    { id: 99, imagen: '/menus/menu-surtido.webp', nombre: 'Menú surtido', precio: 18.99, categoria: 'Menús', alergenos: ['gluten', 'crustaceos', 'huevo', 'pescado', 'soja', 'sesamo'], ingredientes: ['1 nigiri ebi', '1 nigiri atún', '2 nigiri salmón', '4 maki salmón', '4 maki atún', '4 california salmón', '2 california pollo crispy'], unidades: 18 },
    { id: 100, imagen: '/menus/menu-vegano.webp', nombre: 'Menú vegano', precio: 11.99, categoria: 'Menús', alergenos: ['gluten', 'soja', 'sesamo'], ingredientes: ['8 maki wakame', '4 california de aguacate y pepino', '4 california de aguacate, pepino y cebolla crispy'], unidades: 16 },
    { id: 101, imagen: '/menus/menu-obsesion.webp', nombre: 'Menú obsesión', precio: 15.99, categoria: 'Menús', alergenos: ['gluten', 'crustaceos', 'huevo', 'pescado', 'soja', 'lacteos', 'sesamo'], ingredientes: ['4 maki salmón', '4 california salmón y queso', '8 california surimi crispy'], unidades: 16 },
    { id: 102, imagen: '/menus/menu-combinado-mix.webp', nombre: 'Combinado mix', precio: 13.99, categoria: 'Menús', alergenos: ['pescado', 'lacteos'], ingredientes: ['8 california masago', '2 nigiri salmón', '2 nigiri atún'], unidades: 12 },

    // --- Bandejas personalizadas --- ⚠️ PRECIOS PROVISIONALES (los propuso Claude, falta que Ixchel los confirme)
    { id: 103, imagen: imagen, nombre: 'Bandeja personalizada 48 piezas', precio: 45.99, categoria: 'Bandejas', alergenos: null, ingredientes: null, unidades: 48 },
    { id: 104, imagen: imagen, nombre: 'Bandeja personalizada 56 piezas', precio: 52.99, categoria: 'Bandejas', alergenos: null, ingredientes: null, unidades: 56 },
    { id: 105, imagen: imagen, nombre: 'Bandeja personalizada 60 piezas', precio: 56.99, categoria: 'Bandejas', alergenos: null, ingredientes: null, unidades: 60 },

    // --- Pintxo pote --- ⚠️ PRECIOS PROVISIONALES. Solo los jueves.
    { id: 106, imagen: imagen, nombre: 'Pintxo pote', precio: 3.50, categoria: 'Pintxo pote', alergenos: null, ingredientes: ['2 piezas de maki o de california', 'una caña o una cerveza japonesa'], unidades: null, soloJueves: true, opciones: ['2 maki + caña', '2 california + caña', '2 maki + cerveza japonesa', '2 california + cerveza japonesa'], extras: { '2 maki + cerveza japonesa': 1.00, '2 california + cerveza japonesa': 1.00 } },

    // --- Poke ---
    { id: 17, imagen: '/platos/poke-salmon.webp', nombre: 'Poke salmón', precio: 12.00, categoria: 'Poke', alergenos: ['gluten', 'pescado', 'soja', 'sesamo'], ingredientes: ['salmón', '3 toppings a elegir'], unidades: null, esPoke: true },
    { id: 18, imagen: imagen, nombre: 'Poke atún', precio: 12.00, categoria: 'Poke', alergenos: ['gluten', 'pescado', 'soja', 'sesamo'], ingredientes: ['atún', '3 toppings a elegir'], unidades: null, esPoke: true },
    { id: 19, imagen: imagen, nombre: 'Poke pollo', precio: 12.00, categoria: 'Poke', alergenos: ['gluten', 'soja', 'sesamo'], ingredientes: ['pollo', '3 toppings a elegir'], unidades: null, esPoke: true },
    { id: 20, imagen: imagen, nombre: 'Poke gambas', precio: 12.00, categoria: 'Poke', alergenos: ['gluten', 'crustaceos', 'soja', 'sesamo'], ingredientes: ['gambas', '3 toppings a elegir'], unidades: null, esPoke: true },

    // --- Yakisobas ---
    { id: 21, imagen: imagen, nombre: 'Yakisoba verduras', precio: 7.25, categoria: 'Yakisobas', alergenos: ['gluten', 'soja'], ingredientes: ['zanahoria', 'col', 'salsa oriental'], unidades: null },
    { id: 22, imagen: '/platos/yakisoba-gambas.webp', nombre: 'Yakisoba gambas', precio: 8.95, categoria: 'Yakisobas', alergenos: ['gluten', 'crustaceos', 'soja'], ingredientes: ['zanahoria', 'col', 'gambas', 'salsa oriental'], unidades: null },
    { id: 23, imagen: '/platos/yakisoba-pollo.webp', nombre: 'Yakisoba pollo', precio: 8.95, categoria: 'Yakisobas', alergenos: ['gluten', 'soja'], ingredientes: ['zanahoria', 'col', 'pollo frito', 'salsa oriental'], unidades: null },
    { id: 24, imagen: imagen, nombre: 'Yakisoba ternera', precio: 9.50, categoria: 'Yakisobas', alergenos: ['gluten', 'soja'], ingredientes: ['tallarines', 'verduras', 'ternera'], unidades: null },

    // --- Hot dog sushi ---
    { id: 25, imagen: imagen, nombre: 'Hot dog sushi langostino', precio: 12.00, categoria: 'Hot dog sushi', alergenos: ['gluten', 'crustaceos', 'huevo', 'lacteos'], ingredientes: ['rollo tempura', 'queso crema', 'langostino'], unidades: 1 },
    { id: 26, imagen: imagen, nombre: 'Hot dog sushi atún', precio: 12.00, categoria: 'Hot dog sushi', alergenos: ['gluten', 'huevo', 'pescado', 'lacteos'], ingredientes: ['rollo tempura', 'queso crema', 'atún'], unidades: 1 },
    { id: 27, imagen: '/platos/hot-dog-sushi-salmon.webp', nombre: 'Hot dog sushi salmón', precio: 12.00, categoria: 'Hot dog sushi', alergenos: ['gluten', 'huevo', 'pescado', 'lacteos'], ingredientes: ['rollo tempura', 'queso crema', 'salmón'], unidades: 1 },
    { id: 28, imagen: '/platos/hot-dog-sushi-pollo.webp', nombre: 'Hot dog sushi pollo', precio: 12.00, categoria: 'Hot dog sushi', alergenos: ['gluten', 'huevo', 'lacteos'], ingredientes: ['rollo tempura', 'queso crema', 'pollo'], unidades: 1 },

    // --- Tartar ---
    { id: 29, imagen: '/platos/tartar-salmon.webp', nombre: 'Tartar salmón', precio: 9.00, categoria: 'Tartar', alergenos: ['huevo', 'pescado', 'sesamo'], ingredientes: ['arroz', 'salmón macerado en salsa spicy', 'aceite de sésamo', 'aguacate'], unidades: 1 },
    { id: 30, imagen: '/platos/tartar-atun.webp', nombre: 'Tartar atún', precio: 9.00, categoria: 'Tartar', alergenos: ['gluten', 'huevo', 'pescado', 'soja', 'sesamo'], ingredientes: ['arroz', 'atún macerado en salsa de soja o salsa spicy', 'aceite de sésamo'], unidades: 1 },

    // --- Sashimi ---
    { id: 31, imagen: '/platos/sashimi-salmon.webp', nombre: 'Sashimi salmón', precio: 8.00, categoria: 'Sashimi', alergenos: ['pescado'], ingredientes: ['salmón'], unidades: 4 },
    { id: 32, imagen: imagen, nombre: 'Sashimi atún', precio: 9.00, categoria: 'Sashimi', alergenos: ['pescado'], ingredientes: ['atún'], unidades: 4 },

    // --- Nigiri ---
    { id: 33, imagen: '/platos/nigiri-salmon-flambeado.webp', nombre: 'Nigiri salmón', precio: 3.99, categoria: 'Nigiri', alergenos: ['pescado'], ingredientes: ['arroz', 'salmón'], unidades: 1, opciones: ['normal', 'flambeado'], extras: { flambeado: 0.20 } },
    { id: 34, imagen: imagen, nombre: 'Nigiri ebi (langostinos)', precio: 3.99, categoria: 'Nigiri', alergenos: ['crustaceos'], ingredientes: ['arroz', 'langostinos'], unidades: 1, opciones: ['normal', 'flambeado'], extras: { flambeado: 0.20 } },
    { id: 35, imagen: '/platos/nigiri-unagi.webp', nombre: 'Nigiri unagi (anguila)', precio: 3.99, categoria: 'Nigiri', alergenos: ['gluten', 'pescado', 'soja'], ingredientes: ['arroz', 'anguila'], unidades: 1, opciones: ['normal', 'flambeado'], extras: { flambeado: 0.20 } },
    { id: 36, imagen: imagen, nombre: 'Nigiri atún', precio: 3.99, categoria: 'Nigiri', alergenos: ['pescado'], ingredientes: ['arroz', 'atún'], unidades: 1, opciones: ['normal', 'flambeado'], extras: { flambeado: 0.20 } },

    // --- Gunkan ---
    { id: 37, imagen: imagen, nombre: 'Gunkan masago', precio: 5.99, categoria: 'Gunkan', alergenos: ['pescado'], ingredientes: ['huevas de pescado'], unidades: 2 },
    { id: 38, imagen: imagen, nombre: 'Gunkan atún', precio: 5.99, categoria: 'Gunkan', alergenos: ['pescado'], ingredientes: ['atún'], unidades: 2 },
    { id: 39, imagen: imagen, nombre: 'Gunkan salmón spicy', precio: 5.99, categoria: 'Gunkan', alergenos: ['huevo', 'pescado'], ingredientes: ['salmón spicy'], unidades: 2 },
    { id: 40, imagen: imagen, nombre: 'Gunkan queso', precio: 5.99, categoria: 'Gunkan', alergenos: ['huevo', 'pescado', 'lacteos'], ingredientes: ['salmón spicy', 'queso'], unidades: 2 },
    { id: 41, imagen: imagen, nombre: 'Gunkan salmón flambeado', precio: 5.99, categoria: 'Gunkan', alergenos: ['pescado'], ingredientes: ['salmón flambeado'], unidades: 2 },

    // --- Maki tempura ---
    { id: 42, imagen: '/platos/maki-salmon.webp', nombre: 'Maki salmón', precio: 9.99, categoria: 'Maki tempura', alergenos: ['gluten', 'huevo', 'pescado', 'soja', 'lacteos'], ingredientes: ['salmón desmigado con salsa spicy', 'topping de queso crema', 'salsa teriyaki'], unidades: 8 },
    { id: 43, imagen: '/platos/maki-de-queso-crema.webp', nombre: 'Maki de queso crema', precio: 9.50, categoria: 'Maki tempura', alergenos: ['gluten', 'huevo', 'pescado', 'lacteos'], ingredientes: ['queso crema', 'topping de atún desmigado con salsa spicy'], unidades: 8 },
    { id: 44, imagen: imagen, nombre: 'Maki langostino tempura', precio: 10.00, categoria: 'Maki tempura', alergenos: ['gluten', 'crustaceos', 'huevo', 'soja', 'lacteos'], ingredientes: ['langostino tempura', 'topping de salsa anguila', 'queso crema'], unidades: 8 },

    // --- Maki roll ---
    { id: 45, imagen: imagen, nombre: 'Maki roll aguacate', precio: 5.00, categoria: 'Maki roll', alergenos: [], ingredientes: ['aguacate'], unidades: 8 },
    { id: 46, imagen: imagen, nombre: 'Maki roll aguacate queso crema', precio: 5.50, categoria: 'Maki roll', alergenos: ['lacteos'], ingredientes: ['aguacate', 'queso crema'], unidades: 8 },
    { id: 47, imagen: imagen, nombre: 'Maki roll pepino', precio: 5.00, categoria: 'Maki roll', alergenos: [], ingredientes: ['pepino'], unidades: 8 },
    { id: 48, imagen: imagen, nombre: 'Maki roll atún', precio: 7.50, categoria: 'Maki roll', alergenos: ['pescado'], ingredientes: ['atún'], unidades: 8 },
    { id: 49, imagen: imagen, nombre: 'Maki roll atún spicy', precio: 7.50, categoria: 'Maki roll', alergenos: ['huevo', 'pescado'], ingredientes: ['atún spicy'], unidades: 8 },
    { id: 50, imagen: '/platos/maki-roll-salmon.webp', nombre: 'Maki roll salmón', precio: 8.00, categoria: 'Maki roll', alergenos: ['pescado'], ingredientes: ['salmón'], unidades: 8 },
    { id: 51, imagen: imagen, nombre: 'Maki roll salmón spicy', precio: 8.00, categoria: 'Maki roll', alergenos: ['huevo', 'pescado'], ingredientes: ['salmón spicy'], unidades: 8 },
    { id: 52, imagen: '/platos/maki-roll-mango.webp', nombre: 'Maki roll mango', precio: 8.00, categoria: 'Maki roll', alergenos: [], ingredientes: ['mango'], unidades: 8 },

    // --- Futomaki ---
    { id: 53, imagen: '/platos/futomaki-vegetariano.webp', nombre: 'Futomaki vegetariano', precio: 12.00, categoria: 'Futomaki', alergenos: ['lacteos'], ingredientes: ['aguacate', 'pepino', 'zanahoria', 'con o sin queso crema'], unidades: 10 },
    { id: 54, imagen: imagen, nombre: 'Futomaki langostino tempura', precio: 12.00, categoria: 'Futomaki', alergenos: ['gluten', 'crustaceos', 'huevo', 'lacteos'], ingredientes: ['langostino tempura', 'aguacate o pepino', 'queso crema'], unidades: 10 },
    { id: 55, imagen: '/platos/futomaki-atun.webp', nombre: 'Futomaki atún', precio: 12.00, categoria: 'Futomaki', alergenos: ['pescado'], ingredientes: ['atún', 'aguacate', 'pepino'], unidades: 10 },
    { id: 56, imagen: '/platos/sushi-roll-tempura.webp', nombre: 'Sushi roll tempura (nuevo)', precio: 13.99, categoria: 'Futomaki', alergenos: ['gluten', 'crustaceos', 'huevo', 'pescado', 'lacteos'], ingredientes: ['surimi', 'queso crema', 'langostino en tempura', 'topping de palito de cangrejo frito con salsa Fuji'], unidades: 10 },

    // --- Temaki ---
    { id: 57, imagen: '/platos/temaki-salmon.webp', nombre: 'Temaki salmón', precio: 5.30, categoria: 'Temaki', alergenos: ['pescado'], ingredientes: ['salmón', 'aguacate o pepino'], unidades: 1 },
    { id: 58, imagen: imagen, nombre: 'Temaki vegetal', precio: 3.20, categoria: 'Temaki', alergenos: [], ingredientes: ['aguacate', 'pepino', 'zanahoria'], unidades: 1 },
    { id: 59, imagen: imagen, nombre: 'Temaki atún', precio: 5.30, categoria: 'Temaki', alergenos: ['huevo', 'pescado', 'sesamo'], ingredientes: ['aguacate', 'atún', 'sésamo', 'salsa spicy'], unidades: 1 },
    { id: 60, imagen: imagen, nombre: 'Temaki california', precio: 5.30, categoria: 'Temaki', alergenos: ['gluten', 'crustaceos', 'huevo', 'pescado'], ingredientes: ['surimi', 'pepino', 'aguacate'], unidades: 1 },
    { id: 61, imagen: imagen, nombre: 'Temaki langostino tempura', precio: 5.30, categoria: 'Temaki', alergenos: ['gluten', 'crustaceos', 'huevo'], ingredientes: ['aguacate', 'pepino', 'langostino tempura'], unidades: 1 },

    // --- Onigiri ---
    { id: 62, imagen: imagen, nombre: 'Onigiri salmón', precio: 5.50, categoria: 'Onigiri', alergenos: ['pescado'], ingredientes: ['salmón'], unidades: 2 },
    { id: 63, imagen: imagen, nombre: 'Onigiri atún', precio: 6.50, categoria: 'Onigiri', alergenos: ['pescado'], ingredientes: ['atún'], unidades: 2 },
    { id: 64, imagen: imagen, nombre: 'Onigiri langostino tempura', precio: 5.55, categoria: 'Onigiri', alergenos: ['gluten', 'crustaceos', 'huevo'], ingredientes: ['langostino tempura'], unidades: 2 },

    // --- California ---
    { id: 65, imagen: imagen, nombre: 'California vegetal', precio: 11.50, categoria: 'California', alergenos: ['sesamo'], ingredientes: ['aguacate', 'pepino', 'zanahoria'], unidades: 8 },
    { id: 66, imagen: '/platos/california-salmon.webp', nombre: 'California salmón', precio: 11.50, categoria: 'California', alergenos: ['pescado', 'sesamo'], ingredientes: ['aguacate', 'salmón'], unidades: 8 },
    { id: 67, imagen: '/platos/california-salmon-queso-crema.webp', nombre: 'California salmón queso crema', precio: 11.50, categoria: 'California', alergenos: ['pescado', 'lacteos', 'sesamo'], ingredientes: ['aguacate', 'salmón', 'queso crema'], unidades: 8 },
    { id: 68, imagen: '/platos/california-atun.webp', nombre: 'California atún', precio: 11.50, categoria: 'California', alergenos: ['pescado', 'sesamo'], ingredientes: ['aguacate', 'atún'], unidades: 8 },
    { id: 69, imagen: '/platos/california-masago.webp', nombre: 'California masago', precio: 13.50, categoria: 'California', alergenos: ['pescado', 'lacteos'], ingredientes: ['aguacate', 'salmón', 'queso crema', 'rebozado en masago'], unidades: 8 },
    { id: 70, imagen: '/platos/california-de-pollo.webp', nombre: 'California de pollo', precio: 11.50, categoria: 'California', alergenos: ['sesamo'], ingredientes: ['aguacate', 'pollo'], unidades: 8 },
    { id: 71, imagen: '/platos/california-de-pollo-crispy.webp', nombre: 'California de pollo crispy', precio: 11.50, categoria: 'California', alergenos: ['gluten', 'huevo', 'soja', 'sesamo'], ingredientes: ['aguacate', 'pollo', 'teriyaki', 'salsa spicy', 'cebolla frita'], unidades: 8 },
    { id: 72, imagen: '/platos/california-flambeado-langostino.webp', nombre: 'California flambeado langostino', precio: 13.50, categoria: 'California', alergenos: ['gluten', 'crustaceos', 'pescado', 'soja', 'sesamo'], ingredientes: ['aguacate', 'langostino', 'salsa teriyaki', 'salmón flameado'], unidades: 8 },
    { id: 73, imagen: '/platos/california-tiger.webp', nombre: 'California tiger', precio: 11.50, categoria: 'California', alergenos: ['gluten', 'crustaceos', 'huevo', 'soja', 'sesamo'], ingredientes: ['aguacate', 'langostino tempura', 'salsa teriyaki'], unidades: 8 },
    { id: 74, imagen: '/platos/california-salmon-crispy.webp', nombre: 'California salmón crispy', precio: 11.50, categoria: 'California', alergenos: ['gluten', 'huevo', 'pescado', 'soja', 'sesamo'], ingredientes: ['aguacate', 'salmón', 'teriyaki', 'cebolla frita', 'salsa spicy'], unidades: 8 },
    { id: 75, imagen: '/platos/california-surimi-crispy.webp', nombre: 'California surimi crispy', precio: 11.50, categoria: 'California', alergenos: ['gluten', 'crustaceos', 'huevo', 'pescado', 'soja', 'sesamo'], ingredientes: ['aguacate', 'surimi', 'cebolla frita', 'teriyaki', 'salsa picante'], unidades: 8 },
    { id: 76, imagen: '/platos/california-surimi.webp', nombre: 'California surimi', precio: 11.50, categoria: 'California', alergenos: ['gluten', 'crustaceos', 'huevo', 'pescado', 'sesamo'], ingredientes: ['aguacate', 'surimi'], unidades: 8 },
    { id: 77, imagen: '/platos/california-surimi-queso-crema.webp', nombre: 'California surimi queso crema', precio: 11.50, categoria: 'California', alergenos: ['gluten', 'crustaceos', 'huevo', 'pescado', 'lacteos', 'sesamo'], ingredientes: ['aguacate', 'queso crema', 'surimi'], unidades: 8 },
    { id: 78, imagen: '/platos/california-dragon.webp', nombre: 'California dragón', precio: 13.50, categoria: 'California', alergenos: ['gluten', 'crustaceos', 'huevo', 'soja', 'sesamo'], ingredientes: ['aguacate', 'langostino tempura', 'salsa teriyaki'], unidades: 8 },
    { id: 79, imagen: '/platos/california-de-platano-macho.webp', nombre: 'California de plátano macho', precio: 12.00, categoria: 'California', alergenos: ['gluten', 'soja', 'sesamo'], ingredientes: ['aguacate', 'pollo', 'salsa de anguila', 'plátano macho'], unidades: 8 },
    { id: 80, imagen: '/platos/california-salmon-mango.webp', nombre: 'California salmón mango', precio: 11.50, categoria: 'California', alergenos: ['pescado', 'sesamo'], ingredientes: ['salmón', 'mango'], unidades: 8 },
    { id: 81, imagen: '/platos/california-fuji.webp', nombre: 'California fuji', precio: 13.50, categoria: 'California', alergenos: ['gluten', 'crustaceos', 'huevo', 'soja'], ingredientes: ['langostino tempura', 'aguacate', 'topping de gambas con salsa Fuji', 'salsa de anguila'], unidades: 8 },
    { id: 82, imagen: '/platos/california-acevichado.webp', nombre: 'California acevichado', precio: 12.00, categoria: 'California', alergenos: ['crustaceos', 'pescado', 'sesamo'], ingredientes: ['aguacate', 'langostino', 'topping de pescado blanco encurtido en limón', 'cebolla morada'], unidades: 8 },
    { id: 83, imagen: imagen, nombre: 'Tobikko', precio: 11.50, categoria: 'California', alergenos: ['pescado'], ingredientes: ['salmón', 'aguacate', 'tobikko'], unidades: 8 },

    // --- Rollos california tempura ---
    { id: 84, imagen: '/platos/california-surimi-desmigado.webp', nombre: 'California surimi desmigado', precio: 10.00, categoria: 'Rollos california tempura', alergenos: ['gluten', 'crustaceos', 'huevo', 'pescado'], ingredientes: ['aguacate', 'surimi desmigado', 'topping salsa spicy'], unidades: null },
    { id: 85, imagen: '/platos/california-salmon-tempura.webp', nombre: 'California salmón tempura', precio: 12.00, categoria: 'Rollos california tempura', alergenos: ['gluten', 'crustaceos', 'huevo', 'pescado', 'soja'], ingredientes: ['aguacate', 'salmón', 'decorado con ensalada dinamita'], unidades: null },
    { id: 86, imagen: imagen, nombre: 'California de pollo tempura', precio: 10.00, categoria: 'Rollos california tempura', alergenos: ['gluten', 'huevo', 'mostaza'], ingredientes: ['aguacate', 'pollo', 'salsa miel mostaza'], unidades: null },
    { id: 87, imagen: imagen, nombre: 'California langostino tempura', precio: 12.00, categoria: 'Rollos california tempura', alergenos: ['gluten', 'crustaceos', 'huevo', 'soja'], ingredientes: ['aguacate', 'langostino', 'topping de salsa de mango con teriyaki'], unidades: null },

    // --- Postres ---
    { id: 88, imagen: imagen, nombre: 'Mochi chocolate', precio: 4.20, categoria: 'Postres', alergenos: null, ingredientes: null, unidades: 2 },
    { id: 89, imagen: imagen, nombre: 'Mochi fresa', precio: 4.20, categoria: 'Postres', alergenos: null, ingredientes: null, unidades: 2 },
    { id: 90, imagen: imagen, nombre: 'Dorayaki chocolate', precio: 2.50, categoria: 'Postres', alergenos: null, ingredientes: null, unidades: null },

    // --- Bebidas ---
    { id: 91, imagen: '/bebidas/coca-cola-zero.webp', nombre: 'Coca cola zero 33cl', precio: 2.00, categoria: 'Bebidas', alergenos: [], ingredientes: null, unidades: null },
    { id: 92, imagen: '/bebidas/coca-cola.webp', nombre: 'Coca cola 33cl', precio: 2.00, categoria: 'Bebidas', alergenos: [], ingredientes: null, unidades: null },
    { id: 93, imagen: '/bebidas/fanta-naranja.webp', nombre: 'Fanta naranja 33cl', precio: 2.00, categoria: 'Bebidas', alergenos: [], ingredientes: null, unidades: null },
    { id: 94, imagen: '/bebidas/sprite.webp', nombre: 'Sprite 33cl', precio: 2.00, categoria: 'Bebidas', alergenos: [], ingredientes: null, unidades: null },
    { id: 95, imagen: '/bebidas/agua.webp', nombre: 'Agua Bona 500ml', precio: 1.50, categoria: 'Bebidas', alergenos: [], ingredientes: null, unidades: null },
    { id: 96, imagen: '/bebidas/cerveza-damm.webp', nombre: 'Cerveza Dam 33cl', precio: 2.50, categoria: 'Bebidas', alergenos: ['gluten'], ingredientes: null, unidades: null },
    { id: 97, imagen: '/bebidas/cerveza-sapporo.webp', nombre: 'Cerveza Sapporo 300ml', precio: 3.50, categoria: 'Bebidas', alergenos: ['gluten'], ingredientes: null, unidades: null },
    { id: 98, imagen: '/bebidas/cerveza-asahi.webp', nombre: 'Cerveza Asahi 330ml', precio: 3.50, categoria: 'Bebidas', alergenos: ['gluten'], ingredientes: null, unidades: null }

]

// Título grande y nota gris que salen encima de las tarjetas de cada categoría.
// La clave ('Entrantes', 'Nigiri'...) tiene que ser igual que `categoria` en los platos.
export const infoCategorias = {
    'Entrantes': { titulo: 'Entrantes', nota: 'Las unidades van en cada plato' },
    'Menús': { titulo: 'Menús', nota: 'Combinados de la casa' },
    'Bandejas': { titulo: 'Bandejas personalizadas', nota: 'Pedidos con 1 hora de antelación' },
    'Pintxo pote': { titulo: 'Pintxo pote', nota: 'Solo los jueves · 2 piezas de maki o california + caña o cerveza japonesa' },
    'Poke': { titulo: 'Poke', nota: 'Arma tu poke bowl. Un ingrediente y tres toppings. Toppings: wakame, cebolla morada, edamame, mango, cebolla frita, zanahoria, tomate cherry, aguacate, masago, maíz, pepino' },
    'Yakisobas': { titulo: 'Yakisobas', nota: 'Fideos salteados' },
    'Hot dog sushi': { titulo: 'Hot dog sushi', nota: '1 unidad · Rollo tempura con queso crema' },
    'Tartar': { titulo: 'Tartar', nota: '1 unidad · Arroz con un ingrediente' },
    'Sashimi': { titulo: 'Sashimi', nota: '4 unidades · Pescado fileteado, corte japonés' },
    'Nigiri': { titulo: 'Nigiri', nota: '1 unidad · Pescado sobre arroz · Flambeado +0,20 €, lo eliges al añadirlo' },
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