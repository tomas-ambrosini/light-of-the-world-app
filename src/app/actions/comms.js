"use server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function dispatchBroadcastMessage(formData) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || (session.user.role !== "ADMIN" && session.user.role !== "SUPER_ADMIN")) {
      return { success: false, error: "Unauthorized." };
    }

    const topic = formData.get("topic");
    const medium = formData.get("medium"); 
    const audience = formData.get("audience"); 
    const body_text = formData.get("body_text");

    if (!topic || !body_text || !audience) {
      return { success: false, error: "Subject, target, and message are required." };
    }

    await new Promise((resolve) => setTimeout(resolve, 800));

    await prisma.communicationLog.create({
      data: {
        sender_id: session.user.id,
        audience,
        topic,
        body_text,
        medium
      }
    });

    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Message Dispatch Failed." };
  }
}
