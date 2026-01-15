import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Platform,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { supabase } from "../../services/supabase";
import { AlertCustom } from "../../Utils/AlertCustom";
import { styles } from "./styles";
import { themes } from "../../../global/themes";
import { syncAll } from "../../services/syncService";
import { initDatabase } from "../../services/db";

export default function Login() {
  const navigation = useNavigation<NavigationProp<any>>();
  const [varUsuario, setUsuario] = useState("");
  const [varPassword, setPassword] = useState("");
  const [varLoading, setLoading] = useState(false);

  // Inicia o banco de dados local se for mobile
  if (Platform.OS !== "web") {
    initDatabase();
  }

  async function getLogin() {
    try {
      setLoading(true);

      if (!varUsuario || !varPassword) {
        return AlertCustom.show(
          "Atenção",
          "Necessário preencher todos os campos!"
        );
      }

      const { data, error } = await supabase
        .from("tbUsers")
        .select("*")
        .eq("user", varUsuario)
        .eq("senha", varPassword)
        .single();

      if (error || !data) {
        return AlertCustom.show("Erro", "Usuário ou senha incorreto!");
      }

      await AsyncStorage.setItem("@user", JSON.stringify(data));

      syncAll();

      navigation.reset({
        routes: [{ name: "Home" }],
      });
    } catch (error) {
      AlertCustom.show(
        "Erro",
        "Não foi possível realizar o login, tente novamente mais tarde."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
      <View style={styles.container}>
        <View style={styles.topView}>
          <Text style={styles.title}>LOGIN</Text>
        </View>

        <View style={styles.midView}>
          <Text style={styles.titleInput}>USUÁRIO</Text>
          <View style={styles.boxInput}>
            <MaterialIcons name="person" size={20} color="gray" />
            <TextInput
              style={styles.input}
              value={varUsuario}
              onChangeText={setUsuario}
            />
          </View>

          <Text style={styles.titleInput}>SENHA</Text>
          <View style={styles.boxInput}>
            <MaterialIcons name="lock" size={20} color="gray" />
            <TextInput
              style={styles.input}
              placeholderTextColor={themes.colors.darkGray}
              secureTextEntry
              value={varPassword}
              onChangeText={setPassword}
            />
          </View>
        </View>

        <View style={styles.bottomView}>
          <TouchableOpacity style={styles.button} onPress={getLogin}>
            {varLoading ? (
              <ActivityIndicator color={themes.colors.white} />
            ) : (
              <Text style={styles.textButton}>ENTRAR</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
  );
}
