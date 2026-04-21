import React, { useState, useEffect, useContext } from 'react';
import { View, Text, FlatList, ActivityIndicator, Pressable, Platform, SafeAreaView, TextInput, Modal, ScrollView } from 'react-native';
import axios from 'axios';
import { Search, Music, Gift, Star, Sparkles, Heart, GraduationCap, Menu, BookOpen, PlusCircle, Radio, X, Check, Edit2, PlayCircle, FileText } from 'lucide-react-native';
import { getApiBaseUrl } from '../../utils/apiBase';
import { HymnsContext } from '../../context/Hymns_Context';

// --- Internal Component: HymnCard (Matching Web Mobile View) ---
const HymnCard = ({ hymn, index, isAdded, onAdd, onOpenLyrics }) => {
    return (
        <View className="mb-4 rounded-xl bg-[#0f172a] border border-white/5 p-4 mx-4 shadow-lg">
            {/* Top Row: Index, Icon, Title */}
            <View className="flex-row items-center mb-4">
                <Text className="text-gray-500 text-[10px] font-bold mr-2">{String(index + 1).padStart(2, '0')}</Text>
                <Music size={14} color="#9ca3af" className="mr-2" />
                <Text className="text-white text-[16px] font-bold flex-1" numberOfLines={1}>
                    {hymn.title}
                </Text>
            </View>

            {/* Middle Row: Transpose/Font Controls (Visual placeholders like Web) */}
            <View className="flex-row items-center gap-3 mb-5">
                <View className="w-8 h-8 rounded-full bg-[#1e293b] items-center justify-center border border-white/5">
                    <Text className="text-gray-400 text-sm">-</Text>
                </View>
                <View className="flex-row items-center bg-[#1e293b] rounded-full px-3 py-1 gap-4 border border-white/5">
                    <Text className="text-gray-400 text-xs">-</Text>
                    <Text className="text-emerald-400 text-xs">+</Text>
                </View>
            </View>

            {/* Bottom Row: Action Buttons (Equal Width) */}
            <View className="flex-row items-center gap-2">
                <Pressable
                    onPress={() => onAdd(hymn)}
                    className={`flex-1 py-2.5 rounded-lg items-center justify-center border ${
                        isAdded ? 'bg-emerald-500/20 border-emerald-500/30' : 'bg-[#1e293b] border-white/5'
                    }`}
                >
                    <Check size={18} color={isAdded ? "#34d399" : "#4b5563"} />
                </Pressable>

                <Pressable className="flex-1 py-2.5 rounded-lg items-center justify-center bg-[#1e293b] border border-white/5">
                    <Edit2 size={16} color="#9ca3af" />
                </Pressable>

                <Pressable className="flex-[1.5] py-2.5 rounded-lg items-center justify-center bg-[#1e293b] border border-white/5 flex-row gap-2">
                    <PlayCircle size={16} color="#4b5563" />
                    <Text className="text-gray-500 text-xs font-bold uppercase tracking-wider">Listen</Text>
                </Pressable>

                <Pressable 
                    onPress={() => onOpenLyrics(hymn)}
                    className="flex-[1.5] py-2.5 rounded-lg items-center justify-center bg-[#1e293b] border border-white/5 flex-row gap-2"
                >
                    <FileText size={16} color="#9ca3af" />
                    <Text className="text-gray-400 text-xs font-bold uppercase tracking-wider">lyrics</Text>
                </Pressable>
            </View>
        </View>
    );
};

