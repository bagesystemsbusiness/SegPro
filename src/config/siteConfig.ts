/** Caminho das imagens que funciona em qualquer subpasta (ex.: GitHub Pages) */
const img = (file: string) => `${import.meta.env.BASE_URL}images/${file}`;

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'shield' | 'eye' | 'building' | 'users' | 'lock' | 'sliders';
  /** Defina como false caso a empresa não ofereça esta categoria */
  enabled: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  description: string;
  src: string;
  alt: string;
  span?: 'featured' | 'standard';
}

export const siteConfig = {
  brand: {
    name: 'SegPro Segurança',
    tagline: 'SegPro Segurança — Proteção, confiança e compromisso.',
    /** Coloque o arquivo oficial em public/images/logo-segpro.png */
    logoImageSrc: img('logo-escudo.png'), // escudo com fundo transparente
    logoFullSrc: img('logo-segpro.png'), // escudo + nome (fundo transparente)
    useCustomLogoImage: true,
  },

  /** DADOS DE CONTATO — preencha com os dados oficiais antes de publicar. */
  contact: {
    whatsappNumberE164: '5553999741814', // número que aparece no banner enviado — confirme antes de publicar
    whatsappDisplay: '(53) 99974-1814',
    whatsappDefaultMessage:
      'Olá! Gostaria de solicitar um orçamento com a equipe da SegPro Segurança.',
    email: '[Inserir E-mail Comercial]',
    address: '[Inserir Endereço da Empresa — Cidade / UF]',
    businessHours: '[Inserir Horário de Atendimento]',
    /** src do iframe do Google Maps. Deixe vazio se ainda não houver. */
    mapEmbedUrl: '',
    social: {
      instagram: '',
      linkedin: '',
      facebook: '',
    },
  },

  /** INTEGRAÇÕES (Formspree, n8n, RD Station, API própria...) */
  integrations: {
    formEndpoint: '', // Ex.: 'https://formspree.io/f/seu-codigo'
    gaMeasurementId: '', // Ex.: 'G-XXXXXXXXXX'
  },

  media: {
    heroBlazer: {
      src: img('hero-blazer.jpg'),
      alt: 'Viatura Chevrolet Blazer branca caracterizada com a identidade visual da SegPro Segurança',
    },
    aboutTeam: {
      src: img('equipe-uniforme.jpg'),
      alt: 'Profissional da SegPro Segurança utilizando uniforme operacional da empresa',
    },
  },

  servicesNote:
    'Consulte nossa equipe comercial para confirmar a disponibilidade e personalizar o escopo operacional conforme sua necessidade.',
  services: [
    {
      id: 'seguranca-patrimonial',
      title: 'Segurança Patrimonial',
      description:
        'Proteção preventiva e ostensiva voltada à integridade de ativos, imóveis e ambientes corporativos ou residenciais.',
      icon: 'shield',
      enabled: true,
    },
    {
      id: 'vigilancia-monitoramento',
      title: 'Vigilância e Monitoramento',
      description:
        'Acompanhamento atento de áreas estratégicas com postura preventiva e resposta alinhada aos protocolos definidos.',
      icon: 'eye',
      enabled: true,
    },
    {
      id: 'seguranca-empresas',
      title: 'Segurança para Empresas',
      description:
        'Atuação dedicada para ambientes corporativos, comerciais e industriais, preservando rotinas, acessos e colaboradores.',
      icon: 'building',
      enabled: true,
    },
    {
      id: 'seguranca-eventos',
      title: 'Segurança para Eventos',
      description:
        'Planejamento operacional para controle de acesso, ordenamento e proteção preventiva durante eventos corporativos e sociais.',
      icon: 'users',
      enabled: true,
    },
    {
      id: 'protecao-instalacoes',
      title: 'Proteção de Instalações',
      description:
        'Cobertura dedicada para pontos críticos, portarias e perímetros, com foco em controle rigoroso e presença profissional.',
      icon: 'lock',
      enabled: true,
    },
    {
      id: 'solucoes-personalizadas',
      title: 'Soluções Personalizadas de Segurança',
      description:
        'Desenho operacional sob medida após análise das particularidades, riscos e exigências específicas de cada cliente.',
      icon: 'sliders',
      enabled: true,
    },
  ] as ServiceItem[],

  operationalGallery: [
    {
      id: 'blazer',
      title: 'Chevrolet Blazer Personalizada',
      category: 'Frota Tática e Ostensiva',
      description:
        'Viatura utilitária caracterizada com a identidade visual SegPro, preparada para presença ostensiva e apoio operacional.',
      src: img('hero-blazer.jpg'),
      alt: 'Chevrolet Blazer branca personalizada da SegPro Segurança',
      span: 'featured',
    },
    {
      id: 'polo',
      title: 'Volkswagen Polo Personalizado',
      category: 'Frota de Apoio e Rondas',
      description:
        'Veículo ágil com padronização visual corporativa voltado à mobilidade urbana, supervisão e atendimento rápido.',
      src: img('polo-segpro.jpg'),
      alt: 'Volkswagen Polo personalizado com a identidade visual da SegPro Segurança',
      span: 'standard',
    },
    {
      id: 'uniformes',
      title: 'Uniformes Operacionais',
      category: 'Padronização e Postura',
      description:
        'Vestimenta operacional alinhada à identidade da marca, projetada para identificação imediata, conforto e autoridade.',
      src: img('equipe-uniforme.jpg'),
      alt: 'Camisa operacional azul-marinho com brasão da SegPro Segurança bordado',
      span: 'standard',
    },
    {
      id: 'equipamentos',
      title: 'Equipamentos e Acessórios',
      category: 'Suporte à Operação',
      description:
        'Conjunto de equipamentos e acessórios funcionais para apoiar a atuação em campo com organização e eficiência.',
      src: img('equipamentos.jpg'),
      alt: 'Uniforme operacional completo da SegPro Segurança com cinto, rádio e coturnos',
      span: 'standard',
    },
    {
      id: 'identidade',
      title: 'Sinalização Institucional',
      category: 'Autoridade e Confiança',
      description:
        'Aplicação consistente do brasão SegPro em placas, frotas e uniformes, reforçando credibilidade e presença de marca.',
      src: img('identidade-visual.jpg'),
      alt: 'Placa de sinalização com a identidade visual da SegPro Segurança em uma propriedade rural',
      span: 'standard',
    },
  ] as GalleryItem[],
};

export function getWhatsAppUrl(customMessage?: string): string | null {
  const digits = siteConfig.contact.whatsappNumberE164.replace(/\D/g, '');
  if (!digits) return null;
  const text = encodeURIComponent(
    customMessage || siteConfig.contact.whatsappDefaultMessage
  );
  return `https://wa.me/${digits}?text=${text}`;
}
