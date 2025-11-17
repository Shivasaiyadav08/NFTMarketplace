"use client";

import { useAccount } from "wagmi";
import RecentlyListedNFTs from "@/components/RecentlyListed";
import { useEffect, useState } from "react";

export default function Home() {
  const { isConnected, address } = useAccount();
  const [isCompliance, setIsCompliance] = useState(true);

 



  return (
    <main>
      {!isConnected ? (
        <div className="flex items-center justify-center p-4 md:p-6 xl:p-8">
          Please connect a wallet
        </div>
      ) :  (
        <div className="flex items-center justify-center p-4 md:p-6 xl:p-8">
          <RecentlyListedNFTs />
        </div> 
  )}
  </main>
)
}
