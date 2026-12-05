import imagen from '../assets/Namie-Sushi.jpg'

export const comida = [
    { id: 1, imagen: imagen, nombre: 'Ensalada dinamita', precio: 6.00, categoria: 'Entrantes', alergenos: ['gluten', 'marisco'], ingredientes: ['surimi', 'wakame', 'mayonesa', 'salsa anguila'], unidades: null },
    { id: 2, imagen: imagen, nombre: 'Gyozas de langostinos al vapor o fritas', precio: 9.99, categoria: 'Entrantes', alergenos: ['gluten', 'marisco'],  ingredientes: ['masa de trigo', 'langostinos'], unidades: 7 },
    { id: 3, imagen: imagen, nombre: 'Gyozas de pollo al vapor o fritas', precio: 9.99, categoria: 'Entrantes', alergenos: ['gluten'],  ingredientes: ['masa de trigo', 'pollo'], unidades: 7 },

    // EJEMPLOS para ver el filtro funcionando. Cambia nombres y precios por los tuyos.
    { id: 4, imagen: imagen, nombre: 'Uramaki California', precio: 8.50, categoria: 'Uramakis', alergenos: ['marisco', 'sésamo'], ingredientes: ['surimi', 'aguacate', 'pepino', 'sésamo'], unidades: 8 },
    { id: 5, imagen: imagen, nombre: 'Uramaki Salmón Philadelphia', precio: 9.50, categoria: 'Uramakis', alergenos: ['pescado', 'lácteos'], ingredientes: ['salmón', 'queso crema', 'aguacate'], unidades: 8 },
    { id: 6, imagen: imagen, nombre: 'Nigiri de salmón', precio: 4.50, categoria: 'Nigiris', alergenos: ['pescado'], ingredientes: ['arroz', 'salmón'], unidades: 2 },
    { id: 7, imagen: imagen, nombre: 'Nigiri de atún', precio: 5.00, categoria: 'Nigiris', alergenos: ['pescado'], ingredientes: ['arroz', 'atún'], unidades: 2 },
    { id: 8, imagen: imagen, nombre: 'Mochi de matcha', precio: 3.50, categoria: 'Postres', alergenos: ['gluten', 'lácteos'], ingredientes: ['arroz glutinoso', 'té matcha'], unidades: 2 },
    { id: 9, imagen: imagen, nombre: 'Sashimi de atún', precio: 9.00, categoria: 'Sashimis', alergenos: [], ingredientes: ['pescado crudo fileteado'], unidades: 4 }
]

// Título grande y nota gris que salen encima de las tarjetas de cada categoría.
// La clave ('Entrantes', 'Uramakis'...) tiene que ser igual que `categoria` en los platos.
export const infoCategorias = {
    'Entrantes': { titulo: 'Entrantes', nota: 'Para abrir boca' },
    'Uramakis': { titulo: 'Uramakis', nota: '8 unidades por ración' },
    'Nigiris': { titulo: 'Nigiris', nota: '2 unidades por ración' },
    'Postres': { titulo: 'Postres', nota: 'El toque dulce' },
    'Sashimis': {titulo: 'Sashimi', nota: '4 unidades por ración'}
}
