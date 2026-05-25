import { CampaignCard } from "@/components/campaing-card";
import { NavBar } from "@/components/navbar";
import { SearchBar } from "@/components/serach-bar";
import FUR from "@/assets/fur.jpg"

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-[#131313] flex flex-col gap-3">
      <div className="w-full min-h-16 bg-[#201F20] border-b border-white/10"></div>

      <div className="w-full p-3">
        <SearchBar />
      </div>

      <div className="flex flex-col gap-6 px-3">
        <CampaignCard.Root>
          <CampaignCard.Image alt="No image" src={FUR}/>
          <CampaignCard.Content text="A simple well arround fur for fursuits shop" title="FurSuit Brasil" />
          <CampaignCard.Funding current={1000} fundingPercent={43} total={10000} />
        </CampaignCard.Root>

        <CampaignCard.Root>
          <CampaignCard.Image alt="No image" src={FUR}/>
          <CampaignCard.Content text="A simple well arround fur for fursuits shop" title="FurSuit Brasil" />
          <CampaignCard.Funding current={1000} fundingPercent={43} total={10000} />
        </CampaignCard.Root>

        <CampaignCard.Root>
          <CampaignCard.Image alt="No image" src={FUR}/>
          <CampaignCard.Content text="A simple well arround fur for fursuits shop" title="FurSuit Brasil" />
          <CampaignCard.Funding current={1000} fundingPercent={43} total={10000} />
        </CampaignCard.Root>

        <CampaignCard.Root>
          <CampaignCard.Image alt="No image" src={FUR}/>
          <CampaignCard.Content text="A simple well arround fur for fursuits shop" title="FurSuit Brasil" />
          <CampaignCard.Funding current={1000} fundingPercent={43} total={10000} />
        </CampaignCard.Root>
      </div>

      <NavBar />
    </div>
  );
}
