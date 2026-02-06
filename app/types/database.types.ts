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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      AUDIT_LOG: {
        Row: {
          created_at: string
          edited_by: number | null
          game_edited: number | null
          id: number
          new_value: string | null
          old_value: string | null
        }
        Insert: {
          created_at: string
          edited_by?: number | null
          game_edited?: number | null
          id?: number
          new_value?: string | null
          old_value?: string | null
        }
        Update: {
          created_at?: string
          edited_by?: number | null
          game_edited?: number | null
          id?: number
          new_value?: string | null
          old_value?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "AUDIT_LOG_edited_by_fkey"
            columns: ["edited_by"]
            isOneToOne: false
            referencedRelation: "USER"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "AUDIT_LOG_game_edited_fkey"
            columns: ["game_edited"]
            isOneToOne: false
            referencedRelation: "GAME"
            referencedColumns: ["id"]
          },
        ]
      }
      GAME: {
        Row: {
          id: number
          name: string
          sport: string | null
          start_date: string | null
          status: string | null
          winning_sets_needed: number | null
        }
        Insert: {
          id?: number
          name: string
          sport?: string | null
          start_date?: string | null
          status?: string | null
          winning_sets_needed?: number | null
        }
        Update: {
          id?: number
          name?: string
          sport?: string | null
          start_date?: string | null
          status?: string | null
          winning_sets_needed?: number | null
        }
        Relationships: []
      }
      GAME_SET: {
        Row: {
          game_id: number | null
          id: number
          is_completed: boolean | null
          set_number: number
        }
        Insert: {
          game_id?: number | null
          id?: number
          is_completed?: boolean | null
          set_number: number
        }
        Update: {
          game_id?: number | null
          id?: number
          is_completed?: boolean | null
          set_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "GAME_SET_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "GAME"
            referencedColumns: ["id"]
          },
        ]
      }
      SET_SCORE: {
        Row: {
          college_name: string | null
          id: number
          score: number
          set_id: number | null
        }
        Insert: {
          college_name?: string | null
          id?: number
          score: number
          set_id?: number | null
        }
        Update: {
          college_name?: string | null
          id?: number
          score?: number
          set_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "SET_SCORE_set_id_fkey"
            columns: ["set_id"]
            isOneToOne: false
            referencedRelation: "GAME_SET"
            referencedColumns: ["id"]
          },
        ]
      }
      USER: {
        Row: {
          email: string | null
          id: number
          is_verified: boolean | null
          user_id: string | null
        }
        Insert: {
          email?: string | null
          id?: number
          is_verified?: boolean | null
          user_id?: string | null
        }
        Update: {
          email?: string | null
          id?: number
          is_verified?: boolean | null
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      add_set: {
        Args: {
          new_set_number: number
          participants: string[]
          scores: number[]
          within_game_id: number
        }
        Returns: {
          game_id: number | null
          id: number
          is_completed: boolean | null
          set_number: number
        }[]
        SetofOptions: {
          from: "*"
          to: "GAME_SET"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      delete_set: {
        Args: { selected_set_id: number }
        Returns: {
          game_id: number | null
          id: number
          is_completed: boolean | null
          set_number: number
        }[]
        SetofOptions: {
          from: "*"
          to: "GAME_SET"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      edit_game_status: {
        Args: { game_id: number; new_status: string }
        Returns: {
          id: number
          name: string
          sport: string | null
          start_date: string | null
          status: string | null
          winning_sets_needed: number | null
        }[]
        SetofOptions: {
          from: "*"
          to: "GAME"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      fn_add_game: {
        Args: {
          p_name: string
          p_sport: string
          p_start_date?: string
          p_winning_sets_needed: number
        }
        Returns: {
          id: number
          name: string
          sport: string | null
          start_date: string | null
          status: string | null
          winning_sets_needed: number | null
        }
        SetofOptions: {
          from: "*"
          to: "GAME"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      fn_decrement_score: {
        Args: {
          p_college_name: string
          p_decrement_by: number
          p_set_id: number
        }
        Returns: number
      }
      fn_delete_game: { Args: { p_game_id: number }; Returns: number }
      fn_edit_game: {
        Args: {
          p_game_id: number
          p_name?: string
          p_sport?: string
          p_start_date?: string
          p_status?: string
        }
        Returns: {
          id: number
          name: string
          sport: string | null
          start_date: string | null
          status: string | null
          winning_sets_needed: number | null
        }
        SetofOptions: {
          from: "*"
          to: "GAME"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      fn_finish_set: {
        Args: { p_set_id: number }
        Returns: {
          game_id: number | null
          id: number
          is_completed: boolean | null
          set_number: number
        }
        SetofOptions: {
          from: "*"
          to: "GAME_SET"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      fn_increment_score: {
        Args: {
          p_college_name: string
          p_increment_by: number
          p_set_id: number
        }
        Returns: number
      }
      get_games_by_date: {
        Args: { selected_date: number }
        Returns: {
          id: number
          name: string
          sport: string | null
          start_date: string | null
          status: string | null
          winning_sets_needed: number | null
        }[]
        SetofOptions: {
          from: "*"
          to: "GAME"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_games_by_sport: {
        Args: { day: number; hour: number; selected_sport: string }
        Returns: {
          id: number
          name: string
          sets: Json
          start_date: string
          status: string
          winning_sets_needed: number
        }[]
      }
      get_set_participants: {
        Args: { selected_set_id: number }
        Returns: string[]
      }
      get_set_scores: { Args: { selected_set_id: number }; Returns: number[] }
      get_sets: {
        Args: { selected_game_id: number }
        Returns: {
          id: number
          is_completed: boolean
          set_number: number
          set_participants: string[]
          set_scores: number[]
        }[]
      }
      set_score: {
        Args: { new_score: number; scorer: string; selected_set_id: number }
        Returns: {
          college_name: string | null
          id: number
          score: number
          set_id: number | null
        }[]
        SetofOptions: {
          from: "*"
          to: "SET_SCORE"
          isOneToOne: false
          isSetofReturn: true
        }
      }
    }
    Enums: {
      game_statuses: "soon" | "ongoing" | "finished" | "cancelled"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      game_statuses: ["soon", "ongoing", "finished", "cancelled"],
    },
  },
} as const
