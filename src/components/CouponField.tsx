import React, { useState } from 'react';
import { Ticket, Check, X } from 'lucide-react';

interface CouponFieldProps {
    onApplyCoupon: (discount: number) => void;
    appliedDiscount: number;
}

// Cupons válidos com seus descontos (em porcentagem)
const VALID_COUPONS: Record<string, number> = {
    'NOBRE25': 25,
    'DESCONTO25': 25,
    'PARCEIRO25': 25,
    'BEMVINDO25': 25,
    'JANEIRO25': 25,
    'FIDELIDADE25': 25,
    'INDICACAO25': 25,
};

export const CouponField: React.FC<CouponFieldProps> = ({ onApplyCoupon, appliedDiscount }) => {
    const [couponCode, setCouponCode] = useState('');
    const [error, setError] = useState('');
    const [appliedCode, setAppliedCode] = useState('');
    const [showBounce, setShowBounce] = useState(false);

    const handleApply = () => {
        const code = couponCode.toUpperCase().trim();

        if (!code) {
            setError('Digite um código de cupom');
            return;
        }

        const discount = VALID_COUPONS[code];

        if (discount) {
            onApplyCoupon(discount);
            setAppliedCode(code);
            setError('');
            setCouponCode('');
            // Trigger bounce animation
            setShowBounce(true);
            setTimeout(() => setShowBounce(false), 600);
        } else {
            setError('Cupom inválido');
        }
    };

    const handleRemove = () => {
        onApplyCoupon(0);
        setAppliedCode('');
    };

    if (appliedDiscount > 0 && appliedCode) {
        return (
            <div className={`flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-xl transition-all duration-300 ${showBounce ? 'animate-shake' : ''}`}>
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
                        <Check size={16} className="text-green-600" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-green-700">
                            Cupom aplicado: {appliedCode}
                        </p>
                        <p className="text-xs text-green-600">
                            {appliedDiscount}% de desconto no total
                        </p>
                    </div>
                </div>
                <button
                    onClick={handleRemove}
                    className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
                    aria-label="Remover cupom"
                >
                    <X size={18} />
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-2">
            <div className="flex gap-2">
                <div className="flex-1 relative">
                    <Ticket size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => {
                            setCouponCode(e.target.value.toUpperCase());
                            setError('');
                        }}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                handleApply();
                            }
                        }}
                        placeholder="Código do cupom"
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-nobre-red focus:ring-1 focus:ring-nobre-red transition-colors"
                    />
                </div>
                <button
                    onClick={handleApply}
                    className="px-5 py-3 bg-gray-900 text-white text-sm font-medium rounded-xl hover:bg-gray-800 transition-colors"
                >
                    Aplicar
                </button>
            </div>
            {error && (
                <p className="text-xs text-red-500">{error}</p>
            )}
        </div>
    );
};
