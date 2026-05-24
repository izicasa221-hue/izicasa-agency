import { Resend } from "resend";

import {
  clientContactEmail,
} from "@/emails/client-contact-email";

import {
  adminContactEmail,
} from "@/emails/admin-contact-email";

const resend = new Resend(
  process.env.RESEND_API_KEY
);

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    /* EMAIL CLIENT */
    await resend.emails.send({
      from:
        "Izicasa <onboarding@resend.dev>",

      to: body.email,

      subject:
        "Votre message a bien été reçu",

      html: clientContactEmail({
        name: body.name,
      }),
    });

    /* EMAIL ADMIN */
    await resend.emails.send({
      from:
        "Izicasa <onboarding@resend.dev>",

      to:
        process.env
          .ADMIN_EMAIL || "",

      subject:
        "Nouveau message de contact",

      html: adminContactEmail(
        body
      ),
    });

    return Response.json({
      success: true,
    });
  } catch (
    error
  ) {
    console.error(
      error
    );

    return Response.json(
      {
        error:
          "Erreur email",
      },

      {
        status: 500,
      }
    );
  }
}