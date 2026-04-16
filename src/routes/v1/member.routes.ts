import { Router } from 'express';
import { MemberController } from '../../controllers/member.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { authorize } from '../../middlewares/role.middleware';
import { validate } from '../../middlewares/validate.middleware';
import { upload } from '../../config/multer';
import {
  createMemberSchema,
  updateMemberSchema,
  memberIdParamSchema,
} from '../../validations/member.validation';

// ── Member Routes ─────────────────────────────

const router = Router();

// All member routes require authentication
router.use(authenticate);

/**
 * @route   POST /api/v1/members
 * @desc    Create a new member
 * @access  Private (ADMIN only)
 */
router.post(
  '/',
  authorize('ADMIN'),
  upload.single('image'),
  validate({ body: createMemberSchema }),
  MemberController.create
);

/**
 * @route   GET /api/v1/members
 * @desc    Get all members (paginated)
 * @access  Private (ADMIN, MEMBER)
 * @query   page, limit, search, sortBy, order
 */
router.get(
  '/',
  authorize('ADMIN', 'MEMBER'),
  MemberController.getAll
);

/**
 * @route   GET /api/v1/members/:id
 * @desc    Get a single member by ID
 * @access  Private (ADMIN, MEMBER)
 */
router.get(
  '/:id',
  authorize('ADMIN', 'MEMBER'),
  validate({ params: memberIdParamSchema }),
  MemberController.getById
);

/**
 * @route   PUT /api/v1/members/:id
 * @desc    Update a member
 * @access  Private (ADMIN only)
 */
router.put(
  '/:id',
  authorize('ADMIN'),
  upload.single('image'),
  validate({ params: memberIdParamSchema, body: updateMemberSchema }),
  MemberController.update
);

/**
 * @route   DELETE /api/v1/members/:id
 * @desc    Delete a member
 * @access  Private (ADMIN only)
 */
router.delete(
  '/:id',
  authorize('ADMIN'),
  validate({ params: memberIdParamSchema }),
  MemberController.delete
);

export default router;
