interface Props {
  fullName: string;
}

export function clientQuoteEmail({
  fullName,
}: Props) {
  return `
    <div style="
      font-family: Arial, sans-serif;
      background:#f8f8f4;
      padding:40px;
    ">
      <div style="
        max-width:600px;
        margin:auto;
        background:white;
        border-radius:24px;
        overflow:hidden;
      ">
        <div style="
          background:linear-gradient(135deg,#0e6b63,#084c46);
          padding:50px;
          text-align:center;
        ">
          <h1 style="
            color:white;
            font-size:36px;
            margin:0;
          ">
            IZICASA
          </h1>
        </div>

        <div style="padding:50px">
          <h2 style="
            font-size:32px;
            color:#111827;
          ">
            Bonjour ${fullName},
          </h2>

          <p style="
            font-size:18px;
            line-height:1.8;
            color:#4b5563;
          ">
            Nous avons bien reçu votre demande de devis.
          </p>

          <p style="
            font-size:18px;
            line-height:1.8;
            color:#4b5563;
          ">
            Notre équipe analysera votre projet et reviendra vers vous rapidement avec une proposition adaptée.
          </p>

          <div style="
            margin-top:40px;
            padding:30px;
            border-radius:20px;
            background:#f3f4f6;
          ">
            <p style="
              margin:0;
              color:#111827;
              font-weight:bold;
            ">
              Izicasa Sénégal
            </p>

            <p style="
              margin-top:10px;
              color:#6b7280;
            ">
              Agence digitale & multimédia premium.
            </p>
          </div>
        </div>
      </div>
    </div>
  `;
}