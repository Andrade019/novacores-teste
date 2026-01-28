'use client';

import Link from 'next/link';
import { categories } from '@/lib/products';
import { 
  Shirt, 
  Coffee, 
  Flag, 
  CreditCard, 
  Sticker, 
  Image, 
  Gift,
  ArrowRight,
  Sparkles
} from 'lucide-react';

const categoryDetails = [
  {
    id: 'camisetas',
    name: 'Camisetas',
    icon: Shirt,
    description: 'Camisetas personalizadas em diversos modelos e tecidos',
    color: 'from-violet-500 to-purple-600',
    items: ['Camiseta Básica', 'Babylook', 'Regata', 'Polo', 'Manga Longa'],
    featured: 'Mais vendida',
  },
  {
    id: 'canecas',
    name: 'Canecas',
    icon: Coffee,
    description: 'Canecas de cerâmica e porcelana para todos os momentos',
    color: 'from-fuchsia-500 to-pink-600',
    items: ['Caneca Branca', 'Caneca Mágica', 'Caneca de Vidro', 'Squeeze'],
    featured: 'Presente ideal',
  },
  {
    id: 'banners',
    name: 'Banners & Lonas',
    icon: Flag,
    description: 'Impressões em grande formato para eventos e lojas',
    color: 'from-amber-500 to-orange-600',
    items: ['Banner Roll-up', 'Lona Impressa', 'Faixa', 'Backdrop'],
    featured: 'Para eventos',
  },
  {
    id: 'cartoes',
    name: 'Cartões & Impressos',
    icon: CreditCard,
    description: 'Material gráfico profissional para seu negócio',
    color: 'from-emerald-500 to-teal-600',
    items: ['Cartão de Visita', 'Flyer', 'Folder', 'Catálogo'],
    featured: 'Profissional',
  },
  {
    id: 'adesivos',
    name: 'Adesivos',
    icon: Sticker,
    description: 'Adesivos em diversos materiais e formatos',
    color: 'from-blue-500 to-indigo-600',
    items: ['Adesivo Vinil', 'Adesivo Papel', 'Etiquetas', 'Adesivo Transparente'],
    featured: 'Versátil',
  },
  {
    id: 'posteres',
    name: 'Pôsteres & Quadros',
    icon: Image,
    description: 'Arte impressa para decorar qualquer ambiente',
    color: 'from-rose-500 to-red-600',
    items: ['Pôster A3', 'Pôster A2', 'Quadro Canvas', 'Fine Art'],
    featured: 'Decoração',
  },
  {
    id: 'brindes',
    name: 'Brindes & Outros',
    icon: Gift,
    description: 'Brindes corporativos e itens promocionais',
    color: 'from-cyan-500 to-blue-600',
    items: ['Mousepad', 'Ecobag', 'Copo Long Drink', 'Chaveiro'],
    featured: 'Corporativo',
  },
];

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-violet-600 via-fuchsia-600 to-pink-600 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 text-white/90 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Explore Nossa Coleção
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Categorias de{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-pink-200">
              Produtos
            </span>
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Descubra nossa variedade de produtos personalizáveis. 
            Do cartão de visita ao banner gigante, temos tudo que você precisa.
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8">
            {categoryDetails.map((category, index) => (
              <Link
                key={category.id}
                href={`/produtos?categoria=${category.id}`}
                className="group"
              >
                <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${category.color} p-8 lg:p-10 ${
                  index % 2 === 0 ? '' : 'lg:flex-row-reverse'
                }`}>
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center gap-8">
                    {/* Icon */}
                    <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <category.icon className="w-10 h-10 text-white" />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h2 className="text-2xl lg:text-3xl font-bold text-white">{category.name}</h2>
                        <span className="px-3 py-1 bg-white/20 text-white text-sm font-medium rounded-full">
                          {category.featured}
                        </span>
                      </div>
                      <p className="text-white/80 mb-4 text-lg">{category.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {category.items.map(item => (
                          <span key={item} className="px-3 py-1 bg-white/10 text-white text-sm rounded-lg">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Arrow */}
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors flex-shrink-0">
                      <ArrowRight className="w-6 h-6 text-white group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Products by Category */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Não sabe por onde começar?</h2>
            <p className="text-gray-600 text-lg">Confira nossos produtos mais populares</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Camiseta Premium', category: 'Camisetas', price: 'R$ 49,90' },
              { name: 'Cartão de Visita', category: 'Cartões', price: 'R$ 79,90' },
              { name: 'Caneca Mágica', category: 'Canecas', price: 'R$ 39,90' },
              { name: 'Banner Roll-up', category: 'Banners', price: 'R$ 189,90' },
            ].map((product) => (
              <Link
                key={product.name}
                href="/produtos"
                className="bg-white rounded-xl p-6 border border-gray-100 hover:border-violet-200 hover:shadow-lg transition-all group"
              >
                <div className="aspect-square bg-gradient-to-br from-violet-100 to-fuchsia-100 rounded-lg mb-4 flex items-center justify-center group-hover:from-violet-200 group-hover:to-fuchsia-200 transition-colors">
                  <Sparkles className="w-12 h-12 text-violet-500" />
                </div>
                <span className="text-sm text-violet-600 font-medium">{product.category}</span>
                <h3 className="font-semibold text-gray-900 mt-1">{product.name}</h3>
                <p className="text-lg font-bold text-gray-900 mt-2">{product.price}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Precisa de algo personalizado?
          </h2>
          <p className="text-gray-400 mb-8">
            Nossa equipe pode criar produtos sob medida para sua necessidade
          </p>
          <Link
            href="/contato"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity"
          >
            Falar com Especialista
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
