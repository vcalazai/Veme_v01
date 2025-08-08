export type SeedItem = { id: string; name: string; price: number };
export type SeedVendor = {
  id: string;
  name: string;
  category: string;
  rating: number;
  emoji: string;
  x: number;
  y: number;
  items: SeedItem[];
};

export const vendors: SeedVendor[] = [
  { id: '1', name: 'Corn Stand', category: 'Snacks', rating: 4.7, emoji: '🌽', x: 0.2, y: 0.4, items: [
      { id: 'c1', name: 'Corn on Cob', price: 5 },
      { id: 'c2', name: 'Popcorn', price: 4 }
    ] },
  { id: '2', name: 'Cool Drinks', category: 'Drinks', rating: 4.8, emoji: '🥤', x: 0.6, y: 0.3, items: [
      { id: 'd1', name: 'Soda', price: 3 },
      { id: 'd2', name: 'Water', price: 2 }
    ] },
  { id: '3', name: 'Ice Dreams', category: 'Dessert', rating: 4.6, emoji: '🍨', x: 0.8, y: 0.5, items: [
      { id: 'i1', name: 'Vanilla Ice', price: 6 },
      { id: 'i2', name: 'Chocolate Ice', price: 6 }
    ] },
  { id: '4', name: 'Taco Town', category: 'Mexican', rating: 4.5, emoji: '🌮', x: 0.3, y: 0.7, items: [
      { id: 't1', name: 'Beef Taco', price: 7 },
      { id: 't2', name: 'Veggie Taco', price: 6 }
    ] },
  { id: '5', name: 'Sweet Treats', category: 'Candy', rating: 4.9, emoji: '🍬', x: 0.5, y: 0.6, items: [
      { id: 's1', name: 'Lollipop', price: 2 },
      { id: 's2', name: 'Chocolate Bar', price: 3 }
    ] },
  { id: '6', name: 'Burger Hub', category: 'Fast Food', rating: 4.4, emoji: '🍔', x: 0.7, y: 0.8, items: [
      { id: 'b1', name: 'Cheeseburger', price: 8 },
      { id: 'b2', name: 'Fries', price: 4 }
    ] },
  { id: '7', name: 'Fruit Shack', category: 'Healthy', rating: 4.6, emoji: '🍍', x: 0.1, y: 0.5, items: [
      { id: 'f1', name: 'Fruit Salad', price: 5 },
      { id: 'f2', name: 'Smoothie', price: 6 }
    ] },
  { id: '8', name: 'Coffee Spot', category: 'Cafe', rating: 4.7, emoji: '☕️', x: 0.4, y: 0.2, items: [
      { id: 'co1', name: 'Latte', price: 5 },
      { id: 'co2', name: 'Espresso', price: 3 }
    ] },
  { id: '9', name: 'Pizza Slice', category: 'Italian', rating: 4.8, emoji: '🍕', x: 0.9, y: 0.4, items: [
      { id: 'p1', name: 'Pepperoni', price: 9 },
      { id: 'p2', name: 'Cheese', price: 8 }
    ] },
  { id: '10', name: 'BBQ Pit', category: 'Grill', rating: 4.5, emoji: '🍗', x: 0.2, y: 0.8, items: [
      { id: 'bb1', name: 'Ribs', price: 10 },
      { id: 'bb2', name: 'Wings', price: 9 }
    ] },
  { id: '11', name: 'Vegan Bites', category: 'Vegan', rating: 4.6, emoji: '🥗', x: 0.55, y: 0.75, items: [
      { id: 'v1', name: 'Veggie Wrap', price: 7 },
      { id: 'v2', name: 'Quinoa Bowl', price: 8 }
    ] },
  { id: '12', name: 'Seafood Bar', category: 'Seafood', rating: 4.7, emoji: '🦐', x: 0.85, y: 0.65, items: [
      { id: 'se1', name: 'Shrimp Cocktail', price: 12 },
      { id: 'se2', name: 'Fish Tacos', price: 11 }
    ] }
];
