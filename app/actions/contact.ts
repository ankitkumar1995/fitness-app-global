"use server";

import { prisma } from "@/lib/db";
import { z } from "zod";
import { revalidatePath } from "next/cache";

const contactSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  type: z.enum(["B2B", "B2C"]),
  message: z.string().min(10, "Message must be at least 10 characters").optional(),
});

export async function submitContactForm(formData: FormData) {
  const validatedFields = contactSchema.safeParse({
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    type: formData.get("type"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { firstName, lastName, email, type, message } = validatedFields.data;

  try {
    // Store in database
    await prisma.contact.create({
      data: {
        firstName,
        lastName,
        email,
        type,
        message,
      },
    });

    // Strategy: Use SendGrid to notify admin
    // Note: User needs to set SENDGRID_API_KEY and ADMIN_EMAIL in .env
    const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
    const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
    const FROM_EMAIL = process.env.FROM_EMAIL;

    if (SENDGRID_API_KEY && ADMIN_EMAIL && FROM_EMAIL) {
      const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${SENDGRID_API_KEY}`,
        },
        body: JSON.stringify({
          personalizations: [
            {
              to: [{ email: ADMIN_EMAIL }],
              subject: `New ${type} Query from ${firstName} ${lastName}`,
            },
          ],
          from: { email: FROM_EMAIL },
          content: [
            {
              type: "text/plain",
              value: `Name: ${firstName} ${lastName}\nEmail: ${email}\nType: ${type}\nMessage: ${message || "No message provided."}`,
            },
          ],
        }),
      });

      if (!response.ok) {
        console.error("Failed to send email via SendGrid:", await response.text());
      }
    }

    revalidatePath("/");
    return { success: true };
  } catch (error) {
    console.error("Database error:", error);
    return {
      error: { _form: ["Something went wrong. Please try again later."] },
    };
  }
}
