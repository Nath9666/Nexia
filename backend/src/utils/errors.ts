export class AppError extends Error {
    public readonly statusCode: number;
    public readonly isOperational: boolean;
    public readonly code: string;

    constructor(
        message: string,
        statusCode: number = 500,
        code: string = "INTERNAL_ERROR",
        isOperational: boolean = true
    ) {
        super(message);
        this.statusCode = statusCode;
        this.code = code;
        this.isOperational = isOperational;

        Error.captureStackTrace(this, this.constructor);
    }
}

// Pre-defined error types
export class NotFoundError extends AppError {
    constructor(message: string = "Resource not found") {
        super(message, 404, "NOT_FOUND");
    }
}

export class BadRequestError extends AppError {
    constructor(message: string = "Bad request") {
        super(message, 400, "BAD_REQUEST");
    }
}

export class UnauthorizedError extends AppError {
    constructor(message: string = "Unauthorized") {
        super(message, 401, "UNAUTHORIZED");
    }
}

export class ForbiddenError extends AppError {
    constructor(message: string = "Forbidden") {
        super(message, 403, "FORBIDDEN");
    }
}

export class ConflictError extends AppError {
    constructor(message: string = "Conflict") {
        super(message, 409, "CONFLICT");
    }
}

export class ValidationError extends AppError {
    public readonly errors: Record<string, string>[];

    constructor(
        message: string = "Validation failed",
        errors: Record<string, string>[] = []
    ) {
        super(message, 422, "VALIDATION_ERROR");
        this.errors = errors;
    }
}

export class ExternalApiError extends AppError {
    public readonly apiName: string;

    constructor(apiName: string, message: string = "External API error") {
        super(message, 502, "EXTERNAL_API_ERROR");
        this.apiName = apiName;
    }
}

export class RateLimitError extends AppError {
    constructor(message: string = "Too many requests") {
        super(message, 429, "RATE_LIMIT_EXCEEDED");
    }
}
