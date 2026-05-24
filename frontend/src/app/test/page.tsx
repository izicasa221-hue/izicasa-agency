import {
  getServices,
} from "@/services/get-services";

export default async function TestPage() {
  const services =
    await getServices();

  console.log(services);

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