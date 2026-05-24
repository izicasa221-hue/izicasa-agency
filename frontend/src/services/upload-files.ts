import { getStrapiURL } from "@/lib/get-strapi-url";

export async function uploadFiles(
  files: File[]
) {
  const formData =
    new FormData();

  files.forEach((file) => {
    formData.append(
      "files",
      file
    );
  });

  const response = await fetch(
    getStrapiURL(
      "/api/upload"
    ),
    {
      method: "POST",

      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error(
      "Erreur upload fichiers"
    );
  }

  return response.json();
}