const img = (id, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export const slides = [
  {
    id: 1,
    title: 'Best Deals For Your Style',
    text: 'Discover amazing products at the best prices.',
    image: img('photo-1546435770-a3e426bf472b', 1600),
    alt: 'Casque audio sans fil posé sur un bureau',
  },
  {
    id: 2,
    title: 'Summer Collection',
    text: 'Fresh style for a better you.',
    image: img('photo-1496747611176-843222e1e57c', 1600),
    alt: 'Femme en tenue d’été marchant au bord de la mer',
  },
  {
    id: 3,
    title: 'Mega Sale Up To 50%',
    text: 'Season favourites at unbeatable prices.',
    image: img('photo-1577387196112-579d95312c6d', 1600),
    alt: 'Vitrine de magasin avec une affiche Sale',
  },
]

export const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 49.99,
    category: 'Electronics',
    image: img('photo-1618366712010-f4ae9c647dcb'),
    alt: 'Casque audio sans fil noir',
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 79.99,
    category: 'Electronics',
    image: img('photo-1546868871-7041f2a55e12'),
    alt: 'Montre connectée avec bracelet sport',
  },
  {
    id: 3,
    name: 'Backpack',
    price: 39.99,
    category: 'Accessories',
    image: img('photo-1553062407-98eeb64c6a62'),
    alt: 'Sac à dos noir',
  },
  {
    id: 4,
    name: 'Sneakers',
    price: 59.99,
    category: 'Shoes',
    image: img('photo-1600185365483-26d7a4cc7519'),
    alt: 'Paire de baskets blanches et rouges',
  },
  {
    id: 5,
    name: 'Summer Dress',
    price: 49.99,
    category: 'Fashion',
    image: img('photo-1789110520302-3df8ce0410f0'),
    alt: 'Robe d’été blanche en lin',
  },
  {
    id: 6,
    name: 'Beach Hat',
    price: 29.99,
    category: 'Fashion',
    image: img('photo-1623875286835-cebe5e49e224'),
    alt: 'Chapeau de paille posé sur une table blanche',
  },
  {
    id: 7,
    name: 'Sunglasses',
    price: 19.99,
    category: 'Accessories',
    image: img('photo-1572635196237-14b3f281503f'),
    alt: 'Lunettes de soleil noires',
  },
  {
    id: 8,
    name: 'Leather Handbag',
    price: 69.99,
    category: 'Accessories',
    image: img('photo-1645276241987-7a7c14bf88f9'),
    alt: 'Sac à main en cuir marron et noir',
  },
]
