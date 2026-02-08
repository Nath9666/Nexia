import { View, Text, ScrollView, StyleSheet } from "react-native";
import { COLORS } from "../../src/constants";
import { useAuthStore } from "../../src/store";

export default function HomeScreen() {
    const { profile } = useAuthStore();

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.greeting}>
                    Bonjour, {profile?.username || "Utilisateur"} 👋
                </Text>
                <Text style={styles.subtitle}>
                    Que voulez-vous découvrir aujourd'hui ?
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Continuer</Text>
                <View style={styles.placeholder}>
                    <Text style={styles.placeholderText}>
                        Vos médias en cours apparaîtront ici
                    </Text>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Recommandations</Text>
                <View style={styles.placeholder}>
                    <Text style={styles.placeholderText}>
                        Vos recommandations personnalisées
                    </Text>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Tendances</Text>
                <View style={styles.placeholder}>
                    <Text style={styles.placeholderText}>
                        Contenu populaire du moment
                    </Text>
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
        paddingTop: 10,
    },
    greeting: {
        fontSize: 28,
        fontWeight: "bold",
        color: COLORS.text,
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 16,
        color: COLORS.textSecondary,
    },
    section: {
        padding: 20,
        paddingTop: 0,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: "600",
        color: COLORS.text,
        marginBottom: 12,
    },
    placeholder: {
        backgroundColor: COLORS.surface,
        borderRadius: 12,
        padding: 40,
        alignItems: "center",
        justifyContent: "center",
    },
    placeholderText: {
        color: COLORS.textSecondary,
        textAlign: "center",
    },
});
