import Image from "next/image";
import NewspaperLandingPage from "./components/NewspaperLandingpage";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
     <NewspaperLandingPage/>
    </div>
  );
}
