import { Request, Response, NextFunction } from "express";
import { AppError, ValidationError } from "../utils/errors";
import { logger } from "../utils/logger";
import { config } from "../config/environment";

export const errorHandler = (
    err: Error,
    req: Request,
    res: Response,
    _next: NextFunction
): Response => {
    // Log the error
    logger.error({
        message: err.message,
        stack: err.stack,
        path: req.path,
        method: req.method,
    });

    // Handle AppError instances
    if (err instanceof AppError) {
        const response: {
            success: boolean;
            error: {
                code: string;
                message: string;
                errors?: Record<string, string>[];
                stack?: string;
            };
        } = {
            success: false,
            error: {
                code: err.code,
                message: err.message,
            },
        };

        // Add validation errors if present
        if (err instanceof ValidationError) {
            response.error.errors = err.errors;
        }

        // Add stack trace in development
        if (config.nodeEnv === "development") {
            response.error.stack = err.stack;
        }

        return res.status(err.statusCode).json(response);
    }

    // Handle Prisma errors
    if (err.name === "PrismaClientKnownRequestError") {
        return res.status(400).json({
            success: false,
            error: {
                code: "DATABASE_ERROR",
                message: "A database error occurred",
            },
        });
    }

    // Handle unknown errors
    const statusCode = 500;
    const response: {
        success: boolean;
        error: {
            code: string;
            message: string;
            stack?: string;
        };
    } = {
        success: false,
        error: {
            code: "INTERNAL_ERROR",
            message:
                config.nodeEnv === "production"
                    ? "An unexpected error occurred"
                    : err.message,
        },
    };

    if (config.nodeEnv === "development") {
        response.error.stack = err.stack;
    }

    return res.status(statusCode).json(response);
};