// --- Main Page Component ---
export default function Category_Hymns() {
    const [hymns, setHymns] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('all');
    const [showSearchBar, setShowSearchBar] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const { addToWorkspace, isHymnInWorkspace } = useContext(HymnsContext);

    useEffect(() => {
        const fetchHymns = async () => {
            try {
                const response = await axios.get(`${getApiBaseUrl()}/hymns`);
                const data = Array.isArray(response.data) ? response.data : response.data.hymns || response.data.data || [];
                setHymns(data);
            } catch (error) {
                console.error("Failed to fetch hymns:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchHymns();
    }, []);

    const filteredHymns = hymns.filter(hymn => {
        const matchesSearch = hymn.title?.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesTab = activeTab === 'all' || (hymn.party && hymn.party.includes(activeTab));
        return matchesSearch && matchesTab;
    });

    const categories = [
        { id: 'all', label: 'AllHymns', icon: Music },
        { id: 'christmass', label: 'Christmas', icon: Gift },
        { id: 'prayertimes', label: 'PrayerTimes', icon: Star },
        { id: 'praise', label: 'Praise', icon: Sparkles },
        { id: 'cross', label: 'Cross', icon: Heart },
        { id: 'kids', label: 'Kids', icon: GraduationCap },
    ];

    const renderHeader = () => (
        <View className="mb-6">
            {/* Navbar Area */}
            <View className="flex-row justify-between items-center px-6 pt-6 pb-4">
                <Text className="text-3xl font-bold tracking-tight text-[#38bdf8]">
                    Praise<Text className="text-[#3b82f6]">Team</Text>
                </Text>
                <Menu size={28} color="#fff" />
            </View>

            {/* Search Toggle */}
            <View className="items-center mb-8">
                <Pressable 
                    onPress={() => setShowSearchBar(!showSearchBar)}
                    className={`w-12 h-12 rounded-full border items-center justify-center transition-all ${
                        showSearchBar ? 'bg-red-500/10 border-red-500/20' : 'bg-white/5 border-white/20'
                    }`}
                >
                    {showSearchBar ? <X size={20} color="#f87171" /> : <Search size={20} color="#9ca3af" />}
                </Pressable>
            </View>

            {/* Search Bar (Conditional) */}
            {showSearchBar && (
                <View className="px-6 mb-8">
                    <View className="bg-white/5 border border-white/10 rounded-full px-5 py-3">
                        <TextInput 
                            placeholder="Search hymns..."
                            placeholderTextColor="#64748b"
                            className="text-white text-base"
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            autoFocus
                        />
                    </View>
                </View>
            )}

            {/* Categories Grid (Matching your 2-column screenshot style) */}
            {!showSearchBar && (
                <View className="flex-row flex-wrap justify-center gap-3 px-4 mb-8">
                    {categories.map((cat) => {
                        const Icon = cat.icon;
                        const isActive = activeTab === cat.id;
                        return (
                            <Pressable
                                key={cat.id}
                                onPress={() => setActiveTab(cat.id)}
                                className={`flex-row items-center gap-2 px-6 py-3.5 rounded-xl border ${
                                    isActive 
                                    ? 'bg-sky-500/20 border-sky-400/50 shadow-[0_0_15px_rgba(56,189,248,0.2)]' 
                                    : 'bg-white/5 border-white/10'
                                }`}
                            >
                                <Icon size={18} color={isActive ? '#7dd3fc' : '#9ca3af'} />
                                <Text className={`font-bold text-[14px] ${isActive ? 'text-sky-200' : 'text-gray-400'}`}>
                                    {cat.label}
                                </Text>
                            </Pressable>
                        );
                    })}
                </View>
            )}

            {/* Admin Action Buttons (Stacked on Right like Web) */}
            <View className="items-end gap-3 px-6 mb-8">
                <View className="flex-row items-center gap-3">
                    <Pressable className="flex-row items-center gap-2 px-5 py-2.5 rounded-full border border-sky-500/30 bg-sky-500/10">
                        <BookOpen size={18} color="#38bdf8" />
                        <Text className="text-sky-400 font-bold text-sm">Bible Search</Text>
                    </Pressable>

                    <Pressable className="flex-row items-center gap-2 px-6 py-2.5 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.5)]">
                        <PlusCircle size={18} color="#000" />
                        <Text className="text-black font-black text-sm">newHymn</Text>
                    </Pressable>
                </View>

                <Pressable className="flex-row items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10">
                    <Radio size={16} color="#9ca3af" />
                    <Text className="text-gray-400 font-bold text-sm">Live Session</Text>
                </Pressable>
            </View>
        </View>
    );

    return (
        <SafeAreaView className="flex-1 bg-[#020617]">
            {loading ? (
                <View className="flex-1 justify-center items-center">
                    <ActivityIndicator size="large" color="#38bdf8" />
                </View>
            ) : (
                <FlatList
                    data={filteredHymns}
                    keyExtractor={(item) => item._id || item.id}
                    renderItem={({ item, index }) => (
                        <HymnCard 
                            hymn={item} 
                            index={index}
                            isAdded={isHymnInWorkspace(item._id || item.id)}
                            onAdd={() => addToWorkspace(item)}
                            onOpenLyrics={() => console.log("Lyrics modal logic here")}
                        />
                    )}
                    ListHeaderComponent={renderHeader}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 100 }}
                />
            )}
        </SafeAreaView>
    );
}
