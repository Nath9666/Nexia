import {
    View,
    Text,
    TextInput,
    StyleSheet,
    FlatList,
    TouchableOpacity,
} from "react-native";
import { useState } from "react";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS, MEDIA_TYPES, MEDIA_TYPE_COLORS } from "../../src/constants";

const mediaTypeFilters = [
    { key: "all", label: "Tout", icon: "apps" },
    { key: MEDIA_TYPES.MOVIE, label: "Films", icon: "film" },
    { key: MEDIA_TYPES.SERIE, label: "Séries", icon: "television" },
    { key: MEDIA_TYPES.ANIME, label: "Anime", icon: "play-circle" },
    { key: MEDIA_TYPES.MANGA, label: "Manga", icon: "book-open" },
    { key: MEDIA_TYPES.GAME, label: "Jeux", icon: "gamepad-variant" },
    { key: MEDIA_TYPES.BOOK, label: "Livres", icon: "book" },
];

export default function SearchScreen() {
    const [query, setQuery] = useState("");
    const [selectedType, setSelectedType] = useState("all");

    return (
        <View style={styles.container}>
            <View style={styles.searchContainer}>
                <MaterialCommunityIcons
                    name="magnify"
                    size={24}
                    color={COLORS.textSecondary}
                />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Rechercher un film, série, anime..."
                    placeholderTextColor={COLORS.textSecondary}
                    value={query}
                    onChangeText={setQuery}
                />
            </View>

            <FlatList
                horizontal
                data={mediaTypeFilters}
                keyExtractor={(item) => item.key}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.filtersContainer}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={[
                            styles.filterChip,
                            selectedType === item.key &&
                                styles.filterChipActive,
                        ]}
                        onPress={() => setSelectedType(item.key)}
                    >
                        <MaterialCommunityIcons
                            name={item.icon as any}
                            size={18}
                            color={
                                selectedType === item.key
                                    ? COLORS.text
                                    : COLORS.textSecondary
                            }
                        />
                        <Text
                            style={[
                                styles.filterText,
                                selectedType === item.key &&
                                    styles.filterTextActive,
                            ]}
                        >
                            {item.label}
                        </Text>
                    </TouchableOpacity>
                )}
            />

            <View style={styles.resultsContainer}>
                <Text style={styles.placeholder}>
                    {query
                        ? "Résultats de recherche..."
                        : "Commencez à taper pour rechercher"}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    searchContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.surface,
        borderRadius: 12,
        margin: 16,
        paddingHorizontal: 16,
    },
    searchInput: {
        flex: 1,
        color: COLORS.text,
        fontSize: 16,
        paddingVertical: 14,
        marginLeft: 12,
    },
    filtersContainer: {
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    filterChip: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.surface,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        marginRight: 8,
    },
    filterChipActive: {
        backgroundColor: COLORS.primary,
    },
    filterText: {
        color: COLORS.textSecondary,
        marginLeft: 6,
        fontSize: 14,
    },
    filterTextActive: {
        color: COLORS.text,
        fontWeight: "600",
    },
    resultsContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    placeholder: {
        color: COLORS.textSecondary,
        fontSize: 16,
    },
});
