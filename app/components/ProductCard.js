import Link from 'next/link';
import { Star } from 'lucide-react';

export default function ProductCard({ product }) {
  return (
    <Link 
      href={`/products/${product.id}`} 
      className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow overflow-hidden group"
    >
      <div className="aspect-square bg-gray-100 flex items-center justify-center p-4">
        <img 
          src={product.image} 
          alt={product.title}
          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2 h-12">
          {product.title}
        </h3>
        <div className="flex items-center gap-1 mb-2">
          <Star size={16} className="text-yellow-400 fill-yellow-400" />
          <span className="text-sm text-gray-600">{product.rating.rate}</span>
        </div>
        <p className="text-xl font-bold text-blue-600">${product.price}</p>
      </div>
    </Link>
  );
}