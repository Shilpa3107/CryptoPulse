'use server';

/**
 * @fileOverview A flow to intelligently cache cryptocurrency data.
 *
 * - `getCryptoData` - A function that retrieves cryptocurrency data, using caching when appropriate.
 * - `CryptoDataInput` - The input type for the `getCryptoData` function.
 * - `CryptoDataOutput` - The return type for the `getCryptoData` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CryptoDataInputSchema = z.object({
  cryptoSymbol: z.string().describe('The symbol of the cryptocurrency (e.g., BTC).'),
  exchange: z.string().describe('The exchange to fetch data from (e.g., Coinbase).'),
});
export type CryptoDataInput = z.infer<typeof CryptoDataInputSchema>;

const CryptoDataOutputSchema = z.object({
  price: z.number().describe('The current price of the cryptocurrency.'),
  source: z.string().describe('The source of the data (cache or API).'),
});
export type CryptoDataOutput = z.infer<typeof CryptoDataOutputSchema>;

// In-memory cache for simplicity.  Consider using a more robust caching solution in production.
const dataCache: { [key: string]: { price: number; timestamp: number } } = {};

const shouldUseCacheTool = ai.defineTool({
  name: 'shouldUseCache',
  description: 'Determines whether to use the cache or make an API call based on the age of the cached data.',
  inputSchema: z.object({
    cacheKey: z.string().describe('The cache key for the cryptocurrency data.'),
    cachedTimestamp: z.number().optional().describe('The timestamp of the cached data, if it exists.'),
  }),
  outputSchema: z.boolean().describe('True if the cache should be used, false if an API call should be made.'),
}, async (input) => {
  const {cacheKey, cachedTimestamp} = input;
  if (!cachedTimestamp) {
    return false; // No data in cache, so don't use it.
  }
  const now = Date.now();
  // If the data is older than 60 seconds, don't use the cache.
  return (now - cachedTimestamp) < 60000;
});


const getCryptoDataPrompt = ai.definePrompt({
  name: 'getCryptoDataPrompt',
  input: {schema: CryptoDataInputSchema},
  output: {schema: CryptoDataOutputSchema},
  tools: [shouldUseCacheTool],
  prompt: `You are a cryptocurrency data retrieval expert.

The user is requesting the current price of {{cryptoSymbol}} from {{exchange}}.

First, determine whether you should use the cache or make an API call using the shouldUseCache tool. The cache key is "{{cryptoSymbol}}-{{exchange}}". If there is data in cache, then the cachedTimestamp is {{cacheTimestamp}}.

If the tool determines that the cache should be used, return the cached price with the source as "cache".

If the tool determines that an API call should be made, respond with "API_CALL_REQUIRED" and nothing else.
`,
});


const getCryptoDataFlow = ai.defineFlow(
  {
    name: 'getCryptoDataFlow',
    inputSchema: CryptoDataInputSchema,
    outputSchema: CryptoDataOutputSchema,
  },
  async input => {
    const cacheKey = `${input.cryptoSymbol}-${input.exchange}`;
    const cachedData = dataCache[cacheKey];
    const cacheTimestamp = cachedData ? cachedData.timestamp : undefined;

    const promptResult = await getCryptoDataPrompt({
      ...input,
      cacheTimestamp,
    });

    if (promptResult.output === 'API_CALL_REQUIRED') {
      // Simulate an API call to fetch the data.
      const price = Math.random() * 10000; // Replace with actual API call.
      dataCache[cacheKey] = {price, timestamp: Date.now()};
      return {
        price,
        source: 'API',
      };
    } else {
      return {
        price: cachedData!.price,
        source: 'cache',
      };
    }
  }
);

export async function getCryptoData(input: CryptoDataInput): Promise<CryptoDataOutput> {
  return getCryptoDataFlow(input);
}
