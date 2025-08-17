import { fiat, NETWORKS, short, TOKENS } from "@/lib/helper";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Loader2, Shield, Wallet, X } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { StepDot } from "./stepDot";
import { Progress } from "./ui/progress";

export default function PaymentCard({
  data,
  handleConnect,
  handleDisconnect,
  handlePay,
  setStep,
  setNetwork,
  setToken,
  setIsPayment,
}: any) {
  return (
    <>
      <Card className="rounded-2xl shadow-sm">
        <CardHeader className="flex flex-row items-start justify-between space-y-0">
          <div>
            <CardTitle className="text-2xl">Crypto Checkout</CardTitle>
            <CardDescription>Pembayaran dengan dompet palsu.</CardDescription>
          </div>
          <Badge variant="secondary" className="gap-1">
            <Shield className="h-3 w-3" /> Demo
          </Badge>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Network & Token */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>Network</Label>
              <Select value={data?.network} onValueChange={setNetwork}>
                <SelectTrigger>
                  <SelectValue placeholder="Select network" />
                </SelectTrigger>
                <SelectContent>
                  {NETWORKS.map((n) => (
                    <SelectItem key={n} value={n}>
                      {n}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Token</Label>
              <Select value={data?.token} onValueChange={setToken}>
                <SelectTrigger>
                  <SelectValue placeholder="Select token" />
                </SelectTrigger>
                <SelectContent>
                  {TOKENS[data?.network].map((t: any) => (
                    <SelectItem key={t.symbol} value={t.symbol}>
                      {t.symbol}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Connect / Wallet box */}
          <div className="rounded-xl border p-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <div className="text-sm text-muted-foreground">Wallet</div>
                {data?.connected ? (
                  <div className="font-medium">
                    {short(data?.address)}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="ml-2"
                      onClick={() =>
                        navigator.clipboard?.writeText(data?.address)
                      }
                      title="Copy address"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <div className="text-sm">Belum terhubung</div>
                )}
              </div>

              <div className="flex items-center gap-2">
                {!data?.connected ? (
                  <Button
                    onClick={handleConnect}
                    disabled={data?.loadingConnect}
                  >
                    {data?.loadingConnect ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Connecting…
                      </>
                    ) : (
                      <>
                        <Wallet className="mr-2 h-4 w-4" />
                        Connect Wallet
                      </>
                    )}
                  </Button>
                ) : (
                  <Button variant="outline" onClick={handleDisconnect}>
                    <X className="mr-2 h-4 w-4" />
                    Disconnect
                  </Button>
                )}
              </div>
            </div>

            <AnimatePresence initial={false}>
              {data?.connected && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 grid grid-cols-2 gap-3"
                >
                  <div className="rounded-lg bg-muted p-3">
                    <div className="text-xs text-muted-foreground">
                      Estimated Balance
                    </div>
                    <div className="text-lg font-semibold">
                      {fiat(data?.balance)}
                    </div>
                  </div>
                  <div className="rounded-lg bg-muted p-3">
                    <div className="text-xs text-muted-foreground">
                      You will pay
                    </div>
                    <div className="text-lg font-semibold">
                      {data?.amountInToken} {data?.token}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Stepper */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm">
              <StepDot
                active={data?.step !== "cart"}
                done={data?.step !== "cart"}
              />{" "}
              Review cart
            </div>
            <div className="flex items-center gap-2 text-sm">
              <StepDot
                active={
                  data?.step === "pay" ||
                  data?.step === "signing" ||
                  data?.step === "success"
                }
                done={
                  data?.step === "signing" ||
                  data?.step === "success" ||
                  data?.step === "connected"
                }
              />{" "}
              Connect & choose token
            </div>
            <div className="flex items-center gap-2 text-sm">
              <StepDot
                active={data?.step === "signing" || data?.step === "success"}
                done={data?.step === "success"}
              />{" "}
              Sign & pay
            </div>
          </div>

          {data?.step === "signing" && (
            <div className="space-y-2 rounded-xl border p-4">
              <div className="flex items-center gap-2 text-sm">
                <Loader2 className="h-4 w-4 animate-spin" /> Permintaan tanda
                tangan…
              </div>
              <Progress value={65} />
              <div className="text-xs text-muted-foreground">
                Menyimulasikan proses konfirmasi transaksi di dompet.
              </div>
            </div>
          )}

          {data?.step === "success" && data?.lastTx && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3 rounded-xl border p-4"
            >
              <div className="flex items-center gap-2 text-green-600 dark:text-green-500">
                <Check className="h-5 w-5" />
                <span className="font-medium">Pembayaran Berhasil</span>
              </div>
              <div className="text-sm">
                Transaksi simulasi tersimpan. Tidak ada aset nyata yang
                berpindah.
              </div>
              <div className="text-xs text-muted-foreground break-all">
                Tx Hash: {data?.lastTx.hash}
              </div>
              <div className="text-xs text-muted-foreground">
                Waktu: {new Date(data?.lastTx.ts).toLocaleString()}
              </div>
            </motion.div>
          )}
        </CardContent>

        <CardFooter className="justify-between gap-2">
          <div className="text-xs text-muted-foreground">
            Amount due:{" "}
            <span className="font-semibold">
              {data?.amountInToken} {data?.token}
            </span>{" "}
            (~{fiat(data?.totalUSD)})
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setStep("cart");
                setIsPayment(false);
              }}
            >
              Back
            </Button>
            <Button
              onClick={handlePay}
              disabled={
                !data?.connected ||
                data?.step === "signing" ||
                data?.items.length === 0 ||
                !data?.canAfford
              }
            >
              {data?.step === "signing" ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing…
                </>
              ) : (
                <>
                  Pay {data?.amountInToken} {data?.token}
                </>
              )}
            </Button>
          </div>
        </CardFooter>
      </Card>

      {/* Helper Hints */}
      <div className="mt-3 text-xs text-muted-foreground">
        <p className="mb-1">
          💡 Tips: Klik <em>Connect Wallet</em> untuk membuat alamat palsu &
          saldo acak. Saldo harus ≥ total tagihan agar tombol <em>Pay</em>{" "}
          aktif.
        </p>
        <p>
          🔒 Ini hanyalah simulasi UI. Tidak ada koneksi ke blockchain atau
          penyimpanan data eksternal.
        </p>
      </div>
    </>
  );
}
