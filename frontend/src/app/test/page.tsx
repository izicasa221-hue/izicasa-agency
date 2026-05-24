import {
  getServices,
} from "@/services/get-services";

export const dynamic = "force-dynamic";

export default async function TestPage() {
  let services = [];

  try {
    services =
      await getServices();

    console.log(services);
  } catch (error) {
    console.error(
      "Failed to fetch services for test page:",
      error
    );
  }

  return (
    <pre className="p-10 text-sm">
      {JSON.stringify(
        services,
        null,
        2
      )}
    </pre>
  );
}