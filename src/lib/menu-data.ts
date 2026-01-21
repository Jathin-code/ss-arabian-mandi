export interface MenuItem {
  name: string;
  price: number;
}

export interface MenuCategory {
  name: string;
  emoji: string;
  items: MenuItem[];
}

export const menu: MenuCategory[] = [
  {
    name: 'Chicken Mandi',
    emoji: '🐔',
    items: [
      { name: '1 Piece', price: 250 },
      { name: '2 Pieces', price: 370 },
      { name: '3 Pieces', price: 500 },
      { name: '4 Pieces', price: 650 },
    ],
  },
  {
    name: 'Mutton Juicy',
    emoji: '🍖',
    items: [
      { name: '1 Piece', price: 280 },
      { name: '2 Pieces', price: 550 },
      { name: '3 Pieces', price: 700 },
      { name: '4 Pieces', price: 810 },
    ],
  },
  {
    name: 'Gravy Mandi',
    emoji: '🍗',
    items: [
      { name: '1 Piece', price: 270 },
      { name: '2 Pieces', price: 460 },
      { name: '3 Pieces', price: 560 },
      { name: '4 Pieces', price: 680 },
    ],
  },
  {
    name: 'Mutton Mandi',
    emoji: '🍖',
    items: [
      { name: '1 Piece', price: 260 },
      { name: '2 Pieces', price: 530 },
      { name: '3 Pieces', price: 680 },
      { name: '4 Pieces', price: 800 },
    ],
  },
  {
    name: 'BBQ Mandi',
    emoji: '🔥',
    items: [
      { name: '1 Piece', price: 260 },
      { name: '2 Pieces', price: 450 },
      { name: '3 Pieces', price: 560 },
      { name: '4 Pieces', price: 670 },
    ],
  },
  {
    name: 'Paneer Mandi',
    emoji: '🧀',
    items: [
      { name: '1 Piece', price: 240 },
      { name: '2 Pieces', price: 360 },
      { name: '3 Pieces', price: 490 },
      { name: '4 Pieces', price: 620 },
    ],
  },
];

export const extras: MenuItem[] = [
    { name: 'Extra Mandi Rice', price: 150 },
    { name: 'Extra Mutton Juicy Piece', price: 170 },
    { name: 'Extra Mutton Piece', price: 150 },
    { name: 'Extra BBQ Piece', price: 150 },
    { name: 'Extra Gravy Piece', price: 180 },
    { name: 'Extra Chicken Piece', price: 150 },
    { name: 'Extra Paneer Piece', price: 140 },
    { name: 'Extra Mayonnaise', price: 30 },
    { name: 'Extra Salad', price: 20 },
    { name: 'Extra Dry Fruits', price: 50 },
    { name: 'Extra Bone Soup', price: 40 },
];
