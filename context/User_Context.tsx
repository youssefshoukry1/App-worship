import React, { createContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const UserContext = createContext();

export default function UserContextProvider({ children }) {
  const [isLogin, setLogin] = useState(null);
  const [UserRole, setUserRole] = useState(null);
  const [user_id, setUser_id] = useState(null);
  const [churchId, setChurchId] = useState(null);
  const [HymnIds, setHymnIds] = useState([]);
  const [UserStatus, setUserStatus] = useState(null);
  const [vocalsMode, setVocalsMode] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const [
          token,
          role,
          id,
          church,
          hymns,
          status,
          mode
        ] = await Promise.all([
          AsyncStorage.getItem("user_Taspe7_Token"),
          AsyncStorage.getItem("user_Taspe7_Role"),
          AsyncStorage.getItem("user_Taspe7_ID"),
          AsyncStorage.getItem("user_Taspe7_ChurchId"),
          AsyncStorage.getItem("user_Taspe7_HymnIds"),
          AsyncStorage.getItem("user_Taspe7_Status"),
          AsyncStorage.getItem("vocalsMode"),
        ]);

        setLogin(token);
        setUserRole(role?.trim());
        setUser_id(id);
        setChurchId(church);
        setHymnIds(hymns ? JSON.parse(hymns) : []);
        setUserStatus(status?.trim());
        setVocalsMode(mode === 'true');
        setIsReady(true);
      } catch (e) {
        console.error("Failed to load user data", e);
        setIsReady(true);
      }
    };
    loadUserData();
  }, []);

  // Expose setter functions that also update AsyncStorage
  const updateLogin = async (val) => {
    setLogin(val);
    if (val) await AsyncStorage.setItem("user_Taspe7_Token", val);
    else await AsyncStorage.removeItem("user_Taspe7_Token");
  };

  const updateVocalsMode = async (val) => {
    setVocalsMode(val);
    await AsyncStorage.setItem("vocalsMode", String(val));
  };

  if (!isReady) return null; // or a loading spinner

  return (
    <UserContext.Provider value={{ 
      isLogin, setLogin: updateLogin, 
      UserRole, setUserRole, 
      user_id, setUser_id, 
      churchId, setChurchId, 
      HymnIds, setHymnIds, 
      vocalsMode, setVocalsMode: updateVocalsMode, 
      UserStatus, setUserStatus 
    }}>
      {children}
    </UserContext.Provider>
  );
}
