"use client";

import { useAccount, useDisconnect } from "wagmi";
import ButtonConn from "../../components/ButtonConn";

export default function Home() {
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 dark:from-gray-900 dark:to-gray-800 p-6">
      {/* Wallet Connect Button */}
      <div className="mb-8">
        <ButtonConn />
      </div>

      {/* Conditional Wallet Info */}
      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 w-full max-w-xl text-center">
        {isConnected ? (
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
              Wallet Connected
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Address:
            </p>
            <p className="text-md font-mono text-blue-600 dark:text-blue-400 break-all">
              {address}
            </p>
            <button
              onClick={() => disconnect()}
              className="mt-4 bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition"
            >
              Disconnect Wallet
            </button>
          </div>
        ) : (
          <div className="text-gray-700 dark:text-gray-300">
            <h2 className="text-xl font-semibold mb-2">Wallet Not Connected</h2>
            <p className="text-sm">Please connect your wallet to continue.</p>
          </div>
        )}
      </div>
    </div>
  );
}
