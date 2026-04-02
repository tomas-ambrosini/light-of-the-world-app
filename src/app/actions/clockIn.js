"use server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function handleClockIn() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return { success: false, error: "Not authenticated" };
    }

    const userId = session.user.id;

    let event = await prisma.event.findFirst({
      orderBy: { start_time: 'desc' }
    });

    if (!event) {
      event = await prisma.event.create({
        data: {
          title: "High School Fall Series Vol 3.",
          start_time: new Date(),
          end_time: new Date(Date.now() + 1000 * 60 * 60 * 2), // 2 hours
          age_group: "HIGH_SCHOOL",
        }
      });
    }

    const existingClockIn = await prisma.leaderClockIn.findFirst({
      where: {
        leader_id: userId,
        event_id: event.id,
        clock_out_time: null
      }
    });

    if (existingClockIn) {
      const diffMs = Date.now() - existingClockIn.clock_in_time.getTime();
      const totalMinutes = Math.floor(diffMs / 60000);
      
      await prisma.leaderClockIn.update({
        where: { id: existingClockIn.id },
        data: {
          clock_out_time: new Date(),
          total_minutes_logged: totalMinutes
        }
      });
      return { success: true, message: `Clocked OUT Successfully! Logged ${totalMinutes} minute(s).` };
    } else {
      await prisma.leaderClockIn.create({
        data: {
          leader_id: userId,
          event_id: event.id,
          clock_in_time: new Date()
        }
      });
      return { success: true, message: "Clocked IN Successfully! You are now serving." };
    }
  } catch (error) {
    console.error("Clock In Error:", error);
    return { success: false, error: "Failed to clock in. Please try again." };
  }
}
