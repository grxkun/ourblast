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
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      achievements: {
        Row: {
          description: string
          icon: string
          key: string
          reward_points: number
          sort_order: number
          title: string
        }
        ComputedFields: never
        Insert: {
          description: string
          icon?: string
          key: string
          reward_points?: number
          sort_order?: number
          title: string
        }
        Update: {
          description?: string
          icon?: string
          key?: string
          reward_points?: number
          sort_order?: number
          title?: string
        }
        Relationships: []
      }
      app_user_connections: {
        Row: {
          connection_key_ciphertext: string
          connector_id: string
          created_at: string
          id: string
          reconnect_required: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          connection_key_ciphertext: string
          connector_id: string
          created_at?: string
          id?: string
          reconnect_required?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          connection_key_ciphertext?: string
          connector_id?: string
          created_at?: string
          id?: string
          reconnect_required?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      bank_choices: {
        Row: {
          command_text: string
          created_at: string
          expires_at: string
          id: string
          options: NonNullable<Json>
          x_post_id: string
          x_username: string
        }
        ComputedFields: never
        Insert: {
          command_text: string
          created_at?: string
          expires_at?: string
          id?: string
          options: NonNullable<Json>
          x_post_id: string
          x_username: string
        }
        Update: {
          command_text?: string
          created_at?: string
          expires_at?: string
          id?: string
          options?: NonNullable<Json>
          x_post_id?: string
          x_username?: string
        }
        Relationships: []
      }
      bank_preferences: {
        Row: {
          created_at: string
          deposit_action: string
          sol_auto_sweep: boolean
          trade_wallet: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deposit_action?: string
          sol_auto_sweep?: boolean
          trade_wallet?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          deposit_action?: string
          sol_auto_sweep?: boolean
          trade_wallet?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      bank_swaps: {
        Row: {
          amount_in: string
          coin_in: string
          coin_out: string
          created_at: string
          error: string | null
          id: string
          quoted_out: string | null
          side: string
          source: string
          status: string
          tx_digest: string | null
          updated_at: string
          user_id: string | null
          wallet: string
          x_post_id: string
          x_username: string
        }
        ComputedFields: never
        Insert: {
          amount_in: string
          coin_in: string
          coin_out: string
          created_at?: string
          error?: string | null
          id?: string
          quoted_out?: string | null
          side: string
          source?: string
          status?: string
          tx_digest?: string | null
          updated_at?: string
          user_id?: string | null
          wallet: string
          x_post_id: string
          x_username: string
        }
        Update: {
          amount_in?: string
          coin_in?: string
          coin_out?: string
          created_at?: string
          error?: string | null
          id?: string
          quoted_out?: string | null
          side?: string
          source?: string
          status?: string
          tx_digest?: string | null
          updated_at?: string
          user_id?: string | null
          wallet?: string
          x_post_id?: string
          x_username?: string
        }
        Relationships: []
      }
      bank_transfers: {
        Row: {
          amount_atomic: number | null
          amount_display: number
          coin_type: string | null
          confirmed_reply_post_id: string | null
          created_at: string
          decimals: number | null
          error: string | null
          expires_at: string
          id: string
          instant: boolean
          recipient_address: string | null
          recipient_input: string
          recipient_kind: string
          reply_post_id: string | null
          sender_user_id: string
          sender_wallet: string
          sender_x_username: string
          status: string
          symbol: string
          tx_digest: string | null
          updated_at: string
          x_post_id: string
        }
        ComputedFields: never
        Insert: {
          amount_atomic?: number | null
          amount_display: number
          coin_type?: string | null
          confirmed_reply_post_id?: string | null
          created_at?: string
          decimals?: number | null
          error?: string | null
          expires_at?: string
          id?: string
          instant?: boolean
          recipient_address?: string | null
          recipient_input: string
          recipient_kind: string
          reply_post_id?: string | null
          sender_user_id: string
          sender_wallet: string
          sender_x_username: string
          status?: string
          symbol: string
          tx_digest?: string | null
          updated_at?: string
          x_post_id: string
        }
        Update: {
          amount_atomic?: number | null
          amount_display?: number
          coin_type?: string | null
          confirmed_reply_post_id?: string | null
          created_at?: string
          decimals?: number | null
          error?: string | null
          expires_at?: string
          id?: string
          instant?: boolean
          recipient_address?: string | null
          recipient_input?: string
          recipient_kind?: string
          reply_post_id?: string | null
          sender_user_id?: string
          sender_wallet?: string
          sender_x_username?: string
          status?: string
          symbol?: string
          tx_digest?: string | null
          updated_at?: string
          x_post_id?: string
        }
        Relationships: []
      }
      bank_wallets: {
        Row: {
          address: string
          created_at: string
          evm_address: string | null
          evm_secret_ciphertext: string | null
          evm_signing_backend: string | null
          evm_turnkey_wallet_id: string | null
          id: string
          secret_ciphertext: string | null
          signing_backend: string
          sol_address: string | null
          sol_secret_ciphertext: string | null
          sol_signing_backend: string | null
          sol_turnkey_wallet_id: string | null
          turnkey_key_id: string | null
          turnkey_public_key: string | null
          updated_at: string
          user_id: string | null
          x_username: string
        }
        ComputedFields: never
        Insert: {
          address: string
          created_at?: string
          evm_address?: string | null
          evm_secret_ciphertext?: string | null
          evm_signing_backend?: string | null
          evm_turnkey_wallet_id?: string | null
          id?: string
          secret_ciphertext?: string | null
          signing_backend?: string
          sol_address?: string | null
          sol_secret_ciphertext?: string | null
          sol_signing_backend?: string | null
          sol_turnkey_wallet_id?: string | null
          turnkey_key_id?: string | null
          turnkey_public_key?: string | null
          updated_at?: string
          user_id?: string | null
          x_username: string
        }
        Update: {
          address?: string
          created_at?: string
          evm_address?: string | null
          evm_secret_ciphertext?: string | null
          evm_signing_backend?: string | null
          evm_turnkey_wallet_id?: string | null
          id?: string
          secret_ciphertext?: string | null
          signing_backend?: string
          sol_address?: string | null
          sol_secret_ciphertext?: string | null
          sol_signing_backend?: string | null
          sol_turnkey_wallet_id?: string | null
          turnkey_key_id?: string | null
          turnkey_public_key?: string | null
          updated_at?: string
          user_id?: string | null
          x_username?: string
        }
        Relationships: []
      }
      blast_commitments: {
        Row: {
          amount_atomic: number
          amount_display: number
          builder_id: string
          city_id: string
          created_at: string
          id: string
          network: string
          purpose: string
          status: string
          token_type: string
          transaction_digest: string | null
          updated_at: string
          user_id: string
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount_atomic: number
          amount_display: number
          builder_id: string
          city_id: string
          created_at?: string
          id?: string
          network?: string
          purpose: string
          status?: string
          token_type: string
          transaction_digest?: string | null
          updated_at?: string
          user_id: string
          verified_at?: string | null
        }
        Update: {
          amount_atomic?: number
          amount_display?: number
          builder_id?: string
          city_id?: string
          created_at?: string
          id?: string
          network?: string
          purpose?: string
          status?: string
          token_type?: string
          transaction_digest?: string | null
          updated_at?: string
          user_id?: string
          verified_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "blast_commitments_builder_id_fkey"
            columns: ["builder_id"]
            isOneToOne: false
            referencedRelation: "builders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blast_commitments_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "builder_cities"
            referencedColumns: ["id"]
          },
        ]
      }
      builder_achievements: {
        Row: {
          achievement_key: string
          builder_id: string
          created_at: string
          description: string
          earned_at: string | null
          evidence: NonNullable<Json>
          id: string
          label: string
          progress: number
          target: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          achievement_key: string
          builder_id: string
          created_at?: string
          description: string
          earned_at?: string | null
          evidence?: NonNullable<Json>
          id?: string
          label: string
          progress?: number
          target?: number
          updated_at?: string
        }
        Update: {
          achievement_key?: string
          builder_id?: string
          created_at?: string
          description?: string
          earned_at?: string | null
          evidence?: NonNullable<Json>
          id?: string
          label?: string
          progress?: number
          target?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "builder_achievements_builder_id_fkey"
            columns: ["builder_id"]
            isOneToOne: false
            referencedRelation: "builders"
            referencedColumns: ["id"]
          },
        ]
      }
      builder_activity: {
        Row: {
          activity_day: string
          builder_id: string
          commits: number
          created_at: string
          id: string
          issues: number
          oss_contributions: number
          packages: number
          pull_requests: number
        }
        ComputedFields: never
        Insert: {
          activity_day: string
          builder_id: string
          commits?: number
          created_at?: string
          id?: string
          issues?: number
          oss_contributions?: number
          packages?: number
          pull_requests?: number
        }
        Update: {
          activity_day?: string
          builder_id?: string
          commits?: number
          created_at?: string
          id?: string
          issues?: number
          oss_contributions?: number
          packages?: number
          pull_requests?: number
        }
        Relationships: [
          {
            foreignKeyName: "builder_activity_builder_id_fkey"
            columns: ["builder_id"]
            isOneToOne: false
            referencedRelation: "builders"
            referencedColumns: ["id"]
          },
        ]
      }
      builder_badges: {
        Row: {
          badge_key: string
          builder_id: string
          created_at: string
          earned_at: string
          evidence: string
          id: string
          label: string
        }
        ComputedFields: never
        Insert: {
          badge_key: string
          builder_id: string
          created_at?: string
          earned_at?: string
          evidence: string
          id?: string
          label: string
        }
        Update: {
          badge_key?: string
          builder_id?: string
          created_at?: string
          earned_at?: string
          evidence?: string
          id?: string
          label?: string
        }
        Relationships: [
          {
            foreignKeyName: "builder_badges_builder_id_fkey"
            columns: ["builder_id"]
            isOneToOne: false
            referencedRelation: "builders"
            referencedColumns: ["id"]
          },
        ]
      }
      builder_cities: {
        Row: {
          blast_committed: number
          builder_id: string
          builder_power: number
          city_level: number
          city_power: number
          city_score: number
          created_at: string
          expanded_land: number
          free_land: number
          id: string
          land_slots: number
          progression_version: number
          theme_key: string
          tier_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          blast_committed?: number
          builder_id: string
          builder_power?: number
          city_level?: number
          city_power?: number
          city_score?: number
          created_at?: string
          expanded_land?: number
          free_land?: number
          id?: string
          land_slots?: number
          progression_version?: number
          theme_key?: string
          tier_key?: string
          updated_at?: string
        }
        Update: {
          blast_committed?: number
          builder_id?: string
          builder_power?: number
          city_level?: number
          city_power?: number
          city_score?: number
          created_at?: string
          expanded_land?: number
          free_land?: number
          id?: string
          land_slots?: number
          progression_version?: number
          theme_key?: string
          tier_key?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "builder_cities_builder_id_fkey"
            columns: ["builder_id"]
            isOneToOne: true
            referencedRelation: "builders"
            referencedColumns: ["id"]
          },
        ]
      }
      builder_repositories: {
        Row: {
          analyzed_at: string
          builder_id: string
          building_level: number
          building_type: string
          commits: number
          contributors: number
          created_at: string
          default_branch_sha: string | null
          description: string | null
          development_score: number
          forks: number
          full_name: string
          github_repo_id: number
          html_url: string
          id: string
          is_archived: boolean
          is_fork: boolean
          issues_resolved: number
          merged_pull_requests: number
          name: string
          primary_language: string | null
          pull_requests: number
          quality_score: number
          repo_created_at: string | null
          repo_pushed_at: string | null
          stars: number
          sui_relevance: number
          topics: string[]
          updated_at: string
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          analyzed_at?: string
          builder_id: string
          building_level?: number
          building_type?: string
          commits?: number
          contributors?: number
          created_at?: string
          default_branch_sha?: string | null
          description?: string | null
          development_score?: number
          forks?: number
          full_name: string
          github_repo_id: number
          html_url: string
          id?: string
          is_archived?: boolean
          is_fork?: boolean
          issues_resolved?: number
          merged_pull_requests?: number
          name: string
          primary_language?: string | null
          pull_requests?: number
          quality_score?: number
          repo_created_at?: string | null
          repo_pushed_at?: string | null
          stars?: number
          sui_relevance?: number
          topics?: string[]
          updated_at?: string
          verified?: boolean
        }
        Update: {
          analyzed_at?: string
          builder_id?: string
          building_level?: number
          building_type?: string
          commits?: number
          contributors?: number
          created_at?: string
          default_branch_sha?: string | null
          description?: string | null
          development_score?: number
          forks?: number
          full_name?: string
          github_repo_id?: number
          html_url?: string
          id?: string
          is_archived?: boolean
          is_fork?: boolean
          issues_resolved?: number
          merged_pull_requests?: number
          name?: string
          primary_language?: string | null
          pull_requests?: number
          quality_score?: number
          repo_created_at?: string | null
          repo_pushed_at?: string | null
          stars?: number
          sui_relevance?: number
          topics?: string[]
          updated_at?: string
          verified?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "builder_repositories_builder_id_fkey"
            columns: ["builder_id"]
            isOneToOne: false
            referencedRelation: "builders"
            referencedColumns: ["id"]
          },
        ]
      }
      builder_sui_packages: {
        Row: {
          builder_id: string
          created_at: string
          evidence: NonNullable<Json>
          first_seen_at: string
          id: string
          module_count: number
          network: string
          package_id: string
          package_version: number
          published_tx_digest: string | null
          repository_id: string | null
          updated_at: string
          verification_source: string
          verification_status: string
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          builder_id: string
          created_at?: string
          evidence?: NonNullable<Json>
          first_seen_at?: string
          id?: string
          module_count?: number
          network?: string
          package_id: string
          package_version?: number
          published_tx_digest?: string | null
          repository_id?: string | null
          updated_at?: string
          verification_source: string
          verification_status?: string
          verified_at?: string | null
        }
        Update: {
          builder_id?: string
          created_at?: string
          evidence?: NonNullable<Json>
          first_seen_at?: string
          id?: string
          module_count?: number
          network?: string
          package_id?: string
          package_version?: number
          published_tx_digest?: string | null
          repository_id?: string | null
          updated_at?: string
          verification_source?: string
          verification_status?: string
          verified_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "builder_sui_packages_builder_id_fkey"
            columns: ["builder_id"]
            isOneToOne: false
            referencedRelation: "builders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "builder_sui_packages_repository_id_fkey"
            columns: ["repository_id"]
            isOneToOne: false
            referencedRelation: "builder_repositories"
            referencedColumns: ["id"]
          },
        ]
      }
      builders: {
        Row: {
          builder_achievement_count: number
          builder_level: number
          builder_score: number
          contribution_streak: number
          created_at: string
          github_avatar_url: string | null
          github_bio: string | null
          github_connected: boolean
          github_id: number | null
          github_name: string | null
          github_username: string | null
          id: string
          is_public: boolean
          last_synced_at: string | null
          merged_pull_requests: number
          oss_contributions: number
          sui_reputation_score: number
          sui_verified: boolean
          total_commits: number
          total_pull_requests: number
          updated_at: string
          user_id: string
          verified_package_count: number
          verified_repository_count: number
          wallet_address: string
        }
        ComputedFields: never
        Insert: {
          builder_achievement_count?: number
          builder_level?: number
          builder_score?: number
          contribution_streak?: number
          created_at?: string
          github_avatar_url?: string | null
          github_bio?: string | null
          github_connected?: boolean
          github_id?: number | null
          github_name?: string | null
          github_username?: string | null
          id?: string
          is_public?: boolean
          last_synced_at?: string | null
          merged_pull_requests?: number
          oss_contributions?: number
          sui_reputation_score?: number
          sui_verified?: boolean
          total_commits?: number
          total_pull_requests?: number
          updated_at?: string
          user_id: string
          verified_package_count?: number
          verified_repository_count?: number
          wallet_address: string
        }
        Update: {
          builder_achievement_count?: number
          builder_level?: number
          builder_score?: number
          contribution_streak?: number
          created_at?: string
          github_avatar_url?: string | null
          github_bio?: string | null
          github_connected?: boolean
          github_id?: number | null
          github_name?: string | null
          github_username?: string | null
          id?: string
          is_public?: boolean
          last_synced_at?: string | null
          merged_pull_requests?: number
          oss_contributions?: number
          sui_reputation_score?: number
          sui_verified?: boolean
          total_commits?: number
          total_pull_requests?: number
          updated_at?: string
          user_id?: string
          verified_package_count?: number
          verified_repository_count?: number
          wallet_address?: string
        }
        Relationships: []
      }
      building_upgrades: {
        Row: {
          building_id: string
          commitment_id: string | null
          created_at: string
          from_level: number
          id: string
          status: string
          to_level: number
          upgrade_source: string
        }
        ComputedFields: never
        Insert: {
          building_id: string
          commitment_id?: string | null
          created_at?: string
          from_level: number
          id?: string
          status?: string
          to_level: number
          upgrade_source: string
        }
        Update: {
          building_id?: string
          commitment_id?: string | null
          created_at?: string
          from_level?: number
          id?: string
          status?: string
          to_level?: number
          upgrade_source?: string
        }
        Relationships: [
          {
            foreignKeyName: "building_upgrades_building_id_fkey"
            columns: ["building_id"]
            isOneToOne: false
            referencedRelation: "city_buildings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "building_upgrades_commitment_id_fkey"
            columns: ["commitment_id"]
            isOneToOne: false
            referencedRelation: "blast_commitments"
            referencedColumns: ["id"]
          },
        ]
      }
      challenge_entries: {
        Row: {
          challenge_id: string
          created_at: string
          id: string
          score: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          challenge_id: string
          created_at?: string
          id?: string
          score?: number
          user_id: string
        }
        Update: {
          challenge_id?: string
          created_at?: string
          id?: string
          score?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "challenge_entries_challenge_id_fkey"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "daily_challenges"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_messages: {
        Row: {
          body: string
          created_at: string
          id: string
          is_deleted: boolean
          payment_id: string | null
          reply_to: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          is_deleted?: boolean
          payment_id?: string | null
          reply_to?: string | null
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          is_deleted?: boolean
          payment_id?: string | null
          reply_to?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "sui_payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_messages_reply_to_fkey"
            columns: ["reply_to"]
            isOneToOne: false
            referencedRelation: "chat_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_reactions: {
        Row: {
          created_at: string
          emoji: string
          id: string
          message_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          emoji: string
          id?: string
          message_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          emoji?: string
          id?: string
          message_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_reactions_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "chat_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      city_buildings: {
        Row: {
          blast_upgrade_level: number
          building_level: number
          building_type: string
          city_id: string
          cosmetic_key: string
          created_at: string
          developer_level: number
          developer_xp: number
          district_key: string
          id: string
          position_x: number
          position_y: number
          repository_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          blast_upgrade_level?: number
          building_level?: number
          building_type: string
          city_id: string
          cosmetic_key?: string
          created_at?: string
          developer_level?: number
          developer_xp?: number
          district_key?: string
          id?: string
          position_x?: number
          position_y?: number
          repository_id?: string | null
          updated_at?: string
        }
        Update: {
          blast_upgrade_level?: number
          building_level?: number
          building_type?: string
          city_id?: string
          cosmetic_key?: string
          created_at?: string
          developer_level?: number
          developer_xp?: number
          district_key?: string
          id?: string
          position_x?: number
          position_y?: number
          repository_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "city_buildings_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "builder_cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "city_buildings_repository_id_fkey"
            columns: ["repository_id"]
            isOneToOne: false
            referencedRelation: "builder_repositories"
            referencedColumns: ["id"]
          },
        ]
      }
      city_districts: {
        Row: {
          blast_cost: number
          city_id: string
          created_at: string
          district_key: string
          id: string
          label: string
          repository_count: number
          unlocked_at: string
          unlocked_by: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          blast_cost?: number
          city_id: string
          created_at?: string
          district_key: string
          id?: string
          label: string
          repository_count?: number
          unlocked_at?: string
          unlocked_by?: string
          updated_at?: string
        }
        Update: {
          blast_cost?: number
          city_id?: string
          created_at?: string
          district_key?: string
          id?: string
          label?: string
          repository_count?: number
          unlocked_at?: string
          unlocked_by?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "city_districts_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "builder_cities"
            referencedColumns: ["id"]
          },
        ]
      }
      city_events: {
        Row: {
          city_id: string
          created_at: string
          description: string | null
          event_type: string
          event_value: number
          id: string
          occurred_at: string
          repository_id: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          city_id: string
          created_at?: string
          description?: string | null
          event_type: string
          event_value?: number
          id?: string
          occurred_at?: string
          repository_id?: string | null
          title: string
        }
        Update: {
          city_id?: string
          created_at?: string
          description?: string | null
          event_type?: string
          event_value?: number
          id?: string
          occurred_at?: string
          repository_id?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "city_events_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "builder_cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "city_events_repository_id_fkey"
            columns: ["repository_id"]
            isOneToOne: false
            referencedRelation: "builder_repositories"
            referencedColumns: ["id"]
          },
        ]
      }
      coin_metadata_cache: {
        Row: {
          coin_type: string
          created_at: string
          decimals: number
          symbol: string
        }
        ComputedFields: never
        Insert: {
          coin_type: string
          created_at?: string
          decimals: number
          symbol: string
        }
        Update: {
          coin_type?: string
          created_at?: string
          decimals?: number
          symbol?: string
        }
        Relationships: []
      }
      creator_fee_designations: {
        Row: {
          authorized: boolean
          chain: string
          claim_tx: string | null
          claimed_amount: number
          claimed_at: string | null
          claimed_wallet: string | null
          created_at: string
          deployer_user_id: string
          deployer_wallet: string | null
          designated_at: string
          designation_tx: string | null
          id: string
          launchpad: string
          recalled_at: string | null
          recipient_name: string | null
          recipient_wallet: string
          recipient_x_handle: string | null
          status: string
          token_address: string
          token_name: string | null
          token_symbol: string
          trading_volume: number
          unclaimed_amount: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          authorized?: boolean
          chain?: string
          claim_tx?: string | null
          claimed_amount?: number
          claimed_at?: string | null
          claimed_wallet?: string | null
          created_at?: string
          deployer_user_id: string
          deployer_wallet?: string | null
          designated_at?: string
          designation_tx?: string | null
          id?: string
          launchpad?: string
          recalled_at?: string | null
          recipient_name?: string | null
          recipient_wallet: string
          recipient_x_handle?: string | null
          status?: string
          token_address: string
          token_name?: string | null
          token_symbol: string
          trading_volume?: number
          unclaimed_amount?: number
          updated_at?: string
        }
        Update: {
          authorized?: boolean
          chain?: string
          claim_tx?: string | null
          claimed_amount?: number
          claimed_at?: string | null
          claimed_wallet?: string | null
          created_at?: string
          deployer_user_id?: string
          deployer_wallet?: string | null
          designated_at?: string
          designation_tx?: string | null
          id?: string
          launchpad?: string
          recalled_at?: string | null
          recipient_name?: string | null
          recipient_wallet?: string
          recipient_x_handle?: string | null
          status?: string
          token_address?: string
          token_name?: string | null
          token_symbol?: string
          trading_volume?: number
          unclaimed_amount?: number
          updated_at?: string
        }
        Relationships: []
      }
      cross_chain_orders: {
        Row: {
          baseline_sui: number
          baseline_usdc: number
          created_at: string
          deposit_coin: string | null
          error: string | null
          expires_at: string
          id: string
          received_out: number | null
          received_sui: number | null
          status: string
          swapped_sui: number | null
          target_coin: string
          tx_digest: string | null
          updated_at: string
          user_id: string
          wallet: string
          x_username: string
        }
        ComputedFields: never
        Insert: {
          baseline_sui: number
          baseline_usdc?: number
          created_at?: string
          deposit_coin?: string | null
          error?: string | null
          expires_at?: string
          id?: string
          received_out?: number | null
          received_sui?: number | null
          status?: string
          swapped_sui?: number | null
          target_coin: string
          tx_digest?: string | null
          updated_at?: string
          user_id: string
          wallet: string
          x_username: string
        }
        Update: {
          baseline_sui?: number
          baseline_usdc?: number
          created_at?: string
          deposit_coin?: string | null
          error?: string | null
          expires_at?: string
          id?: string
          received_out?: number | null
          received_sui?: number | null
          status?: string
          swapped_sui?: number | null
          target_coin?: string
          tx_digest?: string | null
          updated_at?: string
          user_id?: string
          wallet?: string
          x_username?: string
        }
        Relationships: []
      }
      daily_challenges: {
        Row: {
          created_at: string
          day: string
          description: string
          id: string
          reward_points: number
          target: number
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day?: string
          description: string
          id?: string
          reward_points?: number
          target?: number
          title: string
        }
        Update: {
          created_at?: string
          day?: string
          description?: string
          id?: string
          reward_points?: number
          target?: number
          title?: string
        }
        Relationships: []
      }
      ecosystem_projects: {
        Row: {
          builder_id: string
          category: string
          created_at: string
          id: string
          is_featured: boolean
          name: string
          package_count: number
          repository_id: string
          reputation_score: number
          slug: string
          summary: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          builder_id: string
          category: string
          created_at?: string
          id?: string
          is_featured?: boolean
          name: string
          package_count?: number
          repository_id: string
          reputation_score?: number
          slug: string
          summary?: string | null
          updated_at?: string
        }
        Update: {
          builder_id?: string
          category?: string
          created_at?: string
          id?: string
          is_featured?: boolean
          name?: string
          package_count?: number
          repository_id?: string
          reputation_score?: number
          slug?: string
          summary?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ecosystem_projects_builder_id_fkey"
            columns: ["builder_id"]
            isOneToOne: false
            referencedRelation: "builders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ecosystem_projects_repository_id_fkey"
            columns: ["repository_id"]
            isOneToOne: true
            referencedRelation: "builder_repositories"
            referencedColumns: ["id"]
          },
        ]
      }
      escrows: {
        Row: {
          a_amount_atomic: number
          a_coin_type: string
          a_decimals: number
          a_symbol: string
          b_amount_atomic: number
          b_coin_type: string
          b_decimals: number
          b_symbol: string
          created_at: string
          error: string | null
          escrow_address: string
          escrow_handle: string
          expires_at: string
          fee_bps: number
          final_reply_post_id: string | null
          id: string
          number: number
          party_a: string
          party_b: string
          reply_post_id: string | null
          status: string
          tx_digest: string | null
          updated_at: string
          x_post_id: string
        }
        ComputedFields: never
        Insert: {
          a_amount_atomic: number
          a_coin_type: string
          a_decimals: number
          a_symbol: string
          b_amount_atomic: number
          b_coin_type: string
          b_decimals: number
          b_symbol: string
          created_at?: string
          error?: string | null
          escrow_address: string
          escrow_handle: string
          expires_at?: string
          fee_bps?: number
          final_reply_post_id?: string | null
          id?: string
          number?: never
          party_a: string
          party_b: string
          reply_post_id?: string | null
          status?: string
          tx_digest?: string | null
          updated_at?: string
          x_post_id: string
        }
        Update: {
          a_amount_atomic?: number
          a_coin_type?: string
          a_decimals?: number
          a_symbol?: string
          b_amount_atomic?: number
          b_coin_type?: string
          b_decimals?: number
          b_symbol?: string
          created_at?: string
          error?: string | null
          escrow_address?: string
          escrow_handle?: string
          expires_at?: string
          fee_bps?: number
          final_reply_post_id?: string | null
          id?: string
          number?: never
          party_a?: string
          party_b?: string
          reply_post_id?: string | null
          status?: string
          tx_digest?: string | null
          updated_at?: string
          x_post_id?: string
        }
        Relationships: []
      }
      evm_sweeps: {
        Row: {
          amount_atomic: number
          approve_tx: string | null
          chain: string
          created_at: string
          error: string | null
          evm_address: string
          id: string
          order_id: string | null
          route: string
          status: string
          token: string
          tx_hash: string | null
          updated_at: string
          user_id: string | null
          x_username: string
        }
        ComputedFields: never
        Insert: {
          amount_atomic: number
          approve_tx?: string | null
          chain: string
          created_at?: string
          error?: string | null
          evm_address: string
          id?: string
          order_id?: string | null
          route: string
          status?: string
          token: string
          tx_hash?: string | null
          updated_at?: string
          user_id?: string | null
          x_username: string
        }
        Update: {
          amount_atomic?: number
          approve_tx?: string | null
          chain?: string
          created_at?: string
          error?: string | null
          evm_address?: string
          id?: string
          order_id?: string | null
          route?: string
          status?: string
          token?: string
          tx_hash?: string | null
          updated_at?: string
          user_id?: string | null
          x_username?: string
        }
        Relationships: []
      }
      fee_claim_links: {
        Row: {
          amount_sui: number
          claimed_at: string | null
          claimed_wallet: string | null
          created_at: string
          created_by: string | null
          id: string
          launch_symbol: string
          slush_amount_sui: number
          slush_issued_at: string | null
          slush_tx: string | null
          slush_url: string | null
          status: string
          token: string
          updated_at: string
          x_username: string
        }
        ComputedFields: never
        Insert: {
          amount_sui?: number
          claimed_at?: string | null
          claimed_wallet?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          launch_symbol: string
          slush_amount_sui?: number
          slush_issued_at?: string | null
          slush_tx?: string | null
          slush_url?: string | null
          status?: string
          token: string
          updated_at?: string
          x_username: string
        }
        Update: {
          amount_sui?: number
          claimed_at?: string | null
          claimed_wallet?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          launch_symbol?: string
          slush_amount_sui?: number
          slush_issued_at?: string | null
          slush_tx?: string | null
          slush_url?: string | null
          status?: string
          token?: string
          updated_at?: string
          x_username?: string
        }
        Relationships: []
      }
      funded_launches: {
        Row: {
          amount: number
          asset: string
          bridge_tx: string | null
          bridged_at: string | null
          created_at: string
          expires_at: string
          id: string
          launch_request_id: string
          launchpad: string
          notice: string | null
          status: string
          sui_address: string
          symbol: string
          updated_at: string
          user_id: string
          x_post_id: string
          x_username: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          asset: string
          bridge_tx?: string | null
          bridged_at?: string | null
          created_at?: string
          expires_at: string
          id?: string
          launch_request_id: string
          launchpad: string
          notice?: string | null
          status?: string
          sui_address: string
          symbol: string
          updated_at?: string
          user_id: string
          x_post_id: string
          x_username: string
        }
        Update: {
          amount?: number
          asset?: string
          bridge_tx?: string | null
          bridged_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          launch_request_id?: string
          launchpad?: string
          notice?: string | null
          status?: string
          sui_address?: string
          symbol?: string
          updated_at?: string
          user_id?: string
          x_post_id?: string
          x_username?: string
        }
        Relationships: []
      }
      game_sessions: {
        Row: {
          clicks: number
          created_at: string
          duration_ms: number
          game_key: string
          id: string
          max_combo: number
          payment_id: string | null
          score: number
          season_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          clicks?: number
          created_at?: string
          duration_ms?: number
          game_key?: string
          id?: string
          max_combo?: number
          payment_id?: string | null
          score: number
          season_id?: string | null
          user_id: string
        }
        Update: {
          clicks?: number
          created_at?: string
          duration_ms?: number
          game_key?: string
          id?: string
          max_combo?: number
          payment_id?: string | null
          score?: number
          season_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "game_sessions_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "sui_payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "game_sessions_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      gas_reserve: {
        Row: {
          address: string
          contributed_sui: number
          created_at: string
          id: boolean
          secret_ciphertext: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address: string
          contributed_sui?: number
          created_at?: string
          id?: boolean
          secret_ciphertext: string
          updated_at?: string
        }
        Update: {
          address?: string
          contributed_sui?: number
          created_at?: string
          id?: boolean
          secret_ciphertext?: string
          updated_at?: string
        }
        Relationships: []
      }
      gas_reserve_contributions: {
        Row: {
          amount_sui: number
          created_at: string
          id: string
          reference: string | null
          source: string
        }
        ComputedFields: never
        Insert: {
          amount_sui: number
          created_at?: string
          id?: string
          reference?: string | null
          source: string
        }
        Update: {
          amount_sui?: number
          created_at?: string
          id?: string
          reference?: string | null
          source?: string
        }
        Relationships: []
      }
      launch_fee_payouts: {
        Row: {
          created_at: string
          destination_wallet: string | null
          destination_x_username: string | null
          id: string
          launch_symbol: string
          launchpad: string
          mode: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          destination_wallet?: string | null
          destination_x_username?: string | null
          id?: string
          launch_symbol: string
          launchpad: string
          mode?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          destination_wallet?: string | null
          destination_x_username?: string | null
          id?: string
          launch_symbol?: string
          launchpad?: string
          mode?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      launcher_settings: {
        Row: {
          auto_launch_enabled: boolean
          default_launchpad: string
          dev_buy_enabled: boolean
          id: boolean
          ourblast_fee_percent: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auto_launch_enabled?: boolean
          default_launchpad?: string
          dev_buy_enabled?: boolean
          id?: boolean
          ourblast_fee_percent?: number
          updated_at?: string
        }
        Update: {
          auto_launch_enabled?: boolean
          default_launchpad?: string
          dev_buy_enabled?: boolean
          id?: boolean
          ourblast_fee_percent?: number
          updated_at?: string
        }
        Relationships: []
      }
      meme_battles: {
        Row: {
          created_at: string
          day: string
          id: string
          meme_a: string
          meme_b: string
          winner_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day?: string
          id?: string
          meme_a: string
          meme_b: string
          winner_id?: string | null
        }
        Update: {
          created_at?: string
          day?: string
          id?: string
          meme_a?: string
          meme_b?: string
          winner_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "meme_battles_meme_a_fkey"
            columns: ["meme_a"]
            isOneToOne: false
            referencedRelation: "memes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "meme_battles_meme_b_fkey"
            columns: ["meme_b"]
            isOneToOne: false
            referencedRelation: "memes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "meme_battles_winner_id_fkey"
            columns: ["winner_id"]
            isOneToOne: false
            referencedRelation: "memes"
            referencedColumns: ["id"]
          },
        ]
      }
      meme_votes: {
        Row: {
          battle_id: string
          created_at: string
          id: string
          meme_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          battle_id: string
          created_at?: string
          id?: string
          meme_id: string
          user_id: string
        }
        Update: {
          battle_id?: string
          created_at?: string
          id?: string
          meme_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "meme_votes_battle_id_fkey"
            columns: ["battle_id"]
            isOneToOne: false
            referencedRelation: "meme_battles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "meme_votes_meme_id_fkey"
            columns: ["meme_id"]
            isOneToOne: false
            referencedRelation: "memes"
            referencedColumns: ["id"]
          },
        ]
      }
      memes: {
        Row: {
          created_at: string
          id: string
          image_url: string
          reviewed_by: string | null
          status: Database["public"]["Enums"]["meme_status"]
          title: string
          user_id: string
          wins: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          image_url: string
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["meme_status"]
          title: string
          user_id: string
          wins?: number
        }
        Update: {
          created_at?: string
          id?: string
          image_url?: string
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["meme_status"]
          title?: string
          user_id?: string
          wins?: number
        }
        Relationships: []
      }
      moderation_actions: {
        Row: {
          action: string
          actor_id: string
          created_at: string
          id: string
          reason: string | null
          target_ref: string | null
          target_user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id: string
          created_at?: string
          id?: string
          reason?: string | null
          target_ref?: string | null
          target_user_id?: string | null
        }
        Update: {
          action?: string
          actor_id?: string
          created_at?: string
          id?: string
          reason?: string | null
          target_ref?: string | null
          target_user_id?: string | null
        }
        Relationships: []
      }
      points_transactions: {
        Row: {
          actor_id: string | null
          amount: number
          created_at: string
          dedupe_key: string | null
          id: string
          reason: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          amount: number
          created_at?: string
          dedupe_key?: string | null
          id?: string
          reason: string
          user_id: string
        }
        Update: {
          actor_id?: string | null
          amount?: number
          created_at?: string
          dedupe_key?: string | null
          id?: string
          reason?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          auth_provider: string
          avatar_seed: string
          avatar_url: string | null
          best_score: number
          created_at: string
          display_name: string | null
          games_played: number
          id: string
          is_banned: boolean
          last_login_day: string | null
          muted_until: string | null
          nickname: string | null
          points: number
          social_id: string | null
          streak: number
          updated_at: string
          wallet_address: string | null
        }
        ComputedFields: never
        Insert: {
          auth_provider?: string
          avatar_seed?: string
          avatar_url?: string | null
          best_score?: number
          created_at?: string
          display_name?: string | null
          games_played?: number
          id: string
          is_banned?: boolean
          last_login_day?: string | null
          muted_until?: string | null
          nickname?: string | null
          points?: number
          social_id?: string | null
          streak?: number
          updated_at?: string
          wallet_address?: string | null
        }
        Update: {
          auth_provider?: string
          avatar_seed?: string
          avatar_url?: string | null
          best_score?: number
          created_at?: string
          display_name?: string | null
          games_played?: number
          id?: string
          is_banned?: boolean
          last_login_day?: string | null
          muted_until?: string | null
          nickname?: string | null
          points?: number
          social_id?: string | null
          streak?: number
          updated_at?: string
          wallet_address?: string | null
        }
        Relationships: []
      }
      repository_signals: {
        Row: {
          created_at: string
          evidence: string | null
          id: string
          label: string
          points: number
          repository_id: string
          signal_key: string
          strength: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evidence?: string | null
          id?: string
          label: string
          points?: number
          repository_id: string
          signal_key: string
          strength: string
        }
        Update: {
          created_at?: string
          evidence?: string | null
          id?: string
          label?: string
          points?: number
          repository_id?: string
          signal_key?: string
          strength?: string
        }
        Relationships: [
          {
            foreignKeyName: "repository_signals_repository_id_fkey"
            columns: ["repository_id"]
            isOneToOne: false
            referencedRelation: "builder_repositories"
            referencedColumns: ["id"]
          },
        ]
      }
      seasons: {
        Row: {
          created_at: string
          ends_on: string | null
          id: string
          is_current: boolean
          name: string
          starts_on: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ends_on?: string | null
          id?: string
          is_current?: boolean
          name: string
          starts_on: string
        }
        Update: {
          created_at?: string
          ends_on?: string | null
          id?: string
          is_current?: boolean
          name?: string
          starts_on?: string
        }
        Relationships: []
      }
      sol_bridge_intents: {
        Row: {
          amount_sol: number | null
          buy_blast: boolean
          created_at: string
          expires_at: string
          id: string
          x_post_id: string
          x_username: string
        }
        ComputedFields: never
        Insert: {
          amount_sol?: number | null
          buy_blast?: boolean
          created_at?: string
          expires_at: string
          id?: string
          x_post_id: string
          x_username: string
        }
        Update: {
          amount_sol?: number | null
          buy_blast?: boolean
          created_at?: string
          expires_at?: string
          id?: string
          x_post_id?: string
          x_username?: string
        }
        Relationships: []
      }
      sol_sweeps: {
        Row: {
          amount_atomic: number
          created_at: string
          deposit_address: string | null
          error: string | null
          id: string
          order_id: string | null
          route: string
          sol_address: string
          status: string
          token: string
          tx_sig: string | null
          updated_at: string
          user_id: string | null
          x_username: string
        }
        ComputedFields: never
        Insert: {
          amount_atomic: number
          created_at?: string
          deposit_address?: string | null
          error?: string | null
          id?: string
          order_id?: string | null
          route?: string
          sol_address: string
          status?: string
          token: string
          tx_sig?: string | null
          updated_at?: string
          user_id?: string | null
          x_username: string
        }
        Update: {
          amount_atomic?: number
          created_at?: string
          deposit_address?: string | null
          error?: string | null
          id?: string
          order_id?: string | null
          route?: string
          sol_address?: string
          status?: string
          token?: string
          tx_sig?: string | null
          updated_at?: string
          user_id?: string | null
          x_username?: string
        }
        Relationships: []
      }
      sui_market_catalog: {
        Row: {
          coin_type: string
          launched_at: string | null
          name: string
          source: string
          symbol: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          coin_type: string
          launched_at?: string | null
          name?: string
          source: string
          symbol: string
          updated_at?: string
        }
        Update: {
          coin_type?: string
          launched_at?: string | null
          name?: string
          source?: string
          symbol?: string
          updated_at?: string
        }
        Relationships: []
      }
      sui_out_hops: {
        Row: {
          amount_sui: number
          created_at: string
          error: string | null
          evm_recipient: string
          id: string
          leg2_tx: string | null
          out_formatted: string | null
          sol_address: string
          sol_baseline: number
          sol_expected: number
          status: string
          sui_digest: string | null
          target: string
          updated_at: string
          user_id: string | null
          x_username: string
        }
        ComputedFields: never
        Insert: {
          amount_sui: number
          created_at?: string
          error?: string | null
          evm_recipient: string
          id?: string
          leg2_tx?: string | null
          out_formatted?: string | null
          sol_address: string
          sol_baseline: number
          sol_expected: number
          status?: string
          sui_digest?: string | null
          target: string
          updated_at?: string
          user_id?: string | null
          x_username: string
        }
        Update: {
          amount_sui?: number
          created_at?: string
          error?: string | null
          evm_recipient?: string
          id?: string
          leg2_tx?: string | null
          out_formatted?: string | null
          sol_address?: string
          sol_baseline?: number
          sol_expected?: number
          status?: string
          sui_digest?: string | null
          target?: string
          updated_at?: string
          user_id?: string | null
          x_username?: string
        }
        Relationships: []
      }
      sui_payments: {
        Row: {
          amount_mist: number
          consumed_at: string | null
          created_at: string
          digest: string
          id: string
          purpose: string
          recipient: string
          sender: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_mist: number
          consumed_at?: string | null
          created_at?: string
          digest: string
          id?: string
          purpose: string
          recipient: string
          sender: string
          user_id: string
        }
        Update: {
          amount_mist?: number
          consumed_at?: string | null
          created_at?: string
          digest?: string
          id?: string
          purpose?: string
          recipient?: string
          sender?: string
          user_id?: string
        }
        Relationships: []
      }
      terminal_history: {
        Row: {
          command: string
          created_at: string
          id: string
          intent: string
          response: string
          result: NonNullable<Json>
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          command: string
          created_at?: string
          id?: string
          intent: string
          response: string
          result?: NonNullable<Json>
          status?: string
          user_id: string
        }
        Update: {
          command?: string
          created_at?: string
          id?: string
          intent?: string
          response?: string
          result?: NonNullable<Json>
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      tg_launch_notifications: {
        Row: {
          channel: string
          coin_type: string
          created_at: string
          error: string | null
          launched_at: string
          launchpad: string | null
          message_id: number | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          channel: string
          coin_type: string
          created_at?: string
          error?: string | null
          launched_at: string
          launchpad?: string | null
          message_id?: number | null
          status?: string
          updated_at?: string
        }
        Update: {
          channel?: string
          coin_type?: string
          created_at?: string
          error?: string | null
          launched_at?: string
          launchpad?: string | null
          message_id?: number | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      tg_launch_notifier_state: {
        Row: {
          channel: string
          started_at: string
        }
        ComputedFields: never
        Insert: {
          channel: string
          started_at?: string
        }
        Update: {
          channel?: string
          started_at?: string
        }
        Relationships: []
      }
      tg_limit_orders: {
        Row: {
          amount: string
          coin_type: string
          created_at: string
          expires_at: string
          filled_at: string | null
          id: string
          oco: string | null
          peak_usd: number | null
          result: string | null
          side: string
          slippage: number
          slots: number[]
          status: string
          stop: boolean
          tg_user_id: number
          trail_pct: number | null
          trigger_usd: number
        }
        ComputedFields: never
        Insert: {
          amount: string
          coin_type: string
          created_at?: string
          expires_at?: string
          filled_at?: string | null
          id?: string
          oco?: string | null
          peak_usd?: number | null
          result?: string | null
          side: string
          slippage?: number
          slots?: number[]
          status?: string
          stop?: boolean
          tg_user_id: number
          trail_pct?: number | null
          trigger_usd: number
        }
        Update: {
          amount?: string
          coin_type?: string
          created_at?: string
          expires_at?: string
          filled_at?: string | null
          id?: string
          oco?: string | null
          peak_usd?: number | null
          result?: string | null
          side?: string
          slippage?: number
          slots?: number[]
          status?: string
          stop?: boolean
          tg_user_id?: number
          trail_pct?: number | null
          trigger_usd?: number
        }
        Relationships: []
      }
      tg_notifier_listener: {
        Row: {
          error: string | null
          id: string
          last_completed_at: string | null
          lease_until: string
          owner: string | null
          started_at: string
        }
        ComputedFields: never
        Insert: {
          error?: string | null
          id: string
          last_completed_at?: string | null
          lease_until?: string
          owner?: string | null
          started_at?: string
        }
        Update: {
          error?: string | null
          id?: string
          last_completed_at?: string | null
          lease_until?: string
          owner?: string | null
          started_at?: string
        }
        Relationships: []
      }
      tg_notifier_monitors: {
        Row: {
          checked_at: string
          coin_type: string
          last_progress: number | null
          migrated: boolean
          source: string
        }
        ComputedFields: never
        Insert: {
          checked_at?: string
          coin_type: string
          last_progress?: number | null
          migrated?: boolean
          source: string
        }
        Update: {
          checked_at?: string
          coin_type?: string
          last_progress?: number | null
          migrated?: boolean
          source?: string
        }
        Relationships: []
      }
      tg_notifier_observations: {
        Row: {
          coin_type: string
          observed_at: string
          price_basis: string
          price_usd: number | null
          progress: number | null
          reserve_sui: number | null
          symbol: string
        }
        ComputedFields: never
        Insert: {
          coin_type: string
          observed_at: string
          price_basis?: string
          price_usd?: number | null
          progress?: number | null
          reserve_sui?: number | null
          symbol: string
        }
        Update: {
          coin_type?: string
          observed_at?: string
          price_basis?: string
          price_usd?: number | null
          progress?: number | null
          reserve_sui?: number | null
          symbol?: string
        }
        Relationships: []
      }
      tg_notifier_signal_deliveries: {
        Row: {
          channel: string
          created_at: string
          error: string | null
          kind: string
          message_id: number | null
          signal_key: string
          status: string
        }
        ComputedFields: never
        Insert: {
          channel: string
          created_at?: string
          error?: string | null
          kind: string
          message_id?: number | null
          signal_key: string
          status?: string
        }
        Update: {
          channel?: string
          created_at?: string
          error?: string | null
          kind?: string
          message_id?: number | null
          signal_key?: string
          status?: string
        }
        Relationships: []
      }
      tg_snipe_cursor: {
        Row: {
          last_ts: string
          source: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          last_ts: string
          source: string
          updated_at?: string
        }
        Update: {
          last_ts?: string
          source?: string
          updated_at?: string
        }
        Relationships: []
      }
      tg_snipe_fills: {
        Row: {
          coin_type: string
          created_at: string
          filter_id: string
          id: string
          result: string | null
        }
        ComputedFields: never
        Insert: {
          coin_type: string
          created_at?: string
          filter_id: string
          id?: string
          result?: string | null
        }
        Update: {
          coin_type?: string
          created_at?: string
          filter_id?: string
          id?: string
          result?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tg_snipe_fills_filter_id_fkey"
            columns: ["filter_id"]
            isOneToOne: false
            referencedRelation: "tg_snipe_filters"
            referencedColumns: ["id"]
          },
        ]
      }
      tg_snipe_filters: {
        Row: {
          active: boolean
          amount: number
          created_at: string
          daily_cap: number
          id: string
          keyword: string | null
          launchpads: string[]
          max_mcap_usd: number | null
          min_mcap_usd: number | null
          min_reserve_sui: number | null
          sl_pct: number | null
          slippage: number
          slots: number[]
          spent: number
          spent_day: string | null
          tg_user_id: number
          tp_pct: number | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          amount: number
          created_at?: string
          daily_cap: number
          id?: string
          keyword?: string | null
          launchpads?: string[]
          max_mcap_usd?: number | null
          min_mcap_usd?: number | null
          min_reserve_sui?: number | null
          sl_pct?: number | null
          slippage?: number
          slots?: number[]
          spent?: number
          spent_day?: string | null
          tg_user_id: number
          tp_pct?: number | null
        }
        Update: {
          active?: boolean
          amount?: number
          created_at?: string
          daily_cap?: number
          id?: string
          keyword?: string | null
          launchpads?: string[]
          max_mcap_usd?: number | null
          min_mcap_usd?: number | null
          min_reserve_sui?: number | null
          sl_pct?: number | null
          slippage?: number
          slots?: number[]
          spent?: number
          spent_day?: string | null
          tg_user_id?: number
          tp_pct?: number | null
        }
        Relationships: []
      }
      tg_sub_wallets: {
        Row: {
          bank_handle: string
          created_at: string
          id: string
          label: string | null
          slot: number
          tg_user_id: number
        }
        ComputedFields: never
        Insert: {
          bank_handle: string
          created_at?: string
          id?: string
          label?: string | null
          slot: number
          tg_user_id: number
        }
        Update: {
          bank_handle?: string
          created_at?: string
          id?: string
          label?: string | null
          slot?: number
          tg_user_id?: number
        }
        Relationships: []
      }
      tg_users: {
        Row: {
          created_at: string
          first_name: string | null
          last_seen_at: string
          photo_url: string | null
          pnl_bg: string | null
          privy_user_id: string | null
          tg_user_id: number
          trade_slots: number[]
          username: string | null
          x_username: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          first_name?: string | null
          last_seen_at?: string
          photo_url?: string | null
          pnl_bg?: string | null
          privy_user_id?: string | null
          tg_user_id: number
          trade_slots?: number[]
          username?: string | null
          x_username?: string | null
        }
        Update: {
          created_at?: string
          first_name?: string | null
          last_seen_at?: string
          photo_url?: string | null
          pnl_bg?: string | null
          privy_user_id?: string | null
          tg_user_id?: number
          trade_slots?: number[]
          username?: string | null
          x_username?: string | null
        }
        Relationships: []
      }
      tg_wallet_follows: {
        Row: {
          address: string
          copy_daily_cap: number | null
          copy_day: string | null
          copy_slippage: number
          copy_spent: number
          copy_sui: number | null
          created_at: string
          id: string
          label: string | null
          last_digest: string | null
          tg_user_id: number
        }
        ComputedFields: never
        Insert: {
          address: string
          copy_daily_cap?: number | null
          copy_day?: string | null
          copy_slippage?: number
          copy_spent?: number
          copy_sui?: number | null
          created_at?: string
          id?: string
          label?: string | null
          last_digest?: string | null
          tg_user_id: number
        }
        Update: {
          address?: string
          copy_daily_cap?: number | null
          copy_day?: string | null
          copy_slippage?: number
          copy_spent?: number
          copy_sui?: number | null
          created_at?: string
          id?: string
          label?: string | null
          last_digest?: string | null
          tg_user_id?: number
        }
        Relationships: []
      }
      tg_watchlist: {
        Row: {
          created_at: string
          id: string
          launch_id: string
          notified_status: string | null
          tg_user_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          launch_id: string
          notified_status?: string | null
          tg_user_id: number
        }
        Update: {
          created_at?: string
          id?: string
          launch_id?: string
          notified_status?: string | null
          tg_user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "tg_watchlist_tg_user_id_fkey"
            columns: ["tg_user_id"]
            isOneToOne: false
            referencedRelation: "tg_users"
            referencedColumns: ["tg_user_id"]
          },
        ]
      }
      tg_webhook_receipts: {
        Row: {
          completed_at: string | null
          delivery_key: string
          payload: Json | null
          received_at: string
          status: string
          update_id: number
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          delivery_key: string
          payload?: Json | null
          received_at?: string
          status?: string
          update_id: number
        }
        Update: {
          completed_at?: string | null
          delivery_key?: string
          payload?: Json | null
          received_at?: string
          status?: string
          update_id?: number
        }
        Relationships: []
      }
      token_scan_stats: {
        Row: {
          ath_at: string | null
          ath_mcap: number | null
          coin_type: string
          creator: string | null
          factory: string | null
          symbol: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ath_at?: string | null
          ath_mcap?: number | null
          coin_type: string
          creator?: string | null
          factory?: string | null
          symbol?: string | null
          updated_at?: string
        }
        Update: {
          ath_at?: string | null
          ath_mcap?: number | null
          coin_type?: string
          creator?: string | null
          factory?: string | null
          symbol?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      tx_activity_cache: {
        Row: {
          items: NonNullable<Json>
          refreshed_at: string
          tg_user_id: number
        }
        ComputedFields: never
        Insert: {
          items?: NonNullable<Json>
          refreshed_at?: string
          tg_user_id: number
        }
        Update: {
          items?: NonNullable<Json>
          refreshed_at?: string
          tg_user_id?: number
        }
        Relationships: []
      }
      user_achievements: {
        Row: {
          achievement_key: string
          earned_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          achievement_key: string
          earned_at?: string
          id?: string
          user_id: string
        }
        Update: {
          achievement_key?: string
          earned_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_achievements_achievement_key_fkey"
            columns: ["achievement_key"]
            isOneToOne: false
            referencedRelation: "achievements"
            referencedColumns: ["key"]
          },
        ]
      }
      user_blocks: {
        Row: {
          blocked_user_id: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          blocked_user_id: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          blocked_user_id?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      x_accounts: {
        Row: {
          access_token_ciphertext: string
          avatar_url: string | null
          created_at: string
          display_name: string | null
          expires_at: string | null
          refresh_token_ciphertext: string | null
          updated_at: string
          user_id: string
          username: string
          x_user_id: string
        }
        ComputedFields: never
        Insert: {
          access_token_ciphertext: string
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          expires_at?: string | null
          refresh_token_ciphertext?: string | null
          updated_at?: string
          user_id: string
          username: string
          x_user_id: string
        }
        Update: {
          access_token_ciphertext?: string
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          expires_at?: string | null
          refresh_token_ciphertext?: string | null
          updated_at?: string
          user_id?: string
          username?: string
          x_user_id?: string
        }
        Relationships: []
      }
      x_blacklist: {
        Row: {
          added_by: string | null
          created_at: string
          reason: string | null
          x_username: string
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          created_at?: string
          reason?: string | null
          x_username: string
        }
        Update: {
          added_by?: string | null
          created_at?: string
          reason?: string | null
          x_username?: string
        }
        Relationships: []
      }
      x_bot_state: {
        Row: {
          bot_user_id: string | null
          id: boolean
          last_evm_scan_at: string | null
          last_mention_id: string | null
          last_poll_error: string | null
          last_poll_success_at: string | null
          last_reply_success_at: string | null
          last_search_success_at: string | null
          last_sol_scan_at: string | null
          pause_anchor_at: string | null
          pause_anchor_raw: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bot_user_id?: string | null
          id?: boolean
          last_evm_scan_at?: string | null
          last_mention_id?: string | null
          last_poll_error?: string | null
          last_poll_success_at?: string | null
          last_reply_success_at?: string | null
          last_search_success_at?: string | null
          last_sol_scan_at?: string | null
          pause_anchor_at?: string | null
          pause_anchor_raw?: string | null
          updated_at?: string
        }
        Update: {
          bot_user_id?: string | null
          id?: boolean
          last_evm_scan_at?: string | null
          last_mention_id?: string | null
          last_poll_error?: string | null
          last_poll_success_at?: string | null
          last_reply_success_at?: string | null
          last_search_success_at?: string | null
          last_sol_scan_at?: string | null
          pause_anchor_at?: string | null
          pause_anchor_raw?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      x_launch_requests: {
        Row: {
          created_at: string
          deployed_reply_post_id: string | null
          dev_buy: boolean
          dev_buy_sui: number | null
          dev_buy_usdc: number | null
          fee_receiver_wallet: string | null
          fee_receiver_x_username: string | null
          fees_paid_coin: number
          fees_paid_quote: number
          icon_url: string | null
          id: string
          launchpad: string
          leverage_bps: number | null
          maelstrom_launch_id: string | null
          name: string
          notice: string | null
          ourblast_fee_percent: number
          perps_long: boolean | null
          pool_object_id: string | null
          pool_url: string | null
          reply_post_id: string | null
          starting_cap_usd: number | null
          status: string
          symbol: string
          token_address: string | null
          token_url: string | null
          tweet_text: string | null
          tx_digest: string | null
          underlying: string | null
          updated_at: string
          x_post_id: string
          x_username: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deployed_reply_post_id?: string | null
          dev_buy?: boolean
          dev_buy_sui?: number | null
          dev_buy_usdc?: number | null
          fee_receiver_wallet?: string | null
          fee_receiver_x_username?: string | null
          fees_paid_coin?: number
          fees_paid_quote?: number
          icon_url?: string | null
          id?: string
          launchpad?: string
          leverage_bps?: number | null
          maelstrom_launch_id?: string | null
          name: string
          notice?: string | null
          ourblast_fee_percent?: number
          perps_long?: boolean | null
          pool_object_id?: string | null
          pool_url?: string | null
          reply_post_id?: string | null
          starting_cap_usd?: number | null
          status?: string
          symbol: string
          token_address?: string | null
          token_url?: string | null
          tweet_text?: string | null
          tx_digest?: string | null
          underlying?: string | null
          updated_at?: string
          x_post_id: string
          x_username: string
        }
        Update: {
          created_at?: string
          deployed_reply_post_id?: string | null
          dev_buy?: boolean
          dev_buy_sui?: number | null
          dev_buy_usdc?: number | null
          fee_receiver_wallet?: string | null
          fee_receiver_x_username?: string | null
          fees_paid_coin?: number
          fees_paid_quote?: number
          icon_url?: string | null
          id?: string
          launchpad?: string
          leverage_bps?: number | null
          maelstrom_launch_id?: string | null
          name?: string
          notice?: string | null
          ourblast_fee_percent?: number
          perps_long?: boolean | null
          pool_object_id?: string | null
          pool_url?: string | null
          reply_post_id?: string | null
          starting_cap_usd?: number | null
          status?: string
          symbol?: string
          token_address?: string | null
          token_url?: string | null
          tweet_text?: string | null
          tx_digest?: string | null
          underlying?: string | null
          updated_at?: string
          x_post_id?: string
          x_username?: string
        }
        Relationships: []
      }
      x_mentions: {
        Row: {
          created_at: string
          id: string
          intent: string
          post_error: string | null
          posted: boolean
          posted_at: string | null
          reply_post_id: string | null
          reply_text: string
          result: NonNullable<Json>
          source: string
          status: string
          text: string
          x_post_id: string
          x_username: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          intent: string
          post_error?: string | null
          posted?: boolean
          posted_at?: string | null
          reply_post_id?: string | null
          reply_text: string
          result?: NonNullable<Json>
          source?: string
          status: string
          text: string
          x_post_id: string
          x_username: string
        }
        Update: {
          created_at?: string
          id?: string
          intent?: string
          post_error?: string | null
          posted?: boolean
          posted_at?: string | null
          reply_post_id?: string | null
          reply_text?: string
          result?: NonNullable<Json>
          source?: string
          status?: string
          text?: string
          x_post_id?: string
          x_username?: string
        }
        Relationships: []
      }
      x_oauth_states: {
        Row: {
          code_verifier: string
          created_at: string
          purpose: string
          redirect_uri: string
          state: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          code_verifier: string
          created_at?: string
          purpose?: string
          redirect_uri: string
          state: string
          user_id?: string | null
        }
        Update: {
          code_verifier?: string
          created_at?: string
          purpose?: string
          redirect_uri?: string
          state?: string
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      public_profiles: {
        Row: {
          avatar_seed: string | null
          avatar_url: string | null
          best_score: number | null
          display_name: string | null
          games_played: number | null
          id: string | null
          is_banned: boolean | null
          nickname: string | null
          points: number | null
          streak: number | null
          wallet_address: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_seed?: string | null
          avatar_url?: string | null
          best_score?: number | null
          display_name?: string | null
          games_played?: number | null
          id?: string | null
          is_banned?: boolean | null
          nickname?: string | null
          points?: number | null
          streak?: number | null
          wallet_address?: string | null
        }
        Update: {
          avatar_seed?: string | null
          avatar_url?: string | null
          best_score?: number | null
          display_name?: string | null
          games_played?: number | null
          id?: string | null
          is_banned?: boolean | null
          nickname?: string | null
          points?: number | null
          streak?: number | null
          wallet_address?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      award_points: {
        Args: {
          _actor_id?: string
          _amount: number
          _dedupe_key?: string
          _reason: string
          _user_id: string
        }
        Returns: number
      }
      claim_notifier_listener: { Args: { p_owner: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_staff: { Args: { _user_id: string }; Returns: boolean }
      notifier_trend_baselines: {
        Args: { p_now: string }
        Returns: {
          coin_type: string
          observed_at: string
          price_basis: string
          price_usd: number | null
          progress: number | null
          reserve_sui: number | null
          symbol: string
        }[]
        SetofOptions: {
          from: "*"
          to: "tg_notifier_observations"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      run_x_poll: { Args: Record<PropertyKey, never>; Returns: undefined }
      run_x_poll_burst: { Args: Record<PropertyKey, never>; Returns: undefined }
      set_x_poll_secret: { Args: { p_secret: string }; Returns: undefined }
    }
    Enums: {
      app_role: "admin" | "moderator" | "player"
      meme_status: "pending" | "approved" | "rejected"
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
    Enums: {
      app_role: ["admin", "moderator", "player"],
      meme_status: ["pending", "approved", "rejected"],
    },
  },
} as const
