import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { BasePlanCard } from './components/BasePlanCard';
import { ServicesTable } from './components/ServicesTable';
import { PriceSummary } from './components/PriceSummary';
import { PaymentOptions } from './components/PaymentOptions';
import { CouponField } from './components/CouponField';
import { basePlan, additionalServices, paymentOptions } from './data/services';
import type { SelectedService, PriceBreakdown } from './types';

const App: React.FC = () => {
  const [selections, setSelections] = useState<SelectedService[]>([]);
  const [couponDiscount, setCouponDiscount] = useState(0);

  const handleSelectionChange = (serviceId: string, quantity: number) => {
    setSelections((prev) => {
      if (quantity === 0) {
        return prev.filter((s) => s.serviceId !== serviceId);
      }

      const existingIndex = prev.findIndex((s) => s.serviceId === serviceId);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = { serviceId, quantity };
        return updated;
      }

      return [...prev, { serviceId, quantity }];
    });
  };

  const priceBreakdown: PriceBreakdown = useMemo(() => {
    const items = selections
      .map((selection) => {
        const service = additionalServices.find((s) => s.id === selection.serviceId);
        if (!service) return null;

        return {
          name: service.name,
          quantity: selection.quantity,
          unitPrice: service.unitPrice,
          subtotal: selection.quantity * service.unitPrice,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);

    const addonsTotal = items.reduce((sum, item) => sum + item.subtotal, 0);
    const monthlyTotal = basePlan.price + addonsTotal;

    // Aplicar desconto do cupom no total
    const discountAmount = couponDiscount > 0 ? monthlyTotal * (couponDiscount / 100) : 0;
    const monthlyTotalWithDiscount = monthlyTotal - discountAmount;

    const annualTotal = monthlyTotalWithDiscount * 6;

    return {
      basePlanPrice: basePlan.price,
      addonsTotal,
      monthlyTotal: monthlyTotalWithDiscount,
      originalMonthlyTotal: monthlyTotal,
      discountAmount,
      discountPercent: couponDiscount,
      annualTotal,
      items,
    };
  }, [selections, couponDiscount]);

  return (
    <div className="min-h-screen bg-pattern">
      <div className="relative z-10">
        {/* Header */}
        <Header />

        {/* Main Content - Layout sequencial para vendas */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">

          {/* Section 1: PLANO BASE */}
          <section className="mb-12">
            <div className="flex items-center gap-4 mb-6">
              <span className="section-label">01 — Seu Plano Base</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            <BasePlanCard plan={basePlan} />
          </section>

          {/* Section 2: PERSONALIZE */}
          <section className="mb-12">
            <div className="flex items-center gap-4 mb-6">
              <span className="section-label">02 — Personalize</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            <ServicesTable
              services={additionalServices}
              selections={selections}
              onSelectionChange={handleSelectionChange}
            />
          </section>

          {/* Section 3: RESUMO (no final para estratégia de vendas) */}
          <section className="mb-12">
            <div className="flex items-center gap-4 mb-6">
              <span className="section-label">03 — Resumo</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Coluna esquerda: Resumo + Cupom */}
              <div className="space-y-6">
                <PriceSummary
                  breakdown={priceBreakdown}
                  planName={basePlan.name}
                />

                {/* Campo de Cupom */}
                <CouponField
                  onApplyCoupon={setCouponDiscount}
                  appliedDiscount={couponDiscount}
                />
              </div>

              {/* Coluna direita: Formas de Pagamento */}
              <div>
                <PaymentOptions
                  options={paymentOptions}
                  monthlyTotal={priceBreakdown.monthlyTotal}
                />
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="py-8 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-center text-xs text-gray-400">
              © {new Date().getFullYear()} Nobre Marketing. Todos os direitos reservados.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
