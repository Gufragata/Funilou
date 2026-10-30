import { Customer, Vehicle, Quote } from '../types/quote.types';

const STORAGE_KEYS = {
  CURRENT_USER: 'funilou_current_user',
  CUSTOMERS: 'funilou_customers',
  VEHICLES: 'funilou_vehicles',
  QUOTES: 'funilou_quotes',
  CURRENT_DRAFT: 'funilou_current_draft',
  SHOP_CONFIG: 'funilou_shop_config',
};

export interface ShopConfig {
  id: string;
  name: string;
  phone: string;
  email: string;
  cnpj?: string;
  address?: string;
  logoUrl?: string;
}

export const DEFAULT_SHOP: ShopConfig = {
  id: 'shop-demo-1',
  name: 'Oficina Funilaria & Pintura Premium',
  phone: '(11) 99876-5432',
  email: 'contato@oficinapremium.com.br',
  cnpj: '12.345.678/0001-90',
  address: 'Av. das Oficinas, 1200 - São Paulo, SP',
};

// Seed initial test data
const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust-1',
    shopId: 'shop-demo-1',
    name: 'Roberto de Almeida',
    cpf: '123.456.789-09',
    phone: '(11) 98765-4321',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'cust-2',
    shopId: 'shop-demo-1',
    name: 'Mariana Silveira Santos',
    cpf: '987.654.321-99',
    phone: '(11) 91234-5678',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

const INITIAL_VEHICLES: Vehicle[] = [
  {
    id: 'veh-1',
    shopId: 'shop-demo-1',
    customerId: 'cust-1',
    plate: 'BRA2E19',
    brand: 'Volkswagen',
    model: 'Nivus Highline 1.0 TSI',
    year: '2023/2023',
    color: 'Cinza Moonstone',
    otherItems: 'Chave reserva no porta-luvas, estepe sem uso.',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'veh-2',
    shopId: 'shop-demo-1',
    customerId: 'cust-2',
    plate: 'KMT-8940',
    brand: 'Chevrolet',
    model: 'Onix Plus Premier',
    year: '2022/2022',
    color: 'Preto Ouro Negro',
    otherItems: 'Cadeira infantil no banco traseiro, cabo USB.',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

class LocalRepository {
  private getItem<T>(key: string, defaultValue: T): T {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : defaultValue;
    } catch {
      return defaultValue;
    }
  }

  private setItem<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.warn('LocalStorage save failed:', err);
    }
  }

  // Shop config
  getShopConfig(): ShopConfig {
    return this.getItem<ShopConfig>(STORAGE_KEYS.SHOP_CONFIG, DEFAULT_SHOP);
  }

  saveShopConfig(config: ShopConfig): void {
    this.setItem(STORAGE_KEYS.SHOP_CONFIG, config);
  }

  // Customers
  getCustomers(): Customer[] {
    const list = this.getItem<Customer[]>(STORAGE_KEYS.CUSTOMERS, []);
    if (list.length === 0) {
      this.setItem(STORAGE_KEYS.CUSTOMERS, INITIAL_CUSTOMERS);
      return INITIAL_CUSTOMERS;
    }
    return list;
  }

  findCustomerByCpfOrPhone(cpf?: string, phone?: string): Customer | undefined {
    const customers = this.getCustomers();
    const cleanCpf = cpf ? cpf.replace(/\D/g, '') : '';
    const cleanPhone = phone ? phone.replace(/\D/g, '') : '';

    return customers.find(c => {
      const cCpf = c.cpf.replace(/\D/g, '');
      const cPhone = c.phone.replace(/\D/g, '');
      if (cleanCpf && cCpf === cleanCpf) return true;
      if (cleanPhone && cPhone === cleanPhone) return true;
      return false;
    });
  }

  saveCustomer(customerData: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }): Customer {
    const customers = this.getCustomers();
    const existingIndex = customerData.id 
      ? customers.findIndex(c => c.id === customerData.id)
      : customers.findIndex(c => c.cpf.replace(/\D/g, '') === customerData.cpf.replace(/\D/g, ''));

    const now = new Date().toISOString();

    if (existingIndex >= 0) {
      const updated: Customer = {
        ...customers[existingIndex],
        ...customerData,
        updatedAt: now,
      };
      customers[existingIndex] = updated;
      this.setItem(STORAGE_KEYS.CUSTOMERS, customers);
      return updated;
    } else {
      const newCustomer: Customer = {
        ...customerData,
        id: `cust-${Date.now()}`,
        createdAt: now,
        updatedAt: now,
      };
      customers.push(newCustomer);
      this.setItem(STORAGE_KEYS.CUSTOMERS, customers);
      return newCustomer;
    }
  }

  // Vehicles
  getVehicles(): Vehicle[] {
    const list = this.getItem<Vehicle[]>(STORAGE_KEYS.VEHICLES, []);
    if (list.length === 0) {
      this.setItem(STORAGE_KEYS.VEHICLES, INITIAL_VEHICLES);
      return INITIAL_VEHICLES;
    }
    return list;
  }

  findVehicleByPlate(plate: string): Vehicle | undefined {
    const cleanPlate = plate.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!cleanPlate) return undefined;
    const vehicles = this.getVehicles();
    return vehicles.find(v => v.plate.toUpperCase().replace(/[^A-Z0-9]/g, '') === cleanPlate);
  }

  saveVehicle(vehicleData: Omit<Vehicle, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }): Vehicle {
    const vehicles = this.getVehicles();
    const cleanPlate = vehicleData.plate.toUpperCase().replace(/[^A-Z0-9]/g, '');
    const existingIndex = vehicleData.id
      ? vehicles.findIndex(v => v.id === vehicleData.id)
      : vehicles.findIndex(v => v.plate.toUpperCase().replace(/[^A-Z0-9]/g, '') === cleanPlate);

    const now = new Date().toISOString();

    if (existingIndex >= 0) {
      const updated: Vehicle = {
        ...vehicles[existingIndex],
        ...vehicleData,
        updatedAt: now,
      };
      vehicles[existingIndex] = updated;
      this.setItem(STORAGE_KEYS.VEHICLES, vehicles);
      return updated;
    } else {
      const newVehicle: Vehicle = {
        ...vehicleData,
        id: `veh-${Date.now()}`,
        createdAt: now,
        updatedAt: now,
      };
      vehicles.push(newVehicle);
      this.setItem(STORAGE_KEYS.VEHICLES, vehicles);
      return newVehicle;
    }
  }

  // Quotes
  getQuotes(): Quote[] {
    return this.getItem<Quote[]>(STORAGE_KEYS.QUOTES, []);
  }

  saveQuote(quote: Quote): Quote {
    const quotes = this.getQuotes();
    const existingIndex = quotes.findIndex(q => q.id === quote.id);
    if (existingIndex >= 0) {
      quotes[existingIndex] = { ...quote, updatedAt: new Date().toISOString() };
    } else {
      quotes.unshift(quote);
    }
    this.setItem(STORAGE_KEYS.QUOTES, quotes);
    return quote;
  }

  // Active Draft
  getCurrentDraft(): Partial<Quote> | null {
    return this.getItem<Partial<Quote> | null>(STORAGE_KEYS.CURRENT_DRAFT, null);
  }

  saveCurrentDraft(draft: Partial<Quote> | null): void {
    this.setItem(STORAGE_KEYS.CURRENT_DRAFT, draft);
  }

  clearCurrentDraft(): void {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_DRAFT);
  }
}

export const localRepo = new LocalRepository();
