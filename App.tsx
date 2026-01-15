import "react-native-url-polyfill/auto";
import "react-native-get-random-values";
import Routes from './src/routes/index.routes';
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from '@react-navigation/native';
import { useOnlineSync } from "./src/hooks/useOnlineSync";
import { useEffect } from "react";
import { initRealtimeSync } from "./src/services/realtimeSync";

export default function App() {

  const isOnline = useOnlineSync();

  useEffect(() => {
    // inicializa o realtime quando o app inicia
    initRealtimeSync();
  }, []);

  return (
    <NavigationContainer>
      <StatusBar style='light'/>
      <Routes />
    </NavigationContainer>
  );
}
