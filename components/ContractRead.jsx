"use client";
import { Eye, Loader } from "lucide-react";
import { useConnection, useReadContract } from "wagmi";
import { USDC_ABI } from "@/constant/abi";
import { USDC_ADDRESS } from "@/constant/contract-address";



const ContractRead = () => {

  const { address } = useConnection();

  const {
    data: balance,
    isLoading: isBalanceLoading,
    error,
    refetch: refetchBalance,
  } = useReadContract({
    abi: USDC_ABI,
    address: USDC_ADDRESS,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    query: { enabled: Boolean(address) },
  });

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
          <Eye className="w-4 h-4 text-purple-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900">
          Read Contract Data
        </h3>
      </div>

      <div className="space-y-4">
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-sm text-gray-600 mb-2">USDC Token Balance</p>
          <p className="text-2xl font-bold text-gray-900">
            {balance} USDC
          </p>
        </div>

        <button
          onClick={refetchBalance}
          disabled={isBalanceLoading}
          className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isBalanceLoading ? (
            <Loader className="w-4 h-4 animate-spin" />
          ) : (
            <Eye className="w-4 h-4" />
          )}
          <span>{isBalanceLoading ? "Reading..." : "Read Token Balance"}</span>
        </button>

        <div className="text-xs text-gray-500">
          <p>Contract: {USDC_ADDRESS}</p>
          <p>Function: balanceOf(address)</p>
        </div>
      </div>
    </div>
  );
};

export default ContractRead;
