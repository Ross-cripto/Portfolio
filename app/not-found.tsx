import type { Metadata } from "next";
import Link from "next/link";
import { Drawing } from "@/components/Drawing";
import { notFoundPage, profile } from "@/content/site";

export const metadata: Metadata = { title: notFoundPage.title };

export default function NotFound() {
  return (
    <main className="page missing">
      <Link className="missing-home" href="/">
        {profile.name}
      </Link>
      <div className="missing-grid">
        <div>
          <h1>{notFoundPage.heading}</h1>
          <p className="missing-text">{notFoundPage.text}</p>
          <Link className="missing-button" href="/">
            {notFoundPage.button}
          </Link>
        </div>
        <div className="missing-person">
          <Drawing name="person-thinking" />
        </div>
      </div>
    </main>
  );
}
