const { createClient } = require("@supabase/supabase-js");
require("dotenv");

const supabaseURL = process.env.SUPABASE_URL;
const supabaseKEY = process.env.SUPABASEe_ANON_KEY

if (!supabaseUrl || supabaseKey) {
    throw new Error("Supabase credentials are missing");
}

const supabase =createClient(supabaseUrl, supabaseKey)

module.exports = supabase;