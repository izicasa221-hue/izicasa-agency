interface SubscribeData {
  email: string;
}

export async function subscribeNewsletter(
  data: SubscribeData
) {
  const response =
    await fetch(
      "/api/newsletter",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify(
          data
        ),
      }
    );

  const result =
    await response.json();

  if (!response.ok) {
    throw new Error(
      result.error ||
        "Erreur newsletter"
    );
  }

  return result;
}