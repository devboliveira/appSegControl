import React, { useEffect, useState } from "react";
import { View, Text, Button, TouchableOpacity, TextInput, ActivityIndicator, ScrollView } from "react-native";
import db from "../../services/db";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Location from "expo-location";
import { supabase } from "../../services/supabase";
import { Picker } from "@react-native-picker/picker";
import NetInfo from "@react-native-community/netinfo";
import { AlertCustom } from "../../Utils/AlertCustom";
import { themes } from "../../../global/themes";
import { styles } from "./style";
import { Dropdown } from "react-native-element-dropdown";

export default function Ronda() {

  const [emitente, setEmitente] = useState<number | null>(null);
  const [lider, setLider] = useState<number | null>(null);
  const [supervisor, setSupervisor] = useState<number | null>(null);
  const [area, setArea] = useState<number | null>(null);
  const [local, setLocal] = useState<number | null>(null);
  const [tipificacao, setTipificacao] = useState<number | null>(null);
  const [descricao, setDescricao] = useState("");
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);

  const [vigilantes, setVigilantes] = useState<any[]>([]);
  const [areas, setAreas] = useState<any[]>([]);
  const [locais, setLocais] = useState<any[]>([]);
  const [tipificacoes, setTipificacoes] = useState<any[]>([]);
  const [lideres, setLideres] = useState<any[]>([]);
  const [supervisores, setSupervisores] = useState<any[]>([]);

  useEffect(() => {
    carregarDados()
  }, []);

  async function carregarDados() {
    const state = await NetInfo.fetch();

    if (state.isConnected) {
      console.log("📡 Online, carregando do Supabase...");
      try {
        const { data: vig } = await supabase.from("tbVigilantes").select("id, nome").eq('status', 'ATIVO');
        const { data: area } = await supabase.from("tbArea").select("id, descricao");
        const { data: local } = await supabase.from("tbLocal").select("id, descricao");
        const { data: tip } = await supabase.from("tbTipificacao").select("id, descricao");
        const { data: lid } = await supabase.from("tbVigilantes").select("id, nome").eq('status', 'ATIVO').eq('funcao', 'LIDER');
        const { data: sup } = await supabase.from("tbVigilantes").select("id, nome").eq('status', 'ATIVO').eq('funcao', 'SUPERVISOR');

        setVigilantes(vig || []);
        setAreas(area || []);
        setLocais(local || []);
        setTipificacoes(tip || []);
        setLideres(lid || []);
        setSupervisores(sup || []);

      } catch (err) {
        console.error(err);
        AlertCustom.show("Erro", "Falha ao carregar os dados do servidor");
      }
    } else {
      console.log("Offline, carregando do SQLite...");
      setVigilantes(db.getAllSync("SELECT * FROM tbVigilantes") || []);
      setAreas(db.getAllSync("SELECT * FROM tbArea") || []);
      setLocais(db.getAllSync("SELECT * FROM tbLocal") || []);
      setTipificacoes(db.getAllSync("SELECT * FROM tbTipificacao") || []);
      setLideres(db.getAllSync("SELECT * FROM tbVigilantes WHERE funcao = 'LIDER' AND status = 'ATIVO'") || []);
      setSupervisores(db.getAllSync("SELECT * FROM tbVigilantes WHERE funcao = 'SUPERVISOR' AND status = 'ATIVO'") || []);
    }
  }

  async function pegarLocalizacao() {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      AlertCustom.show("Permissão negada", "É necessário permitir acesso à localização.");
      return;
    }

    let location = await Location.getCurrentPositionAsync({});
    setLatitude(location.coords.latitude);
    setLongitude(location.coords.longitude);
  }

  return (
    <View style={styles.container}>
      <ScrollView>
        <Text style={styles.title}>EMITENTE</Text>
        <View style={styles.boxInput}>
          <Dropdown
            style={{ width: '100%' }}
            data={vigilantes}
            labelField="nome"
            valueField="id"
            placeholder="Selecione um item..."
            placeholderStyle={{ color: themes.colors.darkGray, fontStyle: 'italic' }}
            search
            searchPlaceholder="Pesquisar..."
            onChange={setEmitente}
          />
        </View>

        <Text style={styles.title}>LÍDER DO TURNO</Text>
        <View style={styles.boxInput}>
          <Dropdown
            style={{ width: '100%' }}
            data={lideres}
            labelField="nome"
            valueField="id"
            placeholder="Selecione um item..."
            placeholderStyle={{ color: themes.colors.darkGray, fontStyle: 'italic' }}
            search
            searchPlaceholder="Pesquisar..."
            onChange={setEmitente}
          />
        </View>
        <Picker selectedValue={lider} onValueChange={setLider} placeholder="Selecione uma opção...">
          <Picker.Item label="Selecione" value={null} />
          {vigilantes.map((v) => (
            <Picker.Item key={v.id} label={v.nome} value={v.id} />
          ))}
        </Picker>

        <Text style={styles.title}>Supervisor</Text>
        <Picker selectedValue={supervisor} onValueChange={setSupervisor}>
          <Picker.Item label="Selecione" value={null} />
          {vigilantes.map((v) => (
            <Picker.Item key={v.id} label={v.nome} value={v.id} />
          ))}
        </Picker>

        <Text style={styles.title}>Área</Text>
        <Picker selectedValue={area} onValueChange={setArea}>
          <Picker.Item label="Selecione" value={null} />
          {areas.map((a) => (
            <Picker.Item key={a.id} label={a.descricao} value={a.id} />
          ))}
        </Picker>

        <Text style={styles.title}>Local</Text>
        <Picker selectedValue={local} onValueChange={setLocal}>
          <Picker.Item label="Selecione" value={null} />
          {locais.map((l) => (
            <Picker.Item key={l.id} label={l.descricao} value={l.id} />
          ))}
        </Picker>

        <Text style={styles.title}>Tipificação</Text>
        <Picker selectedValue={tipificacao} onValueChange={setTipificacao}>
          <Picker.Item label="Selecione" value={null} />
          {tipificacoes.map((t) => (
            <Picker.Item key={t.id} label={t.descricao} value={t.id} />
          ))}
        </Picker>

        <Text style={styles.title}>Descrição</Text>
        <TextInput
          style={styles.input}
          value={descricao}
          onChangeText={setDescricao}
          placeholder="Digite uma observação"
        />

        <Button title="Salvar Ronda" />
      </ScrollView>
    </View>
  )
}

