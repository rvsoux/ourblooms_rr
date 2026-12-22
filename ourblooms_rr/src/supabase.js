import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://dlydwruzmowcflqjdeou.supabase.co'
const supabaseKey = 'sb_publishable_lAAOIVBooufucGbgjBCXeA_tBgejfsy'

export const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase