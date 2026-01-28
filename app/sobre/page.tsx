import { 
  Sparkles, 
  Users, 
  Award, 
  Target, 
  Heart,
  Lightbulb,
  Rocket,
  Globe
} from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  const team = [
    { name: 'Ana Silva', role: 'CEO & Fundadora', image: 'A' },
    { name: 'Carlos Santos', role: 'Diretor de Tecnologia', image: 'C' },
    { name: 'Maria Oliveira', role: 'Diretora de Design', image: 'M' },
    { name: 'Pedro Costa', role: 'Diretor de Operações', image: 'P' },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Paixão',
      description: 'Amamos o que fazemos e isso se reflete em cada produto.',
    },
    {
      icon: Award,
      title: 'Qualidade',
      description: 'Comprometimento com a excelência em todos os detalhes.',
    },
    {
      icon: Lightbulb,
      title: 'Inovação',
      description: 'Tecnologia de ponta para as melhores experiências.',
    },
    {
      icon: Users,
      title: 'Cliente no Centro',
      description: 'Suas necessidades são nossa prioridade número um.',
    },
  ];

  const timeline = [
    { year: '2020', title: 'Fundação', description: 'NovaCores nasce com a missão de democratizar a impressão personalizada.' },
    { year: '2021', title: 'Expansão', description: 'Lançamento do editor online e expansão para todo o Brasil.' },
    { year: '2022', title: 'Inovação', description: 'Integração com tecnologia de personalização em tempo real.' },
    { year: '2023', title: 'Crescimento', description: 'Alcançamos 10.000 clientes e 50.000 produtos entregues.' },
    { year: '2024', title: 'Futuro', description: 'Novas categorias e expansão internacional em andamento.' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-violet-600 via-fuchsia-600 to-pink-600 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 text-white/90 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Nossa História
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Transformando ideias em{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-pink-200">
              realidade colorida
            </span>
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Somos uma gráfica digital moderna que acredita no poder da personalização 
            para criar produtos únicos e memoráveis.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-violet-600 mb-4">
                <Target className="w-5 h-5" />
                <span className="text-sm font-semibold uppercase tracking-wide">Nossa Missão</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Democratizar a impressão personalizada de alta qualidade
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Na NovaCores, acreditamos que todos devem ter acesso a produtos gráficos 
                de qualidade profissional, independente do tamanho do pedido ou experiência 
                com design.
              </p>
              <p className="text-lg text-gray-600">
                Nossa plataforma combina tecnologia de ponta com atendimento humanizado 
                para tornar a personalização acessível, divertida e com resultados impressionantes.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-violet-100 to-fuchsia-100 rounded-3xl flex items-center justify-center">
                <div className="w-48 h-48 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-2xl flex items-center justify-center shadow-2xl">
                  <Sparkles className="w-24 h-24 text-white" />
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl rotate-12" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Nossos Valores
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Princípios que guiam cada decisão e interação na NovaCores
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center mb-5">
                  <value.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Nossa Trajetória
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Uma jornada de crescimento e inovação constante
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-600 to-fuchsia-600 hidden md:block" />
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={item.year} className={`relative flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 inline-block">
                      <span className="text-sm font-bold text-violet-600 mb-2 block">{item.year}</span>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex items-center justify-center w-12 h-12 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-full text-white font-bold z-10">
                    <Rocket className="w-6 h-6" />
                  </div>
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Nossa Equipe
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Pessoas apaixonadas por criar experiências incríveis
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-400 flex items-center justify-center text-white text-3xl font-bold">
                  {member.image}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                <p className="text-gray-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Globe className="w-16 h-16 text-white/50 mx-auto mb-6" />
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Faça parte da nossa história
          </h2>
          <p className="text-lg text-white/80 mb-8">
            Junte-se a milhares de clientes que já transformaram suas ideias em produtos incríveis.
          </p>
          <Link
            href="/produtos"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-violet-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
          >
            Começar a Criar
            <Sparkles className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
