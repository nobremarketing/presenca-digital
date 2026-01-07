import React from 'react';
import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
    value: number;
    min: number;
    max: number;
    onChange: (value: number) => void;
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
    value,
    min,
    max,
    onChange,
}) => {
    const handleDecrement = () => {
        if (value > min) {
            onChange(value - 1);
        }
    };

    const handleIncrement = () => {
        if (value < max) {
            onChange(value + 1);
        }
    };

    const isMinDisabled = value <= min;
    const isMaxDisabled = value >= max;

    return (
        <div className="flex items-center gap-2">
            {/* Decrement button */}
            <button
                onClick={handleDecrement}
                disabled={isMinDisabled}
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${isMinDisabled
                        ? 'bg-gray-100 text-gray-300 cursor-not-allowed'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200 active:scale-95'
                    }`}
                aria-label="Diminuir quantidade"
            >
                <Minus size={16} />
            </button>

            {/* Value display */}
            <span className={`w-10 text-center font-bold text-lg ${value > 0 ? 'text-nobre-red' : 'text-gray-300'
                }`}>
                {value}
            </span>

            {/* Increment button */}
            <button
                onClick={handleIncrement}
                disabled={isMaxDisabled}
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${isMaxDisabled
                        ? 'bg-gray-100 text-gray-300 cursor-not-allowed'
                        : 'bg-nobre-red text-white hover:bg-nobre-hover active:scale-95'
                    }`}
                aria-label="Aumentar quantidade"
            >
                <Plus size={16} />
            </button>
        </div>
    );
};
