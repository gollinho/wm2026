export interface Stadium {
  name: string;
  capacity: string;
  imageUrl: string;
}

export const STADIUMS: Record<string, Stadium> = {
  'Mexiko-Stadt': {
    name: 'Estadio Azteca',
    capacity: '87.523',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Aztecaestadio.jpg/480px-Aztecaestadio.jpg',
  },
  'Guadalajara': {
    name: 'Estadio Akron',
    capacity: '46.232',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Estadio_Omnilife.jpg/480px-Estadio_Omnilife.jpg',
  },
  'Monterrey': {
    name: 'Estadio BBVA',
    capacity: '53.500',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/EstadioGNPSeguros.jpeg/480px-EstadioGNPSeguros.jpeg',
  },
  'Toronto': {
    name: 'BMO Field',
    capacity: '45.000',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/BMO_Field_interior.jpg/480px-BMO_Field_interior.jpg',
  },
  'Vancouver': {
    name: 'BC Place',
    capacity: '54.500',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/BC_Place_from_the_outside.jpg/480px-BC_Place_from_the_outside.jpg',
  },
  'Los Angeles': {
    name: 'SoFi Stadium',
    capacity: '70.240',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/SoFi_Stadium_-_Inglewood%2C_CA_%28cropped%29.jpg/480px-SoFi_Stadium_-_Inglewood%2C_CA_%28cropped%29.jpg',
  },
  'San Francisco': {
    name: "Levi's Stadium",
    capacity: '68.500',
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Levi%27s_Stadium.jpg/480px-Levi%27s_Stadium.jpg",
  },
  'New York': {
    name: 'MetLife Stadium',
    capacity: '82.500',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/MetLife_Stadium_exterior.jpg/480px-MetLife_Stadium_exterior.jpg',
  },
  'Boston': {
    name: 'Gillette Stadium',
    capacity: '65.878',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Gillette_Stadium_-_2012.jpg/480px-Gillette_Stadium_-_2012.jpg',
  },
  'Houston': {
    name: 'NRG Stadium',
    capacity: '72.220',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/NRG_Stadium_Houston.jpg/480px-NRG_Stadium_Houston.jpg',
  },
  'Dallas': {
    name: "AT&T Stadium",
    capacity: '80.000',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/ATT_stadium.jpg/480px-ATT_stadium.jpg',
  },
  'Philadelphia': {
    name: 'Lincoln Financial Field',
    capacity: '69.796',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/LincolnFinancialField_Philadelphia.jpg/480px-LincolnFinancialField_Philadelphia.jpg',
  },
  'Atlanta': {
    name: 'Mercedes-Benz Stadium',
    capacity: '71.000',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Mercedes-Benz_Stadium.jpg/480px-Mercedes-Benz_Stadium.jpg',
  },
  'Seattle': {
    name: 'Lumen Field',
    capacity: '69.000',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Lumen_Field_2020.jpg/480px-Lumen_Field_2020.jpg',
  },
  'Miami': {
    name: 'Hard Rock Stadium',
    capacity: '65.326',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Hard_Rock_Stadium_2019.jpg/480px-Hard_Rock_Stadium_2019.jpg',
  },
  'Kansas City': {
    name: 'Arrowhead Stadium',
    capacity: '76.416',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Arrowhead_Stadium.jpg/480px-Arrowhead_Stadium.jpg',
  },
};
