"use client";
import { Wallet, Loader2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useConnectors, useConnect, useDisconnect, useConnection } from "wagmi";

const WalletConnection = ({ isOpen, onClose }) => {
  const { isConnected, address } = useConnection();
  const { mutate: connect, isPending: isLoading } = useConnect();
  const { mutate: disconnect } = useDisconnect();
  const connectors = useConnectors();
  const [connectingConnectorId, setConnectingConnectorId] = useState(null);
    console.log(address,"0x28FA507f0A5c7Ae5f1E1482B8E8183d83c39E4bA")

  // Reset connecting state when connection completes or fails
  useEffect(() => {
    if (!isLoading && connectingConnectorId) {
      setConnectingConnectorId(null);
    }
  }, [isLoading, connectingConnectorId]);

  // Close modal on successful connection
  // useEffect(() => {
  //   if (isConnected && isOpen) {
  //     const timer = setTimeout(() => {
  //       onClose();
  //     }, 1000);
  //     return () => clearTimeout(timer);
  //   }
  // }, [isConnected, isOpen, onClose]);

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      
      {/* Modal */}
      <div
        className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content */}
        <div className="p-8">
          {isConnected && address ? (
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wallet className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Wallet Connected
              </h3>
              <p className="text-sm text-gray-600 font-mono mb-6">
                {address.slice(0, 4)}...{address.slice(-4)}
              </p>
              <button
                onClick={() => {
                  disconnect();
                  onClose();
                }}
                className="w-full px-6 py-3 cursor-pointer text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors"
              >
                Disconnect Wallet
              </button>
            </div>
          ) : (
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wallet className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Connect Your Wallet
              </h3>
              <p className="text-gray-600 mb-6">
                Choose a wallet to connect to this application
              </p>
              <div className="space-y-3">
                {connectors.map((connector) => {
                  const connectorId = connector.uid ?? connector.id ?? connector.name;
                  const isConnecting = connectingConnectorId === connectorId && isLoading;
                  
                  return (
                    <button
                      key={connectorId}
                      onClick={() => {
                        setConnectingConnectorId(connectorId);
                        connect({ connector });
                      }}
                      disabled={isLoading}
                      className="w-full flex cursor-pointer items-center justify-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      {isConnecting ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Wallet className="w-4 h-4" />
                      )}
                      <span>Connect {connector.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WalletConnection;
