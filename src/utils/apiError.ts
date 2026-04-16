// ── Custom API Error Class ────────────────────

export class ApiError extends Error {
  public statusCode: number;
  public errors: unknown[];
  public isOperational: boolean;

  constructor(
    statusCode: number,
    message: string = 'Something went wrong',
    errors: unknown[] = [],
    isOperational: boolean = true,
    stack?: string
  ) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
    this.isOperational = isOperational;

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

// ── Common Error Factories ────────────────────

export const NotFoundError = (resource: string) =>
  new ApiError(404, `${resource} not found`);

export const UnauthorizedError = (message = 'Unauthorized access') =>
  new ApiError(401, message);

export const ForbiddenError = (message = 'Forbidden: insufficient permissions') =>
  new ApiError(403, message);

export const BadRequestError = (message: string, errors: unknown[] = []) =>
  new ApiError(400, message, errors);

export const ConflictError = (message: string) =>
  new ApiError(409, message);
