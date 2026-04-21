import React, { useContext, useState, useEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator, Pressable, Platform, SafeAreaView, TextInput, ScrollView } from 'react-native';
import { Trash2, Music, Monitor, FileText, X, Edit2, PlayCircle } from 'lucide-react-native';
import { HymnsContext } from '../../context/Hymns_Context';

// --- Internal Component: WorkspaceCard (Customized for Mobile) ---
const WorkspaceCard = ({ item, index, onRemove, onUpdate }) => {
    return (
        <View className="mb-4 rounded-xl bg-[#0f172a] border border-white/5 p-5 mx-4">
            <View className="flex-row justify-between items-center mb-4">
                <View className="flex-row items-center gap-3 flex-1">
                    <View className="w-8 h-8 rounded-full bg-sky-500/10 items-center justify-center border border-sky-500/20">
                        <Text className="text-sky-300 font-bold text-xs">{index + 1}</Text>
                    </View>
                    <View className="flex-1">
                        <Text className="text-white text-lg font-bold" numberOfLines={1}>
                            {item.title}
                        </Text>
                        <View className="bg-sky-500/10 px-2 py-0.5 rounded-full border border-sky-500/20 self-start mt-1">
                            <Text className="text-sky-300 text-[10px] font-bold">Key: {item.scale || '-'}</Text>
                        </View>
                    </View>
                </View>

                <View className="flex-row gap-2">
                    <Pressable className="p-2.5 rounded-lg bg-sky-500/20 border border-sky-500/30">
                        <FileText size={16} color="#38bdf8" />
                    </Pressable>
                    <Pressable 
                        onPress={() => onRemove(item._id || item.id)}
                        className="p-2.5 rounded-lg bg-red-500/20 border border-red-500/30"
                    >
                        <Trash2 size={16} color="#fca5a5" />
                    </Pressable>
                </View>
            </View>

            {/* Musician Notes Section (Internal Grid like Web) */}
            <View className="space-y-3">
                {(item.musitionNotes || []).map((note, nIdx) => (
                    <View key={nIdx} className="bg-black/40 p-4 rounded-xl border border-white/5 mb-3">
                        <View className="flex-row justify-between items-center mb-2">
                            <Text className="text-[10px] font-black uppercase text-gray-500 tracking-widest">Instruction</Text>
                            <Pressable onPress={() => {
                                const newNotes = item.musitionNotes.filter((_, i) => i !== nIdx);
                                onUpdate(item._id || item.id, { musitionNotes: newNotes });
                            }}>
                                <X size={14} color="#ef4444" />
                            </Pressable>
                        </View>
                        <TextInput 
                            className="text-white text-sm bg-white/5 border border-white/10 rounded-lg p-3"
                            placeholder="e.g. Soft pad intro..."
                            placeholderTextColor="#475569"
                            value={note.note}
                            multiline
                            onChangeText={(val) => {
                                const newNotes = [...item.musitionNotes];
                                newNotes[nIdx].note = val;
                                onUpdate(item._id || item.id, { musitionNotes: newNotes });
                            }}
                        />
                    </View>
                ))}

                <Pressable 
                    onPress={() => {
                        const newNotes = [...(item.musitionNotes || []), { role: 'General', note: '' }];
                        onUpdate(item._id || item.id, { musitionNotes: newNotes });
                    }}
                    className="w-full py-3 border border-dashed border-white/10 rounded-xl items-center justify-center bg-sky-500/5"
                >
                    <Text className="text-gray-500 text-xs font-bold">+ Add Instruction / Intro</Text>
                </Pressable>
            </View>
        </View>
    );
};

// --- Main Page Component ---
export default function WorkSpace() {
    const { workspace, removeFromWorkspace, updateWorkspaceHymn } = useContext(HymnsContext);

    return (
        <SafeAreaView className="flex-1 bg-[#020617]">
            <View className="px-6 pt-6 pb-4">
                <Text className="text-3xl font-bold text-white tracking-tight">Workspace</Text>
                <Text className="text-gray-500 text-sm mt-1">Manage your active setlist</Text>
            </View>

            {workspace.length === 0 ? (
                <View className="flex-1 justify-center items-center px-10">
                    <Music size={60} color="#1e293b" />
                    <Text className="text-gray-400 text-xl font-bold mt-4">Empty Setlist</Text>
                    <Text className="text-gray-600 text-center mt-2">Go to the Hymns tab and add some songs to start practicing.</Text>
                </View>
            ) : (
                <FlatList
                    data={workspace}
                    keyExtractor={(item) => item._id || item.id}
                    renderItem={({ item, index }) => (
                        <WorkspaceCard 
                            item={item} 
                            index={index}
                            onRemove={removeFromWorkspace}
                            onUpdate={updateWorkspaceHymn}
                        />
                    )}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 100, paddingTop: 10 }}
                />
            )}
        </SafeAreaView>
    );
}
