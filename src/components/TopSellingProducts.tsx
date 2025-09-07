import { Key } from "lucide-react";
import Image from "next/image";
import React from "react";

const TopSellingProducts = () => {
  const topSelling = [
    {
      Modern_Desk_Lamp: "15 April 2024",
      Price: "$45.99",
      Quantity: 120,
      Amount: "$5,518.80",
    },
    {
      Vintage_Wooden_Chair: "10 April 2024",
      Price: "$99.00",
      Quantity: 80,
      Amount: "$7,920.00",
    },
    {
      Wireless_Keyboard: "05 April 2024",
      Price: "$29.99",
      Quantity: 150,
      Amount: "$4,498.50",
    },
    {
      Bluetooth_Speaker: "02 April 2024",
      Price: "$65.00",
      Quantity: 90,
      Amount: "$5,850.00",
    },
    {
      Classic_Table_Lamp: "29 March 2024",
      Price: "$42.50",
      Quantity: 110,
      Amount: "$4,675.00",
    },
  ];

  return (
    <div className="mt-5">
      <div className="font-bold font-sans text-sm bg-gray-50 px-6 py-5 rounded-sm">
        Top Selling Products
      </div>
      {topSelling.map((items, index) => {
        const key = Object.keys(items);
        const value = Object.values(items);

        return (
          <div key={index}>
            <div className="flex justify-evenly items-center border-[1px] my-1 rounded-sm py-3">
              <div>
                <Image src={""} alt="Image"></Image>
              </div>
              <div className=" w-35">
                <div className="text-xs mb-1 font-sans font-semibold text-[#4c4c5c]">
                  {key[0]}
                </div>
                <div className="text-xs text-[#9ba6c7] font-sans ">
                  {value[0]}
                </div>
              </div>
              <div className=" w-12">
                <div className="text-xs mb-1 font-sans font-semibold text-[#4c4c5c]">
                  {value[1]}
                </div>
                <div className="text-xs text-[#9ba6c7] font-sans ">
                  {key[1]}
                </div>
              </div>
              <div className=" w-13">
                <div className="text-xs mb-1 font-sans font-semibold text-[#4c4c5c]">
                  {value[2]}
                </div>
                <div className="text-xs text-[#9ba6c7] font-sans ">
                  {key[2]}
                </div>
              </div>
              <div className="w-17">
                <div className="text-xs mb-1 font-sans font-semibold text-[#4c4c5c]">
                  {value[3]}
                </div>
                <div className="text-xs text-[#9ba6c7] font-sans ">
                  {key[3]}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TopSellingProducts;
