import { NextResponse } from 'next/server';

// Define the interface for cryptocurrency data from CoinGecko API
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

// Set revalidation time to 60 seconds for caching
export const revalidate = 60;

// Handle GET requests only
export async function GET() {
  try {
    // Define the API URL for fetching top 5 cryptocurrencies
    const apiUrl = 'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=5&page=1&sparkline=false';

    // Fetch data from CoinGecko API
    const response = await fetch(apiUrl);

    // Check if the response is successful
    if (!response.ok) {
      throw new Error(`API request failed with status: ${response.status}`);
    }

    // Parse the JSON response
    const data: CryptoCurrency[] = await response.json();

    // Validate that we received an array of cryptocurrencies
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error('Invalid API response: Expected an array of cryptocurrencies');
    }

    // Return the data as JSON with 200 status
    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    // Handle errors: network issues, API failures, invalid responses
    console.error('Error fetching cryptocurrency data:', error);

    // Determine error message
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';

    // Return error response with 500 status
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}