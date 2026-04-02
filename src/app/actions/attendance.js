"use server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function toggleAttendance(youthId, eventId, isPresent) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return { success: false, error: "Unauthorized" };

    if (isPresent) {
      await prisma.participantAttendance.create({
        data: {
          participant_id: youthId,
          event_id: eventId,
          check_in_time: new Date()
        }
      });
    } else {
      await prisma.participantAttendance.deleteMany({
        where: {
          participant_id: youthId,
          event_id: eventId,
        }
      });
    }

    return { success: true };
  } catch (error) {
    console.error("Attendance toggle error:", error);
    return { success: false, error: "Failed to update attendance." };
  }
}
