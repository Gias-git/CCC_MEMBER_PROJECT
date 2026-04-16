import { Response, NextFunction } from 'express';
import { AuthRequest, PaginationQuery } from '../types';
import { MemberService } from '../services/member.service';
import { ApiResponse } from '../utils/apiResponse';

// ── Member Controller ─────────────────────────

export class MemberController {
  /**
   * POST /api/v1/members
   * Create a new member (Admin only)
   */
  static async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const fileUrl = req.file ? `${req.file.destination}/${req.file.filename}` : null;
      const imageUrl = fileUrl || req.body.imageUrl || null;
      
      const member = await MemberService.create(req.body, imageUrl, req.user!.userId);

      return ApiResponse.created(res, member, 'Member created successfully');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/members
   * Get all members with pagination
   */
  static async getAll(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const query = req.query as unknown as PaginationQuery;
      const result = await MemberService.getAll(query);

      return ApiResponse.success(res, result, 'Members retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/members/:id
   * Get a single member by ID
   */
  static async getById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params as { id: string };
      const member = await MemberService.getById(id);

      return ApiResponse.success(res, member, 'Member retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /api/v1/members/:id
   * Update a member (Admin only)
   */
  static async update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params as { id: string };
      const fileUrl = req.file ? `${req.file.destination}/${req.file.filename}` : undefined;
      const imageUrl = fileUrl !== undefined ? fileUrl : req.body.imageUrl;
      
      const member = await MemberService.update(id, req.body, imageUrl);

      return ApiResponse.success(res, member, 'Member updated successfully');
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /api/v1/members/:id
   * Delete a member (Admin only)
   */
  static async delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params as { id: string };
      await MemberService.delete(id);

      return ApiResponse.noContent(res, 'Member deleted successfully');
    } catch (error) {
      next(error);
    }
  }
}
