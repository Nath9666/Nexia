import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { signOut } from "firebase/auth";
import { auth } from "../../src/config/firebase";
import { useAuthStore } from "../../src/store";
import { COLORS } from "../../src/constants";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function ProfileScreen() {
    const { profile } = useAuthStore();

    const handleLogout = () => {
        Alert.alert(
            "Déconnexion",
            "Êtes-vous sûr de vouloir vous déconnecter ?",
            [
                { text: "Annuler", style: "cancel" },
                {
                    text: "Déconnexion",
                    style: "destructive",
                    onPress: () => signOut(auth),
                },
            ]
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.avatar}>
                    <MaterialCommunityIcons
                        name="account"
                        size={48}
                        color={COLORS.text}
                    />
                </View>
                <Text style={styles.username}>
                    {profile?.username || "Utilisateur"}
                </Text>
                <Text style={styles.email}>{profile?.email}</Text>
            </View>

            <View style={styles.section}>
                <TouchableOpacity style={styles.menuItem}>
                    <MaterialCommunityIcons
                        name="account-edit"
                        size={24}
                        color={COLORS.text}
                    />
                    <Text style={styles.menuText}>Modifier le profil</Text>
                    <MaterialCommunityIcons
                        name="chevron-right"
                        size={24}
                        color={COLORS.textSecondary}
                    />
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem}>
                    <MaterialCommunityIcons
                        name="cog"
                        size={24}
                        color={COLORS.text}
                    />
                    <Text style={styles.menuText}>Paramètres</Text>
                    <MaterialCommunityIcons
                        name="chevron-right"
                        size={24}
                        color={COLORS.textSecondary}
                    />
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem}>
                    <MaterialCommunityIcons
                        name="bell"
                        size={24}
                        color={COLORS.text}
                    />
                    <Text style={styles.menuText}>Notifications</Text>
                    <MaterialCommunityIcons
                        name="chevron-right"
                        size={24}
                        color={COLORS.textSecondary}
                    />
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem}>
                    <MaterialCommunityIcons
                        name="help-circle"
                        size={24}
                        color={COLORS.text}
                    />
                    <Text style={styles.menuText}>Aide</Text>
                    <MaterialCommunityIcons
                        name="chevron-right"
                        size={24}
                        color={COLORS.textSecondary}
                    />
                </TouchableOpacity>
            </View>

            <TouchableOpacity
                style={styles.logoutButton}
                onPress={handleLogout}
            >
                <MaterialCommunityIcons
                    name="logout"
                    size={24}
                    color={COLORS.error}
                />
                <Text style={styles.logoutText}>Déconnexion</Text>
            </TouchableOpacity>

            <Text style={styles.version}>Nexia v1.0.0</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        alignItems: "center",
        padding: 30,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: COLORS.surface,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 16,
    },
    username: {
        fontSize: 24,
        fontWeight: "bold",
        color: COLORS.text,
    },
    email: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginTop: 4,
    },
    section: {
        backgroundColor: COLORS.surface,
        marginHorizontal: 16,
        borderRadius: 16,
        overflow: "hidden",
    },
    menuItem: {
        flexDirection: "row",
        alignItems: "center",
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.surfaceLight,
    },
    menuText: {
        flex: 1,
        fontSize: 16,
        color: COLORS.text,
        marginLeft: 12,
    },
    logoutButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 30,
        marginHorizontal: 16,
        padding: 16,
        backgroundColor: COLORS.surface,
        borderRadius: 16,
    },
    logoutText: {
        fontSize: 16,
        color: COLORS.error,
        marginLeft: 8,
        fontWeight: "600",
    },
    version: {
        textAlign: "center",
        color: COLORS.textSecondary,
        marginTop: "auto",
        marginBottom: 20,
    },
});
