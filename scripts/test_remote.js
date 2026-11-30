import { createClient } from "@supabase/supabase-js";

const url = "https://zpibsksqrexueehufzfi.supabase.co";
const serviceKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpwaWJza3NxcmV4dWVlaHVmemZpIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc5NjA2MzEyNSwiZXhwIjoyMTExNjM5MTI1fQ.sxVuKfid19boFRneDcnNc7APs-iTdaRL7AFGXDGA6d8";

const supabase = createClient(url, serviceKey);

async function test() {
  console.log("Testing remote Supabase connection...");
  const { data: comp, error: compErr } = await supabase.from("competencies").select("*").limit(1);
  console.log("Competencies:", { comp, compErr });

  const { data: q, error: qErr } = await supabase.from("questions").select("*").limit(1);
  console.log("Questions:", { q, qErr });

  const { data: prof, error: profErr } = await supabase.from("profiles").select("*").limit(1);
  console.log("Profiles:", { prof, profErr });
}

test();
