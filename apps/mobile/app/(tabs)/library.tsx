import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
} from "react-native";
import { useState } from "react";
import { COLORS, TRACKING_STATUS } from "../../src/constants";
import { useTrackingStore } from "../../src/store";

const statusFilters = [
    { key: "all", label: "Tout" },
    { key: TRACKING_STATUS.ONGOING, label: "En cours" },
    { key: TRACKING_STATUS.PLANNED, label: "Planifié" },
    { key: TRACKING_STATUS.COMPLETED, label: "Terminé" },
    { key: TRACKING_STATUS.DROPPED, label: "Abandonné" },
];

export default function LibraryScreen() {
    const [selectedStatus, setSelectedStatus] = useState("all");
    const { items, isLoading } = useTrackingStore();

    return (
        <View style={styles.container}>
            <FlatList
                horizontal
                data={statusFilters}
                keyExtractor={(item) => item.key}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.filtersContainer}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={[
                            styles.filterChip,
                            selectedStatus === item.key &&
                                styles.filterChipActive,
                        ]}
                        onPress={() => setSelectedStatus(item.key)}
                    >
                        <Text
                            style={[
                                styles.filterText,
                                selectedStatus === item.key &&
                                    styles.filterTextActive,
                            ]}
                        >
                            {item.label}
                        </Text>
                    </TouchableOpacity>
                )}
            />

            <View style={styles.content}>
                {items.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyTitle}>Bibliothèque vide</Text>
                        <Text style={styles.emptySubtitle}>
                            Commencez à ajouter des médias pour les retrouver
                            ici
                        </Text>
                    </View>
                ) : (
                    <Text style={styles.placeholder}>Liste des médias...</Text>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    filtersContainer: {
        padding: 16,
    },
    filterChip: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
        backgroundColor: COLORS.surface,
        marginRight: 8,
    },
    filterChipActive: {
        backgroundColor: COLORS.primary,
    },
    filterText: {
        color: COLORS.textSecondary,
        fontSize: 14,
    },
    filterTextActive: {
        color: COLORS.text,
        fontWeight: "600",
    },
    content: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    emptyState: {
        alignItems: "center",
        padding: 40,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: "600",
        color: COLORS.text,
        marginBottom: 8,
    },
    emptySubtitle: {
        color: COLORS.textSecondary,
        textAlign: "center",
    },
    placeholder: {
        color: COLORS.textSecondary,
    },
});
