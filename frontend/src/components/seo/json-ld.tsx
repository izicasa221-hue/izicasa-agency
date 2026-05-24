export default function JsonLd() {
  const jsonLd = {
    "@context":
      "https://schema.org",

    "@type":
      "ProfessionalService",

    name: "Izicasa Sénégal",

    image:
      "https://www.izicasa.sn/og-image.jpg",

    url:
      "https://www.izicasa.sn",

    telephone:
      "+221770000000",

    address: {
      "@type":
        "PostalAddress",

      addressLocality:
        "Dakar",

      addressCountry:
        "SN",
    },

    areaServed:
      "Sénégal",

    priceRange:
      "$$",

    description:
      "Agence digitale et multimédia au Sénégal spécialisée dans les expériences digitales premium.",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html:
          JSON.stringify(
            jsonLd
          ),
      }}
    />
  );
}