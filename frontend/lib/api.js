import { getSupabase } from './supabase';

const fields = 'id,title,description,status,created_at';

function result({ data, error }) {
  if (error) throw new Error(error.message);
  return data;
}

export const api = {
  async listNotes() {
    return result(await getSupabase().from('notes').select(fields).order('created_at', { ascending: false }));
  },
  async createNote(note, userId) {
    return result(await getSupabase().from('notes').insert({ ...note, user_id: userId }).select(fields).single());
  },
  async updateNote(id, note) {
    return result(await getSupabase().from('notes').update(note).eq('id', id).select(fields).single());
  },
  async deleteNote(id) {
    return result(await getSupabase().from('notes').delete().eq('id', id).select('id').single());
  },
};