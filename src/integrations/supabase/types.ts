export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      app_sessions: {
        Row: {
          created_at: string
          expires_at: string
          role: string
          token: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string
          role: string
          token: string
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          role?: string
          token?: string
          user_id?: string
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          created_at: string
          id: string
          key: string
          updated_at: string
          value: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          key: string
          updated_at?: string
          value?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          key?: string
          updated_at?: string
          value?: string | null
        }
        Relationships: []
      }
      app_users: {
        Row: {
          created_at: string
          display_name: string
          id: string
          password: string
          photo: string | null
          poste: string | null
          role: string
          telephone: string | null
          updated_at: string
          username: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name: string
          id?: string
          password: string
          photo?: string | null
          poste?: string | null
          role: string
          telephone?: string | null
          updated_at?: string
          username: string
        }
        Update: {
          created_at?: string
          display_name?: string
          id?: string
          password?: string
          photo?: string | null
          poste?: string | null
          role?: string
          telephone?: string | null
          updated_at?: string
          username?: string
        }
        Relationships: []
      }
      attendance: {
        Row: {
          date: string
          heure: string
          heures_effectuees: number
          id: string
          personnel_id: string
          present: boolean
        }
        ComputedFields: never
        Insert: {
          date: string
          heure: string
          heures_effectuees?: number
          id?: string
          personnel_id: string
          present?: boolean
        }
        Update: {
          date?: string
          heure?: string
          heures_effectuees?: number
          id?: string
          personnel_id?: string
          present?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "attendance_personnel_id_fkey"
            columns: ["personnel_id"]
            isOneToOne: false
            referencedRelation: "personnel"
            referencedColumns: ["id"]
          },
        ]
      }
      class_fees: {
        Row: {
          classe: string
          created_at: string
          devise: string
          frais_inscription: number
          frais_mensuel: number
          id: string
          mois_count: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          classe: string
          created_at?: string
          devise?: string
          frais_inscription?: number
          frais_mensuel?: number
          id?: string
          mois_count?: number
          updated_at?: string
        }
        Update: {
          classe?: string
          created_at?: string
          devise?: string
          frais_inscription?: number
          frais_mensuel?: number
          id?: string
          mois_count?: number
          updated_at?: string
        }
        Relationships: []
      }
      contracts: {
        Row: {
          created_at: string
          date_debut: string
          date_fin: string | null
          id: string
          notes: string | null
          personnel_id: string
          salaire: number
          statut: string
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date_debut: string
          date_fin?: string | null
          id?: string
          notes?: string | null
          personnel_id: string
          salaire?: number
          statut?: string
          type?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          date_debut?: string
          date_fin?: string | null
          id?: string
          notes?: string | null
          personnel_id?: string
          salaire?: number
          statut?: string
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contracts_personnel_id_fkey"
            columns: ["personnel_id"]
            isOneToOne: false
            referencedRelation: "personnel"
            referencedColumns: ["id"]
          },
        ]
      }
      expense_categories: {
        Row: {
          created_at: string
          description: string | null
          id: string
          nom: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          nom: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          nom?: string
          updated_at?: string
        }
        Relationships: []
      }
      expenses: {
        Row: {
          categorie: string
          created_at: string
          created_by: string | null
          date_depense: string
          description: string
          fournisseur: string | null
          id: string
          justificatif_url: string | null
          mode_paiement: string
          montant: number
          notes: string | null
          reference: string | null
          statut: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          categorie: string
          created_at?: string
          created_by?: string | null
          date_depense?: string
          description: string
          fournisseur?: string | null
          id?: string
          justificatif_url?: string | null
          mode_paiement?: string
          montant: number
          notes?: string | null
          reference?: string | null
          statut?: string
          updated_at?: string
        }
        Update: {
          categorie?: string
          created_at?: string
          created_by?: string | null
          date_depense?: string
          description?: string
          fournisseur?: string | null
          id?: string
          justificatif_url?: string | null
          mode_paiement?: string
          montant?: number
          notes?: string | null
          reference?: string | null
          statut?: string
          updated_at?: string
        }
        Relationships: []
      }
      grades: {
        Row: {
          annee_scolaire: string
          coefficient: number
          commentaire: string | null
          created_at: string
          id: string
          matiere: string
          note: number
          student_id: string
          trimestre: number
        }
        ComputedFields: never
        Insert: {
          annee_scolaire?: string
          coefficient?: number
          commentaire?: string | null
          created_at?: string
          id?: string
          matiere: string
          note: number
          student_id: string
          trimestre: number
        }
        Update: {
          annee_scolaire?: string
          coefficient?: number
          commentaire?: string | null
          created_at?: string
          id?: string
          matiere?: string
          note?: number
          student_id?: string
          trimestre?: number
        }
        Relationships: [
          {
            foreignKeyName: "grades_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          classe: string
          created_at: string
          date_echeance: string | null
          date_emission: string
          id: string
          mois: string | null
          montant: number
          notes: string | null
          numero: string
          statut: string
          student_id: string
          type_frais: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          classe: string
          created_at?: string
          date_echeance?: string | null
          date_emission?: string
          id?: string
          mois?: string | null
          montant?: number
          notes?: string | null
          numero: string
          statut?: string
          student_id: string
          type_frais?: string
          updated_at?: string
        }
        Update: {
          classe?: string
          created_at?: string
          date_echeance?: string | null
          date_emission?: string
          id?: string
          mois?: string | null
          montant?: number
          notes?: string | null
          numero?: string
          statut?: string
          student_id?: string
          type_frais?: string
          updated_at?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          attachment_name: string | null
          attachment_type: string | null
          attachment_url: string | null
          content: string | null
          created_at: string
          id: string
          read: boolean
          receiver_id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          attachment_name?: string | null
          attachment_type?: string | null
          attachment_url?: string | null
          content?: string | null
          created_at?: string
          id?: string
          read?: boolean
          receiver_id: string
          sender_id: string
        }
        Update: {
          attachment_name?: string | null
          attachment_type?: string | null
          attachment_url?: string | null
          content?: string | null
          created_at?: string
          id?: string
          read?: boolean
          receiver_id?: string
          sender_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          message: string
          read: boolean
          target_role: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message: string
          read?: boolean
          target_role?: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          read?: boolean
          target_role?: string
        }
        Relationships: []
      }
      payments: {
        Row: {
          date: string
          id: string
          mois: string
          montant: number
          status: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          date?: string
          id?: string
          mois: string
          montant: number
          status?: string
          student_id: string
        }
        Update: {
          date?: string
          id?: string
          mois?: string
          montant?: number
          status?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      performance_evaluations: {
        Row: {
          commentaire: string | null
          created_at: string
          discipline: number
          id: string
          note_globale: number
          objectifs: string | null
          participation: number
          pedagogie: number
          periode: string
          personnel_id: string
          ponctualite: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          commentaire?: string | null
          created_at?: string
          discipline?: number
          id?: string
          note_globale?: number
          objectifs?: string | null
          participation?: number
          pedagogie?: number
          periode: string
          personnel_id: string
          ponctualite?: number
          updated_at?: string
        }
        Update: {
          commentaire?: string | null
          created_at?: string
          discipline?: number
          id?: string
          note_globale?: number
          objectifs?: string | null
          participation?: number
          pedagogie?: number
          periode?: string
          personnel_id?: string
          ponctualite?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "performance_evaluations_personnel_id_fkey"
            columns: ["personnel_id"]
            isOneToOne: false
            referencedRelation: "personnel"
            referencedColumns: ["id"]
          },
        ]
      }
      personnel: {
        Row: {
          adresse: string | null
          created_at: string
          date_embauche: string | null
          diplomes: string | null
          email: string | null
          id: string
          matiere: string | null
          niveau: string | null
          nom: string
          photo: string | null
          prenom: string
          salaire: number
          telephone: string | null
          type: string
        }
        ComputedFields: never
        Insert: {
          adresse?: string | null
          created_at?: string
          date_embauche?: string | null
          diplomes?: string | null
          email?: string | null
          id?: string
          matiere?: string | null
          niveau?: string | null
          nom: string
          photo?: string | null
          prenom: string
          salaire?: number
          telephone?: string | null
          type: string
        }
        Update: {
          adresse?: string | null
          created_at?: string
          date_embauche?: string | null
          diplomes?: string | null
          email?: string | null
          id?: string
          matiere?: string | null
          niveau?: string | null
          nom?: string
          photo?: string | null
          prenom?: string
          salaire?: number
          telephone?: string | null
          type?: string
        }
        Relationships: []
      }
      staff_documents: {
        Row: {
          created_at: string
          id: string
          nom: string
          personnel_id: string
          type: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          nom: string
          personnel_id: string
          type?: string
          url: string
        }
        Update: {
          created_at?: string
          id?: string
          nom?: string
          personnel_id?: string
          type?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "staff_documents_personnel_id_fkey"
            columns: ["personnel_id"]
            isOneToOne: false
            referencedRelation: "personnel"
            referencedColumns: ["id"]
          },
        ]
      }
      students: {
        Row: {
          classe: string
          contact_parent: string | null
          created_at: string
          date_inscription: string
          frais_scolaire: number
          id: string
          montant_inscription: number | null
          nom: string
          parent_user_id: string | null
          prenom: string
          status: string
        }
        ComputedFields: never
        Insert: {
          classe: string
          contact_parent?: string | null
          created_at?: string
          date_inscription?: string
          frais_scolaire?: number
          id?: string
          montant_inscription?: number | null
          nom: string
          parent_user_id?: string | null
          prenom: string
          status?: string
        }
        Update: {
          classe?: string
          contact_parent?: string | null
          created_at?: string
          date_inscription?: string
          frais_scolaire?: number
          id?: string
          montant_inscription?: number | null
          nom?: string
          parent_user_id?: string | null
          prenom?: string
          status?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
