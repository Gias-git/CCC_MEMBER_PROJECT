import prisma from '../config/database';
import { Prisma } from '@prisma/client';
import { NotFoundError } from '../utils/apiError';
import { CreateMemberInput, UpdateMemberInput } from '../validations/member.validation';
import { PaginatedResult, PaginationQuery } from '../types';
import { parsePaginationQuery, buildPaginationMeta } from '../utils/pagination';
import fs from 'fs';
import path from 'path';

// ── Member Service ────────────────────────────

// Fields to select (exclude sensitive data)
const memberSelect = {
  id: true,
  name: true,
  phoneNumber: true,
  whatsappNumber: true,
  imageUrl: true,
  batch: true,
  jobLocation: true,
  permanentLocation: true,
  livingLocation: true,
  industryName: true,
  jobPosition: true,
  createdAt: true,
  updatedAt: true,
  createdBy: {
    select: {
      id: true,
      name: true,
      email: true,
    },
  },
};

export class MemberService {
  /**
   * Create a new member
   */
  static async create(data: CreateMemberInput, imageUrl: string | null, userId: string) {
    const member = await prisma.member.create({
      data: {
        ...data,
        imageUrl,
        createdById: userId,
      },
      select: memberSelect,
    });

    return member;
  }

  /**
   * Get all members with pagination, search, and sorting
   */
  static async getAll(query: PaginationQuery): Promise<PaginatedResult<unknown>> {
    const { page, limit, skip, search, sortBy, order } = parsePaginationQuery(
      query,
      'createdAt'
    );

    // Build where clause for search
    const where: Prisma.MemberWhereInput = search
      ? {
          OR: [
            { name: { contains: search, mode: 'insensitive' } },
            { phoneNumber: { contains: search, mode: 'insensitive' } },
            { jobLocation: { contains: search, mode: 'insensitive' } },
            { permanentLocation: { contains: search, mode: 'insensitive' } },
            { livingLocation: { contains: search, mode: 'insensitive' } },
            { industryName: { contains: search, mode: 'insensitive' } },
            { jobPosition: { contains: search, mode: 'insensitive' } },
          ],
        }
      : {};

    // Execute count and data queries in parallel
    const [totalItems, members] = await Promise.all([
      prisma.member.count({ where }),
      prisma.member.findMany({
        where,
        select: memberSelect,
        orderBy: { [sortBy]: order },
        skip,
        take: limit,
      }),
    ]);

    const meta = buildPaginationMeta(totalItems, page, limit);

    return { data: members, meta };
  }

  /**
   * Get a single member by ID
   */
  static async getById(id: string) {
    const member = await prisma.member.findUnique({
      where: { id },
      select: memberSelect,
    });

    if (!member) {
      throw NotFoundError('Member');
    }

    return member;
  }

  /**
   * Update a member by ID
   */
  static async update(id: string, data: UpdateMemberInput, imageUrl?: string | null) {
    // Check if member exists
    const existingMember = await prisma.member.findUnique({
      where: { id },
    });

    if (!existingMember) {
      throw NotFoundError('Member');
    }

    // Build update data
    const updateData: Prisma.MemberUpdateInput = { ...data };

    if (imageUrl !== undefined && imageUrl !== null) {
      // Delete old image if it exists
      if (existingMember.imageUrl) {
        const oldImagePath = path.resolve(process.cwd(), existingMember.imageUrl);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      updateData.imageUrl = imageUrl;
    }

    const member = await prisma.member.update({
      where: { id },
      data: updateData,
      select: memberSelect,
    });

    return member;
  }

  /**
   * Delete a member by ID
   */
  static async delete(id: string) {
    // Check if member exists
    const existingMember = await prisma.member.findUnique({
      where: { id },
    });

    if (!existingMember) {
      throw NotFoundError('Member');
    }

    // Delete image file if it exists
    if (existingMember.imageUrl) {
      const imagePath = path.resolve(process.cwd(), existingMember.imageUrl);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await prisma.member.delete({ where: { id } });

    return { id };
  }
}
