import { Form, useNavigation } from "react-router";
import type { Route } from "./+types/home";

// In memory only, to show loader and action: it resets on every restart and
// isn't shared between instances. Keep real data in a database.
const notes: { text: string; at: string }[] = [];

export function meta({}: Route.MetaArgs) {
  return [
    { title: "React Router on Weblines" },
    { name: "description", content: "A React Router app deployed on Weblines Cloud." },
  ];
}

// Runs on the server for every request to this page (and on client navigation).
export async function loader({ request }: Route.LoaderArgs) {
  return {
    greeting: process.env.GREETING ?? "Hello from React Router on Weblines",
    node: process.version,
    url: request.url,
    notes: notes.slice(-5).reverse(),
  };
}

// Runs on the server when the form below is submitted, with or without JavaScript.
export async function action({ request }: Route.ActionArgs) {
  const form = await request.formData();
  const text = String(form.get("text") ?? "").trim().slice(0, 200);
  if (!text) return { error: "Write something first." };
  notes.push({ text, at: new Date().toISOString() });
  return { error: null };
}

export default function Home({ loaderData, actionData }: Route.ComponentProps) {
  const navigation = useNavigation();
  return (
    <main className="mx-auto max-w-xl p-6 font-sans leading-relaxed">
      <h1 className="text-2xl font-bold">{loaderData.greeting}</h1>
      <ul className="my-4 list-disc ps-6">
        <li>Node {loaderData.node}</li>
        <li>Request URL seen by the server: <code>{loaderData.url}</code></li>
      </ul>
      <Form method="post" className="flex gap-2">
        <input name="text" className="flex-1 rounded border px-2 py-1" placeholder="A short note" />
        <button className="rounded bg-black px-3 py-1 text-white" disabled={navigation.state !== "idle"}>
          {navigation.state === "submitting" ? "Saving…" : "Save"}
        </button>
      </Form>
      {actionData?.error && <p className="text-red-600">{actionData.error}</p>}
      <ul className="mt-4">
        {loaderData.notes.map((n) => (
          <li key={n.at}>{n.text}</li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-gray-500">Edit <code>app/routes/home.tsx</code>, push, and Weblines deploys it.</p>
    </main>
  );
}
