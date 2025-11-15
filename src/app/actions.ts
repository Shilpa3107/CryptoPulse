'use server';

import { CryptoDataInput, getCryptoData } from '@/ai/flows/intelligent-data-caching';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const FormSchema = z.object({
  cryptoSymbol: z
    .string()
    .min(2, { message: 'Symbol must be at least 2 characters.' })
    .max(10),
  exchange: z
    .string()
    .min(2, { message: 'Exchange must be at least 2 characters.' })
    .max(20),
});

export type State = {
  errors?: {
    cryptoSymbol?: string[];
    exchange?: string[];
  };
  message?: string | null;
  data?: {
    price: number;
    source: string;
    symbol: string;
    exchange: string;
  } | null;
};

export async function fetchCryptoData(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = FormSchema.safeParse({
    cryptoSymbol: formData.get('cryptoSymbol'),
    exchange: formData.get('exchange'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Invalid form data.',
      data: null,
    };
  }

  try {
    const cryptoSymbol = validatedFields.data.cryptoSymbol.toUpperCase();
    const exchange = validatedFields.data.exchange;
    const data = await getCryptoData({
      cryptoSymbol: cryptoSymbol,
      exchange: exchange,
    });

    revalidatePath('/');

    return {
      message: 'Data fetched successfully.',
      data: { ...data, symbol: cryptoSymbol, exchange: exchange },
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'Failed to fetch data. Please try again.',
      data: null,
    };
  }
}
