export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  badge?: string;
  rating: number;
  reviews: number;
  customizable: boolean;
  colors?: string[];
  sizes?: string[];
  features?: string[];
}

export const categories = [
  { id: 'all', name: 'Todos', icon: 'Grid3X3' },
  { id: 'camisetas', name: 'Camisetas', icon: 'Shirt' },
  { id: 'canecas', name: 'Canecas', icon: 'Coffee' },
  { id: 'banners', name: 'Banners', icon: 'Flag' },
  { id: 'cartoes', name: 'Cartões', icon: 'CreditCard' },
  { id: 'adesivos', name: 'Adesivos', icon: 'Sticker' },
  { id: 'posteres', name: 'Pôsteres', icon: 'Image' },
  { id: 'brindes', name: 'Brindes', icon: 'Gift' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Camiseta Premium Personalizada',
    description: 'Camiseta 100% algodão de alta qualidade. Perfeita para eventos, uniformes ou uso pessoal.',
    price: 49.90,
    originalPrice: 69.90,
    category: 'camisetas',
    image: '/products/tshirt.jpg',
    badge: 'Mais Vendido',
    rating: 4.9,
    reviews: 328,
    customizable: true,
    colors: ['Branco', 'Preto', 'Azul', 'Vermelho', 'Verde'],
    sizes: ['P', 'M', 'G', 'GG', 'XGG'],
    features: ['Estampa em alta definição', 'Lavável sem desbotar', 'Tecido respirável'],
  },
  {
    id: '2',
    name: 'Caneca Mágica Térmica',
    description: 'Caneca que revela sua arte ao receber líquido quente. Impressão de alta qualidade.',
    price: 39.90,
    category: 'canecas',
    image: '/products/mug.jpg',
    badge: 'Novidade',
    rating: 4.8,
    reviews: 156,
    customizable: true,
    colors: ['Preto', 'Branco'],
    features: ['Revela imagem com calor', 'Cerâmica premium', 'Microondas seguro'],
  },
  {
    id: '3',
    name: 'Banner Roll-Up Profissional',
    description: 'Banner retrátil 80x200cm com estrutura em alumínio. Ideal para feiras e eventos.',
    price: 189.90,
    originalPrice: 249.90,
    category: 'banners',
    image: '/products/banner.jpg',
    rating: 4.7,
    reviews: 89,
    customizable: true,
    features: ['Estrutura em alumínio', 'Bolsa de transporte', 'Impressão em alta resolução'],
  },
  {
    id: '4',
    name: 'Cartão de Visita Premium',
    description: 'Pacote com 500 cartões de visita em papel couchê 300g com laminação.',
    price: 79.90,
    category: 'cartoes',
    image: '/products/cards.jpg',
    badge: 'Popular',
    rating: 4.9,
    reviews: 512,
    customizable: true,
    features: ['Papel couchê 300g', 'Laminação fosca ou brilho', 'Corte reto ou arredondado'],
  },
  {
    id: '5',
    name: 'Adesivo Vinil Personalizado',
    description: 'Adesivos em vinil resistente à água. Perfeitos para decoração ou identificação.',
    price: 29.90,
    category: 'adesivos',
    image: '/products/stickers.jpg',
    rating: 4.6,
    reviews: 234,
    customizable: true,
    features: ['Vinil resistente', 'À prova d\'água', 'Corte personalizado'],
  },
  {
    id: '6',
    name: 'Pôster A3 Fine Art',
    description: 'Impressão fine art em papel de alta gramatura. Cores vibrantes e duradouras.',
    price: 59.90,
    category: 'posteres',
    image: '/products/poster.jpg',
    rating: 4.8,
    reviews: 178,
    customizable: true,
    features: ['Papel fine art 250g', 'Tintas pigmentadas', 'Acabamento premium'],
  },
  {
    id: '7',
    name: 'Mousepad Gamer XL',
    description: 'Mousepad extra grande 90x40cm com base antiderrapante e superfície otimizada.',
    price: 69.90,
    originalPrice: 89.90,
    category: 'brindes',
    image: '/products/mousepad.jpg',
    badge: 'Promoção',
    rating: 4.7,
    reviews: 145,
    customizable: true,
    features: ['Base antiderrapante', 'Bordas costuradas', 'Superfície speed'],
  },
  {
    id: '8',
    name: 'Ecobag Personalizada',
    description: 'Sacola ecológica em algodão cru. Sustentável e estilosa.',
    price: 34.90,
    category: 'brindes',
    image: '/products/ecobag.jpg',
    badge: 'Eco',
    rating: 4.5,
    reviews: 98,
    customizable: true,
    colors: ['Natural', 'Preto'],
    features: ['100% algodão', 'Sustentável', 'Alta durabilidade'],
  },
  {
    id: '9',
    name: 'Copo Long Drink',
    description: 'Copo personalizado 350ml em acrílico resistente. Ótimo para festas e brindes.',
    price: 12.90,
    category: 'brindes',
    image: '/products/cup.jpg',
    rating: 4.4,
    reviews: 267,
    customizable: true,
    colors: ['Transparente', 'Azul', 'Rosa', 'Verde', 'Laranja'],
    features: ['Acrílico resistente', 'Reutilizável', 'Pedido mínimo: 50 unidades'],
  },
  {
    id: '10',
    name: 'Flyer A5 Promocional',
    description: 'Pacote com 1000 flyers em papel couchê 150g. Impressão frente e verso.',
    price: 149.90,
    category: 'cartoes',
    image: '/products/flyer.jpg',
    rating: 4.6,
    reviews: 189,
    customizable: true,
    features: ['Papel couchê 150g', 'Impressão frente/verso', 'Entrega rápida'],
  },
  {
    id: '11',
    name: 'Camiseta Babylook',
    description: 'Camiseta feminina babylook em algodão. Corte ajustado e confortável.',
    price: 54.90,
    category: 'camisetas',
    image: '/products/babylook.jpg',
    rating: 4.8,
    reviews: 203,
    customizable: true,
    colors: ['Branco', 'Preto', 'Rosa', 'Lilás'],
    sizes: ['P', 'M', 'G', 'GG'],
    features: ['Corte feminino', 'Algodão premium', 'Estampa durável'],
  },
  {
    id: '12',
    name: 'Lona Impressa Metro²',
    description: 'Impressão em lona de alta qualidade por metro quadrado. Ideal para fachadas.',
    price: 45.00,
    category: 'banners',
    image: '/products/lona.jpg',
    rating: 4.5,
    reviews: 156,
    customizable: true,
    features: ['Lona 440g', 'Acabamento com ilhós', 'Resistente ao sol'],
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === 'all') return products;
  return products.filter(p => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.badge).slice(0, 4);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(price);
}
