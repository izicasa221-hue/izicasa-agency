interface Props {
  name: string;

  email: string;

  company?: string;

  subject: string;

  message: string;
}

export function adminContactEmail(
  data: Props
) {
  return `
    <div style="
      font-family:Arial,sans-serif;
      background:#f8f8f4;
      padding:40px;
    ">
      <div style="
        max-width:700px;
        margin:auto;
        background:white;
        border-radius:24px;
        padding:40px;
      ">
        <h1 style="
          font-size:34px;
          color:#111827;
        ">
          Nouveau message de contact
        </h1>

        <div style="
          margin-top:30px;
        ">
          <p><strong>Nom :</strong> ${data.name}</p>

          <p><strong>Email :</strong> ${data.email}</p>

          <p><strong>Entreprise :</strong> ${data.company || "-"}</p>

          <p><strong>Sujet :</strong> ${data.subject}</p>
        </div>

        <div style="
          margin-top:30px;
          padding:30px;
          border-radius:20px;
          background:#f3f4f6;
        ">
          <p style="
            line-height:1.8;
            color:#374151;
          ">
            ${data.message}
          </p>
        </div>
      </div>
    </div>
  `;
}