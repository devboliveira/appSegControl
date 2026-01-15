import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import ActionBar from "../../components/ActionBar";
import { supabase } from "../../services/supabase";
import { AlertCustom } from "../../Utils/AlertCustom";
import { styles } from "./styles";
import { themes } from "../../../global/themes";

export default function Home(){
    const navigation = useNavigation<NavigationProp<any>>();

    return(
        <View style = {styles.container}>
            <View style = {styles.bodyView}>
                <TouchableOpacity style = {styles.button} onPress={() => navigation.navigate("Ronda")}>
                    <Text style = {styles.textButton}>REGISTRO RONDA</Text>
                </TouchableOpacity>

                <TouchableOpacity style = {styles.button}>
                    <Text style = {styles.textButton}>REGISTRO VULNERABILIDADE</Text>
                </TouchableOpacity>

                <TouchableOpacity style = {styles.button}>
                    <Text style = {styles.textButton}>REGISTRO OCORRENCIA</Text>
                </TouchableOpacity>

                <TouchableOpacity style = {styles.button}>
                    <Text style = {styles.textButton}>REGISTRO DESVIOS</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}