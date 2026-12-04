# myStore

Landing page moderne pour une boutique en ligne, réalisée avec **React**, **React-Bootstrap** et **CSS**.

## Contenu de la page

- **Navbar** : nom de la boutique (MY STORE), menu de navigation (Home, Products, Categories, About, Contact), recherche et accès au panier avec compteur d'articles.
- **Carousel** : 3 slides, chacune avec une image et un titre + bouton « Shop Now ».
- **Products** : 8 produits affichés en `Card` React-Bootstrap (image, nom, prix, bouton « Add to Cart » qui incrémente le panier).
- **Footer** : liens, réseaux sociaux (icônes SVG) et copyright.

Les images proviennent d'[Unsplash](https://unsplash.com) (photos libres de droits) et les icônes de [Bootstrap Icons](https://icons.getbootstrap.com) — aucun emoji n'est utilisé.

## Démarrer le projet

```bash
npm install
npm run dev
```

Puis ouvrir l'URL affichée par Vite (http://localhost:5173 par défaut).

## Structure

```
src/
  App.jsx                 assemble la page et gère l'état du panier
  App.css                 styles de la landing page
  index.css               variables CSS et styles de base
  data/products.js        données des slides et des produits
  components/
    NavBar.jsx            navbar + panier
    HeroCarousel.jsx      carousel (3 slides)
    Products.jsx          grille de produits
    ProductCard.jsx       carte produit (Card React-Bootstrap)
    Footer.jsx            footer + copyright
    Icons.jsx             icônes SVG
```

## Scripts

| Commande | Description |
| --- | --- |
| `npm run dev` | serveur de développement Vite |
| `npm run build` | build de production |
| `npm run preview` | prévisualisation du build |
| `npm run lint` | ESLint |
