import { Resend } from "resend";

import {
  clientQuoteEmail,
} from "@/emails/client-quote-email";

import {
  adminQuoteEmail,
} from "@/emails/admin-quote-email";

const resend = new Resend(
  process.env.RESEND_API_KEY
);

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    /* CLIENT EMAIL */
    await resend.emails.send({
      from:
        "Izicasa <onboarding@resend.dev>",

      to: body.email,

      subject:
        "Votre demande de devis a bien été reçue",

      html: clientQuoteEmail({
        fullName:
          body.fullName,
      }),
    });

    /* ADMIN EMAIL */
    await resend.emails.send({
      from:
        "Izicasa <onboarding@resend.dev>",

      to:
        process.env
          .ADMIN_EMAIL || "",

      subject:
        "Nouvelle demande de devis",

      html: adminQuoteEmail(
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