import type { StaticImport } from "next/dist/shared/lib/get-img-props"
import Image from "next/image"


function Root(props: {children: React.ReactNode}){
    return(
        <div className="flex flex-col p-3 gap-3 bg-[#201F20]">
            {props.children}
        </div>
    )
}

function CardImage(props: {src: StaticImport, alt: string}){
    return <Image loading="eager" className="w-full h-full aspect-square" src={props.src} alt={props.alt} />
}


function Content(props: {title: string, text: string}){
    return(
        <div className="w-full p-2 gap-2">
            <h1 className="text-2xl font-medium">{props.title}</h1>
            <p className="w-full whitespace-break-spaces text-lg text-[#A5A6AA]">
                {props.text}
            </p>
        </div>
    )
}


function Funding(props: {fundingPercent: number, total: number, current: number}){
    const formatter = new Intl.NumberFormat("pt-BR", {style: "currency",currency: "BRL"})

    return (
        <div className="w-full flex flex-col gap-3">
            <div className="flex items-center justify-between">
                <div className="flex items-center justify-center flex-col gap-0.5 p-2 bg-blue-400 rounded-xl">
                    <p className="text-2xl text-zinc-950 font-bold">{props.fundingPercent}%</p>
                    <p className="text-zinc-950 font-medium">funded</p>
                </div>

                <div className="flex flex-col items-end">
                    <p className="text-zinc-200 text-2xl font-bold">{formatter.format(props.current)}</p>
                    <p className="text-zinc-400 font-normal">{formatter.format(props.total)}</p>
                </div>
            </div>
            <div className="rounded-full overflow-hidden w-full h-1.5 bg-[#353534]">
                <div className="h-1.5 w-1/2 bg-cyan-400"  />
            </div>
        </div>
    )
}


export const CampaignCard = {
    Root,
    Image: CardImage,
    Content,
    Funding
}