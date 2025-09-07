'use client';

import React, { useState, useEffect } from 'react';

// Define the interface for cryptocurrency data matching the API
interface CryptoCurrency {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  fully_diluted_valuation: number | null;
  total_volume: number;
  high_24h: number;
  low_24h: number;
  price_change_24h: number;
  price_change_percentage_24h: number;
  market_cap_change_24h: number;
  market_cap_change_percentage_24h: number;
  circulating_supply: number;
  total_supply: number | null;
  max_supply: number | null;
  ath: number;
  ath_change_percentage: number;
  ath_date: string;
  atl: number;
  atl_change_percentage: number;
  atl_date: string;
  roi: null | {
    times: number;
    currency: string;
    percentage: number;
  };
  last_updated: string;
}

export default function Home() {
  const [cryptoData, setCryptoData] = useState<CryptoCurrency[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Function to fetch cryptocurrency data
  const fetchCryptoData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('/api/crypto');
      if (!response.ok) {
        throw new Error(`Failed to fetch data: ${response.status} ${response.statusText}`);
      }
      const data: CryptoCurrency[] = await response.json();
      if (!Array.isArray(data)) {
        throw new Error('Invalid data format received');
      }
      setCryptoData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Initial fetch
    fetchCryptoData();

    // Set up interval for automatic updates every 30 seconds
    const interval = setInterval(fetchCryptoData, 30000);

    // Cleanup interval on component unmount
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      {/* Title */}
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
          Live Crypto Dashboard
        </h1>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="text-center mb-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="text-xl text-gray-600 mt-4">Loading...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="text-center mb-8">
          <p className="text-xl text-red-600">Error: {error}</p>
        </div>
      )}

      {/* Crypto Cards Grid */}
      {!loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {cryptoData.map((crypto) => (
            <div
              key={crypto.id}
              className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow"
            >
              <img src={crypto.image} alt={crypto.name} className="w-12 h-12 mx-auto mb-2" />
              <h2 className="text-xl font-semibold mb-2">{crypto.name} ({crypto.symbol.toUpperCase()})</h2>
              <p className="text-2xl font-bold text-green-600">
                {crypto.current_price.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Chart Placeholder */}
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-12">
          <p className="text-xl text-gray-500">Chart Coming Soon</p>
        </div>
      </div>
    </div>
  );
}