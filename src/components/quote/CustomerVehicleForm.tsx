import React, { useState } from 'react';
import { User, Phone, CreditCard, Car, CheckCircle2, ArrowRight } from 'lucide-react';
import { Customer, Vehicle } from '../../types/quote.types';
import { formatCPF, formatPhoneBR, formatLicensePlate, validateCPF } from '../../lib/formatters';
import { customerService } from '../../services/customerService';
import { vehicleService } from '../../services/vehicleService';
import { STRINGS } from '../../config/strings';
import { Input } from '../common/Input';
import { Button } from '../common/Button';

interface CustomerVehicleFormProps {
  initialCustomer?: Partial<Customer>;
  initialVehicle?: Partial<Vehicle>;
  onContinue: (customer: Customer, vehicle: Vehicle) => void;
  shopId: string;
}

export const CustomerVehicleForm: React.FC<CustomerVehicleFormProps> = ({
  initialCustomer,
  initialVehicle,
  onContinue,
  shopId,
}) => {
  // Customer state
  const [customerName, setCustomerName] = useState(initialCustomer?.name || '');
  const [cpf, setCpf] = useState(initialCustomer?.cpf || '');
  const [phone, setPhone] = useState(initialCustomer?.phone || '');
  const [customerId, setCustomerId] = useState<string | undefined>(initialCustomer?.id);
  const [customerFound, setCustomerFound] = useState(false);
  const [cpfError, setCpfError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [nameError, setNameError] = useState('');

  // Vehicle state
  const [plate, setPlate] = useState(initialVehicle?.plate || '');
  const [brand, setBrand] = useState(initialVehicle?.brand || '');
  const [model, setModel] = useState(initialVehicle?.model || '');
  const [year, setYear] = useState(initialVehicle?.year || '');
  const [color, setColor] = useState(initialVehicle?.color || '');
  const [otherItems, setOtherItems] = useState(initialVehicle?.otherItems || '');
  const [vehicleId, setVehicleId] = useState<string | undefined>(initialVehicle?.id);
  const [vehicleFound, setVehicleFound] = useState(false);
  const [plateError, setPlateError] = useState('');
  const [modelError, setModelError] = useState('');

  // Check existing customer by CPF or Phone
  const handleCheckCustomer = async (searchCpf?: string, searchPhone?: string) => {
    const rawCpf = searchCpf !== undefined ? searchCpf : cpf;
    const rawPhone = searchPhone !== undefined ? searchPhone : phone;

    const cleanCpf = rawCpf.replace(/\D/g, '');
    const cleanPhone = rawPhone.replace(/\D/g, '');

    if (cleanCpf.length === 11 || cleanPhone.length >= 10) {
      const found = await customerService.findByCpfOrPhone(rawCpf, rawPhone);
      if (found) {
        setCustomerId(found.id);
        setCustomerName(found.name);
        if (!rawCpf && found.cpf) setCpf(found.cpf);
        if (!rawPhone && found.phone) setPhone(found.phone);
        setCustomerFound(true);
        setCpfError('');
        setPhoneError('');
      } else {
        setCustomerFound(false);
      }
    }
  };

  // Check existing vehicle by Plate
  const handleCheckVehicle = async (targetPlate: string) => {
    const clean = targetPlate.replace(/[^A-Z0-9]/gi, '');
    if (clean.length >= 7) {
      const found = await vehicleService.findByPlate(clean);
      if (found) {
        setVehicleId(found.id);
        setBrand(found.brand);
        setModel(found.model);
        setYear(found.year);
        setColor(found.color);
        if (found.otherItems) setOtherItems(found.otherItems);
        setVehicleFound(true);
        setPlateError('');
      } else {
        setVehicleFound(false);
      }
    }
  };

  // Handle Form Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    let hasError = false;

    if (!customerName.trim()) {
      setNameError('Informe o nome do cliente.');
      hasError = true;
    } else {
      setNameError('');
    }

    if (!cpf.trim()) {
      setCpfError('Informe o CPF do cliente.');
      hasError = true;
    } else if (!validateCPF(cpf)) {
      setCpfError('CPF inválido. Verifique os dígitos digitados.');
      hasError = true;
    } else {
      setCpfError('');
    }

    const cleanPhone = phone.replace(/\D/g, '');
    if (!phone.trim() || cleanPhone.length < 10) {
      setPhoneError('Informe o WhatsApp com DDD (mínimo 10 dígitos).');
      hasError = true;
    } else {
      setPhoneError('');
    }

    const cleanPlate = plate.replace(/[^A-Z0-9]/gi, '');
    if (!cleanPlate || cleanPlate.length < 7) {
      setPlateError('Informe a placa completa do veículo.');
      hasError = true;
    } else {
      setPlateError('');
    }

    if (!model.trim()) {
      setModelError('Informe o modelo do veículo.');
      hasError = true;
    } else {
      setModelError('');
    }

    if (hasError) return;

    // Save/Upsert customer
    const savedCustomer = await customerService.saveCustomer({
      id: customerId,
      shopId,
      name: customerName.trim(),
      cpf: formatCPF(cpf),
      phone: formatPhoneBR(phone),
    });

    // Save/Upsert vehicle
    const savedVehicle = await vehicleService.saveVehicle({
      id: vehicleId,
      shopId,
      customerId: savedCustomer.id,
      plate: formatLicensePlate(plate),
      brand: brand.trim() || 'Não informada',
      model: model.trim(),
      year: year.trim() || new Date().getFullYear().toString(),
      color: color.trim() || 'Padrão',
      otherItems: otherItems.trim() || undefined,
    });

    onContinue(savedCustomer, savedVehicle);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 animate-fadeIn">
      {/* 1. SEÇÃO CLIENTE */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold">
              <User size={20} />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white">
                {STRINGS.customer.sectionTitle}
              </h2>
              <p className="text-xs text-slate-400">Identificação para envio do orçamento</p>
            </div>
          </div>

          {customerFound && (
            <span className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 rounded-lg animate-fadeIn">
              <CheckCircle2 size={14} /> Cadastro existente
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* CPF */}
          <Input
            label={STRINGS.customer.cpfLabel}
            placeholder={STRINGS.customer.cpfPlaceholder}
            value={cpf}
            inputMode="numeric"
            maxLength={14}
            required
            leftIcon={<CreditCard size={18} />}
            error={cpfError}
            onChange={(e) => {
              const formatted = formatCPF(e.target.value);
              setCpf(formatted);
              if (formatted.replace(/\D/g, '').length === 11) {
                handleCheckCustomer(formatted, undefined);
              }
            }}
            onBlur={() => handleCheckCustomer(cpf, undefined)}
            helperText="Digite para auto-preenchimento caso o cliente já exista"
          />

          {/* Telefone WhatsApp */}
          <Input
            label={STRINGS.customer.phoneLabel}
            placeholder={STRINGS.customer.phonePlaceholder}
            value={phone}
            inputMode="tel"
            maxLength={15}
            required
            leftIcon={<Phone size={18} />}
            error={phoneError}
            onChange={(e) => {
              const formatted = formatPhoneBR(e.target.value);
              setPhone(formatted);
              if (formatted.replace(/\D/g, '').length >= 10) {
                handleCheckCustomer(undefined, formatted);
              }
            }}
            onBlur={() => handleCheckCustomer(undefined, phone)}
            helperText="Número onde o orçamento será entregue no WhatsApp"
          />

          {/* Nome Completo */}
          <div className="sm:col-span-2">
            <Input
              label={STRINGS.customer.nameLabel}
              placeholder={STRINGS.customer.namePlaceholder}
              value={customerName}
              required
              error={nameError}
              onChange={(e) => setCustomerName(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* 2. SEÇÃO VEÍCULO */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <Car size={20} />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white">
                {STRINGS.vehicle.sectionTitle}
              </h2>
              <p className="text-xs text-slate-400">Dados do veículo vistoriado</p>
            </div>
          </div>

          {vehicleFound && (
            <span className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 rounded-lg animate-fadeIn">
              <CheckCircle2 size={14} /> Veículo encontrado
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Placa */}
          <Input
            label={STRINGS.vehicle.plateLabel}
            placeholder={STRINGS.vehicle.platePlaceholder}
            value={plate}
            maxLength={8}
            required
            className="uppercase font-mono tracking-wider text-lg"
            error={plateError}
            onChange={(e) => {
              const formatted = formatLicensePlate(e.target.value);
              setPlate(formatted);
              if (formatted.replace(/[^A-Z0-9]/gi, '').length >= 7) {
                handleCheckVehicle(formatted);
              }
            }}
            onBlur={() => handleCheckVehicle(plate)}
            helperText="Padrão Mercosul ou antigo"
          />

          {/* Marca */}
          <Input
            label={STRINGS.vehicle.brandLabel}
            placeholder={STRINGS.vehicle.brandPlaceholder}
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
          />

          {/* Modelo */}
          <Input
            label={STRINGS.vehicle.modelLabel}
            placeholder={STRINGS.vehicle.modelPlaceholder}
            value={model}
            required
            error={modelError}
            onChange={(e) => setModel(e.target.value)}
          />

          {/* Ano */}
          <Input
            label={STRINGS.vehicle.yearLabel}
            placeholder={STRINGS.vehicle.yearPlaceholder}
            value={year}
            onChange={(e) => setYear(e.target.value)}
          />

          {/* Cor */}
          <Input
            label={STRINGS.vehicle.colorLabel}
            placeholder={STRINGS.vehicle.colorPlaceholder}
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />

          {/* Outros Itens (NÃO existe campo de combustível) */}
          <div className="sm:col-span-3">
            <label className="text-sm font-semibold text-slate-300 block mb-1.5">
              {STRINGS.vehicle.otherItemsLabel}
            </label>
            <textarea
              rows={2}
              className="w-full bg-slate-900 border border-slate-700/80 hover:border-slate-600 focus:border-sky-500 focus:ring-2 focus:ring-sky-500 rounded-xl p-3 text-sm text-slate-100 placeholder:text-slate-500 transition-colors"
              placeholder={STRINGS.vehicle.otherItemsPlaceholder}
              value={otherItems}
              onChange={(e) => setOtherItems(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Botão de Avançar para a Vistoria 360 */}
      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          size="xl"
          fullWidth
          icon={<ArrowRight size={22} />}
          className="shadow-sky-600/30"
        >
          Avançar para Vistoria 360 do Carro
        </Button>
      </div>
    </form>
  );
};
