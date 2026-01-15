// src/services/db.ts
import * as SQLite from "expo-sqlite";
import { Platform } from "react-native";

export const db = SQLite.openDatabaseSync("segcontrol.db");
//export const db = Platform.OS === "web" ? null : SQLite.openDatabaseSync("segcontrol.db");

export function initDatabase() {
    if (Platform.OS === "web") {
        console.warn("SQLite não suportado no Web. Usando modo em memória.");
        return;
    }
    // Cria as tabelas necessárias
    db.execAsync(`
        CREATE TABLE IF NOT EXISTS tbVigilantes(
        id INTEGER PRIMARY KEY NOT NULL,
        nome TEXT,
        funcao TEXT,
        updated_at TEXT
        );

        CREATE TABLE IF NOT EXISTS tbTipificacao (
        id INTEGER PRIMARY KEY NOT NULL,
        descricao TEXT,
        tipo TEXT,
        updated_at TEXT
        );

        CREATE TABLE IF NOT EXISTS tbArea (
        id INTEGER PRIMARY KEY NOT NULL,
        area TEXT,
        updated_at
        );

        CREATE TABLE IF NOT EXISTS tbLocal (
        id INTEGER PRIMARY KEY NOT NULL,
        area INTEGER,
        local TEXT,
        updated_at TEXT
        );
        
        CREATE TABLE IF NOT EXISTS tbPerguntas (
        id INTEGER PRIMARY KEY NOT NULL,
        local INTEGER,
        pergunta TEXT,
        status TEXT,
        updated_at TEXT
        );
        
        CREATE TABLE IF NOT EXISTS tbCheckRondas (
        id INTEGER PRIMARY KEY NOT NULL,
        ronda_id INTEGER,
        pergunta_id INTEGER,
        resposta TEXT,
        updated_at TEXT
        );
        
        CREATE TABLE IF NOT EXISTS tbRondas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        emitente INTEGER,
        lider INTEGER,
        supervisor INTEGER,
        area INTEGER,
        local INTEGER,
        tipificacao INTEGER,
        latitude REAL,
        longitude REAL,
        descricao TEXT,
        updated_at TEXT,
        created_at TEXT
        );`
    )
}

export default db;


