import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';
import { 
  CreditCard, 
  Building2, 
  Smartphone, 
  Calendar,
  FileText,
  CheckCircle,
  Clock,
  AlertCircle,
  Download,
  RefreshCw
} from 'lucide-react';

interface CartItem {
  id: string;
  space: any;
  quantity: number;
  duration: number;
  startDate: string;
  endDate: string;
  totalPrice: number;
}

interface PaymentCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  total: number;
  currentUser: any;
  onPaymentSuccess: (orderDetails: any) => void;
}

interface PaymentMethod {
  id: string;
  name: string;
  icon: React.ComponentType<any>;
  type: 'card' | 'bank' | 'mobile';
}

const paymentMethods: PaymentMethod[] = [
  { id: 'card', name: 'Credit/Debit Card', icon: CreditCard, type: 'card' },
  { id: 'bank', name: 'Bank Transfer', icon: Building2, type: 'bank' },
  { id: 'paystack', name: 'Paystack', icon: CreditCard, type: 'card' },
  { id: 'flutterwave', name: 'Flutterwave', icon: CreditCard, type: 'card' },
  { id: 'mobile', name: 'Mobile Money', icon: Smartphone, type: 'mobile' }
];

const billingCycles = [
  { id: 'monthly', name: 'Monthly', days: 30 },
  { id: 'quarterly', name: 'Quarterly', days: 90 },
  { id: 'biannual', name: 'Bi-Annual', days: 180 }
];

