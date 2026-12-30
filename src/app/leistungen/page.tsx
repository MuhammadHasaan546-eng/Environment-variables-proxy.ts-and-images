import Link from "next/link";
import { LEISTUNGEN } from "@/lib/leistungen";

export default function LeistungenPage() {
  return (
    <main>
      <h1>Leistungen</h1>
      <ul>
        {LEISTUNGEN.map((item) => (
          <li key={item.slug}>
            <Link href={`/leistungen/${item.slug}`}>{item.title}</Link>
            <p>{item.summary}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}