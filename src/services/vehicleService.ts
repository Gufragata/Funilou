import { Vehicle } from '../types/quote.types';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { localRepo } from '../lib/storage';

export const vehicleService = {
  async findByPlate(plate: string): Promise<Vehicle | null> {
    const cleanPlate = plate.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!cleanPlate) return null;

    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('vehicles')
          .select('*')
          .eq('plate', plate.toUpperCase())
          .limit(1)
          .maybeSingle();
        if (error) throw error;
        if (data) {
          return {
            id: data.id,
            shopId: data.shop_id,
            customerId: data.customer_id,
            plate: data.plate,
            brand: data.brand,
            model: data.model,
            year: data.year,
            color: data.color,
            otherItems: data.other_items,
            createdAt: data.created_at,
            updatedAt: data.updated_at,
          };
        }
      } catch (err) {
        console.warn('Supabase vehicle lookup error, falling back locally:', err);
      }
    }

    const found = localRepo.findVehicleByPlate(cleanPlate);
    return found || null;
  },

  async saveVehicle(data: Omit<Vehicle, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }): Promise<Vehicle> {
    if (isSupabaseConfigured) {
      try {
        const payload = {
          shop_id: data.shopId,
          customer_id: data.customerId,
          plate: data.plate.toUpperCase(),
          brand: data.brand,
          model: data.model,
          year: data.year,
          color: data.color,
          other_items: data.otherItems || null,
          updated_at: new Date().toISOString(),
        };

        if (data.id) {
          const { data: updated, error } = await supabase
            .from('vehicles')
            .update(payload)
            .eq('id', data.id)
            .select()
            .single();
          if (error) throw error;
          return {
            id: updated.id,
            shopId: updated.shop_id,
            customerId: updated.customer_id,
            plate: updated.plate,
            brand: updated.brand,
            model: updated.model,
            year: updated.year,
            color: updated.color,
            otherItems: updated.other_items,
            createdAt: updated.created_at,
            updatedAt: updated.updated_at,
          };
        } else {
          const { data: created, error } = await supabase
            .from('vehicles')
            .insert(payload)
            .select()
            .single();
          if (error) throw error;
          return {
            id: created.id,
            shopId: created.shop_id,
            customerId: created.customer_id,
            plate: created.plate,
            brand: created.brand,
            model: created.model,
            year: created.year,
            color: created.color,
            otherItems: created.other_items,
            createdAt: created.created_at,
            updatedAt: created.updated_at,
          };
        }
      } catch (err) {
        console.warn('Supabase save vehicle error, saving locally:', err);
      }
    }

    return localRepo.saveVehicle(data);
  }
};
