'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Sparkles,
  Upload,
  Palette,
  Eye,
  ShoppingCart,
  Truck,
  Check,
  ArrowRight,
  Play,
  ChevronDown
} from 'lucide-react';

export default function HowItWorksPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const steps = [
    {
      number: '01',
      icon: Sparkles,
      title: 'Escolha seu Produto',
      description: 'Navegue por nossa coleção de camisetas, canecas, banners, cartões e muito mais. Todos os produtos são personalizáveis.',
      color: 'from-violet-500 to-purple-600',
    },
    {
      number: '02',
      icon: Palette,
      title: 'Personalize com o Editor',
      description: 'Use nosso editor profissional para criar seu design. Adicione textos, imagens, formas e cores. Sem necessidade de software externo.',
      color: 'from-fuchsia-500 to-pink-600',
    },
    {
      number: '03',
      icon: Eye,
      title: 'Visualize em Tempo Real',
      description: 'Veja exatamente como seu produto ficará antes de finalizar. Ajuste até ficar perfeito.',
      color: 'from-amber-500 to-orange-600',
    },
    {
      number: '04',
      icon: ShoppingCart,
      title: 'Adicione ao Carrinho',
      description: 'Satisfeito com o resultado? Adicione ao carrinho e continue comprando ou finalize o pedido.',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      number: '05',
      icon: Truck,
      title: 'Receba em Casa',
      description: 'Produzimos com qualidade e enviamos rapidamente. Acompanhe seu pedido em tempo real.',
      color: 'from-blue-500 to-indigo-600',
    },
  ];

  const faqs = [
    {
      question: 'Preciso ter experiência em design?',
      answer: 'Não! Nosso editor é intuitivo e fácil de usar. Qualquer pessoa pode criar designs profissionais em minutos.',
    },
    {
      question: 'Posso fazer upload das minhas próprias imagens?',
      answer: 'Sim! Você pode fazer upload de suas fotos, logos e artes. Recomendamos imagens em alta resolução para melhor qualidade.',
    },
    {
      question: 'Qual é o prazo de entrega?',
      answer: 'Após a aprovação do pedido, produzimos em 1-2 dias úteis. A entrega varia de 3-7 dias úteis dependendo da região.',
    },
    {
      question: 'Posso ver uma prova antes da produção?',
      answer: 'O preview no editor mostra exatamente como ficará. Para pedidos especiais, oferecemos provas digitais.',
    },
    {
      question: 'Qual é o pedido mínimo?',
      answer: 'Não temos pedido mínimo para a maioria dos produtos. Você pode encomendar a partir de 1 unidade.',
    },
    {
      question: 'E se eu não gostar do resultado?',
      answer: 'Oferecemos garantia de satisfação. Se houver problemas de qualidade, refazemos ou reembolsamos.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-violet-600 via-fuchsia-600 to-pink-600 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 text-white/90 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Simples e Rápido
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Como funciona a{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-pink-200">
              NovaCores
            </span>
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto mb-10">
            Criar produtos personalizados nunca foi tão fácil. 
            Em poucos passos, transforme suas ideias em realidade.
          </p>
          <Link
            href="/produtos"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-violet-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
          >
            Começar Agora
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {steps.map((step, index) => (
              <div 
                key={step.number}
                className={`flex flex-col lg:flex-row items-center gap-12 ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Content */}
                <div className="flex-1">
                  <div className={`inline-flex items-center gap-2 px-3 py-1 bg-gradient-to-r ${step.color} text-white rounded-full text-sm font-medium mb-4`}>
                    Passo {step.number}
                  </div>
                  <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                    {step.title}
                  </h2>
                  <p className="text-lg text-gray-600 mb-6">
                    {step.description}
                  </p>
                  {index === 1 && (
                    <div className="flex flex-wrap gap-3">
                      {['Textos', 'Imagens', 'Formas', 'Cores', 'Templates'].map(item => (
                        <span key={item} className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Visual */}
                <div className="flex-1">
                  <div className={`aspect-video bg-gradient-to-br ${step.color} rounded-2xl p-8 flex items-center justify-center relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/10" />
                    <div className="relative z-10 w-24 h-24 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                      <step.icon className="w-12 h-12 text-white" />
                    </div>
                    <div className="absolute bottom-4 right-4 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                      <span className="text-white text-sm font-medium">Passo {step.number}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Veja em Ação
            </h2>
            <p className="text-lg text-gray-600">
              Assista a um exemplo de personalização em nosso editor
            </p>
          </div>

          <div className="relative aspect-video bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden group cursor-pointer">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl">
                <Play className="w-8 h-8 text-violet-600 ml-1" />
              </div>
            </div>
            <div className="absolute bottom-6 left-6">
              <span className="px-3 py-1.5 bg-white/10 backdrop-blur-sm text-white text-sm rounded-lg">
                2:30 min
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Perguntas Frequentes
            </h2>
            <p className="text-lg text-gray-600">
              Tudo o que você precisa saber para começar
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="border border-gray-200 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6 bg-white">
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Check className="w-16 h-16 text-white/50 mx-auto mb-6" />
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Pronto para começar?
          </h2>
          <p className="text-lg text-white/80 mb-8">
            Crie seu primeiro produto personalizado agora mesmo. É rápido, fácil e divertido!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/produtos"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-violet-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
            >
              Ver Produtos
              <ArrowRight className="w-5 h-5" />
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
    </div>
  );
}
