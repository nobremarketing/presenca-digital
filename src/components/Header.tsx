import React from 'react';
import { Clock } from 'lucide-react';

export const Header: React.FC = () => {
    return (
        <header className="pt-6 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Top bar with logo and badge */}
                <div className="flex items-center justify-between mb-12">
                    <img
                        src="/logo-nobre.png"
                        alt="Nobre Marketing"
                        className="h-10 w-auto"
                    />

                    {/* Badge - Contract info */}
                    <div className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 rounded-full shadow-sm">
                        <Clock size={14} className="text-nobre-red" />
                        <span className="text-sm text-gray-600 font-medium">
                            Contrato mínimo <span className="text-gray-900 font-semibold">6 meses</span>
                        </span>
                    </div>
                </div>

                {/* Hero content - with mascot */}
                <div className="flex items-center justify-between gap-8">
                    {/* Left: Text */}
                    <div className="flex-1 max-w-2xl">
                        {/* Main headline */}
                        <h1 className="mb-6">
                            <span className="block text-4xl sm:text-5xl lg:text-6xl font-black text-nobre-red leading-tight mb-3">
                                Monte o plano
                            </span>
                            {/* Stamp badge - red bg, white text, tilted */}
                            <span className="inline-block px-6 py-3 bg-nobre-red rounded-2xl shadow-xl transform -rotate-2">
                                <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-white uppercase tracking-wide">
                                    Perfeito Para Você
                                </span>
                            </span>
                        </h1>

                        {/* Subtitle */}
                        <p className="text-lg text-gray-500 leading-relaxed max-w-xl">
                            Personalize seu investimento em presença digital.
                            Adicione serviços e veja os valores em tempo real.
                        </p>
                    </div>

                    {/* Right: Mascot */}
                    <div className="hidden lg:block flex-shrink-0">
                        <img
                            src="/mascot-hero.png?v=2"
                            alt="Mascote Nobre Marketing"
                            className="w-[28rem] h-auto drop-shadow-xl"
                        />
                    </div>
                </div>
            </div>
        </header>
    );
};
