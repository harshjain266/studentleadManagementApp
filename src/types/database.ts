export interface Database {
  public: {
    Tables: {
      leads: {
        Row: {
          id: string;
          first_name: string;
          last_name: string;
          email: string;
          phone: string | null;
          status: 'new' | 'contacted' | 'qualified' | 'enrolled' | 'lost';
          source: string | null;
          program_interest: string | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          first_name: string;
          last_name: string;
          email: string;
          phone?: string | null;
          status?: 'new' | 'contacted' | 'qualified' | 'enrolled' | 'lost';
          source?: string | null;
          program_interest?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          first_name?: string;
          last_name?: string;
          email?: string;
          phone?: string | null;
          status?: 'new' | 'contacted' | 'qualified' | 'enrolled' | 'lost';
          source?: string | null;
          program_interest?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      activities: {
        Row: {
          id: string;
          lead_id: string;
          activity_type: 'email' | 'call' | 'meeting' | 'note';
          description: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          lead_id: string;
          activity_type: 'email' | 'call' | 'meeting' | 'note';
          description: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          lead_id?: string;
          activity_type?: 'email' | 'call' | 'meeting' | 'note';
          description?: string;
          created_at?: string;
        };
      };
    };
  };
}

export type Lead = Database['public']['Tables']['leads']['Row'];
export type Activity = Database['public']['Tables']['activities']['Row'];
