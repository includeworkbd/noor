import React from 'react';
import { Product } from '../types';
import { ShoppingCart, Heart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden border border-stone-100 transition-all duration-300 hover:shadow-xl hover:shadow-stone-200/50">
      {/* Image Container */}
      <div className="aspect-[3/4] overflow-hidden relative">
        <img 
          src={product.imageUrl} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4">
          <button className="p-2 bg-white/80 backdrop-blur-md rounded-full text-stone-600 hover:text-red-500 transition-colors">
            <Heart className="w-4 h-4" />
          </button>
        </div>
        
        {/* Quick Add Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button 
            onClick={() => onAddToCart(product)}
            className="w-full bg-stone-900 text-white py-3 rounded-xl flex items-center justify-center space-x-2 hover:bg-stone-800 transition-colors"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="text-sm font-medium">Add to Cart</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <h3 className="text-sm font-medium text-stone-900 line-clamp-1">{product.name}</h3>
          <span className="text-sm font-semibold text-stone-900">Rs. {product.price.toLocaleString()}</span>
        </div>
        <p className="text-xs text-stone-500 mb-3">{product.category}</p>
        
        <div className="flex items-center space-x-1">
          <div className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="text-[10px] font-medium text-emerald-600 uppercase tracking-wider">In Stock</span>
        </div>
      </div>
    </div>
  );
}
