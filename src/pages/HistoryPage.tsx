import React, { useState } from 'react';
import { Search, User, Car, Plus } from 'lucide-react';
import { localRepo } from '../lib/storage';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';

interface HistoryPageProps {
  onNewInspection: () => void;
}

export const HistoryPage: React.FC<HistoryPageProps> = ({ onNewInspection }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const customers = localRepo.getCustomers();
  const vehicles = localRepo.getVehicles();

  const filteredCustomers = customers.filter(c => 
    !searchTerm || 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.cpf.includes(searchTerm) ||
    c.phone.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      {/* Top action & Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex-1 max-w-md">
          <Input
            placeholder="Buscar por cliente, CPF, telefone ou placa..."
            value={searchTerm}
            leftIcon={<Search size={18} />}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <Button
          variant="primary"
          icon={<Plus size={20} />}
          onClick={onNewInspection}
        >
          Novo Orçamento
        </Button>
      </div>

      {/* Cadastros Ativos (Clientes & Veículos) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Lista de Clientes */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-lg space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <User size={18} className="text-sky-400" />
              Clientes Cadastrados ({filteredCustomers.length})
            </h2>
          </div>

          <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
            {filteredCustomers.length === 0 ? (
              <p className="text-sm text-slate-500 py-4 text-center">Nenhum cliente encontrado.</p>
            ) : (
              filteredCustomers.map(customer => {
                const customerVehicles = vehicles.filter(v => v.customerId === customer.id);
                return (
                  <div
                    key={customer.id}
                    className="p-3.5 bg-slate-950/80 hover:bg-slate-850 border border-slate-800 rounded-xl transition-all"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-bold text-white">{customer.name}</h4>
                        <div className="flex flex-wrap gap-x-3 text-xs text-slate-400 mt-1">
                          <span>CPF: <span className="font-mono text-slate-300">{customer.cpf}</span></span>
                          <span>WhatsApp: <span className="font-mono text-emerald-400">{customer.phone}</span></span>
                        </div>
                      </div>
                    </div>

                    {customerVehicles.length > 0 && (
                      <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                        {customerVehicles.map(veh => (
                          <span
                            key={veh.id}
                            className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-800 text-sky-300 border border-slate-700"
                          >
                            <Car size={11} /> {veh.plate} ({veh.model})
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Lista de Veículos */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-lg space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Car size={18} className="text-amber-400" />
              Veículos Cadastrados ({vehicles.length})
            </h2>
          </div>

          <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
            {vehicles.length === 0 ? (
              <p className="text-sm text-slate-500 py-4 text-center">Nenhum veículo registrado ainda.</p>
            ) : (
              vehicles.map(vehicle => {
                const owner = customers.find(c => c.id === vehicle.customerId);
                return (
                  <div
                    key={vehicle.id}
                    className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-xl space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-sm text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                        {vehicle.plate}
                      </span>
                      <span className="text-xs text-slate-400">{vehicle.year}</span>
                    </div>
                    <p className="text-sm font-semibold text-white">
                      {vehicle.brand} {vehicle.model}
                    </p>
                    <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                      <span>Cor: {vehicle.color}</span>
                      {owner && <span className="text-slate-300 truncate max-w-[150px]">{owner.name}</span>}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
