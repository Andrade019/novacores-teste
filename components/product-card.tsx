'use client';

import Link from 'next/link';
import { Product, formatPrice } from '@/lib/products';
import { Star, Sparkles, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/produto/${product.id}`} className="group">
      <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group-hover:border-violet-200">
        {/* Image */}
        <div className="relative aspect-square bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
          {/* Placeholder for product image */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-violet-200 to-fuchsia-200 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Sparkles className="w-12 h-12 text-violet-500" />
            </div>
          </div>

          {/* Badge */}
          {product.badge && (
            <div className="absolute top-3 left-3">
              <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                product.badge === 'Mais Vendido' 
                  ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white' 
                  : product.badge === 'Novidade'
                  ? 'bg-gradient-to-r from-emerald-400 to-teal-500 text-white'
                  : product.badge === 'Promoção'
                  ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white'
                  : product.badge === 'Popular'
                  ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white'
                  : product.badge === 'Eco'
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                  : 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white'
              }`}>
                {product.badge}
              </span>
            </div>
          )}

          {/* Quick View Button */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="px-4 py-2 bg-white text-gray-900 rounded-full font-medium text-sm flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform">
              <Eye className="w-4 h-4" />
              Ver Produto
            </span>
          </div>

          {/* Discount Tag */}
          {product.originalPrice && (
            <div className="absolute top-3 right-3">
              <span className="px-2 py-1 text-xs font-bold bg-red-500 text-white rounded-lg">
                -{Math.round((1 - product.price / product.originalPrice) * 100)}%
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Category */}
          <span className="text-xs font-medium text-violet-600 uppercase tracking-wide">
            {product.category}
          </span>

          {/* Name */}
          <h3 className="font-semibold text-gray-900 mt-1 line-clamp-2 group-hover:text-violet-600 transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mt-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(product.rating)
                      ? 'text-amber-400 fill-amber-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-500">
              ({product.reviews})
            </span>
          </div>

          {/* Price */}
          <div className="mt-3 flex items-center gap-2">
            <span className="text-lg font-bold text-gray-900">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Customizable Badge */}
          {product.customizable && (
            <div className="mt-3 flex items-center gap-1.5 text-sm text-violet-600">
              <Sparkles className="w-4 h-4" />
              <span className="font-medium">Personalizável</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
