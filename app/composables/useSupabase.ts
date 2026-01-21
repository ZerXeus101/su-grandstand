import { createClient } from "@supabase/supabase-js";
import type { Database } from "../../database.types";

export default function() {
    const supabase = createClient<Database>(
        import.meta.env.VITE_SUPABASE_URL,
        import.meta.env.VITE_SUPABASE_API_KEY
    )
    return supabase;
}