import React from 'react';
import { Check, Zap, Crown } from 'lucide-react';
import type { BasePlan } from '../types';

interface BasePlanCardProps {
    plan: BasePlan;
}

export const BasePlanCard: React.FC<BasePlanCardProps> = ({ plan }) => {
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
                <div className="w-10 h-10 rounded-xl bg-nobre-light border border-red-100 flex items-center justify-center">
                    <Crown size={20} className="text-nobre-red" />
                </div>
                <div>
                    <h3 className="font-display text-xl font-bold text-gray-900">
                        Plano Incluso
                    </h3>
                    <p className="text-sm text-gray-400">
                        Tudo que você precisa para começar
                    </p>
                </div>
            </div>

            {/* Card */}
            <div className="card-accent rounded-2xl p-10 relative overflow-hidden">
                {/* Decorative gradient orb */}
                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-gradient-to-tr from-red-100 via-red-50 to-transparent rounded-full opacity-60 blur-3xl" />
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-bl from-nobre-light via-red-50 to-transparent rounded-full opacity-40 blur-2xl" />

                <div className="relative z-10">
                    {/* Top row: Name + Price */}
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <Zap size={18} className="text-nobre-red" fill="currentColor" />
                                <span className="text-xs font-semibold text-nobre-red uppercase tracking-wider">
                                    {plan.name}
                                </span>
                            </div>
                            <h2 className="font-display text-2xl sm:text-3xl font-bold text-gray-900">
                                Gestão Completa
                            </h2>
                        </div>

                        <div className="flex items-baseline gap-1">
                            <span className="display-price text-4xl sm:text-5xl text-nobre-red">
                                {formatPrice(plan.price)}
                            </span>
                            <span className="text-gray-400 text-lg">/mês</span>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-gray-100 mb-8" />

                    {/* Features grid */}
                    <div className="grid sm:grid-cols-2 gap-4">
                        {plan.features.map((feature, index) => (
                            <div key={index} className="flex items-start gap-3 group">
                                <div className="mt-1 w-5 h-5 rounded-md bg-nobre-light border border-red-100 flex items-center justify-center shrink-0">
                                    <Check size={12} className="text-nobre-red" strokeWidth={3} />
                                </div>
                                <span className="text-sm text-gray-600 leading-relaxed">{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
