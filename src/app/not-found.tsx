import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap pt-24 pb-32 md:pt-32 md:pb-40">
      <h1 className="face-condensed text-title">This page does not exist.</h1>
      <p className="mt-6">
        <Link href="/" className="link">
          Go to the homepage
        </Link>
      </p>
    </section>
  );
}
