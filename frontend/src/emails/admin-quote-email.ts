interface Props {
  fullName: string;

  email: string;

  company?: string;

  projectType: string;

  budget: string;

  timeline: string;

  description: string;
}

export function adminQuoteEmail(
  data: Props
) {
  return `
    <div style="
      font-family:Arial,sans-serif;
      padding:40px;
      background:#f8f8f4;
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
          Nouvelle demande de devis
        </h1>

        <div style="
          margin-top:30px;
        ">
          <p><strong>Nom :</strong> ${data.fullName}</p>

          <p><strong>Email :</strong> ${data.email}</p>

          <p><strong>Entreprise :</strong> ${data.company || "-"}</p>

          <p><strong>Projet :</strong> ${data.projectType}</p>

          <p><strong>Budget :</strong> ${data.budget}</p>

          <p><strong>Timeline :</strong> ${data.timeline}</p>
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
            ${data.description}
          </p>
        </div>
      </div>
    </div>
  `;
}