import React, { createContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const HymnsContext = createContext();

export default function HymnsContextProvider({ children }) {
    const [workspace, setWorkspace] = useState([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const loadWorkspace = async () => {
            try {
                const saved = await AsyncStorage.getItem('workspace');
                if (saved) {
                    setWorkspace(JSON.parse(saved));
                }
            } catch (e) {
                console.error("Failed to parse workspace from AsyncStorage", e);
            } finally {
                setIsLoaded(true);
            }
        };
        loadWorkspace();
    }, []);

    useEffect(() => {
        if (isLoaded) {
            AsyncStorage.setItem('workspace', JSON.stringify(workspace)).catch(console.error);
        }
    }, [workspace, isLoaded]);

    const isHymnInWorkspace = (id) => {
        return workspace.some(h => h._id === id);
    };

    const addToWorkspace = (hymn) => {
        if (!isHymnInWorkspace(hymn._id)) {
            setWorkspace(prev => [...prev, hymn]);
            return true;
        }
        return false;
    };

    const removeFromWorkspace = (id) => {
        setWorkspace(prev => prev.filter(h => h._id !== id));
    };

    const updateWorkspaceHymn = (id, updates) => {
        setWorkspace(prev => prev.map(h => h._id === id ? { ...h, ...updates } : h));
    };

    return (
        <HymnsContext.Provider value={{ workspace, addToWorkspace, removeFromWorkspace, isHymnInWorkspace, updateWorkspaceHymn }}>
            {children}
        </HymnsContext.Provider>
    );
}
