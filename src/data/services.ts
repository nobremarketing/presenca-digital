import type { Service, BasePlan, PaymentOption } from '../types';

// Plano base (obrigatório)
export const basePlan: BasePlan = {
    name: 'Gestão de Presença Digital Contínua',
    price: 2263,
    features: [
        'Presença digital ativa durante todo o mês',
        '8 a 12 postagens orgânicas para redes sociais',
        'Gestão completa dos anúncios (verba paga pelo cliente)',
        'Relatório simples mensal',
        'Dashboard exclusivo com métricas e performance da sua marca',
        '4 a 6 criativos mensais (vídeos simples ou imagens)',
        'Anúncios rodando o mês inteiro no Instagram e Facebook',
        'Ajustes mensais conforme necessidade',
    ],
};

// Serviços adicionais
export const additionalServices: Service[] = [
    {
        id: 'video-3d',
        name: 'Vídeo 3D',
        description: 'Animação 3D profissional com modelagem e motion design para destacar sua marca',
        unitPrice: 350,
        unit: 'unidade',
        minQuantity: 0,
        maxQuantity: 10,
    },
    {
        id: 'video-flow',
        name: 'Vídeo Flow',
        description: 'Vídeo com IA realista e apresentadores virtuais falando sobre sua marca, produto ou empresa',
        unitPrice: 350,
        unit: 'unidade',
        minQuantity: 0,
        maxQuantity: 10,
    },
    {
        id: 'video-influencer',
        name: 'Vídeo Influencer',
        description: 'Vídeo gravado com nossa influencer exclusiva apresentando sua marca de forma autêntica',
        unitPrice: 350,
        unit: 'unidade',
        minQuantity: 0,
        maxQuantity: 10,
    },
    {
        id: 'video-whiteboard',
        name: 'Vídeo Whiteboard',
        description: 'Animação estilo quadro branco ideal para explicar conceitos, produtos ou processos',
        unitPrice: 350,
        unit: 'unidade',
        minQuantity: 0,
        maxQuantity: 10,
    },
    {
        id: 'vsl',
        name: 'VSL',
        description: 'Video Sales Letter estratégico focado em conversão e vendas do seu produto ou serviço',
        unitPrice: 350,
        unit: 'unidade',
        minQuantity: 0,
        maxQuantity: 10,
    },
    {
        id: 'logo',
        name: 'Logo',
        description: 'Criação de logotipo profissional com conceito exclusivo e versões para diferentes aplicações',
        unitPrice: 350,
        unit: 'unidade',
        minQuantity: 0,
        maxQuantity: 5,
    },
    {
        id: 'manual-marca',
        name: 'Manual de Marca',
        description: 'Guia completo de identidade visual com paleta de cores, tipografia e regras de uso',
        unitPrice: 350,
        unit: 'unidade',
        minQuantity: 0,
        maxQuantity: 3,
    },
];

// Opções de pagamento
export const paymentOptions: PaymentOption[] = [
    {
        id: 'semestral',
        label: 'Preço sem desconto',
        description: 'Valor semestral total',
        getValue: (monthly) => monthly * 6,
        suffix: '/ semestre',
    },
    {
        id: 'parcelado',
        label: '6x sem juros',
        description: 'Parcela mensal',
        getValue: (monthly) => monthly,
        suffix: '/ mês',
    },
    {
        id: 'avista',
        label: 'À Vista',
        description: '10% de desconto',
        getValue: (monthly) => monthly * 6 * 0.9,
        suffix: '/ semestre',
    },
];

// Contrato mínimo (em meses)
export const minimumContract = 6;
