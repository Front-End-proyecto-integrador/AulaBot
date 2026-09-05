import { supabase } from '../config/supabase';

export const studentService = {
  async getAll() {
    const { data, error } = await supabase.from('students').select('*');
    if (error) throw error;
    return data;
  },

  async create(student) {
    const { data, error } = await supabase.from('students').insert([student]).select();
    if (error) throw error;
    return data;
  },

  async delete(id) {
    const { data, error } = await supabase.from('students').delete().eq('studentId', id);
    if (error) throw error;
    return data;
  }
};
