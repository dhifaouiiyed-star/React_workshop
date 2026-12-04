import ProductCard from './ProductCard';

function ProductList({ products }) {
    if (products.length === 0) {
        return <p className="py-16 text-center text-stone-500">No products in this category.</p>;
    }

    return (
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    image={product.image}
                    name={product.name}
                    category={product.category}
                    description={product.description}
                    price={product.price}
                />
            ))}
        </div>
    );
}

export default ProductList;
