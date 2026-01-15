import db from "./db";
import { supabase } from "./supabase";

// Salvar localmente (offline ou fallback)
export async function saveRondaLocal(ronda: any) {
    const now = new Date().toISOString();


    await db.runAsync(
        `INSERT INTO tbRondas 
    (emitente, lider, supervisor, area, local, tipificacao, latitude, longitude, descricao, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            ronda.emitente,
            ronda.lider,
            ronda.supervisor,
            ronda.area,
            ronda.local,
            ronda.tipificacao,
            ronda.latitude,
            ronda.longitude,
            ronda.descricao,
            now,
        ]
    );

    console.log("Ronda salva localmente (aguardando internet).");
}

// Tenta sincronizar tudo que está no SQLite
export async function syncRondas() {
    type Ronda = {
        id: number;
        emitente: number | null;
        lider: number | null;
        supervisor: number | null;
        area: number | null;
        local: number | null;
        tipificacao: number | null;
        latitude: number | null;
        longitude: number | null;
        descricao: string | null;
        updated_at: string;
        created_at: string;
    };
    const pendentes = db.getAllSync("SELECT * FROM tbRondas") as Ronda[];


    if (pendentes.length === 0) {
        console.log("Nenhuma ronda pendente para sincronizar.");
        return;
    }

    for (const r of pendentes) {
        const { error } = await supabase.from("tbRondas").insert([
            {
                emitente: r.emitente,
                lider: r.lider,
                supervisor: r.supervisor,
                area: r.area,
                local: r.local,
                tipificacao: r.tipificacao,
                latitude: r.latitude,
                longitude: r.longitude,
                descricao: r.descricao,
                created_at: r.created_at,
                updated_at: r.updated_at,
            },
        ]);

        if (!error) {
            console.log(`Ronda ${r.id} enviada e removida do cache.`);
            db.runSync("DELETE FROM tbRondas WHERE id = ?", [r.id]); // remove após sucesso
        } else {
            console.error("Erro ao sincronizar ronda:", error.message);
        }
    }
}
