"use server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function getFullRoster() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || (session.user.role !== "ADMIN" && session.user.role !== "SUPER_ADMIN")) {
      return [];
    }
    
    // Natively fetch everything to hydrate Tanstack table client-side.
    return await prisma.user.findMany({
      orderBy: [{ role: 'asc' }, { last_name: 'asc' }],
      include: { waivers_owned: { orderBy: { signed_at: 'desc' }, take: 1 } }
    });
  } catch (err) {
    console.error(err);
    return [];
  }
}

export async function updateUserProfile(userId, payload) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || (session.user.role !== "ADMIN" && session.user.role !== "SUPER_ADMIN")) {
      return { success: false, error: "Unauthorized." };
    }

    const { first_name, last_name, email, role, account_status } = payload;
    
    await prisma.user.update({
      where: { id: userId },
      data: {
        first_name,
        last_name,
        email: email || null,
        role,
        account_status
      }
    });

    return { success: true };
  } catch (error) {
    console.error("Failed to update profile", error);
    return { success: false, error: "Database mapping failed." };
  }
}
