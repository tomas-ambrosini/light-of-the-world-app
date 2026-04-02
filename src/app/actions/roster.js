"use server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function createSystemUser(formData) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || (session.user.role !== "ADMIN" && session.user.role !== "SUPER_ADMIN")) {
      return { success: false, error: "Unauthorized." };
    }

    const first_name = formData.get("first_name");
    const last_name = formData.get("last_name");
    const role = formData.get("role");
    const email = formData.get("email");
    const password = formData.get("password");

    if (!first_name || !last_name || !role) {
      return { success: false, error: "Name and Role are required." };
    }

    let password_hash = null;
    if (password) {
      password_hash = await bcrypt.hash(password, 10);
    }

    const username = `${first_name.toLowerCase()}_${last_name.toLowerCase()}_${Date.now().toString().slice(-4)}`;

    await prisma.user.create({
      data: {
        first_name,
        last_name,
        role,
        email: email || null,
        password_hash,
        username,
        account_status: "ACTIVE"
      }
    });

    return { success: true };
  } catch (error) {
    if (error.code === 'P2002') return { success: false, error: "Email already exists." };
    return { success: false, error: "Failed to create user." };
  }
}

export async function toggleAccountStatus(userId, isCurrentlyActive) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || (session.user.role !== "ADMIN" && session.user.role !== "SUPER_ADMIN")) {
      return { success: false, error: "Unauthorized." };
    }

    await prisma.user.update({
      where: { id: userId },
      data: {
        account_status: isCurrentlyActive ? "INACTIVE" : "ACTIVE"
      }
    });

    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to toggle status." };
  }
}
