import { Request, Response, NextFunction } from "express";
import { verifyFirebaseToken } from "../config/firebase";
import { prisma } from "../config/database";
import { UnauthorizedError } from "../utils/errors";
import { logger } from "../utils/logger";
import { User } from "@prisma/client";

// Extend Express Request to include user
declare global {
    namespace Express {
        interface Request {
            user?: User;
            firebaseUid?: string;
        }
    }
}

export const authenticate = async (
    req: Request,
    _res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            throw new UnauthorizedError("No token provided");
        }

        const token = authHeader.split(" ")[1];

        // Verify Firebase token
        const decodedToken = await verifyFirebaseToken(token);
        req.firebaseUid = decodedToken.uid;

        // Get user from database
        const user = await prisma.user.findUnique({
            where: { firebaseUid: decodedToken.uid },
        });

        if (!user) {
            throw new UnauthorizedError("User not found");
        }

        req.user = user;
        next();
    } catch (error) {
        logger.error("Authentication error:", error);

        if (error instanceof UnauthorizedError) {
            next(error);
        } else {
            next(new UnauthorizedError("Invalid or expired token"));
        }
    }
};

// Optional authentication - doesn't throw if no token
export const optionalAuthenticate = async (
    req: Request,
    _res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return next();
        }

        const token = authHeader.split(" ")[1];
        const decodedToken = await verifyFirebaseToken(token);
        req.firebaseUid = decodedToken.uid;

        const user = await prisma.user.findUnique({
            where: { firebaseUid: decodedToken.uid },
        });

        if (user) {
            req.user = user;
        }

        next();
    } catch (error) {
        // Continue without authentication
        next();
    }
};
