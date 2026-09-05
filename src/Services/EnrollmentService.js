import { supabase } from '../config/supabase';

export const EnrollmentService = {
  async getAll() {
    const { data, error } = await supabase.from('matriculas').select('*');
    if (error) throw error;
    return data;
  },

  async create(enrollment) {
    const { data, error } = await supabase.from('matriculas').insert([enrollment]).select();
    if (error) throw error;
    return data;
  },

  async delete(id) {
    const { data, error } = await supabase.from('matriculas').delete().eq('id', id);
    if (error) throw error;
    return data;
  }
};