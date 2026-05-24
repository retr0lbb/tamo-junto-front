import type { ComponentProps } from "react"
import { IoOptionsSharp } from "react-icons/io5";

export function SearchBar(){
    return(
        <div 
          className="flex items-center justify-between rounded-lg gap-4 
          border border-white/10 px-2 py-1 bg-[#201F20]"
        >
            <Input type="text"></Input>
            <FiltersButton />
        </div>
    )
}

function Input({className, ...props}: ComponentProps<"input">){
    return <input 
        placeholder="Find the next big ideia..." 
        className="border-0 bg-none placeholder:text-[#818181] text-white flex flex-1 p-2" 
        {...props} 
    />
}


function FiltersButton({className,...props}: ComponentProps<"button">){
    return( 
        <button 
          className="flex items-center justify-center p-2 border border-white/0 
          hover:border-white/10 active:bg-white/10" {...props}
        >
            <IoOptionsSharp size={32} className="text-[#7B7878]"></IoOptionsSharp>
        </button>
    )
}