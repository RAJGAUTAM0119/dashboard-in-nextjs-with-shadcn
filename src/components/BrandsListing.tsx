import Image from "next/image";
import React from "react";

const BrandsListing = () => {
  const listing = [
    {
      Electronics: "TechNova - Germany",
      Established: "Since 2015",
      Stores: 1200,
      Products: 15320,
      Status: "Active",
    },
    {
      Home_Decor: "DecoLux - France",
      Established: "Since 2000",
      Stores: 450,
      Products: 6800,
      Status: " Active",
    },
    {
      Technology: "InnovTech - Japan",
      Established: "Since 2012",
      Stores: 850,
      Products: 12500,
      Status: " Active",
    },
    {
      Health: "WellCare - UK",
      Established: "Since 2008 ",
      Stores: 300,
      Products: 4200,
      Status: "Active",
    },
    {
      Automotive: "AutoDrive - USA",
      Established: "Since 1999",
      Stores: 600,
      Products: 8900,
      Status: "Inactive",
    },
  ];

  return (
    <div className="mt-5">
      <div className="font-bold font-sans text-sm bg-gray-50 px-6 py-5 rounded-sm">
        Brand Listing
      </div>
      {listing.map((items, index) => {
        const keys = Object.keys(items);
        const value = Object.values(items);
        // console.log(`${items}${`.`}${keys[0]}`);
        return (
          <div
            key={index}
            className="flex justify-around items-center py-3 border-[1px] rounded-sm my-1"
          >
            <div>
              <Image src={""} alt="image"></Image>
            </div>
            <div className=" w-30">
              <div className="text-xs text-[#9ba6b7]  font-sans mb-1">
                {keys[0]}
              </div>
              <div className="text-xs font-sans font-semibold text-[#4c4c5c] ">
                {value[0]}
                {/* {`${items}.${keys[0]}`} */}
              </div>
            </div>
            <div className=" w-17">
              <div className="text-xs text-[#9ba6b7]  font-sans mb-1">
                {keys[1]}
              </div>
              <div className="text-xs font-sans text-[#4c4c5c]">
                {value[1]}
                {/* {`${items}.${keys[1]}`} */}
              </div>
            </div>
            <div className=" w-10">
              <div className="text-xs text-[#9ba6b7]  font-sans mb-1">
                {keys[2]}
              </div>
              <div className="text-xs font-sans text-[#4c4c5c]">
                {value[2]}
                {/* {`${items}.${keys[2]}`} */}
              </div>
            </div>
            <div className="w-13">
              <div className="text-xs text-[#9ba6b7] font-sans mb-1">
                {keys[3]}
              </div>
              <div className="text-xs font-sans text-[#4c4c5c]">
                {value[3]}
                {/* {`${items}.${keys[3]}`} */}
              </div>
            </div>
            <div className=" w-12">
              <div className="text-xs text-[#9ba6b7]  font-sans mb-1">
                {keys[4]}
              </div>
              <div className="text-xs font-sans text-[#4c4c5c]">
                {value[4]}
                {/* {`${items}.${keys[4]}`} */}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default BrandsListing;
