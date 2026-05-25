import Link from "next/link";
import type { IconType } from "react-icons";
import { FaCompass, FaUser } from "react-icons/fa";
import { FaTag } from "react-icons/fa6";

export function NavBar(){
    return (
        <nav className="w-full fixed flex items-center justify-between px-8 py-2 bottom-0 min-h-16 bg-[#131313] border-t border-white/10">
            <LinkItems Icon={FaCompass} text="Explore" isActive to={"/"} />
            <LinkItems Icon={FaTag} text="campaigns" to={"/"} />
            <LinkItems Icon={FaUser} text="account" to={"/"} />
        </nav>
    )
}

function LinkItems(props: {Icon: IconType, text: string, to: string | URL, isActive?: boolean}){
    return(
        <Link href={props.to} 
          className={`flex items-center justify-center flex-col p-2 gap-1 ${props.isActive ? "text-cyan-400" : "text-zinc-500"}`}
        >
            <props.Icon size={26} />
            <p className="text font-medium">{props.text}</p>
        </Link>
    )
}