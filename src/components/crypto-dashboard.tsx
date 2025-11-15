"use client";

import { fetchCryptoData, State } from "@/app/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { DollarSign, Loader2, Search, Zap, ZapOff } from "lucide-react";
import React, { useEffect, useId, useState, useActionState } from "react";
import { useFormStatus } from "react-dom";
import { CryptoChart } from "./crypto-chart";

const initialState: State = { message: null, errors: {}, data: null };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Fetching...
        </>
      ) : (
        <>
          <Search className="mr-2 h-4 w-4" />
          Fetch Data
        </>
      )}
    </Button>
  );
}

export function CryptoDashboard() {
  const [state, dispatch] = useActionState(fetchCryptoData, initialState);
  const { toast } = useToast();
  const [symbol, setSymbol] = useState('BTC');
  const [exchange, setExchange] = useState('Coinbase');
  const uniqueId = useId();

  useEffect(() => {
    if (state.message && state.errors) {
      toast({
        variant: "destructive",
        title: "Error",
        description: state.message,
      });
    }
  }, [state.message, state.errors, toast]);
  
  useEffect(() => {
    // When the form action is successful and returns data,
    // update the local state for the input fields.
    if (state.data) {
      setSymbol(state.data.symbol);
      // The exchange is part of the form submission but not returned in state.data.
      // To keep the UI consistent, we can grab it from the form that was submitted.
      // However, the `state` from useActionState doesn't contain the submitted form data.
      // We'll rely on the input's `value` prop being tied to our local state `exchange`.
      // The logic in the form action will use the value from the submitted form.
    }
  }, [state.data]);


  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div className="space-y-8 lg:col-span-1">
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle>Real-time Crypto Data</CardTitle>
            <CardDescription>
              Fetch the latest price for a cryptocurrency.
            </CardDescription>
          </CardHeader>
          <form action={dispatch}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="cryptoSymbol">Symbol</Label>
                <Input
                  id="cryptoSymbol"
                  name="cryptoSymbol"
                  placeholder="e.g., BTC"
                  required
                  value={symbol}
                  onChange={(e) => setSymbol(e.target.value.toUpperCase())}
                />
                {state.errors?.cryptoSymbol && (
                  <p className="text-sm font-medium text-destructive">
                    {state.errors.cryptoSymbol[0]}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="exchange">Exchange</Label>
                <Input
                  id="exchange"
                  name="exchange"
                  placeholder="e.g., Coinbase"
                  required
                  value={exchange}
                  onChange={(e) => setExchange(e.target.value)}
                />
                {state.errors?.exchange && (
                  <p className="text-sm font-medium text-destructive">
                    {state.errors.exchange[0]}
                  </p>
                )}
              </div>
            </CardContent>
            <CardFooter>
              <SubmitButton />
            </CardFooter>
          </form>
        </Card>

        {state.data && (
           <Card
           key={uniqueId}
           className="animate-in fade-in-0 zoom-in-95"
         >
           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
             <CardTitle className="text-sm font-medium">{state.data.symbol}/USD</CardTitle>
             <DollarSign className="h-4 w-4 text-muted-foreground" />
           </CardHeader>
           <CardContent>
             <div className="text-4xl font-bold">
               ${state.data.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
             </div>
             <p className="text-xs text-muted-foreground">
               Last updated just now
             </p>
           </CardContent>
           <CardFooter>
           <Badge variant={state.data.source === 'API' ? 'default' : 'secondary'} className={state.data.source === 'API' ? 'bg-accent text-accent-foreground' : ''}>
               {state.data.source === 'API' ? <Zap className="mr-1 h-3 w-3" /> : <ZapOff className="mr-1 h-3 w-3" />}
               Source: {state.data.source}
             </Badge>
           </CardFooter>
         </Card>
        )}
      </div>
      <div className="lg:col-span-2">
        <CryptoChart />
      </div>
    </div>
  );
}
