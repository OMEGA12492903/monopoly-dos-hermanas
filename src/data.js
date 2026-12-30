export const GROUP_COLORS = {
  brown:    { bg: '#8b4513', hex: 0x8b4513, text: '#ffffff', name: 'Marrón' },
  skyblue:  { bg: '#0ea5e9', hex: 0x0ea5e9, text: '#ffffff', name: 'Celeste' },
  pink:     { bg: '#db2777', hex: 0xdb2777, text: '#ffffff', name: 'Rosa' },
  orange:   { bg: '#f97316', hex: 0xf97316, text: '#ffffff', name: 'Naranja' },
  red:      { bg: '#dc2626', hex: 0xdc2626, text: '#ffffff', name: 'Rojo' },
  yellow:   { bg: '#eab308', hex: 0xeab308, text: '#3b1d02', name: 'Amarillo' },
  green:    { bg: '#16a34a', hex: 0x16a34a, text: '#ffffff', name: 'Verde' },
  darkblue: { bg: '#1d4ed8', hex: 0x1d4ed8, text: '#ffffff', name: 'Azul Oscuro' },
  station:  { bg: '#312e81', hex: 0x4338ca, text: '#fde047', name: 'Estación Nocturna (3)' },
  utility:  { bg: '#475569', hex: 0x475569, text: '#ffffff', name: 'Servicio Público' }
};

export const TILES = [
  // BOTTOM (0 -> 10)
  { id: 0,  name: 'SALIDA', sub: 'Ayuntamiento · +ℳ 200', type: 'go', icon: '🏛️', landmark: 'ayuntamiento' },
  { id: 1,  name: 'Los Montecillos', type: 'property', group: 'brown', price: 60, houseCost: 50, rents: [2, 10, 30, 90, 160, 250] },
  { id: 2,  name: 'Caja Nazarena', type: 'chest', icon: '🏛️' },
  { id: 3,  name: 'Bda. Las Torres', type: 'property', group: 'brown', price: 60, houseCost: 50, rents: [4, 20, 60, 180, 320, 450] },
  { id: 4,  name: 'IBI Dos Hermanas', type: 'tax', amount: 200, icon: '💸' },
  { id: 5,  name: 'PRIVÉ', sub: 'Estación 1/3', type: 'station', group: 'station', price: 200, icon: '🪩', landmark: 'prive' },
  { id: 6,  name: 'Av. de Andalucía', type: 'property', group: 'skyblue', price: 100, houseCost: 50, rents: [6, 30, 90, 270, 400, 550] },
  { id: 7,  name: 'Suerte', type: 'chance', icon: '🍀' },
  { id: 8,  name: 'C/ Las Botijas', type: 'property', group: 'skyblue', price: 100, houseCost: 50, rents: [6, 30, 90, 270, 400, 550] },
  { id: 9,  name: 'La Moneda', type: 'property', group: 'skyblue', price: 120, houseCost: 50, rents: [8, 40, 100, 300, 450, 600] },
  { id: 10, name: 'Gonzalo Nazareno', sub: 'Cárcel / De Visita', type: 'jail', icon: '🏫', landmark: 'gonzalo' },

  // LEFT (11 -> 19)
  { id: 11, name: 'C/ La Mina', type: 'property', group: 'pink', price: 140, houseCost: 100, rents: [10, 50, 150, 450, 625, 750] },
  { id: 12, name: 'Luz Nazarena', type: 'utility', group: 'utility', price: 150, icon: '💡', landmark: 'luz' },
  { id: 13, name: 'Pza. Emigrante', type: 'property', group: 'pink', price: 140, houseCost: 100, rents: [10, 50, 150, 450, 625, 750] },
  { id: 14, name: 'La Almona', type: 'property', group: 'pink', price: 160, houseCost: 100, rents: [12, 60, 180, 500, 700, 900], landmark: 'almona' },
  { id: 15, name: 'LA B3', sub: 'Estación 2/3', type: 'station', group: 'station', price: 200, icon: '🎧', landmark: 'b3' },
  { id: 16, name: 'Pza. del Arenal', type: 'property', group: 'orange', price: 180, houseCost: 100, rents: [14, 70, 200, 550, 750, 950], landmark: 'arenal' },
  { id: 17, name: 'Caja Nazarena', type: 'chest', icon: '🏛️' },
  { id: 18, name: 'C/ Real Utrera', type: 'property', group: 'orange', price: 180, houseCost: 100, rents: [14, 70, 200, 550, 750, 950] },
  { id: 19, name: 'C/ Ntra. Sra. Valme', type: 'property', group: 'orange', price: 200, houseCost: 100, rents: [16, 80, 220, 600, 800, 1000] },

  // TOP (20 -> 30)
  { id: 20, name: 'La Alquería', sub: 'Parking Gratuito', type: 'parking', icon: '🌳', landmark: 'alqueria' },
  { id: 21, name: 'Parque Pinos', type: 'property', group: 'red', price: 220, houseCost: 150, rents: [18, 90, 250, 700, 875, 1050], landmark: 'pinos' },
  { id: 22, name: 'Suerte', type: 'chance', icon: '🍀' },
  { id: 23, name: 'Av. Reyes Católicos', type: 'property', group: 'red', price: 220, houseCost: 150, rents: [18, 90, 250, 700, 875, 1050] },
  { id: 24, name: 'Vistazul Feria', type: 'property', group: 'red', price: 240, houseCost: 150, rents: [20, 100, 300, 750, 925, 1100], landmark: 'feria' },
  { id: 25, name: 'CLUB KRISTAL', sub: 'Estación 3/3', type: 'station', group: 'station', price: 200, icon: '💎', landmark: 'kristal' },
  { id: 26, name: 'Sevilla Factory', type: 'property', group: 'yellow', price: 260, houseCost: 150, rents: [22, 110, 330, 800, 975, 1150], landmark: 'mall' },
  { id: 27, name: 'WAY Dos Hermanas', type: 'property', group: 'yellow', price: 260, houseCost: 150, rents: [22, 110, 330, 800, 975, 1150], landmark: 'way' },
  { id: 28, name: 'Agua Emasesa', type: 'utility', group: 'utility', price: 150, icon: '💧', landmark: 'agua' },
  { id: 29, name: 'Gran Hipódromo', type: 'property', group: 'yellow', price: 280, houseCost: 150, rents: [24, 120, 360, 850, 1025, 1200], landmark: 'hipodromo' },
  { id: 30, name: '¡Al Gonzalo Nazareno!', sub: 'Directo a Jefatura', type: 'gojail', icon: '🚨', landmark: 'gojail' },

  // RIGHT (31 -> 39)
  { id: 31, name: 'Av. de España', type: 'property', group: 'green', price: 300, houseCost: 200, rents: [26, 130, 390, 900, 1100, 1275] },
  { id: 32, name: 'Olivar Quintos', type: 'property', group: 'green', price: 300, houseCost: 200, rents: [26, 130, 390, 900, 1100, 1275] },
  { id: 33, name: 'Caja Nazarena', type: 'chest', icon: '🏛️' },
  { id: 34, name: 'Entrenúcleos', type: 'property', group: 'green', price: 320, houseCost: 200, rents: [28, 150, 450, 1000, 1200, 1400], landmark: 'entrenucleos' },
  { id: 35, name: 'Romería Valme', sub: '+ℳ 100 Fiesta', type: 'festivity', bonus: 100, icon: '🌸', landmark: 'valme' },
  { id: 36, name: 'Suerte', type: 'chance', icon: '🍀' },
  { id: 37, name: 'Montequinto', type: 'property', group: 'darkblue', price: 350, houseCost: 200, rents: [35, 175, 500, 1100, 1300, 1500], landmark: 'montequinto' },
  { id: 38, name: 'Tasa de Feria', type: 'tax', amount: 100, icon: '🎡' },
  { id: 39, name: 'Condequinto', type: 'property', group: 'darkblue', price: 400, houseCost: 200, rents: [50, 200, 600, 1400, 1700, 2000], landmark: 'condequinto' }
];

