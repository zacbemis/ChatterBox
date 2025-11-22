import Link from "next/link";

export default function RootPage() {
  return (
    <div>
      <p>Home</p>
      <Link href="/blog">Blog</Link>
    </div>
  );
}
