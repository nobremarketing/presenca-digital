// Service definition
export interface Service {
    id: string;
    name: string;
    description?: string;
    unitPrice: number;
    unit: 'unidade' | 'mês';
    minQuantity: number;
    maxQuantity: number;
}

// Selected service with quantity
export interface SelectedService {
    serviceId: string;
    quantity: number;
}

// Base plan configuration
export interface BasePlan {
    name: string;
    price: number;
    features: string[];
}

// Payment option
export interface PaymentOption {
    id: string;
    label: string;
    description: string;
    getValue: (monthlyTotal: number) => number;
    suffix: string;
}

// Price calculation result
export interface PriceBreakdown {
    basePlanPrice: number;
    addonsTotal: number;
    monthlyTotal: number;
    originalMonthlyTotal?: number;
    discountAmount?: number;
    discountPercent?: number;
    annualTotal: number;
    items: {
        name: string;
        quantity: number;
        unitPrice: number;
        subtotal: number;
    }[];
}
