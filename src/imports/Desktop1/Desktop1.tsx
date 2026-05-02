import img23X1 from "./4df93db4eecd269473b3a78352abe3f0dcb8c3fa.png";
import img83X1 from "./bea9bcb3fa5a1190baa7222e96efc0486df5fc79.png";
import img73X1 from "./98f5e29d641d558f9f3fab7dcd248684e7eb15a0.png";
import img63X1 from "./0d9e81de60cd3b412025221df60d307c7756fef5.png";
import img33X1 from "./09395b0ed8d3f327409fda43058a4580547bea2c.png";
import img43X1 from "./bdc2a84e650bddb0af790f703a8d2854b88f0980.png";
import imgLogo11 from "./a232d56da808635950c4c7c68ba2491303311c14.png";

export default function Desktop() {
  return (
    <div className="bg-white relative size-full" data-name="Desktop - 1">
      <div className="absolute h-[902px] left-0 top-0 w-[1444px]" data-name="자산 2@3x 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img23X1} />
      </div>
      <div className="absolute h-[54px] left-[435px] top-[51px] w-[188px]" data-name="자산 8@3x 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img83X1} />
      </div>
      <div className="absolute h-[54px] left-[623px] top-[51px] w-[187px]" data-name="자산 7@3x 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img73X1} />
      </div>
      <div className="absolute h-[54px] left-[248px] top-[51px] w-[187px]" data-name="자산 6@3x 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img63X1} />
      </div>
      <div className="absolute h-[769px] left-[27px] top-[101px] w-[1388px]" data-name="자산 3@3x 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img33X1} />
      </div>
      <div className="absolute h-[54px] left-[61px] top-[51px] w-[187px]" data-name="자산 4@3x 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img43X1} />
      </div>
      <div className="absolute left-[68px] size-[166px] top-[-5px]" data-name="logo1 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLogo11} />
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Iosevka_Charon_Mono:Regular',sans-serif] h-[31px] justify-center leading-[0] left-[341.5px] not-italic text-[18px] text-center text-white top-[77.5px] w-[127px]">
        <p className="leading-[normal]">Students</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Iosevka_Charon_Mono:Regular',sans-serif] h-[31px] justify-center leading-[0] left-[528.5px] not-italic text-[18px] text-center text-white top-[77.5px] w-[127px]">
        <p className="leading-[normal]">Class Report</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Iosevka_Charon_Mono:Regular',sans-serif] h-[31px] justify-center leading-[0] left-[721.5px] not-italic text-[18px] text-center text-white top-[77.5px] w-[127px]">
        <p className="leading-[normal]">Marketing</p>
      </div>
    </div>
  );
}