import { View, Text, ScrollView, StyleSheet } from "react-native";
import { COLORS } from "../../src/constants";

export default function StatsScreen() {
    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Vos Statistiques</Text>
            </View>

            <View style={styles.statsGrid}>
                <View style={styles.statCard}>
                    <Text style={styles.statValue}>0h</Text>
                    <Text style={styles.statLabel}>Aujourd'hui</Text>
                </View>
                <View style={styles.statCard}>
                    <Text style={styles.statValue}>0h</Text>
                    <Text style={styles.statLabel}>Cette semaine</Text>
                </View>
                <View style={styles.statCard}>
                    <Text style={styles.statValue}>0h</Text>
                    <Text style={styles.statLabel}>Ce mois</Text>
                </View>
                <View style={styles.statCard}>
                    <Text style={styles.statValue}>0</Text>
                    <Text style={styles.statLabel}>Total médias</Text>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Répartition par type</Text>
                <View style={styles.placeholder}>
                    <Text style={styles.placeholderText}>
                        Graphique de distribution
                    </Text>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Activité</Text>
                <View style={styles.placeholder}>
                    <Text style={styles.placeholderText}>
                        Heatmap d'activité
                    </Text>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Genres favoris</Text>
                <View style={styles.placeholder}>
                    <Text style={styles.placeholderText}>Top genres</Text>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: COLORS.text,
    },
    statsGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        padding: 10,
    },
    statCard: {
        width: "50%",
        padding: 10,
    },
    statCardInner: {
        backgroundColor: COLORS.surface,
        borderRadius: 16,
        padding: 20,
        alignItems: "center",
    },
    statValue: {
        fontSize: 32,
        fontWeight: "bold",
        color: COLORS.primary,
        backgroundColor: COLORS.surface,
        borderRadius: 16,
        padding: 20,
        textAlign: "center",
        overflow: "hidden",
    },
    statLabel: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginTop: 8,
        textAlign: "center",
    },
    section: {
        padding: 20,
        paddingTop: 10,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: "600",
        color: COLORS.text,
        marginBottom: 12,
    },
    placeholder: {
        backgroundColor: COLORS.surface,
        borderRadius: 16,
        padding: 40,
        alignItems: "center",
    },
    placeholderText: {
        color: COLORS.textSecondary,
    },
});
