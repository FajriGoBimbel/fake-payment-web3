import { ChevronRight, Sparkles, Trash2 } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { motion } from "framer-motion";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { fiat } from "@/lib/helper";

export default function OrderCard({
  data,
  shipping,
  removeItem,
  updateQty,
  setStep,
  setNote,
  setIsPayment,
}: any) {
  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl">
          <Sparkles className="h-6 w-6" /> Your Order
        </CardTitle>
        <CardDescription>
          Simulasi checkout dengan pembayaran crypto palsu (no real blockchain).
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {data?.items.length === 0 ? (
          <div className="rounded-xl border p-6 text-sm text-muted-foreground">
            Keranjang kosong. Tambahkan item untuk melanjutkan.
          </div>
        ) : (
          <div className="space-y-3">
            {data?.items.map((it: any) => (
              <motion.div
                key={it.id}
                layout
                className="flex items-center justify-between rounded-xl border p-3"
              >
                <div>
                  <div className="font-medium">{it.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {fiat(it.price)} each
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Label htmlFor={`qty-${it.id}`} className="sr-only">
                    Quantity
                  </Label>
                  <Input
                    id={`qty-${it.id}`}
                    type="number"
                    min={1}
                    value={it.qty}
                    onChange={(e) =>
                      updateQty(it.id, Math.max(1, +e.target.value))
                    }
                    className="w-20"
                  />
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeItem(it.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Remove</TooltipContent>
                  </Tooltip>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <Separator />
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{fiat(data?.subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>{shipping === 0 ? "Free" : fiat(shipping)}</span>
          </div>
          <div className="flex justify-between">
            <span>Fees</span>
            <span>{fiat(data?.fees)}</span>
          </div>
          <div className="flex justify-between text-base font-semibold">
            <span>Total</span>
            <span>{fiat(data?.totalUSD)}</span>
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="note">Catatan untuk penjual (opsional)</Label>
          <Input
            id="note"
            placeholder="Contoh: Kirimkan invoice via email"
            value={data?.note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>
      </CardContent>
      <CardFooter className="justify-end">
        <Button
          disabled={data?.items.length === 0}
          onClick={() => {
            setStep("pay");
            setIsPayment(true);
          }}
        >
          Continue to payment <ChevronRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
