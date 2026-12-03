import { NextRequest } from "next/server";

import { and, eq, ilike, or, type SQL } from "drizzle-orm";
import { db } from "@/db/drizzle";
import { users } from "@/db/schema/users";
import { requireAdmin } from "@/lib/APIs/auth";

import { ApiError } from "@/lib/APIs/api-errors";
import { adminUsersQuerySchema } from "@/lib/validations";

export async function GET(request: NextRequest) {
  try {
    await requireAdmin();

    const params = Object.fromEntries(request.nextUrl.searchParams.entries());
    const query = adminUsersQuerySchema.parse(params);

    const offset = (query.page - 1) * query.limit;
    const search = query.search ? `%${query.search}%` : null;

    // ----------------------------------------------------------
    // WHERE (RQB v2 object syntax) -> used by findMany
    // ----------------------------------------------------------
    const where = {
      ...(query.status === "active" && { status: "active" as const }),
      ...(query.status === "banned" && { status: "suspended" as const }),
      ...(query.status === "inactive" && { status: "inactive" as const }),
      ...(query.status === "suspended" && { status: "suspended" as const }),
      ...(query.role !== "all" && { role: query.role }),
      ...(search && {
        OR: [
          { email: { ilike: search } },
          { firstName: { ilike: search } },
          { lastName: { ilike: search } },
          { phone: { ilike: search } },
        ],
      }),
    };

    // ----------------------------------------------------------
    // Same filters as SQL -> used by db.$count (not part of RQB)
    // ----------------------------------------------------------
    const conditions: (SQL | undefined)[] = [];

    if (query.status === "active") conditions.push(eq(users.status, "active"));
    if (query.status === "banned" || query.status === "suspended") {
      conditions.push(eq(users.status, "suspended"));
    }
    if (query.status === "inactive") conditions.push(eq(users.status, "inactive"));
    if (query.role !== "all") conditions.push(eq(users.role, query.role));
    if (search) {
      conditions.push(
        or(
          ilike(users.email, search),
          ilike(users.firstName, search),
          ilike(users.lastName, search),
          ilike(users.phone, search),
        ),
      );
    }

    // ----------------------------------------------------------
    // ORDER BY (object syntax; key order = priority)
    // ----------------------------------------------------------
    const orderByMap = {
      newest: { createdAt: "desc" },
      oldest: { createdAt: "asc" },
      name_asc: { firstName: "asc", lastName: "asc" },
      name_desc: { firstName: "desc", lastName: "desc" },
    } as const;

    const orderBy = orderByMap[query.sort];

    // ----------------------------------------------------------
    // FETCH
    // ----------------------------------------------------------
    const [data, total] = await Promise.all([
      db.query.users.findMany({
        where,
        columns: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          phone: true,
          status: true,
          role: true,
          createdAt: true,
          updatedAt: true,
        },
        orderBy,
        limit: query.limit,
        offset,
      }),

      db.$count(users, conditions.length > 0 ? and(...conditions) : undefined),
    ]);

    const totalPages = Math.ceil(total / query.limit);

    return Response.json({
      success: true,
      data: data.map((user) => ({
        ...user,
        imageUrl: null,
        isBanned: user.status === "suspended",
      })),
      pagination: {
        page: query.page,
        limit: query.limit,
        total,
        totalPages,
        hasNextPage: query.page < totalPages,
        hasPreviousPage: query.page > 1,
      },
    });
  } catch (error) {
    if (error instanceof ApiError) {
      return Response.json(
        { success: false, message: error.message },
        { status: error.statusCode },
      );
    }

    console.error("GET /api/admin/users:", error);

    return Response.json(
      { success: false, message: "Failed to fetch users" },
      { status: 500 },
    );
  }
}