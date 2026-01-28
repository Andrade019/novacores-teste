'use client';

import { useState } from 'react';
import { categories } from '@/lib/products';
import { 
  Grid3X3, 
  Shirt, 
  Coffee, 
  Flag, 
  CreditCard, 
  Sticker, 
  Image, 
  Gift,
  SlidersHorizontal,
  ChevronDown
} from 'lucide-react';

const iconMap: { [key: string]: any } = {
  Grid3X3,
  Shirt,
  Coffee,
  Flag,
  CreditCard,
  Sticker,
  Image,
  Gift,
};

interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="space-y-4">
      {/* Category Pills - Desktop */}
      <div className="hidden lg:flex flex-wrap gap-2">
        {categories.map(category => {
          const Icon = iconMap[category.icon];
          const isSelected = selectedCategory === category.id;
          
          return (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all ${
                isSelected
                  ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/25'
                  : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200 hover:border-violet-200'
              }`}
            >
              {Icon && <Icon className="w-4 h-4" />}
              {category.name}
            </button>
          );
        })}
      </div>

      {/* Mobile Filters */}
      <div className="lg:hidden">
        <div className="flex gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-white border border-gray-200 rounded-xl font-medium text-gray-700"
          >
            <SlidersHorizontal className="w-5 h-5" />
            Filtrar
            <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
          </button>
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="flex-1 px-4 py-3 bg-white border border-gray-200 rounded-xl font-medium text-gray-700 appearance-none"
          >
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        {showFilters && (
          <div className="mt-4 p-4 bg-white border border-gray-200 rounded-xl space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Ordenar por</label>
              <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-gray-700">
                <option>Mais relevantes</option>
                <option>Menor preço</option>
                <option>Maior preço</option>
                <option>Mais vendidos</option>
                <option>Melhor avaliados</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Faixa de preço</label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-gray-700"
                />
                <span className="text-gray-400">-</span>
                <input
                  type="number"
                  placeholder="Max"
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-gray-700"
                />
              </div>
            </div>
            <div>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-violet-600 focus:ring-violet-500" />
                <span className="text-sm text-gray-700">Apenas personalizáveis</span>
              </label>
            </div>
            <div>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-violet-600 focus:ring-violet-500" />
                <span className="text-sm text-gray-700">Em promoção</span>
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
