import { TooltipProvider } from "@/components/ui/tooltip";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import OrderCard from "./components/orderCard";
import PaymentCard from "./components/paymentCard";
import {
  MOCK_PRICES,
  mockBalance,
  randomHex,
  TOKENS,
  useFakeDelay,
} from "./lib/helper";

export default function App() {
  // Cart
  const [items, setItems] = useState([
    { id: 1, name: "Pro Subscription", qty: 1, price: 29 },
    { id: 2, name: "Sticker Pack", qty: 2, price: 4.5 },
  ]);

  const subtotal = useMemo(
    () => items.reduce((s, it) => s + it.qty * it.price, 0),
    [items]
  );
  const shipping = subtotal > 40 ? 0 : 5;
  const fees = Math.max(0.5, Math.min(2.5, subtotal * 0.02)); // flat-ish processing fee
  const totalUSD = +(subtotal + shipping + fees).toFixed(2);

  // Wallet + checkout state
  const [network, setNetwork] = useState("Ethereum");
  const [token, setToken] = useState("USDC");
  const [connected, setConnected] = useState(false);
  const [isPayment, setIsPayment] = useState(false);
  const [address, setAddress] = useState("");
  const [balance, setBalance] = useState(0);
  const [step, setStep] = useState("cart"); // cart -> pay -> signing -> success
  const [note, setNote] = useState("");

  const [loadingConnect, connectRun] = useFakeDelay(900);
  const [loadingSign, signRun] = useFakeDelay(1300);

  useEffect(() => {
    if (!TOKENS[network].find((t: any) => t.symbol === token)) {
      setToken(TOKENS[network][0].symbol);
    }
  }, [network]);

  const tokenPrice = MOCK_PRICES[token];
  const amountInToken = +(totalUSD / tokenPrice).toFixed(2);

  const handleConnect = async () => {
    await connectRun(() => {
      const fake =
        network === "Solana" ? `So${randomHex(14)}` : `0x${randomHex(40)}`;
      setAddress(fake);
      setConnected(true);
      setStep("connected");
      setBalance(mockBalance());
    });
  };

  const handleDisconnect = () => {
    setConnected(false);
    setAddress("");
    setBalance(0);
  };

  const handlePay = async () => {
    setStep("signing");
    const tx = await signRun(() => ({
      hash: `0x${randomHex(64)}`,
      ts: new Date().toISOString(),
    }));
    setStep("success");
    // store lastTx in state for receipt
    setLastTx(tx);
  };

  const [lastTx, setLastTx] = useState(null);

  const removeItem = (id: number) =>
    setItems((prev) => prev.filter((i) => i.id !== id));
  const updateQty = (id: number, qty: number) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));

  const canAfford = balance >= totalUSD;

  return (
    <TooltipProvider>
      <div className="min-h-screen flex justify-center items-center bg-gradient-to-b from-background to-background/40 py-10">
        <motion.div layout className="w-1/2">
          {isPayment ? (
            <PaymentCard
              data={{
                token,
                network,
                connectRun,
                connected,
                address,
                loadingConnect,
                loadingSign,
                balance,
                amountInToken,
                step,
                lastTx,
                totalUSD,
                items,
                canAfford,
              }}
              handleConnect={handleConnect}
              handleDisconnect={handleDisconnect}
              handlePay={handlePay}
              setNetwork={setNetwork}
              setToken={setToken}
              setStep={setStep}
              setIsPayment={setIsPayment}
            />
          ) : (
            <OrderCard
              removeItem={removeItem}
              updateQty={updateQty}
              shipping={shipping}
              data={{ items, note, totalUSD, fees, subtotal }}
              setStep={setStep}
              setNote={setNote}
              setIsPayment={setIsPayment}
            />
          )}
        </motion.div>
      </div>
    </TooltipProvider>
  );
}
