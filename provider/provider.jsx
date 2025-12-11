"use client";

import { WagmiProvider } from 'wagmi'
import { config } from '@/config/wagmiConfig'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from "react-hot-toast";


const queryClient = new QueryClient();
function Provider({ children }) {

  return (
      <WagmiProvider config={config}>
    <QueryClientProvider client={queryClient}>
        {children}

          <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#10b981',
                secondary: '#fff',
              },
            },
            error: {
              duration: 4000,
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
            loading: {
              iconTheme: {
                primary: '#3b82f6',
                secondary: '#fff',
              },
            },
          }}
        />
    </QueryClientProvider>
      </WagmiProvider>
  )
} 
export default Provider;