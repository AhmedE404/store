import Link from 'next/link';
import { ArrowLeft, Star } from 'lucide-react';
import { notFound } from 'next/navigation';

async function getProduct(id) {
  try {
    const res = await fetch(`https://fakestoreapi.com/products/${id}`, {
      cache: 'no-store'
    });
    
    if (!res.ok) {
      return null;
    }
    
    const product = await res.json();
    return product;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  
  const product = await getProduct(id);
  
  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <Link 
          href="/"
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 w-fit"
        >
          <ArrowLeft size={20} />
          العودة للمنتجات
        </Link>
        
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 p-8">
            {/* Product Image */}
            <div className="bg-gray-50 rounded-lg p-8 flex items-center justify-center">
              <img 
                src={product.image} 
                alt={product.title}
                className="max-h-96 object-contain"
              />
            </div>
            
            {/* Product Info */}
            <div className="flex flex-col justify-center">
              <div className="text-sm text-gray-500 mb-2">{product.category}</div>
              <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.title}</h1>
              
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i}
                      size={20} 
                      className={i < Math.round(product.rating.rate) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
                    />
                  ))}
                </div>
                <span className="text-gray-600">
                  ({product.rating.count} تقييم)
                </span>
              </div>
              
              <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>
              
              <div className="flex items-center gap-4">
                <span className="text-4xl font-bold text-blue-600">${product.price}</span>
                <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                  أضف للسلة
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}