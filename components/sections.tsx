'use client';

import Link from 'next/link';
import { 
  Sparkles, 
  Truck, 
  Shield, 
  Clock, 
  Star,
  ArrowRight,
  Palette,
  Zap,
  Award,
  Users,
  ChevronRight
} from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-violet-50 via-white to-fuchsia-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-20 w-72 h-72 bg-violet-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
        <div className="absolute top-40 right-20 w-72 h-72 bg-fuchsia-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-violet-100 text-violet-700 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Editor de Personalização em Tempo Real
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Transforme suas{' '}
              <span className="bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 bg-clip-text text-transparent">
                ideias em cores
              </span>
            </h1>
            
            <p className="text-lg lg:text-xl text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
              Personalize produtos gráficos com qualidade profissional. 
              De camisetas a banners, veja seu design ganhar vida em tempo real.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="/produtos"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-violet-500/30"
              >
                Começar a Criar
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/como-funciona"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                Como Funciona
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-6">
              <div className="flex items-center gap-2 text-gray-600">
                <div className="flex -space-x-2">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-400 border-2 border-white" />
                  ))}
                </div>
                <span className="text-sm font-medium">+10.000 clientes</span>
              </div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                ))}
                <span className="ml-2 text-sm font-medium text-gray-600">4.9/5</span>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="relative z-10 bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
              {/* Mock Editor Preview */}
              <div className="aspect-video bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl overflow-hidden relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-2xl flex items-center justify-center shadow-xl">
                      <Palette className="w-16 h-16 text-white" />
                    </div>
                    <p className="text-gray-500 font-medium">Preview em tempo real</p>
                  </div>
                </div>
                
                {/* Floating Elements */}
                <div className="absolute top-4 left-4 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-lg shadow-sm flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-violet-500" />
                  <span className="text-gray-700">Editor Ativo</span>
                </div>
                
                <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-emerald-500 text-white rounded-lg shadow-sm flex items-center gap-2 text-sm font-medium">
                  <Zap className="w-4 h-4" />
                  <span>Renderização HD</span>
                </div>
              </div>

              {/* Product Type Selection */}
              <div className="mt-6 flex gap-3">
                {['Camiseta', 'Caneca', 'Banner', 'Cartão'].map((item, i) => (
                  <div
                    key={item}
                    className={`flex-1 py-2.5 text-center rounded-xl text-sm font-medium transition-all ${
                      i === 0
                        ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl rotate-12 opacity-20" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full opacity-20" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeaturesSection() {
  const features = [
    {
      icon: Palette,
      title: 'Editor Profissional',
      description: 'Personalize com ferramentas de design avançadas direto no navegador.',
      color: 'from-violet-500 to-purple-600',
    },
    {
      icon: Zap,
      title: 'Preview em Tempo Real',
      description: 'Veja suas alterações instantaneamente no produto final.',
      color: 'from-amber-500 to-orange-600',
    },
    {
      icon: Award,
      title: 'Qualidade Premium',
      description: 'Impressão de alta definição com materiais de primeira linha.',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      icon: Truck,
      title: 'Entrega Rápida',
      description: 'Envio expresso para todo o Brasil com rastreamento.',
      color: 'from-blue-500 to-indigo-600',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Por que escolher a NovaCores?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Tecnologia de ponta combinada com qualidade artesanal para resultados excepcionais.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative bg-white rounded-2xl p-6 border border-gray-100 hover:border-violet-200 hover:shadow-xl transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StatsSection() {
  const stats = [
    { value: '10.000+', label: 'Clientes Satisfeitos', icon: Users },
    { value: '50.000+', label: 'Produtos Entregues', icon: Truck },
    { value: '4.9/5', label: 'Avaliação Média', icon: Star },
    { value: '24h', label: 'Tempo de Produção', icon: Clock },
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-white/20 flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl lg:text-4xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-white/80">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustSection() {
  const benefits = [
    {
      icon: Truck,
      title: 'Frete Grátis',
      description: 'Em pedidos acima de R$ 150',
    },
    {
      icon: Shield,
      title: 'Garantia de Qualidade',
      description: 'Ou seu dinheiro de volta',
    },
    {
      icon: Clock,
      title: 'Entrega Rápida',
      description: '3 a 7 dias úteis',
    },
    {
      icon: Star,
      title: 'Suporte 24/7',
      description: 'Sempre prontos para ajudar',
    },
  ];

  return (
    <section className="py-12 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                <benefit.icon className="w-6 h-6 text-violet-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">{benefit.title}</h4>
                <p className="text-sm text-gray-500">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full filter blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-fuchsia-600/20 rounded-full filter blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 text-white/80 rounded-full text-sm font-medium mb-6">
          <Sparkles className="w-4 h-4" />
          Comece agora mesmo
        </div>
        
        <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
          Pronto para criar algo{' '}
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
            incrível?
          </span>
        </h2>
        
        <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto">
          Junte-se a milhares de clientes que já transformaram suas ideias em produtos de alta qualidade.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/produtos"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-violet-500/30"
          >
            Ver Todos os Produtos
            <ChevronRight className="w-5 h-5" />
          </Link>
          <Link
            href="/contato"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-colors"
          >
            Falar com Especialista
          </Link>
        </div>
      </div>
    </section>
  );
}