export const STATION_RENTS = [0, 50, 100, 200];

export const CHANCE_CARDS = [
  { text: '¡Noche mítica en La B3! Avanza directamente a La B3. Si pasas por la Salida, cobra ℳ 200.', action: 'moveTo', target: 15 },
  { text: 'Te invitan a reservado VIP en Privé. Avanza hasta Privé (si pasas por Salida, cobras ℳ 200).', action: 'moveTo', target: 5 },
  { text: 'Empalmas la noche en Club Kristal. Avanza a Club Kristal (si pasas por Salida, cobras ℳ 200).', action: 'moveTo', target: 25 },
  { text: 'Te pillan haciendo pellas en el recreo. ¡Directo al IES Gonzalo Nazareno sin cobrar la Salida!', action: 'jail' },
  { text: 'Justificante firmado de casa: puedes salir gratis del IES Gonzalo Nazareno. ¡Guárdalo!', action: 'jailCard' },
  { text: 'Vuelves a la Plaza de la Constitución (Salida) y cobras ℳ 200.', action: 'moveTo', target: 0 },
  { text: 'Paseo de lujo hasta Condequinto. Avanza directamente a Condequinto.', action: 'moveTo', target: 39 },
  { text: 'Buscas aparcamiento por Calle Real de Utrera y retrocedes 3 casillas.', action: 'moveBack', steps: 3 },
  { text: '¡Premio de la Lotería en la administración del Arenal! Cobras ℳ 150.', action: 'gain', amount: 150 },
  { text: 'Tarde de compras en WAY Dos Hermanas que se te va de las manos. Pagas ℳ 75.', action: 'pay', amount: 75 },
  { text: 'Reforma obligatoria de fachadas: pagas ℳ 25 por cada casa y ℳ 100 por cada hotel.', action: 'repairs', house: 25, hotel: 100 },
  { text: 'Te toca pagar la ronda de tapas en el centro: das ℳ 25 a cada jugador.', action: 'payEach', amount: 25 }
];

