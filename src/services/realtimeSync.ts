// src/services/realtimeSync.ts
import { supabase } from "./supabase";
import { syncAll } from "./syncService";

const tablesToWatch = ["tbVigilantes", "tbTipificacao", "tbArea", "tbLocal"];

export function initRealtimeSync() {
  tablesToWatch.forEach(table => {
    supabase
      .channel(`realtime-${table}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table },
        payload => {
          console.log(`${table} alterada:`, payload);
          syncAll(); // dispara sincronização local
        }
      )
      .subscribe();
  });
}
