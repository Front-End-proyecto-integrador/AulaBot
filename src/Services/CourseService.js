import { supabase } from '../config/supabase';

export const courseService = {
  async getAll() {
    const { data, error } = await supabase.from('courses').select('*');
    if (error) throw error;
    return data;
  },

  async create(course) {
    const { data, error } = await supabase.from('courses').insert([course]).select();
    if (error) throw error;
    return data;
  },

  async delete(id) {
    const { data, error } = await supabase.from('courses').delete().eq('courseId', id);
    if (error) throw error;
    return data;
  }
};