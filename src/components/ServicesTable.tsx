import React from 'react';
import { Package, Box, Bot, Users, PenTool, Video, Palette, BookOpen } from 'lucide-react';
import type { Service, SelectedService } from '../types';
import { QuantitySelector } from './QuantitySelector';

interface ServicesTableProps {
    services: Service[];
    selections: SelectedService[];
    onSelectionChange: (serviceId: string, quantity: number) => void;
}

// Mapa de ícones por ID do serviço
const serviceIcons: Record<string, React.FC<{ size?: number; className?: string }>> = {
    'video-3d': Box,
    'video-flow': Bot,
    'video-influencer': Users,
    'video-whiteboard': PenTool,
    'vsl': Video,
    'logo': Palette,
    'manual-marca': BookOpen,
};

export const ServicesTable: React.FC<ServicesTableProps> = ({
    services,
    selections,
    onSelectionChange,
}) => {
    const getQuantity = (serviceId: string) => {
        const selection = selections.find((s) => s.serviceId === serviceId);
        return selection?.quantity ?? 0;
    };

    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
                    <Package size={20} className="text-gray-500" />
                </div>
                <div>
                    <h3 className="font-display text-xl font-bold text-gray-900">
                        Serviços Adicionais
                    </h3>
                    <p className="text-sm text-gray-400">
                        Adicione para potencializar seus resultados
                    </p>
                </div>
            </div>

            {/* Service cards */}
            <div className="space-y-3">
                {services.map((service) => {
                    const quantity = getQuantity(service.id);
                    const hasQuantity = quantity > 0;
                    const Icon = serviceIcons[service.id] || Package;

                    return (
                        <div
                            key={service.id}
                            className={`card rounded-xl p-5 transition-all duration-300 cursor-pointer ${hasQuantity
                                ? 'border-nobre-red bg-nobre-light scale-[1.02] shadow-lg shadow-red-500/10'
                                : 'hover:border-gray-300 hover:scale-[1.01]'
                                }`}
                        >
                            <div className="flex items-center justify-between gap-4">
                                {/* Left: Icon + Service info */}
                                <div className="flex items-center gap-4 flex-1 min-w-0">
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${hasQuantity
                                            ? 'bg-nobre-red text-white'
                                            : 'bg-gray-100 text-gray-500'
                                        }`}>
                                        <Icon size={20} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-semibold text-gray-900">{service.name}</h4>
                                        {service.description && (
                                            <p className="text-sm text-gray-500 mt-1">{service.description}</p>
                                        )}
                                    </div>
                                </div>

                                {/* Right: Quantity */}
                                <QuantitySelector
                                    value={quantity}
                                    min={service.minQuantity}
                                    max={service.maxQuantity}
                                    onChange={(value) => onSelectionChange(service.id, value)}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
