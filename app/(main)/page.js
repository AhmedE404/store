import ProductCard from '../components/ProductCard';

export const revalidate = 3600;

async function getProducts() {
  const res = await fetch('https://fakestoreapi.com/products');
  return res.json();
}

export async function generateStaticParams() {
  return [];
}

export default async function Home() {
  const products = await getProducts();

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">جميع المنتجات</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}