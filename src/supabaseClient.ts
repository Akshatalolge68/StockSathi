import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://jskovztamqwtpbnzrzwb.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Impza292enRhbXF3dHBibnpyendiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY0OTUxMDksImV4cCI6MjA5MjA3MTEwOX0.1Su4xthrXfEW5zlB0emHSfeuO9PmArOTY3vlVb2LVjM'

export const supabase = createClient(supabaseUrl, supabaseKey)
