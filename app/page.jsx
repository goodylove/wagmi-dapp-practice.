"use client";
import { useEffect, useState } from 'react';
import BalanceDisplay from '@/components/BalanceDisplay';
import CodeExample from '@/components/CodeExample';
import ContractRead from '@/components/ContractRead';
import ContractWrite from '@/components/ContractWrite';
import NetworkInfo from '@/components/NetworkInfo';
import TransactionHistory from '@/components/TransactionHistory';
import WalletConnection from '@/components/WalletConnection';
import { Wallet } from 'lucide-react';
import { useConnection } from 'wagmi';

const page = () => {
  const { isConnected, address } = useConnection();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [hasMounted, setHasMounted] = useState(false);


  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }


  return (
     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <Wallet className="w-6 h-6 text-white" />
              </div>
            
            </div>

            <button
                onClick={() => setIsModalOpen(true)}
                className="px-4 py-2 bg-green-500 rounded-full text-white transition-colors cursor-pointer hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isConnected && address 
                  ? `${address.slice(0, 6)}...${address.slice(-4)}`
                  : "Connect Wallet"}
              </button>
           
          </div>
        </div>
      </header>

      {/* Wallet Connection Modal */}
      <WalletConnection 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!isConnected || !address ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mb-6">
              <Wallet className="w-12 h-12 text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Connect Your Wallet
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-md">
              Connect your wallet to start interacting with the blockchain. View balances, read contracts, and send transactions.
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-6 py-3 bg-gradient-to-r cursor-pointer from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl font-medium"
            >
              Connect Wallet
            </button>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-3xl">
              <div className="bg-white rounded-xl p-6 border border-gray-200 flex items-center justify-center flex-col">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
                  <Wallet className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">View Balances</h3>
                <p className="text-sm text-gray-600">Check your token balances and wallet information</p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-gray-200 flex items-center justify-center flex-col">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mb-3 ">
                  <Wallet className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Read Contracts</h3>
                <p className="text-sm text-gray-600">Query smart contract data and token balances</p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-gray-200 flex items-center justify-center flex-col">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mb-3">
                  <Wallet className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Send Transactions</h3>
                <p className="text-sm text-gray-600">Transfer tokens and interact with contracts</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <div className="lg:col-span-2 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <BalanceDisplay />
                <NetworkInfo />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ContractRead />
                <ContractWrite />
              </div>
            </div>
            <div className="space-y-6">
              <TransactionHistory />
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p>
              Built By{" "}
              <a href="https://codewithty.dev" rel="_blank">
                goodylove
              </a>{" "}
              with React, WAGMI, and Tailwind CSS
            </p>
          
          </div>
        </div>
      </footer>
    </div>
  );
};

export default page;
