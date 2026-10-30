import { Customer } from '../types/quote.types';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { localRepo } from '../lib/storage';

export const customerService = {
  async findByCpfOrPhone(cpf?: string, phone?: string): Promise<Customer | null> {
    const cleanCpf = cpf ? cpf.replace(/\D/g, '') : '';
    const cleanPhone = phone ? phone.replace(/\D/g, '') : '';

    if (!cleanCpf && !cleanPhone) return null;

    if (isSupabaseConfigured) {
      try {
        let query = supabase.from('customers').select('*');
        if (cleanCpf) {
          query = query.eq('cpf', cpf);
        } else if (cleanPhone) {
          query = query.eq('phone', phone);
        }
        const { data, error } = await query.limit(1).maybeSingle();
        if (error) throw error;
        if (data) {
          return {
            id: data.id,
            shopId: data.shop_id,
            name: data.name,
            cpf: data.cpf,
            phone: data.phone,
            createdAt: data.created_at,
            updatedAt: data.updated_at,
          };
        }
      } catch (err) {
        console.warn('Supabase customer query failed, falling back to local storage:', err);
      }
    }

    // Local / Offline fallback
    const found = localRepo.findCustomerByCpfOrPhone(cpf, phone);
    return found || null;
  },

  async saveCustomer(data: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }): Promise<Customer> {
    if (isSupabaseConfigured) {
      try {
        const payload = {
          shop_id: data.shopId,
          name: data.name,
          cpf: data.cpf,
          phone: data.phone,
          updated_at: new Date().toISOString(),
        };

        if (data.id) {
          const { data: updated, error } = await supabase
            .from('customers')
            .update(payload)
            .eq('id', data.id)
            .select()
            .single();
          if (error) throw error;
          return {
            id: updated.id,
            shopId: updated.shop_id,
            name: updated.name,
            cpf: updated.cpf,
            phone: updated.phone,
            createdAt: updated.created_at,
            updatedAt: updated.updated_at,
          };
        } else {
          const { data: created, error } = await supabase
            .from('customers')
            .insert(payload)
            .select()
            .single();
          if (error) throw error;
          return {
            id: created.id,
            shopId: created.shop_id,
            name: created.name,
            cpf: created.cpf,
            phone: created.phone,
            createdAt: created.created_at,
            updatedAt: created.updated_at,
          };
        }
      } catch (err) {
        console.warn('Supabase save customer error, saving locally:', err);
      }
    }

    return localRepo.saveCustomer(data);
  }
};
