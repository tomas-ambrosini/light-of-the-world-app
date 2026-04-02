"use server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function createEvent(formData) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || (session.user.role !== "ADMIN" && session.user.role !== "SUPER_ADMIN")) {
      return { success: false, error: "Unauthorized. Admin access required." };
    }

    const title = formData.get("title");
    const dateStr = formData.get("date");
    const startTimeStr = formData.get("start_time");
    const endTimeStr = formData.get("end_time");
    const ageGroup = formData.get("age_group");

    if (!title || !dateStr || !startTimeStr || !endTimeStr || !ageGroup) {
      return { success: false, error: "Missing required fields." };
    }

    const startDateTime = new Date(`${dateStr}T${startTimeStr}`);
    const endDateTime = new Date(`${dateStr}T${endTimeStr}`);

    const newEvent = await prisma.event.create({
      data: {
        title,
        start_time: startDateTime,
        end_time: endDateTime,
        age_group: ageGroup,
      }
    });

    return { success: true, eventId: newEvent.id };
  } catch (error) {
    console.error("Create Event Error:", error);
    return { success: false, error: "Failed to create event" };
  }
}

export async function getRecentEvents() {
  try {
    const events = await prisma.event.findMany({
      orderBy: { start_time: 'desc' },
      take: 10,
      include: {
        _count: {
          select: { attendances: true, leader_clock_ins: true }
        }
      }
    });
    return events;
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function getAllCalendarEvents() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || (session.user.role !== "ADMIN" && session.user.role !== "SUPER_ADMIN")) {
      return [];
    }

    return await prisma.event.findMany({
      orderBy: { start_time: 'asc' },
      include: {
        session: true,
        assignments: {
          include: { leader: true }
        },
        _count: {
          select: { registrations: true, attendances: true }
        }
      }
    });
  } catch (err) {
    console.error(err);
    return [];
  }
}

export async function updateEventDetails(eventId, data) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || (session.user.role !== "ADMIN" && session.user.role !== "SUPER_ADMIN")) {
      return { success: false, error: "Unauthorized" };
    }

    await prisma.event.update({
      where: { id: eventId },
      data: {
        topic: data.topic,
        resource_url: data.resource_url,
        admin_notes: data.admin_notes
      }
    });
    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to update event" };
  }
}

export async function generateEventSeries(formData) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || (session.user.role !== "ADMIN" && session.user.role !== "SUPER_ADMIN")) {
      return { success: false, error: "Unauthorized" };
    }

    const titleBase = formData.get("title");
    const startDateStr = formData.get("start_date"); // First event date
    const startTimeStr = formData.get("start_time");
    const endTimeStr = formData.get("end_time");
    const ageGroup = formData.get("age_group");
    const weeksToGenerate = parseInt(formData.get("weeks") || "12");

    if (!titleBase || !startDateStr || !startTimeStr || !endTimeStr || !ageGroup) {
      return { success: false, error: "Missing required fields." };
    }

    const startDateTime = new Date(`${startDateStr}T${startTimeStr}`);
    const endDateTime = new Date(`${startDateStr}T${endTimeStr}`);

    // Create the Session wrapper
    const ministrySession = await prisma.ministrySession.create({
      data: {
        name: `${titleBase} Series`,
        target_age_group: ageGroup,
        start_date: startDateTime,
        end_date: new Date(startDateTime.getTime() + (weeksToGenerate - 1) * 7 * 24 * 60 * 60 * 1000),
        recurring_schedule: "WEEKLY"
      }
    });

    const eventsToCreate = [];
    for (let i = 0; i < weeksToGenerate; i++) {
      const currentStart = new Date(startDateTime.getTime() + (i * 7 * 24 * 60 * 60 * 1000));
      const currentEnd = new Date(endDateTime.getTime() + (i * 7 * 24 * 60 * 60 * 1000));
      
      eventsToCreate.push({
        session_id: ministrySession.id,
        title: `${titleBase} - Week ${i + 1}`,
        start_time: currentStart,
        end_time: currentEnd,
        age_group: ageGroup,
        requires_registration: false,
        requires_valid_waiver: true
      });
    }

    await prisma.event.createMany({
      data: eventsToCreate
    });

    return { success: true };
  } catch (error) {
    console.error("Series Error:", error);
    return { success: false, error: "Failed to generate series" };
  }
}

export async function getEventStaffingOptions(eventId, eventDateString) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || (session.user.role !== "ADMIN" && session.user.role !== "SUPER_ADMIN")) {
      return { assigned: [], available: [] };
    }

    // Convert date string to pure date to match LeaderAvailability
    const eventDate = new Date(eventDateString);
    eventDate.setUTCHours(0,0,0,0);

    const [assignments, availableRecords] = await Promise.all([
      prisma.eventAssignment.findMany({
        where: { event_id: eventId },
        include: { leader: true }
      }),
      prisma.leaderAvailability.findMany({
        where: { 
          date: eventDate,
          status: { in: ['AVAILABLE', 'PREFERRED'] }
        },
        include: { leader: true }
      })
    ]);

    // Filter out available leaders who are already assigned
    const assignedIds = new Set(assignments.map(a => a.leader_id));
    const suggestedAvailable = availableRecords
      .map(r => r.leader)
      .filter(l => !assignedIds.has(l.id));

    return {
      assigned: assignments.map(a => a.leader),
      available: suggestedAvailable
    };
  } catch (error) {
    console.error(error);
    return { assigned: [], available: [] };
  }
}
