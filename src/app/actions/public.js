"use server";
import { prisma } from "@/lib/prisma";

export async function processPublicRegistration(formData) {
  try {
    const eventId = formData.get("event_id");
    const parentEmail = formData.get("parent_email")?.toLowerCase().trim();
    const parentFirst = formData.get("parent_first_name")?.trim();
    const parentLast = formData.get("parent_last_name")?.trim();
    
    const youthFirst = formData.get("youth_first_name")?.trim();
    const youthLast = formData.get("youth_last_name")?.trim();
    const waiverSignature = formData.get("waiver_signature");

    if (!eventId || !parentEmail || !youthFirst || !youthLast || !parentFirst || !parentLast) {
      return { success: false, error: "Missing required registration details." };
    }

    // 1. Silent Match or Create Parent
    let parent = await prisma.user.findFirst({
      where: { email: parentEmail, role: "PARENT" }
    });

    if (!parent) {
      const username = `p_${parentFirst}_${parentLast}_${Date.now().toString().slice(-4)}`.toLowerCase();
      parent = await prisma.user.create({
        data: {
          email: parentEmail,
          first_name: parentFirst,
          last_name: parentLast,
          username,
          role: "PARENT",
          account_status: "ACTIVE"
        }
      });
    }

    // 2. Silent Match or Create Youth 
    let youth = await prisma.user.findFirst({
      where: {
        role: "YOUTH",
        first_name: youthFirst,
        last_name: youthLast
      }
    });

    if (!youth) {
      const username = `y_${youthFirst}_${youthLast}_${Date.now().toString().slice(-4)}`.toLowerCase();
      youth = await prisma.user.create({
        data: {
          first_name: youthFirst,
          last_name: youthLast,
          username,
          role: "YOUTH",
          account_status: "ACTIVE"
        }
      });
    }

    // 3. Waiver Checks
    const existingWaiver = await prisma.globalWaiver.findFirst({
      where: { user_id: youth.id, status: "VALID" },
      orderBy: { signed_at: 'desc' }
    });

    let isCompliant = !!existingWaiver;

    // Dynamically mint waiver natively if signature provided inline during checkout
    if (!isCompliant && waiverSignature && waiverSignature.trim() !== "") {
      const expiration = new Date();
      expiration.setFullYear(expiration.getFullYear() + 1);
      expiration.setMonth(5); // June 1st cutoff
      expiration.setDate(1);

      await prisma.globalWaiver.create({
        data: {
          user_id: youth.id,
          signed_by_parent_id: parent.id,
          master_template_version: "v2026.1_public",
          expires_at: expiration
        }
      });
      isCompliant = true;
    }

    if (!isCompliant) {
      // Force UI to halt checkout and render the Waiver Signature Component!
      return { success: false, requiresWaiver: true, youthId: youth.id };
    }

    // 5. Soft-lock duplicates
    const existingReg = await prisma.eventRegistration.findFirst({
      where: { event_id: eventId, participant_id: youth.id }
    });

    if (existingReg) {
      return { success: false, error: `${youthFirst} is already securely registered for this event.` };
    }

    // 6. Complete Registration Sequence
    await prisma.eventRegistration.create({
      data: {
        event_id: eventId,
        participant_id: youth.id,
        parent_email: parentEmail,
        payment_status: "REDIRECTED_TO_PAYMENT"
      }
    });

    return { success: true };
  } catch (err) {
    console.error("Public Registration engine crash:", err);
    return { success: false, error: "System failed to process registration. Please try again." };
  }
}