export function PaymentCheckoutModal({
  isOpen,
  onClose,
  items,
  total,
  currentUser,
  onPaymentSuccess
}: PaymentCheckoutModalProps) {
  const [step, setStep] = useState<'details' | 'payment' | 'success'>('details');
  const [paymentMethod, setPaymentMethod] = useState<string>('');
  const [paymentFrequency, setPaymentFrequency] = useState<'onetime' | 'recurring'>('onetime');
  const [billingCycle, setBillingCycle] = useState<string>('monthly');
  const [generateInvoice, setGenerateInvoice] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderDetails, setOrderDetails] = useState<any>(null);

  // Payment form data
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });

  const [bankDetails, setBankDetails] = useState({
    accountNumber: '',
    bankName: '',
    accountName: ''
  });

  const [mobileDetails, setMobileDetails] = useState({
    phoneNumber: '',
    provider: ''
  });

  // Calculate if recurring payment is available (orders > 2 months duration)
  const maxDuration = Math.max(...items.map(item => item.duration));
  const isRecurringAvailable = maxDuration > 60; // More than 2 months

  // Calculate recurring payment details
  const getRecurringDetails = () => {
    const cycle = billingCycles.find(c => c.id === billingCycle);
    if (!cycle) return null;

    const totalDays = maxDuration;
    const numberOfPayments = Math.ceil(totalDays / cycle.days);
    const amountPerPayment = Math.round(total / numberOfPayments);
    const startDate = new Date();
    startDate.setDate(startDate.getDate() + 7); // Start 7 days from now

    return {
      amountPerPayment,
      numberOfPayments,
      startDate: startDate.toISOString().split('T')[0],
      cycleName: cycle.name.toLowerCase(),
      totalAmount: total
    };
  };

  const recurringDetails = getRecurringDetails();

  const handlePaymentSubmit = async () => {
    if (!paymentMethod) {
      toast.error('Please select a payment method');
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    try {
      await new Promise(resolve => setTimeout(resolve, 3000));

      // Generate order ID
      const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
      
      // Create order details
      const orderData = {
        orderId,
        items: items,
        total,
        paymentMethod: paymentMethods.find(p => p.id === paymentMethod)?.name,
        paymentFrequency,
        billingCycle: paymentFrequency === 'recurring' ? billingCycle : null,
        recurringDetails: paymentFrequency === 'recurring' ? recurringDetails : null,
        generateInvoice,
        userId: currentUser.id,
        userEmail: currentUser.email,
        status: 'paid',
        createdAt: new Date().toISOString(),
        paymentDate: new Date().toISOString(),
        invoiceUrl: generateInvoice ? `/invoices/${orderId}.pdf` : null
      };

      setOrderDetails(orderData);
      setStep('success');
      
      // Call success callback
      onPaymentSuccess(orderData);

      toast.success('Payment successful! 🎉', {
        description: `Order ${orderId} has been processed successfully.`
      });

    } catch (error) {
      toast.error('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const renderPaymentForm = () => {
    const selectedMethod = paymentMethods.find(p => p.id === paymentMethod);
    if (!selectedMethod) return null;

    switch (selectedMethod.type) {
      case 'card':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="cardNumber">Card Number</Label>
              <Input
                id="cardNumber"
                placeholder="1234 5678 9012 3456"
                value={cardDetails.number}
                onChange={(e) => setCardDetails({...cardDetails, number: e.target.value})}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="expiry">Expiry Date</Label>
                <Input
                  id="expiry"
                  placeholder="MM/YY"
                  value={cardDetails.expiry}
                  onChange={(e) => setCardDetails({...cardDetails, expiry: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="cvv">CVV</Label>
                <Input
                  id="cvv"
                  placeholder="123"
                  value={cardDetails.cvv}
                  onChange={(e) => setCardDetails({...cardDetails, cvv: e.target.value})}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="cardName">Cardholder Name</Label>
              <Input
                id="cardName"
                placeholder="John Doe"
                value={cardDetails.name}
                onChange={(e) => setCardDetails({...cardDetails, name: e.target.value})}
              />
            </div>
          </div>
        );

      case 'bank':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="bankName">Bank Name</Label>
              <Select value={bankDetails.bankName} onValueChange={(value) => setBankDetails({...bankDetails, bankName: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your bank" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gtbank">GTBank</SelectItem>
                  <SelectItem value="zenith">Zenith Bank</SelectItem>
                  <SelectItem value="access">Access Bank</SelectItem>
                  <SelectItem value="firstbank">First Bank</SelectItem>
                  <SelectItem value="uba">UBA</SelectItem>
                  <SelectItem value="fidelity">Fidelity Bank</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="accountNumber">Account Number</Label>
              <Input
                id="accountNumber"
                placeholder="0123456789"
                value={bankDetails.accountNumber}
                onChange={(e) => setBankDetails({...bankDetails, accountNumber: e.target.value})}
              />
            </div>
            <div>
              <Label htmlFor="accountName">Account Name</Label>
              <Input
                id="accountName"
                placeholder="John Doe"
                value={bankDetails.accountName}
                onChange={(e) => setBankDetails({...bankDetails, accountName: e.target.value})}
              />
            </div>
          </div>
        );

      case 'mobile':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="provider">Mobile Money Provider</Label>
              <Select value={mobileDetails.provider} onValueChange={(value) => setMobileDetails({...mobileDetails, provider: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select provider" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mtn">MTN Mobile Money</SelectItem>
                  <SelectItem value="airtel">Airtel Money</SelectItem>
                  <SelectItem value="glo">Glo Mobile Money</SelectItem>
                  <SelectItem value="9mobile">9mobile Money</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="phoneNumber">Phone Number</Label>
              <Input
                id="phoneNumber"
                placeholder="+234 801 234 5678"
                value={mobileDetails.phoneNumber}
                onChange={(e) => setMobileDetails({...mobileDetails, phoneNumber: e.target.value})}
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const renderDetailsStep = () => (
    <div className="space-y-6">
      {/* Order Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Order Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {items.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center space-x-3">
                <ImageWithFallback
                  src={item.space?.image || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=60&h=60&fit=crop'}
                  alt={item.space?.title}
                  className="w-12 h-12 rounded object-cover"
                />
                <div>
                  <p className="font-medium">{item.space?.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.quantity}x • {item.duration} days
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium">₦{item.totalPrice.toLocaleString()}</p>
              </div>
            </div>
          ))}
          
          <Separator />
          
          <div className="flex justify-between items-center">
            <span className="font-medium">Total Amount</span>
            <span className="text-lg font-semibold">₦{total.toLocaleString()}</span>
          </div>
        </CardContent>
      </Card>

      {/* Payment Frequency */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Payment Frequency
          </CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup value={paymentFrequency} onValueChange={(value: 'onetime' | 'recurring') => setPaymentFrequency(value)}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="onetime" id="onetime" />
              <Label htmlFor="onetime" className="flex-1">
                <div>
                  <p className="font-medium">One-time Payment</p>
                  <p className="text-sm text-muted-foreground">Pay the full amount now</p>
                </div>
              </Label>
              <Badge variant="secondary">₦{total.toLocaleString()}</Badge>
            </div>
            
            {isRecurringAvailable && (
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="recurring" id="recurring" />
                <Label htmlFor="recurring" className="flex-1">
                  <div>
                    <p className="font-medium">Recurring Payment</p>
                    <p className="text-sm text-muted-foreground">
                      Spread payments over time (Available for orders &gt; 2 months)
                    </p>
                  </div>
                </Label>
              </div>
            )}
            
            {!isRecurringAvailable && (
              <div className="flex items-center space-x-2 opacity-50">
                <RadioGroupItem value="recurring" id="recurring" disabled />
                <Label htmlFor="recurring" className="flex-1">
                  <div>
                    <p className="font-medium">Recurring Payment</p>
                    <p className="text-sm text-muted-foreground">
                      Only available for orders longer than 2 months
                    </p>
                  </div>
                </Label>
              </div>
            )}
          </RadioGroup>

          {paymentFrequency === 'recurring' && isRecurringAvailable && (
            <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <Label htmlFor="billingCycle" className="text-sm font-medium">Billing Cycle</Label>
              <Select value={billingCycle} onValueChange={setBillingCycle}>
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {billingCycles.map(cycle => (
                    <SelectItem key={cycle.id} value={cycle.id}>{cycle.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {recurringDetails && (
                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Amount per payment:</span>
                    <span className="font-medium">₦{recurringDetails.amountPerPayment.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Number of payments:</span>
                    <span className="font-medium">{recurringDetails.numberOfPayments}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Start date:</span>
                    <span className="font-medium">{new Date(recurringDetails.startDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Billing cycle:</span>
                    <span className="font-medium">{recurringDetails.cycleName}</span>
                  </div>
                  
                  <div className="mt-3 p-2 bg-blue-100 rounded text-blue-800">
                    <p className="text-xs">
                      You'll be automatically charged ₦{recurringDetails.amountPerPayment.toLocaleString()} on day 20 for {recurringDetails.numberOfPayments} billing cycles, starting on {new Date(recurringDetails.startDate).toLocaleDateString()}.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Additional Options */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Options</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2">
            <Checkbox 
              id="generateInvoice" 
              checked={generateInvoice}
              onCheckedChange={setGenerateInvoice}
            />
            <Label htmlFor="generateInvoice" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Generate Invoice
            </Label>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Receive a detailed invoice for your records
          </p>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={() => setStep('payment')}>
          Continue to Payment
        </Button>
      </div>
    </div>
  );

  const renderPaymentStep = () => (
    <div className="space-y-6">
      {/* Payment Method Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Select Payment Method</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
            {paymentMethods.map((method) => {
              const Icon = method.icon;
              return (
                <div key={method.id} className="flex items-center space-x-2">
                  <RadioGroupItem value={method.id} id={method.id} />
                  <Label htmlFor={method.id} className="flex items-center gap-2 flex-1">
                    <Icon className="w-4 h-4" />
                    {method.name}
                  </Label>
                </div>
              );
            })}
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Payment Form */}
      {paymentMethod && (
        <Card>
          <CardHeader>
            <CardTitle>Payment Details</CardTitle>
          </CardHeader>
          <CardContent>
            {renderPaymentForm()}
          </CardContent>
        </Card>
      )}

      {/* Payment Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex justify-between">
            <span>Payment Method:</span>
            <span className="font-medium">
              {paymentMethods.find(p => p.id === paymentMethod)?.name || 'Not selected'}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Payment Type:</span>
            <span className="font-medium capitalize">{paymentFrequency}</span>
          </div>
          {paymentFrequency === 'recurring' && recurringDetails && (
            <>
              <div className="flex justify-between">
                <span>Amount per payment:</span>
                <span className="font-medium">₦{recurringDetails.amountPerPayment.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Billing cycle:</span>
                <span className="font-medium capitalize">{recurringDetails.cycleName}</span>
              </div>
            </>
          )}
          <Separator />
          <div className="flex justify-between text-lg">
            <span className="font-medium">
              {paymentFrequency === 'recurring' ? 'First Payment:' : 'Total Amount:'}
            </span>
            <span className="font-semibold">
              ₦{(paymentFrequency === 'recurring' && recurringDetails ? recurringDetails.amountPerPayment : total).toLocaleString()}
            </span>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={() => setStep('details')}>
          Back
        </Button>
        <Button 
          onClick={handlePaymentSubmit}
          disabled={!paymentMethod || isProcessing}
          className="bg-green-600 hover:bg-green-700"
        >
          {isProcessing ? (
            <>
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              Pay ₦{(paymentFrequency === 'recurring' && recurringDetails ? recurringDetails.amountPerPayment : total).toLocaleString()}
            </>
          )}
        </Button>
      </div>
    </div>
  );

  const renderSuccessStep = () => (
    <div className="text-center space-y-6">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
        <CheckCircle className="w-8 h-8 text-green-600" />
      </div>
      
      <div>
        <h3 className="text-xl font-semibold text-green-900">Payment Successful!</h3>
        <p className="text-muted-foreground mt-2">
          Your order has been processed successfully
        </p>
      </div>

      {orderDetails && (
        <Card>
          <CardHeader>
            <CardTitle>Order Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-left">
            <div className="flex justify-between">
              <span>Order ID:</span>
              <span className="font-mono font-medium">{orderDetails.orderId}</span>
            </div>
            <div className="flex justify-between">
              <span>Payment Method:</span>
              <span className="font-medium">{orderDetails.paymentMethod}</span>
            </div>
            <div className="flex justify-between">
              <span>Payment Type:</span>
              <span className="font-medium capitalize">{orderDetails.paymentFrequency}</span>
            </div>
            <div className="flex justify-between">
              <span>Amount Paid:</span>
              <span className="font-medium">
                ₦{(orderDetails.paymentFrequency === 'recurring' && orderDetails.recurringDetails 
                  ? orderDetails.recurringDetails.amountPerPayment 
                  : orderDetails.total).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Status:</span>
              <Badge className="bg-green-100 text-green-800">Paid</Badge>
            </div>
            
            {orderDetails.paymentFrequency === 'recurring' && orderDetails.recurringDetails && (
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Recurring Payment Schedule</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>Next payment:</span>
                    <span>{new Date(orderDetails.recurringDetails.startDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Remaining payments:</span>
                    <span>{orderDetails.recurringDetails.numberOfPayments - 1}</span>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <div className="flex flex-col space-y-3">
        {orderDetails?.generateInvoice && (
          <Button variant="outline" className="w-full">
            <Download className="w-4 h-4 mr-2" />
            Download Invoice
          </Button>
        )}
        
        <Button onClick={onClose} className="w-full">
          Continue
        </Button>
      </div>
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {step === 'details' && 'Checkout Details'}
            {step === 'payment' && 'Payment'}
            {step === 'success' && 'Payment Successful'}
          </DialogTitle>
          <DialogDescription>
            {step === 'details' && 'Review your order and select payment options'}
            {step === 'payment' && 'Complete your payment securely'}
            {step === 'success' && 'Your order has been processed successfully'}
          </DialogDescription>
        </DialogHeader>

        {step === 'details' && renderDetailsStep()}
        {step === 'payment' && renderPaymentStep()}
        {step === 'success' && renderSuccessStep()}
      </DialogContent>
    </Dialog>
  );
}