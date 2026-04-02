"use server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function submitCareNote(formData) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || (session.user.role !== "LEADER" && session.user.role !== "ADMIN" && session.user.role !== "SUPER_ADMIN")) {
      return { success: false, error: "Unauthorized" };
    }

    const youth_id = formData.get("youth_id");
    const note_category = formData.get("note_category");
    const note_text = formData.get("note_text");
    const requires_admin_attention = formData.get("requires_admin_attention") === "on";

    if (!youth_id || !note_text) {
      return { success: false, error: "Missing required fields" };
    }

    await prisma.userNote.create({
      data: {
        user_id: youth_id,
        author_id: session.user.id,
        note_category,
        note_text,
        requires_admin_attention
      }
    });

    return { success: true };
  } catch(error) {
    console.error(error);
    return { success: false, error: "Failed to log care note." };
  }
}

export async function editCareNote(noteId, payload) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return { success: false, error: "Unauthorized" };

    const note = await prisma.userNote.findUnique({ where: { id: noteId } });
    if (!note) return { success: false, error: "Note not found." };
    
    // Privacy Engine Check
    const isAdmin = session.user.role === "ADMIN" || session.user.role === "SUPER_ADMIN";
    if (!isAdmin && note.author_id !== session.user.id) {
      return { success: false, error: "You do not have permission to edit this pastoral record." };
    }

    await prisma.userNote.update({
      where: { id: noteId },
      data: {
        note_text: payload.note_text,
        note_category: payload.note_category,
        requires_admin_attention: payload.requires_admin_attention,
        is_edited: true
      }
    });

    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to edit care note." };
  }
}

export async function deleteCareNote(noteId) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return { success: false, error: "Unauthorized" };

    const note = await prisma.userNote.findUnique({ where: { id: noteId } });
    if (!note) return { success: false, error: "Note not found." };
    
    const isAdmin = session.user.role === "ADMIN" || session.user.role === "SUPER_ADMIN";
    if (!isAdmin && note.author_id !== session.user.id) {
      return { success: false, error: "You cannot delete a record you did not author." };
    }

    await prisma.userNote.delete({
      where: { id: noteId }
    });

    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to delete care note." };
  }
}
