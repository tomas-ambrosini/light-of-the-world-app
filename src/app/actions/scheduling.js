"use server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function submitLeaderAvailability(dateStr, status) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return { success: false };

    const dateObj = new Date(dateStr);

    const existing = await prisma.leaderAvailability.findFirst({
      where: { leader_id: session.user.id, date: dateObj }
    });

    if (existing) {
      await prisma.leaderAvailability.update({
        where: { id: existing.id },
        data: { status }
      });
    } else {
      await prisma.leaderAvailability.create({
        data: {
          leader_id: session.user.id,
          date: dateObj,
          status
        }
      });
    }
    return { success: true };
  } catch(error) {
    return { success: false, error: "Failed to submit availability" };
  }
}

export async function processAssignment(eventId, leaderId, action) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return { success: false };

    const isAdmin = session.user.role === "ADMIN" || session.user.role === "SUPER_ADMIN";
    
    if (action === "SUGGEST" && isAdmin) {
      const existing = await prisma.eventAssignment.findFirst({
        where: { event_id: eventId, leader_id: leaderId }
      });
      if (!existing) {
        await prisma.eventAssignment.create({
          data: {
            event_id: eventId,
            leader_id: leaderId,
            assigned_by: session.user.id,
            status: "SUGGESTED"
          }
        });
      }
      return { success: true };
    }

    if (action === "CONFIRM" && !isAdmin) {
       const existing = await prisma.eventAssignment.findFirst({
        where: { event_id: eventId, leader_id: session.user.id }
      });
      if(existing) {
        await prisma.eventAssignment.update({
          where: { id: existing.id },
          data: { status: "CONFIRMED" }
        })
      }
      return { success: true };
    }

    if (action === "DECLINE" && !isAdmin) {
      const existing = await prisma.eventAssignment.findFirst({
       where: { event_id: eventId, leader_id: session.user.id }
     });
     if(existing) {
       await prisma.eventAssignment.update({
         where: { id: existing.id },
         data: { status: "DECLINED" }
       })
     }
     return { success: true };
   }

   if (action === "FORCE_CONFIRM" && isAdmin) {
      const existing = await prisma.eventAssignment.findFirst({
        where: { event_id: eventId, leader_id: leaderId }
      });
      if(existing) {
        await prisma.eventAssignment.update({
          where: { id: existing.id },
          data: { status: "CONFIRMED" }
        });
      } else {
        await prisma.eventAssignment.create({
          data: { event_id: eventId, leader_id: leaderId, assigned_by: session.user.id, status: "CONFIRMED" }
        });
      }
      return { success: true };
   }

   return { success: false, error: "Invalid Action" };
  } catch (error) {
    return { success: false };
  }
}
