"use client";
import { USDC_ABI } from "@/constant/abi";
import { USDC_ADDRESS } from "@/constant/contract-address";
import { Send, ShieldCheck, Loader } from "lucide-react";
import { useState, useEffect } from "react";
import { parseUnits } from "viem";
import { useConnection, useSimulateContract, useWriteContract } from "wagmi";
import toast from "react-hot-toast";

const ContractWrite = () => {
  const { address } = useConnection();
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
 
  const [txStatus, setTxStatus] = useState(null);
  const { mutate: writeContract, isPending ,error:txError, isSuccess:txSuccess} = useWriteContract();



  

    const { refetch: refetchSimulation, isLoading,error:simulationError } = useSimulateContract({
    abi: USDC_ABI,
    address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    functionName: "transfer",
    args: [recipient, parseUnits(amount, 6)],
  });


  const handleSend = async() => {
    if (!recipient || !amount) {
      toast.error("Please fill in all fields");
      return;
    }
 
    if (!recipient.startsWith("0x") || recipient.length !== 42) {
      toast.error("Invalid recipient address format");
      return;
    }


    if (isNaN(amount) || parseFloat(amount) <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }

    const loadingToast = toast.loading("Simulating transaction...");

    try {
      const { error } = await refetchSimulation();

      toast.dismiss(loadingToast);

      if(error) {
        setTxStatus("error");
        toast.error(error.shortMessage || error.message || "Transaction simulation failed");
        return;
      }
      
      writeContract({ 
        abi: USDC_ABI,
        address:  USDC_ADDRESS,
        functionName: 'transfer',
        args: [
          recipient,
          parseUnits(amount, 6),
        ],
      })
      toast.loading("Preparing transaction...");
   
    } catch (error) {
      toast.dismiss(loadingToast);
      toast.error(error?.shortMessage || error?.message || "An error occurred");
      setTxStatus("error");
    }
  };


  
  useEffect(() => {
    if (txSuccess) {
      setTxStatus("success");
      toast.success("Transaction sent successfully!");
    }
    if (txError) {
      toast.error(txError.shortMessage || txError.message || "Transaction failed");
      setTxStatus("error");
    }
  }, [txSuccess, txError]);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
            <Send className="w-4 h-4 text-green-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Write to Contract
            </h3>
            <p className="text-xs text-gray-500">transfer(address,uint256)</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 text-xs text-gray-600">
          <ShieldCheck className="w-4 h-4 text-green-500" />
          <span>Test flow (simulated)</span>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Recipient Address
          </label>
          <input
            type="text"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="0x..."
            className="w-full px-3 py-2 border text-black border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Amount (USDC)
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full px-3 py-2 border text-black border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>

        {/* {txStatus && (
          <div
            className={`p-4 rounded-lg ${
              txStatus === "success"
                ? "bg-green-50 border border-green-200"
                : "bg-blue-50 border border-blue-200"
            }`}
          >
            <div className="flex items-center space-x-2">
              {txStatus === "success" ? (
                <CheckCircle className="w-4 h-4 text-green-600" />
              ) : (
                <Loader className="w-4 h-4 animate-spin text-blue-600" />
              )}
              <span
                className={`text-sm font-medium ${
                  txStatus === "success" ? "text-green-800" : "text-blue-800"
                }`}
              >
                {txStatus === "preparing" && "Preparing transaction..."}
                {txStatus === "sending" &&
                  "Transaction sent! Waiting for confirmation..."}
                {txStatus === "success" && "Transaction confirmed!"}
              </span>
            </div>
            {txStatus === "success" && (
              <p className="text-xs text-green-600 mt-1 font-mono">
                Tx Hash: 0xabcd...1234
              </p>
            )}
          </div>
        )} */}

        <button
          onClick={handleSend}
          disabled={isPending || !recipient || !amount}
          className="w-full flex items-center justify-center cursor-pointer  space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isPending ? (
            <Loader className="w-4 h-4 animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
          <span>{isPending ? "Sending..." : "Send Tokens"}</span>
        </button>

        <div className="text-xs text-gray-500">
          <p>Gas Fee: ~$2.50 (simulated)</p>
          <p>Function: transfer(address, uint256)</p>
        </div>
      </div>
    </div>
  );
};

export default ContractWrite;
