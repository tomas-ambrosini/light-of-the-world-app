"use server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function createResource(formData) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || (session.user.role !== "ADMIN" && session.user.role !== "SUPER_ADMIN")) {
      return { success: false, error: "Unauthorized" };
    }

    const title = formData.get("title");
    const content_url = formData.get("content_url");
    const type = formData.get("type"); 
    const age_group = formData.get("age_group") || null;
    const topic = formData.get("topic") || null;
    const year = parseInt(formData.get("year")) || null;

    if (!title || !content_url || !type) {
      return { success: false, error: "Missing required fields" };
    }

    await prisma.resource.create({
      data: {
        title,
        content_url,
        type,
        age_group: age_group ? age_group : null,
        topic,
        year,
        visibility_role: "LEADER" 
      }
    });

    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to link resource." };
  }
}

export async function deleteResource(id) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || (session.user.role !== "ADMIN" && session.user.role !== "SUPER_ADMIN")) return { success: false };
    
    await prisma.resource.delete({ where: { id } });
    return { success: true };
  } catch (error) {
    return { success: false };
  }
}
