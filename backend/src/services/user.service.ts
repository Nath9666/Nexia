import { prisma } from "../config/database";
import { CreateUserDto, UpdateUserDto } from "../types";
import { ConflictError, NotFoundError } from "../utils/errors";
import { User } from "@prisma/client";

export class UserService {
    /**
     * Create a new user
     */
    async createUser(data: CreateUserDto): Promise<User> {
        // Check if user already exists
        const existingUser = await prisma.user.findFirst({
            where: {
                OR: [
                    { firebaseUid: data.firebaseUid },
                    { email: data.email },
                    { username: data.username },
                ],
            },
        });

        if (existingUser) {
            if (existingUser.firebaseUid === data.firebaseUid) {
                throw new ConflictError("User already exists");
            }
            if (existingUser.email === data.email) {
                throw new ConflictError("Email already in use");
            }
            if (existingUser.username === data.username) {
                throw new ConflictError("Username already taken");
            }
        }

        return prisma.user.create({
            data: {
                firebaseUid: data.firebaseUid,
                username: data.username,
                email: data.email,
                avatarUrl: data.avatarUrl,
            },
        });
    }

    /**
     * Get user by ID
     */
    async getUserById(id: string): Promise<User> {
        const user = await prisma.user.findUnique({
            where: { id },
        });

        if (!user) {
            throw new NotFoundError("User not found");
        }

        return user;
    }

    /**
     * Get user by Firebase UID
     */
    async getUserByFirebaseUid(firebaseUid: string): Promise<User | null> {
        return prisma.user.findUnique({
            where: { firebaseUid },
        });
    }

    /**
     * Update user
     */
    async updateUser(id: string, data: UpdateUserDto): Promise<User> {
        // Check if username is taken
        if (data.username) {
            const existingUser = await prisma.user.findFirst({
                where: {
                    username: data.username,
                    NOT: { id },
                },
            });

            if (existingUser) {
                throw new ConflictError("Username already taken");
            }
        }

        return prisma.user.update({
            where: { id },
            data,
        });
    }

    /**
     * Delete user
     */
    async deleteUser(id: string): Promise<void> {
        await prisma.user.delete({
            where: { id },
        });
    }

    /**
     * Check if username is available
     */
    async isUsernameAvailable(username: string): Promise<boolean> {
        const user = await prisma.user.findUnique({
            where: { username },
        });
        return !user;
    }
}

export const userService = new UserService();
