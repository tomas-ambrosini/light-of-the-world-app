import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const password_hash = await bcrypt.hash("ministry2026", 10);

    const existingAdmin = await prisma.user.findUnique({
      where: { email: "admin@lightoftheworld.com" }
    });

    if (!existingAdmin) {
      await prisma.user.create({
        data: {
          email: "admin@lightoftheworld.com",
          username: "admin",
          password_hash,
          first_name: "Ministry",
          last_name: "Admin",
          role: "SUPER_ADMIN",
          account_status: "ACTIVE"
        }
      });
    }

    const youthCount = await prisma.user.count({ where: { role: "YOUTH" } });
    if (youthCount === 0) {
      await prisma.user.createMany({
        data: [
          {
            email: "john@dummy.com", username: "john_youth", password_hash,
            first_name: "John", last_name: "Smith", role: "YOUTH", account_status: "ACTIVE"
          },
          {
            email: "mary@dummy.com", username: "mary_youth", password_hash,
            first_name: "Mary", last_name: "Jane", role: "YOUTH", account_status: "ACTIVE"
          },
          {
            email: "peter@dummy.com", username: "peter_youth", password_hash,
            first_name: "Peter", last_name: "Parker", role: "YOUTH", account_status: "ACTIVE"
          }
        ]
      })
    }
    const parentCount = await prisma.user.count({ where: { role: "PARENT" } });
    if (parentCount === 0) {
      await prisma.user.create({
        data: {
          email: "parent@smith.com", username: "parent_smith", password_hash,
          first_name: "George", last_name: "Smith", role: "PARENT", account_status: "ACTIVE"
        }
      });
    }

    return NextResponse.json({ message: "Seed successful: Admin, Parent, and 3 Dummy Youth created!" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
