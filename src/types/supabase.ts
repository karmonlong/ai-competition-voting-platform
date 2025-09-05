export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          passwordHash: string
          firstName: string | null
          lastName: string | null
          role: 'ADMIN' | 'ORGANIZER' | 'PARTICIPANT' | 'VOTER'
          bio: string | null
          avatarUrl: string | null
          githubUrl: string | null
          emailVerified: boolean
          isActive: boolean
          createdAt: string
          updatedAt: string
        }
        Insert: {
          id?: string
          email: string
          passwordHash: string
          firstName?: string | null
          lastName?: string | null
          role?: 'ADMIN' | 'ORGANIZER' | 'PARTICIPANT' | 'VOTER'
          bio?: string | null
          avatarUrl?: string | null
          githubUrl?: string | null
          emailVerified?: boolean
          isActive?: boolean
          createdAt?: string
          updatedAt?: string
        }
        Update: {
          id?: string
          email?: string
          passwordHash?: string
          firstName?: string | null
          lastName?: string | null
          role?: 'ADMIN' | 'ORGANIZER' | 'PARTICIPANT' | 'VOTER'
          bio?: string | null
          avatarUrl?: string | null
          githubUrl?: string | null
          emailVerified?: boolean
          isActive?: boolean
          createdAt?: string
          updatedAt?: string
        }
      }
      competitions: {
        Row: {
          id: string
          title: string
          description: string
          rules: string
          startDate: string
          endDate: string
          submissionDeadline: string
          votingStartDate: string
          votingEndDate: string
          maxParticipants: number | null
          status: 'DRAFT' | 'PUBLISHED' | 'ACTIVE' | 'VOTING' | 'COMPLETED' | 'CANCELLED'
          prizeDescription: string | null
          evaluationCriteria: Json | null
          organizerId: string
          createdAt: string
          updatedAt: string
        }
        Insert: {
          id?: string
          title: string
          description: string
          rules: string
          startDate: string
          endDate: string
          submissionDeadline: string
          votingStartDate: string
          votingEndDate: string
          maxParticipants?: number | null
          status?: 'DRAFT' | 'PUBLISHED' | 'ACTIVE' | 'VOTING' | 'COMPLETED' | 'CANCELLED'
          prizeDescription?: string | null
          evaluationCriteria?: Json | null
          organizerId: string
          createdAt?: string
          updatedAt?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string
          rules?: string
          startDate?: string
          endDate?: string
          submissionDeadline?: string
          votingStartDate?: string
          votingEndDate?: string
          maxParticipants?: number | null
          status?: 'DRAFT' | 'PUBLISHED' | 'ACTIVE' | 'VOTING' | 'COMPLETED' | 'CANCELLED'
          prizeDescription?: string | null
          evaluationCriteria?: Json | null
          organizerId?: string
          createdAt?: string
          updatedAt?: string
        }
      }
      submissions: {
        Row: {
          id: string
          competitionId: string
          participantId: string
          title: string
          description: string
          codeRepositoryUrl: string | null
          demoUrl: string | null
          documentationUrl: string | null
          submissionData: Json | null
          status: 'DRAFT' | 'SUBMITTED' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED' | 'DISQUALIFIED'
          submittedAt: string
          updatedAt: string
        }
        Insert: {
          id?: string
          competitionId: string
          participantId: string
          title: string
          description: string
          codeRepositoryUrl?: string | null
          demoUrl?: string | null
          documentationUrl?: string | null
          submissionData?: Json | null
          status?: 'DRAFT' | 'SUBMITTED' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED' | 'DISQUALIFIED'
          submittedAt?: string
          updatedAt?: string
        }
        Update: {
          id?: string
          competitionId?: string
          participantId?: string
          title?: string
          description?: string
          codeRepositoryUrl?: string | null
          demoUrl?: string | null
          documentationUrl?: string | null
          submissionData?: Json | null
          status?: 'DRAFT' | 'SUBMITTED' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED' | 'DISQUALIFIED'
          submittedAt?: string
          updatedAt?: string
        }
      }
      votes: {
        Row: {
          id: string
          submissionId: string
          voterId: string
          score: number
          criteriaScores: Json | null
          feedback: string | null
          createdAt: string
          updatedAt: string
        }
        Insert: {
          id?: string
          submissionId: string
          voterId: string
          score: number
          criteriaScores?: Json | null
          feedback?: string | null
          createdAt?: string
          updatedAt?: string
        }
        Update: {
          id?: string
          submissionId?: string
          voterId?: string
          score?: number
          criteriaScores?: Json | null
          feedback?: string | null
          createdAt?: string
          updatedAt?: string
        }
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

export type Tables<PublicTableNameOrOptions extends
  | keyof (Database['public']['Tables'])
  | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions['schema']]['Tables'])
    : never = never
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions['schema']]['Tables'])
      [TableName] extends {
        Row: infer R
      }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (Database['public']['Tables'])
  ? (Database['public']['Tables'])
      [PublicTableNameOrOptions] extends {
        Row: infer R
      }
    ? R
    : never
  : never

export type TablesInsert<PublicTableNameOrOptions extends
  | keyof (Database['public']['Tables'])
  | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions['schema']]['Tables'])
    : never = never
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions['schema']]['Tables'])
      [TableName] extends {
        Insert: infer I
      }
    ? I
    : never
  : PublicTableNameOrOptions extends keyof (Database['public']['Tables'])
  ? (Database['public']['Tables'])
      [PublicTableNameOrOptions] extends {
        Insert: infer I
      }
    ? I
    : never
  : never

export type TablesUpdate<PublicTableNameOrOptions extends
  | keyof (Database['public']['Tables'])
  | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions['schema']]['Tables'])
    : never = never
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions['schema']]['Tables'])
      [TableName] extends {
        Update: infer U
      }
    ? U
    : never
  : PublicTableNameOrOptions extends keyof (Database['public']['Tables'])
  ? (Database['public']['Tables'])
      [PublicTableNameOrOptions] extends {
        Update: infer U
      }
    ? U
    : never
  : never

export type Enums<PublicEnumNameOrOptions extends
  | keyof (Database['public']['Enums'])
  | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicEnumNameOrOptions['schema']]['Enums'])
    : never = never
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicEnumNameOrOptions['schema']]['Enums'])
      [EnumName]
  : PublicEnumNameOrOptions extends keyof (Database['public']['Enums'])
  ? (Database['public']['Enums'])[PublicEnumNameOrOptions]
  : never