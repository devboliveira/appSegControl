// src/hooks/useOnlineSync.ts
import { useEffect, useState } from "react";
import NetInfo from "@react-native-community/netinfo";
import { syncAll } from "../services/syncService";

export function useOnlineSync() {
  const [isOnline, setIsOnline] = useState<boolean>(false);

  useEffect(() => {
    // Subscribing to network changes
    const unsubscribe = NetInfo.addEventListener(state => {
      const currentlyOnline = !!state.isConnected;
      setIsOnline(currentlyOnline);

      if (currentlyOnline) {
        console.log("📶 Conexão detectada, iniciando sincronização...");
        syncAll();
      }
    });

    // Fetch initial connection status
    NetInfo.fetch().then(state => setIsOnline(!!state.isConnected));

    return () => unsubscribe();
  }, []);

  return isOnline;
}
