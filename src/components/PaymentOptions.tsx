import React from 'react';
import { CreditCard, Percent, Banknote, Wallet } from 'lucide-react';
import type { PaymentOption } from '../types';

interface PaymentOptionsProps {
    options: PaymentOption[];
    monthlyTotal: number;
}

const iconMap = {
    semestral: Banknote,
    parcelado: CreditCard,
    avista: Percent,
};

export const PaymentOptions: React.FC<PaymentOptionsProps> = ({ options, monthlyTotal }) => {
    const formatPrice = (value: number) => {
        return value.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL',
        });
    };

    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
                    <Wallet size={20} className="text-gray-500" />
                </div>
                <div>
                    <h3 className="font-display text-xl font-bold text-gray-900">
                        Formas de Pagamento
                    </h3>
                    <p className="text-sm text-gray-400">
                        Escolha a melhor opção para você
                    </p>
                </div>
            </div>

            {/* Card */}
            <div className="card rounded-2xl p-6">
                <div className="space-y-2">
                    {options.map((option) => {
                        const Icon = iconMap[option.id as keyof typeof iconMap] || CreditCard;
                        const value = option.getValue(monthlyTotal);
                        const isDiscount = option.id === 'avista';

                        return (
                            <div
                                key={option.id}
                                className={`flex items-center justify-between p-3 rounded-xl transition-all ${isDiscount
                                    ? 'bg-green-50 border border-green-200'
                                    : 'bg-gray-50 border border-gray-100 hover:border-gray-200'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isDiscount ? 'bg-green-100' : 'bg-white border border-gray-200'
                                        }`}>
                                        <Icon size={16} className={isDiscount ? 'text-green-600' : 'text-gray-400'} />
                                    </div>
                                    <div>
                                        <p className={`text-sm font-medium ${isDiscount ? 'text-green-700' : 'text-gray-700'}`}>
                                            {option.label}
                                        </p>
                                        <p className="text-xs text-gray-400">{option.description}</p>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <span className={`font-display text-lg font-bold ${isDiscount ? 'text-green-600' : 'text-gray-900'
                                        }`}>
                                        {formatPrice(value)}
                                    </span>
                                    <span className="text-xs text-gray-400 ml-1">{option.suffix}</span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