export const CHEST_CARDS = [
  { text: '¡Ganaste el concurso de casetas en la Feria de Dos Hermanas! Cobras ℳ 200.', action: 'gain', amount: 200 },
  { text: 'Justificante de Jefatura: sales libre del IES Gonzalo Nazareno cuando quieras.', action: 'jailCard' },
  { text: 'Has suspendido el examen sorpresa. ¡Directo al IES Gonzalo Nazareno!', action: 'jail' },
  { text: 'Encuentras un sobre paseando por el Parque de la Alquería. Cobras ℳ 100.', action: 'gain', amount: 100 },
  { text: 'Multa de la grúa por aparcar mal junto a la Plaza del Arenal. Pagas ℳ 50.', action: 'pay', amount: 50 },
  { text: 'Es tu cumpleaños y tu peña nazarena te hace bote: cobras ℳ 30 de cada jugador.', action: 'collectEach', amount: 30 },
  { text: 'Devolución de Hacienda local. Cobras ℳ 50.', action: 'gain', amount: 50 },
  { text: 'Gastos de comunidad en Montequinto. Pagas ℳ 100.', action: 'pay', amount: 100 },
  { text: 'Subvención cultural de La Almona. Cobras ℳ 100.', action: 'gain', amount: 100 },
  { text: 'Cuota del club en el Gran Hipódromo. Pagas ℳ 50.', action: 'pay', amount: 50 },
  { text: 'Mantenimiento de tus propiedades: ℳ 40 por casa y ℳ 115 por hotel.', action: 'repairs', house: 40, hotel: 115 },
  { text: '¡Te invitan a churros en la Salida! Avanza a la Plaza de la Constitución y cobra ℳ 200.', action: 'moveTo', target: 0 }
];

export const PLAYER_COLORS = [
  { id: 'green',  label: 'Verde',    color: '#2ca657', hex: 0x2ca657 },
  { id: 'blue',   label: 'Azul',     color: '#4c8ed1', hex: 0x4c8ed1 },
  { id: 'purple', label: 'Morado',   color: '#7564b3', hex: 0x7564b3 },
  { id: 'pink',   label: 'Rosa',     color: '#cc6690', hex: 0xcc6690 },
  { id: 'orange', label: 'Naranja',  color: '#df8330', hex: 0xdf8330 },
  { id: 'teal',   label: 'Turquesa', color: '#2ba0a3', hex: 0x2ba0a3 }
];

export const TOKEN_CATALOG = [
  { id: 'tophat',  emoji: '🎩', label: 'Sombrero de Copa', color: '#2ca657', hex: 0x2ca657 },
  { id: 'dog',     emoji: '🐕', label: 'Perrito Scottie',  color: '#4c8ed1', hex: 0x4c8ed1 },
  { id: 'car',     emoji: '🏎️', label: 'Coche Clásico',    color: '#7564b3', hex: 0x7564b3 },
  { id: 'ship',    emoji: '🚢', label: 'Barco Acorazado',  color: '#cc6690', hex: 0xcc6690 },
  { id: 'boot',    emoji: '🥾', label: 'Bota Clásica',     color: '#df8330', hex: 0xdf8330 },
  { id: 'thimble', emoji: '🪡', label: 'Dedal de Plata',   color: '#2ba0a3', hex: 0x2ba0a3 },
  { id: 'cat',     emoji: '🐈', label: 'Gato',             color: '#2ca657', hex: 0x2ca657 },
  { id: 'penguin', emoji: '🐧', label: 'Pingüino',         color: '#4c8ed1', hex: 0x4c8ed1 },
  { id: 'duck',    emoji: '🦆', label: 'Patito',           color: '#7564b3', hex: 0x7564b3 },
  { id: 'dino',    emoji: '🦖', label: 'T-Rex',            color: '#cc6690', hex: 0xcc6690 },
  { id: 'olive',   emoji: '🫒', label: 'Aceituna Nazarena',color: '#df8330', hex: 0xdf8330 },
  { id: 'disco',   emoji: '🪩', label: 'Bola Disco',       color: '#2ba0a3', hex: 0x2ba0a3 }
];
