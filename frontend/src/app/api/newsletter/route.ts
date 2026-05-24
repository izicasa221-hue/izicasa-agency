import { Resend } from "resend";

const resend = new Resend(
  process.env.RESEND_API_KEY
);

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    /* Send confirmation email */
    await resend.emails.send({
      from:
        "Izicasa <onboarding@resend.dev>",

      to: body.email,

      subject:
        "Inscription à la newsletter",

      html: `<p>Merci de vous être inscrit à notre newsletter !</p>`,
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
          "Erreur newsletter",
      },

      {
        status: 500,
      }
    );
  }
}