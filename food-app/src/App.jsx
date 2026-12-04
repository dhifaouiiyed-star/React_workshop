import { useState } from 'react';
import Navbar from './components/Navbar';
import CategoryFilter from './components/CategoryFilter';
import ProductList from './components/ProductList';

const products = [
    {
        id: 1,
        name: 'Classic Burger',
        category: 'Burgers',
        description: 'Beef patty, cheddar, lettuce, tomato and our house sauce.',
        price: 18.5,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600',
    },
    {
        id: 2,
        name: 'Double Cheese Burger',
        category: 'Burgers',
        description: 'Two beef patties with double cheddar and caramelized onions.',
        price: 24,
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600',
    },
    {
        id: 3,
        name: 'Pepperoni Pizza',
        category: 'Pizza',
        description: 'Tomato sauce, mozzarella and spicy pepperoni slices.',
        price: 22,
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600',
    },
    {
        id: 4,
        name: 'Margherita Pizza',
        category: 'Pizza',
        description: 'The Italian classic: tomato, mozzarella and fresh basil.',
        price: 17,
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600',
    },
    {
        id: 5,
        name: 'Spaghetti Bolognese',
        category: 'Pasta',
        description: 'Spaghetti with a slow-cooked beef and tomato sauce.',
        price: 19,
        image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600',
    },
    {
        id: 6,
        name: 'Pasta Carbonara',
        category: 'Pasta',
        description: 'Creamy sauce, parmesan, egg yolk and crispy beef bacon.',
        price: 21,
        image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600',
    },
    {
        id: 7,
        name: 'Chocolate Cake',
        category: 'Desserts',
        description: 'Rich chocolate layers with a smooth ganache topping.',
        price: 9.5,
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600',
    },
    {
        id: 8,
        name: 'Glazed Donuts',
        category: 'Desserts',
        description: 'Soft donuts with a colorful sugar glaze.',
        price: 7,
        image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600',
    },
    {
        id: 9,
        name: 'Fruit Mocktail',
        category: 'Drinks',
        description: 'Fresh fruits, mint and sparkling water.',
        price: 8,
        image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600',
    },
    {
        id: 10,
        name: 'Iced Coffee',
        category: 'Drinks',
        description: 'Cold brew coffee with milk and ice cubes.',
        price: 6.5,
        image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600',
    },
];

const categories = ['All', 'Burgers', 'Pizza', 'Pasta', 'Desserts', 'Drinks'];

function App() {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [darkMode, setDarkMode] = useState(false);

    const filteredProducts =
        selectedCategory === 'All'
            ? products
            : products.filter((product) => product.category === selectedCategory);

    return (
        <div className={darkMode ? 'dark' : ''}>
            <div className="min-h-screen bg-cream font-sans text-stone-900 transition-colors dark:bg-stone-900 dark:text-stone-100">
                <Navbar darkMode={darkMode} toggleTheme={() => setDarkMode(!darkMode)} />

                <main className="mx-auto max-w-6xl px-6 pb-20 pt-12">
                    <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div>
                            <h1 className="font-serif text-5xl sm:text-6xl">Today's menu</h1>
                            <p className="mt-3 max-w-md text-stone-600 dark:text-stone-400">
                                Burgers, pizza, pasta, desserts and drinks, made to order.
                            </p>
                        </div>
                        <p className="text-sm text-stone-500 dark:text-stone-400">
                            {filteredProducts.length} {filteredProducts.length === 1 ? 'dish' : 'dishes'}
                        </p>
                    </div>

                    <CategoryFilter
                        categories={categories}
                        selectedCategory={selectedCategory}
                        onSelect={setSelectedCategory}
                    />

                    <div className="mt-10">
                        <ProductList products={filteredProducts} />
                    </div>
                </main>
            </div>
        </div>
    );
}

export default App;
