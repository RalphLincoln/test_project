import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { toast } from 'sonner@2.0.3';
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  TrendingUp, 
  Clock, 
  CreditCard, 
  Banknote, 
  Building, 
  Shield,
  CheckCircle,
  AlertCircle,
  Timer
} from 'lucide-react';

interface MediaSpace {
  id: string;
  title: string;
  description: string;
  type: string;
  location: {
    address: string;
    city: string;
    state: string;
  };
  price: {
    daily: number;
    weekly: number;
    monthly: number;
  };
  dimensions: {
    width: number;
    height: number;
    unit: string;
  };
  availability: {
    startDate: string;
    endDate: string;
  };
  features: string[];
  images: string[];
  analytics: {
    impressions: number;
    reach: number;
    frequency: number;
  };
}

interface CurrentUser {
  id: string;
  name: string;
  email: string;
  company: string;
  role: string;
}

interface MediaReservationPageProps {
  mediaSpace: MediaSpace;
  currentUser: CurrentUser;
  onBack: () => void;
  onReservationComplete: (reservationData: any) => void;
}

export function MediaReservationPage({ 
  mediaSpace, 
  currentUser, 
  onBack, 
  onReservationComplete 
}: MediaReservationPageProps) {
  const [duration, setDuration] = useState<number>(1);
  const [rate, setRate] = useState<'daily' | 'weekly' | 'monthly'>('monthly');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'bank' | 'ussd' | 'crypto'>('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStep, setPaymentStep] = useState<'details' | 'payment' | 'processing' | 'success'>('details');
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  // Payment form states
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardholderName, setCardholderName] = useState(currentUser.name);
  const [bankCode, setBankCode] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [cryptoAddress, setCryptoAddress] = useState('');

  const calculatePricing = () => {
    let basePrice = 0;
    switch (rate) {
      case 'daily':
        basePrice = mediaSpace.price.daily * duration;
        break;
      case 'weekly':
        basePrice = mediaSpace.price.weekly * duration;
        break;
      case 'monthly':
        basePrice = mediaSpace.price.monthly * duration;
        break;
    }

    const reservationFee = 50000; // Fixed reservation fee
    const processingFee = basePrice * 0.015; // 1.5% processing fee
    const vat = (basePrice + processingFee) * 0.075; // 7.5% VAT
    const total = basePrice + reservationFee + processingFee + vat;

    return {
      basePrice,
      reservationFee,
      processingFee,
      vat,
      total
    };
  };

  const pricing = calculatePricing();

  const formatPrice = (price: number) => {
    return `₦${price.toLocaleString()}`;
  };

  const getBankOptions = () => [
    { code: 'GTB', name: 'Guaranty Trust Bank' },
    { code: 'FBN', name: 'First Bank of Nigeria' },
    { code: 'UBA', name: 'United Bank for Africa' },
    { code: 'ZEN', name: 'Zenith Bank' },
    { code: 'ACC', name: 'Access Bank' },
    { code: 'STB', name: 'Stanbic IBTC Bank' },
    { code: 'FCB', name: 'First City Monument Bank' },
    { code: 'ECO', name: 'Ecobank Nigeria' }
  ];

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case 'card':
        return <CreditCard className="w-5 h-5" />;
      case 'bank':
        return <Building className="w-5 h-5" />;
      case 'ussd':
        return <Banknote className="w-5 h-5" />;
      case 'crypto':
        return <Shield className="w-5 h-5" />;
      default:
        return <CreditCard className="w-5 h-5" />;
    }
  };

  const validatePaymentForm = () => {
    if (!agreedToTerms) {
      toast.error('Please agree to the terms and conditions');
      return false;
    }

    switch (paymentMethod) {
      case 'card':
        if (!cardNumber || !expiryDate || !cvv || !cardholderName) {
          toast.error('Please fill in all card details');
          return false;
        }
        if (cardNumber.length < 16) {
          toast.error('Please enter a valid card number');
          return false;
        }
        break;
      case 'bank':
        if (!bankCode || !accountNumber) {
          toast.error('Please select bank and enter account number');
          return false;
        }
        break;
      case 'ussd':
        if (!phoneNumber) {
          toast.error('Please enter your phone number');
          return false;
        }
        break;
      case 'crypto':
        if (!cryptoAddress) {
          toast.error('Please enter crypto wallet address');
          return false;
        }
        break;
    }
    return true;
  };

  const handleProcessPayment = async () => {
    if (!validatePaymentForm()) return;

    setIsProcessing(true);
    setPaymentStep('processing');

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Generate reservation ID
    const reservationId = `RSV-${Date.now().toString(36).toUpperCase()}`;
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours from now

    const reservationData = {
      id: reservationId,
      mediaSpaceId: mediaSpace.id,
      mediaSpace,
      buyer: currentUser,
      duration,
      rate,
      pricing,
      paymentMethod,
      status: 'reserved',
      paymentStatus: 'paid',
      reservationExpiry: expiresAt.toISOString(),
      createdAt: new Date().toISOString(),
      type: 'reservation'
    };

    setPaymentStep('success');
    setIsProcessing(false);

    toast.success('Reservation payment successful!', {
      description: `Media space reserved for 24 hours. Reservation ID: ${reservationId}`
    });

    // Pass reservation data back to parent
    onReservationComplete(reservationData);
  };

  const renderPaymentForm = () => {
    switch (paymentMethod) {
      case 'card':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="cardNumber">Card Number</Label>
              <Input
                id="cardNumber"
                placeholder="1234 5678 9012 3456"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').substring(0, 16))}
                maxLength={16}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="expiryDate">Expiry Date</Label>
                <Input
                  id="expiryDate"
                  placeholder="MM/YY"
                  value={expiryDate}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '');
                    let formatted = value;
                    if (value.length >= 2) {
                      formatted = value.substring(0, 2) + '/' + value.substring(2, 4);
                    }
                    setExpiryDate(formatted);
                  }}
                  maxLength={5}
                />
              </div>
              <div>
                <Label htmlFor="cvv">CVV</Label>
                <Input
                  id="cvv"
                  placeholder="123"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').substring(0, 3))}
                  maxLength={3}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="cardholderName">Cardholder Name</Label>
              <Input
                id="cardholderName"
                placeholder="John Doe"
                value={cardholderName}
                onChange={(e) => setCardholderName(e.target.value)}
              />
            </div>
          </div>
        );

      case 'bank':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="bankCode">Select Bank</Label>
              <Select value={bankCode} onValueChange={setBankCode}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose your bank" />
                </SelectTrigger>
                <SelectContent>
                  {getBankOptions().map((bank) => (
                    <SelectItem key={bank.code} value={bank.code}>
                      {bank.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="accountNumber">Account Number</Label>
              <Input
                id="accountNumber"
                placeholder="1234567890"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, '').substring(0, 10))}
                maxLength={10}
              />
            </div>
          </div>
        );

      case 'ussd':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="phoneNumber">Phone Number</Label>
              <Input
                id="phoneNumber"
                placeholder="+234 800 123 4567"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
              />
            </div>
            <div className="bg-muted/50 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground">
                You will receive a USSD prompt on your phone to complete the payment.
              </p>
            </div>
          </div>
        );

      case 'crypto':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="cryptoAddress">Wallet Address</Label>
              <Input
                id="cryptoAddress"
                placeholder="bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh"
                value={cryptoAddress}
                onChange={(e) => setCryptoAddress(e.target.value)}
              />
            </div>
            <div className="bg-muted/50 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground">
                Payment will be processed in USDC or Bitcoin. Exchange rate will be calculated at time of transaction.
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (paymentStep === 'processing') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="w-full max-w-md p-6 text-center">
          <div className="mb-4">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
              <Timer className="w-8 h-8 text-blue-600 animate-spin" />
            </div>
            <h2 className="text-xl font-medium mb-2">Processing Payment</h2>
            <p className="text-muted-foreground">
              Please wait while we process your reservation payment...
            </p>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
          </div>
        </Card>
      </div>
    );
  }

  if (paymentStep === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="w-full max-w-md p-6 text-center">
          <div className="mb-6">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-xl font-medium mb-2">Payment Successful!</h2>
            <p className="text-muted-foreground mb-4">
              Your media space has been reserved for 24 hours.
            </p>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
              <div className="flex items-center space-x-2 text-green-800">
                <Clock className="w-4 h-4" />
                <span className="text-sm font-medium">
                  Reservation expires in 24 hours
                </span>
              </div>
              <p className="text-xs text-green-700 mt-1">
                Complete your final checkout before the reservation expires.
              </p>
            </div>
          </div>
          <Button onClick={onBack} className="w-full">
            Back to Dashboard
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="mb-6">
          <Button variant="ghost" onClick={onBack} className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Media Details
          </Button>
          <h1 className="text-2xl font-medium">Reserve Media Space</h1>
          <p className="text-muted-foreground">
            Make a reservation payment to secure this media space for 24 hours
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Media Space Details */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6">
              <div className="flex items-start space-x-4">
                <div className="w-24 h-16 rounded-lg overflow-hidden flex-shrink-0">
                  <ImageWithFallback
                    src={mediaSpace.images[0]}
                    alt={mediaSpace.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium">{mediaSpace.title}</h3>
                  <p className="text-sm text-muted-foreground">{mediaSpace.type}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <MapPin className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      {mediaSpace.location.address}, {mediaSpace.location.city}
                    </span>
                  </div>
                  <div className="flex items-center space-x-4 mt-2">
                    <Badge variant="outline" className="text-xs">
                      {mediaSpace.dimensions.width}×{mediaSpace.dimensions.height} {mediaSpace.dimensions.unit}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      ~{(mediaSpace.analytics.impressions / 1000).toFixed(0)}k impressions/month
                    </span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Booking Configuration */}
            {paymentStep === 'details' && (
              <Card className="p-6">
                <h3 className="font-medium mb-4">Booking Configuration</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="rate">Billing Rate</Label>
                    <Select value={rate} onValueChange={(value) => setRate(value as any)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="duration">Duration</Label>
                    <Select value={duration.toString()} onValueChange={(value) => setDuration(parseInt(value))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 12 }, (_, i) => i + 1).map((num) => (
                          <SelectItem key={num} value={num.toString()}>
                            {num} {rate === 'daily' ? 'day' : rate === 'weekly' ? 'week' : 'month'}{num > 1 ? 's' : ''}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </Card>
            )}

            {/* Payment Method Selection */}
            {paymentStep === 'details' && (
              <Card className="p-6">
                <h3 className="font-medium mb-4">Payment Method</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                  {[
                    { id: 'card', label: 'Card', description: 'Debit/Credit Card' },
                    { id: 'bank', label: 'Bank Transfer', description: 'Direct Transfer' },
                    { id: 'ussd', label: 'USSD', description: 'Mobile Banking' },
                    { id: 'crypto', label: 'Crypto', description: 'Bitcoin/USDC' }
                  ].map((method) => (
                    <Card
                      key={method.id}
                      className={`p-4 cursor-pointer transition-colors ${
                        paymentMethod === method.id 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'border-border hover:border-blue-300'
                      }`}
                      onClick={() => setPaymentMethod(method.id as any)}
                    >
                      <div className="text-center">
                        <div className={`mx-auto mb-2 ${
                          paymentMethod === method.id ? 'text-blue-600' : 'text-muted-foreground'
                        }`}>
                          {getPaymentMethodIcon(method.id)}
                        </div>
                        <p className="text-sm font-medium">{method.label}</p>
                        <p className="text-xs text-muted-foreground">{method.description}</p>
                      </div>
                    </Card>
                  ))}
                </div>

                {renderPaymentForm()}

                <div className="mt-6">
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="terms"
                      checked={agreedToTerms}
                      onCheckedChange={setAgreedToTerms}
                    />
                    <label htmlFor="terms" className="text-sm text-muted-foreground">
                      I agree to the{' '}
                      <span className="text-blue-600 underline cursor-pointer">Terms & Conditions</span>
                      {' '}and{' '}
                      <span className="text-blue-600 underline cursor-pointer">Privacy Policy</span>
                    </label>
                  </div>
                </div>
              </Card>
            )}
          </div>

          {/* Pricing Summary */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-6">
              <h3 className="font-medium mb-4">Reservation Summary</h3>
              
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span>Media Space ({duration} {rate})</span>
                  <span>{formatPrice(pricing.basePrice)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Reservation Fee</span>
                  <span>{formatPrice(pricing.reservationFee)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Processing Fee</span>
                  <span>{formatPrice(pricing.processingFee)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>VAT (7.5%)</span>
                  <span>{formatPrice(pricing.vat)}</span>
                </div>
                
                <Separator />
                
                <div className="flex justify-between font-medium">
                  <span>Total</span>
                  <span>{formatPrice(pricing.total)}</span>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                <div className="flex items-start space-x-2">
                  <AlertCircle className="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-yellow-800">
                      24-Hour Reservation
                    </p>
                    <p className="text-xs text-yellow-700">
                      This payment reserves the media space for 24 hours. Complete your final checkout before expiration.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-6 text-xs text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Shield className="w-3 h-3" />
                  <span>Secure payment processing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-3 h-3" />
                  <span>Instant reservation confirmation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-3 h-3" />
                  <span>24-hour booking guarantee</span>
                </div>
              </div>

              {paymentStep === 'details' && (
                <Button 
                  onClick={handleProcessPayment} 
                  disabled={isProcessing || !agreedToTerms}
                  className="w-full"
                >
                  {isProcessing ? 'Processing...' : `Pay ${formatPrice(pricing.total)}`}
                </Button>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}