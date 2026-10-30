import React, { useState } from 'react';
import { Customer, Vehicle } from '../types/quote.types';
import { PartKey } from '../types/vehicle.types';
import { CustomerVehicleForm } from '../components/quote/CustomerVehicleForm';
import { CarViewer } from '../components/car/CarViewer';
import { PartDamagePanel } from '../components/car/PartDamagePanel';
import { StructuralPartsList } from '../components/car/StructuralPartsList';
import { MarkedPartsSummary } from '../components/car/MarkedPartsSummary';
import { PartMarking } from '../components/car/partsConfig';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '../components/common/Button';

interface NewInspectionPageProps {
  shopId: string;
  onNavigateToHistory: () => void;
}

export const NewInspectionPage: React.FC<NewInspectionPageProps> = ({ shopId, onNavigateToHistory }) => {
  const [currentStep, setCurrentStep] = useState<'customer_vehicle' | 'car_inspection' | 'summary'>('customer_vehicle');
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  
  // Markings state: map of partKey -> PartMarking
  const [markings, setMarkings] = useState<Record<string, PartMarking>>({});
  const [activePartForModal, setActivePartForModal] = useState<PartKey | null>(null);

  const handleCustomerVehicleComplete = (savedCustomer: Customer, savedVehicle: Vehicle) => {
    setCustomer(savedCustomer);
    setVehicle(savedVehicle);
    setCurrentStep('car_inspection');
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  };

  const handleSelectPart = (partKey: PartKey) => {
    setActivePartForModal(partKey);
  };

  const handleSaveMarking = (marking: PartMarking) => {
    setMarkings(prev => ({
      ...prev,
      [marking.partKey]: marking,
    }));
  };

  const handleRemoveMarking = (partKey: PartKey) => {
    setMarkings(prev => {
      const copy = { ...prev };
      delete copy[partKey];
      return copy;
    });
  };

  const totalMarkedCount = Object.keys(markings).length;

  return (
    <div className="space-y-6">
      {/* Step Indicator Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3 sm:p-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          {currentStep !== 'customer_vehicle' && (
            <button
              onClick={() => setCurrentStep('customer_vehicle')}
              className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
              title="Voltar aos dados do cliente"
            >
              <ArrowLeft size={18} />
            </button>
          )}
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-white">
              {currentStep === 'customer_vehicle' && '1. Cliente e Veículo'}
              {currentStep === 'car_inspection' && '2. Vistoria do Carro 360°'}
              {currentStep === 'summary' && '3. Resumo e Envio'}
            </h1>
            <p className="text-xs text-slate-400">
              {customer && vehicle ? `${customer.name} • ${vehicle.plate} (${vehicle.model})` : 'Novo orçamento de vistoria'}
            </p>
          </div>
        </div>

        {/* Mini Step Pills */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className={`w-3 h-3 rounded-full ${currentStep === 'customer_vehicle' ? 'bg-sky-500 ring-4 ring-sky-500/20' : 'bg-emerald-500'}`} />
          <span className={`w-3 h-3 rounded-full ${currentStep === 'car_inspection' ? 'bg-sky-500 ring-4 ring-sky-500/20' : currentStep === 'summary' ? 'bg-emerald-500' : 'bg-slate-700'}`} />
          <span className={`w-3 h-3 rounded-full ${currentStep === 'summary' ? 'bg-sky-500 ring-4 ring-sky-500/20' : 'bg-slate-700'}`} />
        </div>
      </div>

      {/* Step 1: Customer & Vehicle */}
      {currentStep === 'customer_vehicle' && (
        <CustomerVehicleForm
          initialCustomer={customer || undefined}
          initialVehicle={vehicle || undefined}
          onContinue={handleCustomerVehicleComplete}
          shopId={shopId}
        />
      )}

      {/* Step 2: Car 360 Inspection */}
      {currentStep === 'car_inspection' && customer && vehicle && (
        <div className="space-y-6 animate-fadeIn">
          {/* Quick Vehicle info banner */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 sm:p-4 flex items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2 sm:gap-3 truncate">
              <span className="font-mono font-bold text-sky-400 bg-sky-500/10 px-2.5 py-1 rounded-lg border border-sky-500/20">
                {vehicle.plate}
              </span>
              <span className="text-white font-semibold truncate">
                {vehicle.brand} {vehicle.model} ({vehicle.year}) - {vehicle.color}
              </span>
            </div>
            <button
              onClick={() => setCurrentStep('customer_vehicle')}
              className="text-xs text-slate-400 hover:text-white underline underline-offset-4 flex-shrink-0"
            >
              Alterar dados
            </button>
          </div>

          {/* 360 CAR VIEWER (Centerpiece) */}
          <CarViewer
            selectedPart={activePartForModal}
            markings={markings}
            onSelectPart={handleSelectPart}
          />

          {/* Structural parts list */}
          <StructuralPartsList
            markings={markings}
            onSelectPart={handleSelectPart}
          />

          {/* Marked parts summary */}
          <MarkedPartsSummary
            markings={markings}
            onEditPart={handleSelectPart}
            onRemovePart={handleRemoveMarking}
          />

          {/* Modal / Bottom Sheet for touching a part */}
          {activePartForModal && (
            <PartDamagePanel
              partKey={activePartForModal}
              currentMarking={markings[activePartForModal]}
              onSave={handleSaveMarking}
              onRemove={handleRemoveMarking}
              onClose={() => setActivePartForModal(null)}
            />
          )}

          {/* Footer action to advance to Quote Summary */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <Button
              type="button"
              variant="secondary"
              size="xl"
              onClick={() => setCurrentStep('customer_vehicle')}
              className="sm:w-1/3"
            >
              Voltar aos Dados
            </Button>
            <Button
              type="button"
              variant="primary"
              size="xl"
              fullWidth
              icon={<ArrowRight size={22} />}
              onClick={() => {
                alert(`Vistoria realizada com sucesso! Foram marcadas ${totalMarkedCount} peças avariadas.`);
                onNavigateToHistory();
              }}
              className="shadow-sky-600/30 sm:flex-1"
            >
              Finalizar Vistoria ({totalMarkedCount} {totalMarkedCount === 1 ? 'peça marcada' : 'peças marcadas'})
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
