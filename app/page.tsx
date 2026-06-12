import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: 40 }}>
      <Link href="/demo">Go to /demo (broken: never hydrates)</Link>
    </main>
  );
}
