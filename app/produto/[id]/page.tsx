'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { getProductById, formatPrice, Product } from '@/lib/products';
import { useCart } from '@/lib/cart-context';
import { 
  Star, 
  Heart, 
  Share2, 
  Truck, 
  Shield, 
  RotateCcw, 
  Check, 
  Minus, 
  Plus,
  Sparkles,
  ChevronRight,
  Palette,
  X
} from 'lucide-react';
import Link from 'next/link';

// Dynamic import for the editor to avoid SSR issues
const CreativeEditorSDK = dynamic(
  () => import('@/components/creative-editor'),
  { 
    ssr: false,
    loading: () => (
      <div className="w-full h-[600px] flex items-center justify-center bg-gray-50 rounded-xl">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-violet-200 border-t-violet-600 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Carregando editor...</p>
        </div>
      </div>
    )
  }
);

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const { addItem } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | undefined>();
  const [selectedSize, setSelectedSize] = useState<string | undefined>();
  const [quantity, setQuantity] = useState(1);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [designUrl, setDesignUrl] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'descricao' | 'especificacoes' | 'avaliacoes'>('descricao');

  useEffect(() => {
    const p = getProductById(resolvedParams.id);
    if (p) {
      setProduct(p);
      setSelectedColor(p.colors?.[0]);
      setSelectedSize(p.sizes?.[0]);
    }
  }, [resolvedParams.id]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-violet-200 border-t-violet-600 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Carregando produto...</p>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, {
      color: selectedColor,
      size: selectedSize,
      designUrl: designUrl || undefined,
    });
  };

  const handleSaveDesign = (url: string) => {
    setDesignUrl(url);
    setIsEditorOpen(false);
  };

  return (
    <>
      <div className="min-h-screen bg-white">
        {/* Breadcrumb */}
        <div className="bg-gray-50 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <nav className="flex items-center gap-2 text-sm">
              <Link href="/" className="text-gray-500 hover:text-gray-700">Início</Link>
              <ChevronRight className="w-4 h-4 text-gray-400" />
              <Link href="/produtos" className="text-gray-500 hover:text-gray-700">Produtos</Link>
              <ChevronRight className="w-4 h-4 text-gray-400" />
              <Link href={`/produtos?categoria=${product.category}`} className="text-gray-500 hover:text-gray-700 capitalize">
                {product.category}
              </Link>
              <ChevronRight className="w-4 h-4 text-gray-400" />
              <span className="text-gray-900 font-medium truncate">{product.name}</span>
            </nav>
          </div>
        </div>

        {/* Product Details */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Product Image */}
            <div className="space-y-4">
              <div className="relative aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden">
                {designUrl ? (
                  <img src={designUrl} alt="Design personalizado" className="w-full h-full object-contain p-4" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-32 h-32 mx-auto rounded-2xl bg-gradient-to-br from-violet-200 to-fuchsia-200 flex items-center justify-center mb-4">
                        <Sparkles className="w-16 h-16 text-violet-500" />
                      </div>
                      <p className="text-gray-500">Preview do Produto</p>
                    </div>
                  </div>
                )}

                {/* Badge */}
                {product.badge && (
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 text-sm font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-full">
                      {product.badge}
                    </span>
                  </div>
                )}

                {/* Actions */}
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-600 hover:text-red-500 transition-colors shadow-sm">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-600 hover:text-violet-600 transition-colors shadow-sm">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Thumbnail Gallery */}
              <div className="flex gap-3">
                {[1, 2, 3, 4].map((i) => (
                  <button
                    key={i}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${
                      i === 1 ? 'border-violet-600' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-violet-400" />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              {/* Category */}
              <span className="text-sm font-medium text-violet-600 uppercase tracking-wide">
                {product.category}
              </span>

              {/* Name */}
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2 mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? 'text-amber-400 fill-amber-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                  <span className="ml-2 font-medium text-gray-900">{product.rating}</span>
                </div>
                <span className="text-gray-500">({product.reviews} avaliações)</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-4xl font-bold text-gray-900">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-gray-400 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                    <span className="px-2 py-1 text-sm font-bold bg-red-100 text-red-600 rounded-lg">
                      -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                    </span>
                  </>
                )}
              </div>

              {/* Description */}
              <p className="text-gray-600 mb-6">{product.description}</p>

              {/* Color Selection */}
              {product.colors && (
                <div className="mb-6">
                  <label className="text-sm font-medium text-gray-900 mb-3 block">
                    Cor: <span className="text-violet-600">{selectedColor}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map(color => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-4 py-2 rounded-lg border font-medium transition-all ${
                          selectedColor === color
                            ? 'border-violet-600 bg-violet-50 text-violet-600'
                            : 'border-gray-200 text-gray-600 hover:border-gray-300'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selection */}
              {product.sizes && (
                <div className="mb-6">
                  <label className="text-sm font-medium text-gray-900 mb-3 block">
                    Tamanho: <span className="text-violet-600">{selectedSize}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-12 h-12 rounded-lg border font-medium transition-all ${
                          selectedSize === size
                            ? 'border-violet-600 bg-violet-50 text-violet-600'
                            : 'border-gray-200 text-gray-600 hover:border-gray-300'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="mb-6">
                <label className="text-sm font-medium text-gray-900 mb-3 block">
                  Quantidade
                </label>
                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-12 h-12 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    <span className="w-16 text-center font-medium text-gray-900">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-12 h-12 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                  <span className="text-sm text-gray-500">Em estoque</span>
                </div>
              </div>

              {/* Customization */}
              {product.customizable && (
                <div className="mb-6">
                  <button
                    onClick={() => setIsEditorOpen(true)}
                    className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-violet-100 to-fuchsia-100 border-2 border-dashed border-violet-300 rounded-xl text-violet-700 font-semibold hover:from-violet-200 hover:to-fuchsia-200 transition-colors"
                  >
                    <Palette className="w-5 h-5" />
                    {designUrl ? 'Editar Personalização' : 'Personalizar Produto'}
                    {designUrl && <Check className="w-5 h-5 text-green-600" />}
                  </button>
                  {designUrl && (
                    <p className="mt-2 text-sm text-green-600 flex items-center gap-1">
                      <Check className="w-4 h-4" />
                      Design personalizado aplicado
                    </p>
                  )}
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-4 px-6 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-violet-500/25"
                >
                  Adicionar ao Carrinho
                </button>
                <button className="py-4 px-6 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-colors">
                  Comprar Agora
                </button>
              </div>

              {/* Features */}
              {product.features && (
                <div className="p-4 bg-gray-50 rounded-xl mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Características:</h4>
                  <ul className="space-y-2">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-gray-600">
                        <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-3 bg-gray-50 rounded-xl">
                  <Truck className="w-6 h-6 text-violet-600 mx-auto mb-2" />
                  <p className="text-xs text-gray-600">Frete Grátis<br />acima de R$150</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-xl">
                  <Shield className="w-6 h-6 text-violet-600 mx-auto mb-2" />
                  <p className="text-xs text-gray-600">Garantia<br />de Qualidade</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-xl">
                  <RotateCcw className="w-6 h-6 text-violet-600 mx-auto mb-2" />
                  <p className="text-xs text-gray-600">Troca<br />Fácil</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-16 border-t border-gray-200 pt-12">
            <div className="flex gap-8 border-b border-gray-200 mb-8">
              {[
                { id: 'descricao', label: 'Descrição' },
                { id: 'especificacoes', label: 'Especificações' },
                { id: 'avaliacoes', label: `Avaliações (${product.reviews})` },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`pb-4 font-medium transition-colors relative ${
                    activeTab === tab.id
                      ? 'text-violet-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-violet-600" />
                  )}
                </button>
              ))}
            </div>

            {activeTab === 'descricao' && (
              <div className="prose max-w-none">
                <p className="text-gray-600 text-lg leading-relaxed">
                  {product.description}
                </p>
                <p className="text-gray-600 mt-4">
                  A NovaCores oferece produtos de alta qualidade com tecnologia de impressão de última geração. 
                  Todos os nossos produtos passam por rigoroso controle de qualidade para garantir que você 
                  receba exatamente o que espera.
                </p>
                {product.features && (
                  <>
                    <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Diferenciais</h3>
                    <ul className="space-y-2">
                      {product.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2 text-gray-600">
                          <Check className="w-5 h-5 text-green-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            )}

            {activeTab === 'especificacoes' && (
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-xl p-6">
                  <h4 className="font-semibold text-gray-900 mb-4">Detalhes do Produto</h4>
                  <dl className="space-y-3">
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Categoria</dt>
                      <dd className="text-gray-900 font-medium capitalize">{product.category}</dd>
                    </div>
                    {product.colors && (
                      <div className="flex justify-between">
                        <dt className="text-gray-500">Cores disponíveis</dt>
                        <dd className="text-gray-900 font-medium">{product.colors.length}</dd>
                      </div>
                    )}
                    {product.sizes && (
                      <div className="flex justify-between">
                        <dt className="text-gray-500">Tamanhos</dt>
                        <dd className="text-gray-900 font-medium">{product.sizes.join(', ')}</dd>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Personalizável</dt>
                      <dd className="text-gray-900 font-medium">{product.customizable ? 'Sim' : 'Não'}</dd>
                    </div>
                  </dl>
                </div>
                <div className="bg-gray-50 rounded-xl p-6">
                  <h4 className="font-semibold text-gray-900 mb-4">Envio e Entrega</h4>
                  <dl className="space-y-3">
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Tempo de produção</dt>
                      <dd className="text-gray-900 font-medium">1-2 dias úteis</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Prazo de entrega</dt>
                      <dd className="text-gray-900 font-medium">3-7 dias úteis</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Frete grátis</dt>
                      <dd className="text-gray-900 font-medium">Acima de R$ 150</dd>
                    </div>
                  </dl>
                </div>
              </div>
            )}

            {activeTab === 'avaliacoes' && (
              <div>
                <div className="flex items-center gap-8 mb-8">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-gray-900 mb-2">{product.rating}</div>
                    <div className="flex items-center justify-center gap-1 mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < Math.floor(product.rating)
                              ? 'text-amber-400 fill-amber-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-500">{product.reviews} avaliações</p>
                  </div>
                  <div className="flex-1 space-y-2">
                    {[5, 4, 3, 2, 1].map((stars) => (
                      <div key={stars} className="flex items-center gap-2">
                        <span className="text-sm text-gray-500 w-3">{stars}</span>
                        <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-amber-400 rounded-full"
                            style={{ width: `${stars === 5 ? 70 : stars === 4 ? 20 : stars === 3 ? 7 : 2}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sample Reviews */}
                <div className="space-y-6">
                  {[
                    { name: 'Maria S.', rating: 5, date: '2 dias atrás', comment: 'Produto excelente! A qualidade de impressão superou minhas expectativas. Recomendo!' },
                    { name: 'João P.', rating: 5, date: '1 semana atrás', comment: 'O editor de personalização é muito fácil de usar. Adorei o resultado final.' },
                    { name: 'Ana L.', rating: 4, date: '2 semanas atrás', comment: 'Muito bom! Entrega rápida e produto de qualidade. Voltarei a comprar.' },
                  ].map((review, index) => (
                    <div key={index} className="border-b border-gray-100 pb-6">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-violet-400 to-fuchsia-400 rounded-full flex items-center justify-center text-white font-medium">
                            {review.name[0]}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{review.name}</p>
                            <p className="text-sm text-gray-500">{review.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating
                                  ? 'text-amber-400 fill-amber-400'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-600">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Editor Modal */}
      {isEditorOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="relative w-full max-w-6xl h-[80vh] bg-white rounded-2xl overflow-hidden">
            <button
              onClick={() => setIsEditorOpen(false)}
              className="absolute top-4 right-4 z-20 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <CreativeEditorSDK
              productName={product.name}
              onSave={handleSaveDesign}
              onClose={() => setIsEditorOpen(false)}
            />
          </div>
        </div>
      )}
    </>
  );
}
