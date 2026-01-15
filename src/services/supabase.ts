import "react-native-url-polyfill/auto";
import "react-native-get-random-values";
import { createClient } from "@supabase/supabase-js";

// Substitua pelos dados do seu projeto Supabase
const SUPABASE_URL = "https://swrtntnotzjxuivdpfsk.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN3cnRudG5vdHpqeHVpdmRwZnNrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc4OTc4NjIsImV4cCI6MjA3MzQ3Mzg2Mn0.eHGl6ragQWjF86Wu581lWDA9lJSx0D2pFE3MUiah1Y4";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
