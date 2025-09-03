import Link from "next/link";

export default function Home() {
  return (
    <div className="flex justify-center items-center main-Container h-screen w-screen">
      <button className="Home-Button"><Link href="./posts">Click here Go to Post Section</Link></button>
    </div>
  );
}
