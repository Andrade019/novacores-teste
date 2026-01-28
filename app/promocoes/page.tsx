'use client';

import { products, formatPrice } from '@/lib/products';
import { ProductCard } from '@/components/product-card';
import { Sparkles, Clock, Zap, Percent } from 'lucide-react';
import Link from 'next/link';

export default function PromotionsPage() {
  const promoProducts = products.filter(p => p.originalPrice || p.badge === 'Promoção');

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-r from-red-500 via-orange-500 to-amber-500 py-16 lg:py-24">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 text-white/90 rounded-full text-sm font-medium mb-6 animate-pulse">
            <Zap className="w-4 h-4" />
            Ofertas por Tempo Limitado
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Super Promoções{' '}
            <span className="text-yellow-300">NovaCores</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
            Aproveite descontos incríveis em produtos selecionados. 
            Personalize com qualidade e economize!
          </p>
          
          {/* Countdown */}
          <div className="inline-flex items-center gap-6 bg-white/10 backdrop-blur-sm rounded-2xl px-8 py-4">
            <div className="flex items-center gap-2 text-white">
              <Clock className="w-5 h-5" />
              <span className="font-medium">Ofertas terminam em:</span>
            </div>
            <div className="flex items-center gap-2">
              {[
                { value: '02', label: 'Dias' },
                { value: '14', label: 'Horas' },
                { value: '33', label: 'Min' },
                { value: '17', label: 'Seg' },
              ].map((item, i) => (
                <div key={item.label} className="flex items-center">
                  <div className="bg-white text-orange-600 px-3 py-2 rounded-lg">
                    <span className="text-2xl font-bold">{item.value}</span>
                    <span className="text-xs block text-orange-500">{item.label}</span>
                  </div>
                  {i < 3 && <span className="text-white text-2xl font-bold mx-1">:</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Flash Sale Banner */}
      <section className="bg-gray-900 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-8 text-white overflow-hidden">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center gap-8 animate-marquee whitespace-nowrap">
                <span className="flex items-center gap-2">
                  <Percent className="w-5 h-5 text-amber-400" />
                  Até 50% OFF
                </span>
                <span className="text-amber-400">•</span>
                <span>Frete Grátis acima de R$ 100</span>
                <span className="text-amber-400">•</span>
                <span>Desconto exclusivo online</span>
                <span className="text-amber-400">•</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promo Products */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Ofertas Imperdíveis</h2>
              <p className="text-gray-600">{promoProducts.length} produtos em promoção</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {promoProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Special Deals */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Ofertas Especiais</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Deal Card 1 */}
            <div className="bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-2xl p-8 text-white">
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">COMBO</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">Kit Empreendedor</h3>
              <p className="text-white/80 mb-4">500 cartões + 100 flyers + 1 banner</p>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-3xl font-bold">R$ 299</span>
                <span className="text-white/60 line-through">R$ 450</span>
              </div>
              <Link href="/produtos" className="block w-full py-3 bg-white text-violet-600 font-semibold rounded-xl text-center hover:bg-gray-100 transition-colors">
                Ver Combo
              </Link>
            </div>

            {/* Deal Card 2 */}
            <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-8 text-white">
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">30% OFF</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">Camisetas Personalizadas</h3>
              <p className="text-white/80 mb-4">Na compra de 10 ou mais unidades</p>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-3xl font-bold">R$ 34,90</span>
                <span className="text-white/60 line-through">R$ 49,90</span>
              </div>
              <Link href="/produtos?categoria=camisetas" className="block w-full py-3 bg-white text-orange-600 font-semibold rounded-xl text-center hover:bg-gray-100 transition-colors">
                Ver Camisetas
              </Link>
            </div>

            {/* Deal Card 3 */}
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-8 text-white">
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">FRETE GRÁTIS</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">Brindes Corporativos</h3>
              <p className="text-white/80 mb-4">Canecas, mousepads e ecobags</p>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-xl font-bold">A partir de R$ 19,90</span>
              </div>
              <Link href="/produtos?categoria=brindes" className="block w-full py-3 bg-white text-emerald-600 font-semibold rounded-xl text-center hover:bg-gray-100 transition-colors">
                Ver Brindes
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="w-12 h-12 text-amber-400 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">
            Não perca nenhuma promoção!
          </h2>
          <p className="text-gray-400 mb-8">
            Cadastre-se e receba ofertas exclusivas diretamente no seu e-mail
          </p>
          <div className="flex max-w-md mx-auto">
            <input
              type="email"
              placeholder="Seu melhor e-mail"
              className="flex-1 px-4 py-3 rounded-l-xl bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:bg-white/20 transition-colors"
            />
            <button className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold rounded-r-xl hover:opacity-90 transition-opacity">
              Quero Ofertas
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
