import BrandsListing from "@/components/BrandsListing";
import TopSellingProducts from "@/components/TopSellingProducts";

export default function Home() {
  return (
    <>
      <div className="flex gap-3">
        <div className=" min-w-[550px] ">
          <BrandsListing />
        </div>
        <div className=" min-w-[500px]">
          <TopSellingProducts />
        </div>
      </div>
    </>
  );
}
