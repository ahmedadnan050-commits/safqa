import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://mftxelinhftlytufuawk.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_pCbu1sq_Jg-6O8g15CxdpQ_0oB1qDpS';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
window.supabaseClient = supabase;