import { NavBar } from "@/components/navbar";
import { SearchBar } from "@/components/serach-bar";

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-[#131313] flex flex-col gap-3">
      <div className="w-full min-h-16 bg-[#201F20] border-b border-white/10"></div>

      <div className="w-full p-3">
        <SearchBar />
      </div>

      <div className="h-screen"></div>


      <NavBar />
    </div>
  );
}
