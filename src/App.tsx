import { useState, useEffect } from 'react';
import { GraduationCap } from 'lucide-react';
import { supabase } from './lib/supabase';
import { Dashboard } from './components/Dashboard';
import { LeadsList } from './components/LeadsList';
import { LeadForm, type LeadFormData } from './components/LeadForm';
import type { Lead } from './types/database';

function App() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | undefined>();

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const { data, error } = await supabase
        .from('leads')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setLeads(data || []);
    } catch (error) {
      console.error('Error fetching leads:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = () => {
    return {
      total: leads.length,
      new: leads.filter((l) => l.status === 'new').length,
      contacted: leads.filter((l) => l.status === 'contacted').length,
      qualified: leads.filter((l) => l.status === 'qualified').length,
      enrolled: leads.filter((l) => l.status === 'enrolled').length,
      lost: leads.filter((l) => l.status === 'lost').length,
    };
  };

  const handleAddLead = async (formData: LeadFormData) => {
    try {
      const { data, error } = await supabase
        .from('leads')
        .insert([formData])
        .select()
        .single();

      if (error) throw error;
      if (data) {
        setLeads([data, ...leads]);
        setShowForm(false);
      }
    } catch (error) {
      console.error('Error adding lead:', error);
      alert('Failed to add lead. Please try again.');
    }
  };

  const handleUpdateLead = async (formData: LeadFormData) => {
    if (!editingLead) return;

    try {
      const { data, error } = await supabase
        .from('leads')
        .update({ ...formData, updated_at: new Date().toISOString() })
        .eq('id', editingLead.id)
        .select()
        .single();

      if (error) throw error;
      if (data) {
        setLeads(leads.map((lead) => (lead.id === data.id ? data : lead)));
        setShowForm(false);
        setEditingLead(undefined);
      }
    } catch (error) {
      console.error('Error updating lead:', error);
      alert('Failed to update lead. Please try again.');
    }
  };

  const handleDeleteLead = async (id: string) => {
    try {
      const { error } = await supabase.from('leads').delete().eq('id', id);

      if (error) throw error;
      setLeads(leads.filter((lead) => lead.id !== id));
    } catch (error) {
      console.error('Error deleting lead:', error);
      alert('Failed to delete lead. Please try again.');
    }
  };

  const handleEdit = (lead: Lead) => {
    setEditingLead(lead);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingLead(undefined);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Student Lead Management
              </h1>
              <p className="text-sm text-gray-600">
                Track and manage your student inquiries
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Dashboard stats={calculateStats()} />
        <LeadsList
          leads={leads}
          onEdit={handleEdit}
          onDelete={handleDeleteLead}
          onAdd={() => setShowForm(true)}
        />
      </main>

      {showForm && (
        <LeadForm
          lead={editingLead}
          onSubmit={editingLead ? handleUpdateLead : handleAddLead}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
}

export default App;
