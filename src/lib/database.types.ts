export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      admin_profiles: {
        Row: { id: string; display_name: string | null; role: "owner" | "editor"; created_at: string };
        Insert: { id: string; display_name?: string | null; role?: "owner" | "editor"; created_at?: string };
        Update: { display_name?: string | null; role?: "owner" | "editor" };
      };
      posts: {
        Row: {
          id: string;
          slug: string;
          status: "draft" | "published";
          cover_image_url: string | null;
          category_id: string | null;
          author_id: string | null;
          created_at: string;
          updated_at: string;
          published_at: string | null;
        };
        Insert: {
          id?: string;
          slug: string;
          status?: "draft" | "published";
          cover_image_url?: string | null;
          category_id?: string | null;
          author_id?: string | null;
          created_at?: string;
          updated_at?: string;
          published_at?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["posts"]["Insert"]>;
      };
      post_translations: {
        Row: {
          id: string;
          post_id: string;
          locale: "vi" | "en";
          title: string;
          excerpt: string | null;
          content: string;
          seo_title: string | null;
          seo_description: string | null;
        };
        Insert: {
          id?: string;
          post_id: string;
          locale: "vi" | "en";
          title: string;
          excerpt?: string | null;
          content: string;
          seo_title?: string | null;
          seo_description?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["post_translations"]["Insert"]>;
      };
      categories: {
        Row: { id: string; slug: string; created_at: string; updated_at: string };
        Insert: { id?: string; slug: string; created_at?: string; updated_at?: string };
        Update: { slug?: string; updated_at?: string };
      };
      category_translations: {
        Row: { id: string; category_id: string; locale: "vi" | "en"; name: string; description: string | null };
        Insert: { id?: string; category_id: string; locale: "vi" | "en"; name: string; description?: string | null };
        Update: { name?: string; description?: string | null };
      };
      tags: {
        Row: { id: string; slug: string; created_at: string };
        Insert: { id?: string; slug: string; created_at?: string };
        Update: { slug?: string };
      };
      tag_translations: {
        Row: { id: string; tag_id: string; locale: "vi" | "en"; name: string };
        Insert: { id?: string; tag_id: string; locale: "vi" | "en"; name: string };
        Update: { name?: string };
      };
      post_tags: {
        Row: { post_id: string; tag_id: string };
        Insert: { post_id: string; tag_id: string };
        Update: never;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
