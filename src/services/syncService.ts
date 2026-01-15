import AsyncStorage from "@react-native-async-storage/async-storage";
import db from "./db";
import { supabase } from "./supabase";
import { syncRondas } from "./syncRonda";


//recupera a data de última atualização
async function getLastSync() {
    try {
        const lastSyncResult = await AsyncStorage.getItem("@lastSync");
        return lastSyncResult || "1970-01-01T00:00:00Z"; // valor inicial caso não exista
    } catch (error) {
        console.error("Erro ao carregar lastSync:", error);
        return "1970-01-01T00:00:00Z"; // fallback de segurança
    }
}

//salva a data da última atualização
async function saveLastSync(date: string) {
    try {
        await AsyncStorage.setItem("@lastSync", date);
    } catch (error) {
        console.error("Erro ao salvar lastSync:", error);
    }
}

//sincronização da tabela de vigilantes
async function syncTbVigilantes() {
    //recebe a data da última atualização no dispositivo
    const lastSync = await getLastSync();

    try {

        //faz a consulta no supabase
        const { data, error } = await supabase
            .from("tbVigilantes")
            .select("*")
            .gte("updated_at", lastSync);

        if (error) {
            console.error("Erro Supabase:", error.message);
            return;
        }

        if (!data || data.length === 0) {
            console.log("Nenhuma atualização necessária");
            return;
        }

        const upsert = db.prepareSync(`
      INSERT INTO tbVigilantes
        (id, nome, funcao, updated_at)
      VALUES (?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        nome = excluded.nome,
        funcao = excluded.funcao,
        updated_at = excluded.updated_at;
    `);

        data.forEach((v) => {
            upsert.executeAsync(
                v.id,
                v.nome,
                v.funcao,
                v.updated_at
            );
        });

        console.log(`Sincronização concluída. ${data.length} registros atualizados.`);

    }
    catch (err) {
        console.error(err);
    }

}
//sincronização da tabela tipificação
async function syncTbTipificacao() {
    const lastSync = await getLastSync();

    try {

        const { data, error } = await supabase
            .from("tbTipificacao")
            .select("*")
            .gte("updated_at", lastSync);

        if (error) {
            console.error("Erro Supabase:", error.message);
            return;
        }

        if (!data || data.length === 0) {
            console.log("Nenhuma atualização necessária");
            return;
        }

        const upsert = db.prepareSync(`
      INSERT INTO tbTipificacao
        (id, descricao, tipo, updated_at)
      VALUES (?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        descricao = excluded.descricao,
        tipo = excluded.tipo,
        updated_at = excluded.updated_at;
    `);

        data.forEach((t) => {
            upsert.executeAsync(
                t.id,
                t.descricao,
                t.tipo,
                t.updated_at
            );
        });

        console.log(`Sincronização concluída. ${data.length} registros atualizados.`);

    }
    catch (err) {
        console.error(err);
    }

}
//sincronização da tabela de areas
async function syncTbArea() {
    const lastSync = await getLastSync();

    try {

        const { data, error } = await supabase
            .from("tbArea")
            .select("*")
            .gte("updated_at", lastSync);

        if (error) {
            console.error("Erro Supabase:", error.message);
            return;
        }

        if (!data || data.length === 0) {
            console.log("Nenhuma atualização necessária");
            return;
        }

        const upsert = db.prepareSync(`
      INSERT INTO tbArea
        (id, area, updated_at)
      VALUES (?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        area = excluded.area,
        updated_at = excluded.updated_at;
    `);

        data.forEach((a) => {
            upsert.executeAsync(
                a.id,
                a.area,
                a.updated_at
            );
        });

        console.log(`Sincronização concluída. ${data.length} registros atualizados.`);

    }
    catch (err) {
        console.error(err);
    }

}
//sincronização da tabela de locais
async function syncTbLocal() {
    const lastSync = await getLastSync();

    try {

        const { data, error } = await supabase
            .from("tbLocal")
            .select("*")
            .gte("updated_at", lastSync);

        if (error) {
            console.error("Erro Supabase:", error.message);
            return;
        }

        if (!data || data.length === 0) {
            console.log("Nenhuma atualização necessária");
            return;
        }

        const upsert = db.prepareSync(`
      INSERT INTO tbLocal
        (id, area, local, updated_at)
      VALUES (?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        area = excluded.area,
        local = excluded.local,
        updated_at = excluded.updated_at;
    `);

        data.forEach((l) => {
            upsert.executeAsync(
                l.id,
                l.area,
                l.local,
                l.updated_at
            );
        });

        console.log(`Sincronização concluída. ${data.length} registros atualizados.`);

    }
    catch (err) {
        console.error(err);
    }

}
//sincronização da tabela perguntas
async function syncTbPerguntas() {
    const lastSync = await getLastSync();

    try {
        const { data, error } = await supabase
            .from("tbPerguntas")
            .select("*")
            .gte("updated_at", lastSync);

        if (error) {
            console.error("Erro Supabase:", error.message);
            return;
        }

        if (!data || data.length === 0) {
            console.log("Nenhuma atualização necessária");
            return;
        }

        const upsert = db.prepareSync(`
      INSERT INTO tbPerguntas
        (id, local, pergunta, status, updated_at)
      VALUES (?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        local = excluded.local,
        pergunta = excluded.pergunta,
        status = excluded.status,
        updated_at = excluded.updated_at;
    `);

        data.forEach((l) => {
            upsert.executeAsync(
                l.id,
                l.local,
                l.pergunta,
                l.status,
                l.updated_at
            );
        });

        console.log(`Sincronização concluída. ${data.length} registros atualizados.`);

    }
    catch (err) {
        console.error(err);
    }

}

export async function syncAll() {
    const now = new Date().toISOString();
    await syncTbVigilantes();
    await syncTbTipificacao();
    await syncTbArea();
    await syncTbLocal();
    await syncTbPerguntas();
    await syncRondas();
    saveLastSync(now);
}
