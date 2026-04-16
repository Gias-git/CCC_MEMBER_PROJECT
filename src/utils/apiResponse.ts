import { Response } from 'express';
import { ApiResponseBody } from '../types';

// ── Standardized API Response Helper ──────────

export class ApiResponse {
  /**
   * Send a success response
   */
  static success<T>(
    res: Response,
    data: T,
    message: string = 'Success',
    statusCode: number = 200
  ): Response {
    const body: ApiResponseBody<T> = {
      success: true,
      statusCode,
      message,
      data,
    };
    return res.status(statusCode).json(body);
  }

  /**
   * Send a created response (201)
   */
  static created<T>(
    res: Response,
    data: T,
    message: string = 'Resource created successfully'
  ): Response {
    return ApiResponse.success(res, data, message, 201);
  }

  /**
   * Send a no-content response (204)
   */
  static noContent(res: Response, message: string = 'Resource deleted successfully'): Response {
    const body: ApiResponseBody = {
      success: true,
      statusCode: 200,
      message,
    };
    return res.status(200).json(body);
  }

  /**
   * Send an error response
   */
  static error(
    res: Response,
    message: string = 'Something went wrong',
    statusCode: number = 500,
    errors: unknown[] = []
  ): Response {
    const body: ApiResponseBody = {
      success: false,
      statusCode,
      message,
      errors: errors.length > 0 ? errors : undefined,
    };
    return res.status(statusCode).json(body);
  }
}
