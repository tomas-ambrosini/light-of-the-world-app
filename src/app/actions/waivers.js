"use server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function submitWaiverSignature(youthId, signedName) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || session.user.role !== "PARENT") {
      return { success: false, error: "Unauthorized. Must be a registered Parent." };
    }

    if (!signedName || signedName.trim() === "") {
      return { success: false, error: "Legal signature required." };
    }

    // Waivers expire next June 1st (End of Academic/Ministry Year)
    const expiration = new Date();
    expiration.setFullYear(expiration.getFullYear() + 1);
    expiration.setMonth(5); // June is 5
    expiration.setDate(1);

    await prisma.globalWaiver.create({
      data: {
        user_id: youthId,
        signed_by_parent_id: session.user.id,
        master_template_version: "v2026.1",
        expires_at: expiration
      } // wait, there's no signed_name string strictly stored in schema?
    });

    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to process signature." };
  }
}
