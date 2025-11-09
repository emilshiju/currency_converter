import { useState } from "react";
import { ArrowLeftRight, Banknote, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const currencies = [
  { code: "INR", name: "Indian Rupee", symbol: "₹", flag: "🇮🇳" },
  { code: "USD", name: "US Dollar", symbol: "$", flag: "🇺🇸" },
  { code: "EUR", name: "Euro", symbol: "€", flag: "🇪🇺" },
  { code: "AED", name: "UAE Dirham", symbol: "د.إ", flag: "🇦🇪" },
];

// Demo exchange rates (base: INR)
const exchangeRates: Record<string, Record<string, number>> = {
  INR: { INR: 1, USD: 0.012, EUR: 0.011, AED: 0.044 },
  USD: { INR: 83.5, USD: 1, EUR: 0.92, AED: 3.67 },
  EUR: { INR: 90.8, USD: 1.09, EUR: 1, AED: 4.0 },
  AED: { INR: 22.7, USD: 0.27, EUR: 0.25, AED: 1 },
};

export const CurrencyConverter = () => {
  const [fromCurrency, setFromCurrency] = useState("INR");
  const [toCurrency, setToCurrency] = useState("USD");
  const [amount, setAmount] = useState("");
  const [convertedAmount, setConvertedAmount] = useState<number | null>(null);
  const { toast } = useToast();

  const handleKeypadClick = (value: string) => {
    if (value === "clear") {
      setAmount("");
      setConvertedAmount(null);
    } else if (value === "backspace") {
      setAmount((prev) => prev.slice(0, -1));
    } else {
      // Limit to 10 digits and handle decimal point
      if (amount.length < 10) {
        if (value === "." && amount.includes(".")) return;
        setAmount((prev) => prev + value);
      }
    }
  };

  const handleConvert = () => {
    if (!amount || parseFloat(amount) === 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid amount to convert.",
        variant: "destructive",
      });
      return;
    }

    const rate = exchangeRates[fromCurrency][toCurrency];
    const result = parseFloat(amount) * rate;
    setConvertedAmount(result);
    
    toast({
      title: "Conversion Successful",
      description: `${amount} ${fromCurrency} = ${result.toFixed(2)} ${toCurrency}`,
    });
  };

  const handleSwapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    if (convertedAmount !== null && amount) {
      setAmount(convertedAmount.toFixed(2));
      setConvertedAmount(parseFloat(amount));
    }
  };

  const fromCurrencyData = currencies.find((c) => c.code === fromCurrency);
  const toCurrencyData = currencies.find((c) => c.code === toCurrency);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-5xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-primary rounded-2xl shadow-atm">
              <Banknote className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Currency Exchange
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Fast & Secure Currency Conversion
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left Panel - Conversion Interface */}
          <Card className="shadow-atm border-2">
            <CardContent className="p-6 space-y-6">
              {/* Currency Selection */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">From</label>
                  <Select value={fromCurrency} onValueChange={setFromCurrency}>
                    <SelectTrigger className="h-14 text-lg border-2 bg-card">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-popover z-50">
                      {currencies.map((currency) => (
                        <SelectItem
                          key={currency.code}
                          value={currency.code}
                          className="text-lg cursor-pointer"
                        >
                          <span className="flex items-center gap-3">
                            <span className="text-2xl">{currency.flag}</span>
                            <span className="font-medium">{currency.code}</span>
                            <span className="text-muted-foreground text-sm">
                              {currency.name}
                            </span>
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex justify-center">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleSwapCurrencies}
                    className="rounded-full hover:bg-primary/10 hover:rotate-180 transition-all duration-300"
                  >
                    <ArrowLeftRight className="h-5 w-5 text-primary" />
                  </Button>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">To</label>
                  <Select value={toCurrency} onValueChange={setToCurrency}>
                    <SelectTrigger className="h-14 text-lg border-2 bg-card">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-popover z-50">
                      {currencies.map((currency) => (
                        <SelectItem
                          key={currency.code}
                          value={currency.code}
                          className="text-lg cursor-pointer"
                        >
                          <span className="flex items-center gap-3">
                            <span className="text-2xl">{currency.flag}</span>
                            <span className="font-medium">{currency.code}</span>
                            <span className="text-muted-foreground text-sm">
                              {currency.name}
                            </span>
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Amount Display */}
              <div className="bg-gradient-card rounded-xl p-6 border-2 border-border">
                <label className="text-sm font-medium text-muted-foreground mb-2 block">
                  Amount
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-bold text-primary">
                    {fromCurrencyData?.symbol}
                  </span>
                  <input
                    type="text"
                    value={amount}
                    readOnly
                    placeholder="0.00"
                    className="flex-1 bg-transparent text-3xl font-bold text-foreground outline-none"
                  />
                </div>
              </div>

              {/* Convert Button */}
              <Button
                variant="atm"
                size="lg"
                onClick={handleConvert}
                className="w-full h-14 text-lg"
              >
                <TrendingUp className="h-5 w-5" />
                Convert Now
              </Button>
            </CardContent>
          </Card>

          {/* Right Panel - Keypad & Results */}
          <div className="space-y-6">
            {/* Conversion Result */}
            {convertedAmount !== null && (
              <Card className="bg-gradient-card shadow-atm border-2 animate-fade-in">
                <CardContent className="p-6">
                  <div className="text-center space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">You Send</p>
                      <p className="text-2xl font-bold text-foreground">
                        {fromCurrencyData?.symbol} {parseFloat(amount).toFixed(2)}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {fromCurrency}
                      </p>
                    </div>

                    <div className="py-2">
                      <div className="h-px bg-border" />
                      <div className="flex items-center justify-center -mt-4">
                        <div className="bg-primary rounded-full p-2">
                          <ArrowLeftRight className="h-4 w-4 text-white rotate-90" />
                        </div>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        You Receive
                      </p>
                      <p className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                        {toCurrencyData?.symbol} {convertedAmount.toFixed(2)}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {toCurrency}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-border">
                      <p className="text-xs text-muted-foreground">
                        Exchange Rate: 1 {fromCurrency} ={" "}
                        {exchangeRates[fromCurrency][toCurrency].toFixed(4)}{" "}
                        {toCurrency}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Keypad */}
            <Card className="shadow-card-soft border-2">
              <CardContent className="p-6">
                <div className="grid grid-cols-3 gap-3">
                  {["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "⌫"].map(
                    (key) => (
                      <Button
                        key={key}
                        variant="keypad"
                        size="keypad"
                        onClick={() =>
                          handleKeypadClick(
                            key === "⌫" ? "backspace" : key
                          )
                        }
                        className={key === "." || key === "⌫" ? "bg-muted" : ""}
                      >
                        {key}
                      </Button>
                    )
                  )}
                </div>
                <Button
                  variant="destructive"
                  size="lg"
                  onClick={() => handleKeypadClick("clear")}
                  className="w-full mt-3 h-12"
                >
                  Clear
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            💡 Exchange rates are for demonstration purposes only
          </p>
        </div>
      </div>
    </div>
  );
};
