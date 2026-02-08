import { Response } from "express";

interface ApiResponse<T> {
    success: boolean;
    data?: T;
    message?: string;
    error?: {
        code: string;
        message: string;
        details?: unknown;
    };
    meta?: {
        page?: number;
        limit?: number;
        total?: number;
        totalPages?: number;
    };
}

export const sendSuccess = <T>(
    res: Response,
    data: T,
    message?: string,
    statusCode: number = 200,
    meta?: ApiResponse<T>["meta"]
): Response => {
    const response: ApiResponse<T> = {
        success: true,
        data,
        message,
        meta,
    };
    return res.status(statusCode).json(response);
};

export const sendCreated = <T>(
    res: Response,
    data: T,
    message: string = "Resource created successfully"
): Response => {
    return sendSuccess(res, data, message, 201);
};

export const sendNoContent = (res: Response): Response => {
    return res.status(204).send();
};

export const sendError = (
    res: Response,
    code: string,
    message: string,
    statusCode: number = 500,
    details?: unknown
): Response => {
    const response: ApiResponse<null> = {
        success: false,
        error: {
            code,
            message,
            details,
        },
    };
    return res.status(statusCode).json(response);
};

export const sendPaginated = <T>(
    res: Response,
    data: T[],
    page: number,
    limit: number,
    total: number,
    message?: string
): Response => {
    return sendSuccess(res, data, message, 200, {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
    });
};
