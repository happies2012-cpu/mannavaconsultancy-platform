import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Copy, Smartphone, Shield, Clock, IndianRupee } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "@/hooks/use-toast";
import logo from "@/assets/logo.png";

interface UPIPaymentProps {
  amount: number;
  serviceName: string;
  onPaymentComplete?: () => void;
}

const UPIPayment = ({ amount, serviceName, onPaymentComplete }: UPIPaymentProps) => {
  const [paymentStatus, setPaymentStatus] = useState<"pending" | "processing" | "completed">("pending");
  const [transactionId, setTransactionId] = useState("");

  // Masked UPI ID with brand name
  const actualUpiId = "9951261166-2@ybl";
  const displayUpiId = "mannava.consultants@upi";

  // Generate UPI payment URL
  const upiUrl = `upi://pay?pa=${actualUpiId}&pn=Mannava Consultancy&am=${amount}&cu=INR&tn=${encodeURIComponent(serviceName)}`;

  const copyUpiId = () => {
    navigator.clipboard.writeText(actualUpiId);
    toast({
      title: "UPI ID Copied!",
      description: "Paste it in your UPI app to make payment",
    });
  };

  const handleConfirmPayment = () => {
    if (!transactionId) {
      toast({
        title: "Transaction ID Required",
        description: "Please enter the UPI transaction ID",
        variant: "destructive",
      });
      return;
    }
    setPaymentStatus("processing");
    setTimeout(() => {
      setPaymentStatus("completed");
      toast({
        title: "Payment Verification Submitted!",
        description: "Our team will verify your payment within 24 hours.",
      });
      onPaymentComplete?.();
    }, 2000);
  };

  return (
    <Card className="max-w-lg mx-auto">
      <CardHeader className="text-center space-y-4">
        <div className="flex justify-center">
          <motion.img
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            src={logo}
            alt="Mannava Consultancy"
            className="h-32 w-auto"
          />
        </div>
        <CardTitle className="text-2xl">Secure UPI Payment</CardTitle>
        <CardDescription>Pay securely using any UPI app</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Amount Display */}
        <div className="bg-gradient-hero rounded-lg p-6 text-center text-white">
          <p className="text-sm text-blue-100 mb-1">Amount to Pay</p>
          <div className="flex items-center justify-center gap-1">
            <IndianRupee className="h-8 w-8" />
            <span className="text-4xl font-bold">{amount.toLocaleString('en-IN')}</span>
          </div>
          <p className="text-sm text-blue-200 mt-2">{serviceName}</p>
        </div>

        {paymentStatus === "completed" ? (
          <div className="text-center py-8">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-green-600 mb-2">Payment Submitted!</h3>
            <p className="text-muted-foreground">
              Your payment verification is in progress. We'll confirm within 24 hours.
            </p>
            <Badge className="mt-4" variant="secondary">Transaction ID: {transactionId}</Badge>
          </div>
        ) : (
          <>
            {/* QR Code */}
            <div className="bg-white p-6 rounded-lg border-2 border-dashed border-primary/30 text-center">
              <p className="text-sm text-muted-foreground mb-4">Scan QR Code to Pay</p>
              <div className="inline-block p-4 bg-white rounded-lg shadow-lg">
                <QRCodeSVG
                  value={upiUrl}
                  size={180}
                  level="H"
                  includeMargin={true}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                Works with GPay, PhonePe, Paytm & all UPI apps
              </p>
            </div>

            {/* UPI ID */}
            <div className="space-y-2">
              <Label>UPI ID (Pay to)</Label>
              <div className="flex gap-2">
                <div className="flex-1 bg-secondary rounded-lg px-4 py-3 font-mono text-sm">
                  <span className="text-primary font-semibold">Mannava Consultancy</span>
                  <br />
                  <span className="text-muted-foreground">{displayUpiId}</span>
                </div>
                <Button variant="outline" size="icon" onClick={copyUpiId}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Transaction ID Input */}
            <div className="space-y-2">
              <Label htmlFor="transactionId">Enter UPI Transaction ID *</Label>
              <Input
                id="transactionId"
                placeholder="e.g., 312345678901"
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Find this in your UPI app after completing payment
              </p>
            </div>

            {/* Confirm Button */}
            <Button
              className="w-full bg-gradient-accent"
              size="lg"
              onClick={handleConfirmPayment}
              disabled={paymentStatus === "processing"}
            >
              {paymentStatus === "processing" ? (
                <>Processing...</>
              ) : (
                <>Confirm Payment</>
              )}
            </Button>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t">
              <div className="text-center">
                <Shield className="h-5 w-5 text-green-500 mx-auto mb-1" />
                <span className="text-xs text-muted-foreground">100% Secure</span>
              </div>
              <div className="text-center">
                <Smartphone className="h-5 w-5 text-blue-500 mx-auto mb-1" />
                <span className="text-xs text-muted-foreground">All UPI Apps</span>
              </div>
              <div className="text-center">
                <Clock className="h-5 w-5 text-orange-500 mx-auto mb-1" />
                <span className="text-xs text-muted-foreground">Instant</span>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default UPIPayment;
