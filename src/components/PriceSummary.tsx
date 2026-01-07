import React from 'react';
import { Calculator } from 'lucide-react';
import type { PriceBreakdown } from '../types';
import { useAnimatedNumber } from '../hooks/useAnimatedNumber';

interface PriceSummaryProps {
    breakdown: PriceBreakdown;
    planName: string;
}

export const PriceSummary: React.FC<PriceSummaryProps> = ({ breakdown }) => {
    const { displayValue: animatedTotal, isAnimating } = useAnimatedNumber(breakdown.monthlyTotal, 400);

    const formatPrice = (value: number) => {
        return value.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL',
        });
    };

    const hasAddons = breakdown.items.length > 0;
    const hasDiscount = (breakdown.discountPercent ?? 0) > 0;

    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
                    <Calculator size={20} className="text-gray-500" />
                </div>
                <div>
                    <h3 className="font-display text-xl font-bold text-gray-900">
                        Investimento Mensal
                    </h3>
                    <p className="text-sm text-gray-400">
                        Valor total do seu plano personalizado
                    </p>
                </div>
            </div>

            {/* Card */}
            <div className="card-elevated rounded-2xl p-6 relative overflow-hidden">
                <div className="relative z-10">
                    {/* Total display */}
                    <div className="text-center mb-6">
                        {hasDiscount && breakdown.originalMonthlyTotal && breakdown.originalMonthlyTotal > 0 && (
                            <div className="mb-2">
                                <span className="text-lg text-gray-400 line-through">
                                    {formatPrice(breakdown.originalMonthlyTotal)}
                                </span>
                                <span className="ml-2 px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                                    -{breakdown.discountPercent}%
                                </span>
                            </div>
                        )}
                        <div className={`display-price text-5xl text-gray-900 mb-1 transition-transform duration-200 ${isAnimating ? 'scale-105' : ''}`}>
                            {formatPrice(animatedTotal)}
                        </div>
                        <p className="text-sm text-gray-400">por mês</p>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-gray-100 mb-5" />

                    {/* Breakdown */}
                    <div className="space-y-3">
                        {/* Base Plan */}
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-500">Plano Base</span>
                            <span className="font-display font-semibold text-gray-900">
                                {formatPrice(breakdown.basePlanPrice)}
                            </span>
                        </div>

                        {/* Addons */}
                        {hasAddons ? (
                            <>
                                {breakdown.items.map((item, index) => (
                                    <div key={index} className="flex justify-between items-center">
                                        <span className="text-sm text-gray-400">
                                            {item.quantity}× {item.name}
                                        </span>
                                        <span className="font-display font-medium text-nobre-red">
                                            +{formatPrice(item.subtotal)}
                                        </span>
                                    </div>
                                ))}

                                {/* Addons total */}
                                <div className="pt-2 border-t border-gray-100 flex justify-between items-center">
                                    <span className="text-xs text-gray-400 uppercase tracking-wide">
                                        Total adicionais
                                    </span>
                                    <span className="font-display font-semibold text-nobre-red">
                                        +{formatPrice(breakdown.addonsTotal)}
                                    </span>
                                </div>
                            </>
                        ) : (
                            <p className="text-center text-sm text-gray-300 py-2">
                                Nenhum adicional selecionado
                            </p>
                        )}

                        {/* Discount line */}
                        {hasDiscount && breakdown.discountAmount && (
                            <div className="pt-2 border-t border-gray-100 flex justify-between items-center">
                                <span className="text-sm text-green-600 font-medium">
                                    Desconto do cupom ({breakdown.discountPercent}%)
                                </span>
                                <span className="font-display font-semibold text-green-600">
                                    -{formatPrice(breakdown.discountAmount)}
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
