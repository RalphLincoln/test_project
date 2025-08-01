import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Checkbox } from './ui/checkbox';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Progress } from './ui/progress';
import { toast } from 'sonner@2.0.3';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { MediaSpace } from './MediaDetailModal';
import {
  CreditCard,
  Building,
  Calendar,
  MapPin,
  User,
  Mail,
  Phone,
  FileText,
  CheckCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Shield,
  Clock,
  DollarSign,
  Receipt,
  Download,
  Eye,
  X,
  ShoppingCart
} from 'lucide-react';

interface CartItem {
  id: string;
  media: MediaSpace;
  duration: number;
  price: number;
  impressions: number;
}

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onOrderComplete: (orderId: string) => void;
}

interface BillingInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  taxId?: string;
}

interface PaymentMethod {
  id: string;
  type: 'card' | 'bank' | 'mobile';
  name: string;
  icon: string;
  description: string;
}

export function CheckoutModal({ isOpen, onClose, items, onOrderComplete }: CheckoutModalProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<string>('');
  const [billingInfo, setBillingInfo] = useState<BillingInfo>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'Nigeria',
    taxId: ''
  });
  const [cardInfo, setCardInfo] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });
  const [campaignInfo, setCampaignInfo] = useState({
    name: '',
    description: '',
    startDate: '',
    notes: ''
  });
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(false);

  const steps = [
    { id: 'review', title: 'Review Order', description: 'Confirm your media booking details' },
    { id: 'campaign', title: 'Campaign Info', description: 'Provide campaign details' },
    { id: 'billing', title: 'Billing Information', description: 'Enter billing and contact details' },
    { id: 'payment', title: 'Payment Method', description: 'Choose your payment method' },
    { id: 'confirmation', title: 'Confirmation', description: 'Complete your order' }
  ];

  const paymentMethods: PaymentMethod[] = [
    {
      id: 'card',
      type: 'card',
      name: 'Credit/Debit Card',
      icon: '💳',
      description: 'Pay with Visa, Mastercard, or Verve'
    },
    {
      id: 'bank-transfer',
      type: 'bank',
      name: 'Bank Transfer',
      icon: '🏦',
      description: 'Direct bank transfer (may take 1-3 business days)'
    },
    {
      id: 'paystack',
      type: 'mobile',
      name: 'Paystack',
      icon: '📱',
      description: 'Pay with mobile money or online banking'
    },
    {
      id: 'flutterwave',
      type: 'mobile',
      name: 'Flutterwave',
      icon: '💸',
      description: 'Multiple payment options including USSD'
    }
  ];

  const validItems = Array.isArray(items) ? items.filter(item => 
    item && typeof item === 'object' && item.media && typeof item.media === 'object'
  ) : [];

  const subtotal = validItems.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
  const vatRate = 0.075; // 7.5% VAT in Nigeria
  const vat = subtotal * vatRate;
  const processingFee = subtotal * 0.025; // 2.5% processing fee
  const total = subtotal + vat + processingFee;

  const formatPrice = (price: number) => {
    return `₦${price.toLocaleString()}`;
  };

  const validateStep = (step: number) => {
    switch (step) {
      case 0:
        return validItems.length > 0;
      case 1:
        return !!(campaignInfo.name && campaignInfo.startDate);
      case 2:
        return !!(billingInfo.firstName && billingInfo.lastName && billingInfo.email && 
                 billingInfo.phone && billingInfo.address && billingInfo.city);
      case 3:
        return !!paymentMethod;
      case 4:
        return termsAccepted;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
    } else {
      toast.error('Please complete all required fields before proceeding');
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };

  const handlePlaceOrder = async () => {
    if (!validateStep(currentStep)) {
      toast.error('Please complete all required information');
      return;
    }

    setIsProcessing(true);

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const orderId = `ORD-${Date.now()}`;
      toast.success('Order placed successfully!');
      onOrderComplete(orderId);
      onClose();
    } catch (error) {
      toast.error('Failed to process payment. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const getStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-medium mb-4">Order Summary</h3>
              <div className="space-y-3">
                {validItems.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                    <div className="w-16 h-12 rounded overflow-hidden">
                      <ImageWithFallback
                        src={String(item.media?.image || '')}
                        alt={String(item.media?.name || 'Media Image')}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{String(item.media?.name || 'Unknown Media')}</h4>
                      <p className="text-xs text-muted-foreground">{String(item.media?.location || 'Unknown Location')}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {String(item.duration || 1)} month{(item.duration || 1) > 1 ? 's' : ''}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          ~{(Number(item.impressions) || 0).toLocaleString()} impressions
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{formatPrice(item.price || 0)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-muted/50 p-4 rounded-lg">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>VAT (7.5%)</span>
                  <span>{formatPrice(vat)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Processing Fee</span>
                  <span>{formatPrice(processingFee)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-medium">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="campaignName">Campaign Name *</Label>
              <Input
                id="campaignName"
                placeholder="e.g., Summer Product Launch 2024"
                value={campaignInfo.name}
                onChange={(e) => setCampaignInfo(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>

            <div>
              <Label htmlFor="campaignDescription">Campaign Description</Label>
              <Textarea
                id="campaignDescription"
                placeholder="Brief description of your campaign objectives and target audience..."
                value={campaignInfo.description}
                onChange={(e) => setCampaignInfo(prev => ({ ...prev, description: e.target.value }))}
                rows={3}
              />
            </div>

            <div>
              <Label htmlFor="startDate">Campaign Start Date *</Label>
              <Input
                id="startDate"
                type="date"
                value={campaignInfo.startDate}
                onChange={(e) => setCampaignInfo(prev => ({ ...prev, startDate: e.target.value }))}
              />
            </div>

            <div>
              <Label htmlFor="campaignNotes">Additional Notes</Label>
              <Textarea
                id="campaignNotes"
                placeholder="Any special requirements or instructions..."
                value={campaignInfo.notes}
                onChange={(e) => setCampaignInfo(prev => ({ ...prev, notes: e.target.value }))}
                rows={2}
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  value={billingInfo.firstName}
                  onChange={(e) => setBillingInfo(prev => ({ ...prev, firstName: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  value={billingInfo.lastName}
                  onChange={(e) => setBillingInfo(prev => ({ ...prev, lastName: e.target.value }))}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                value={billingInfo.email}
                onChange={(e) => setBillingInfo(prev => ({ ...prev, email: e.target.value }))}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={billingInfo.phone}
                  onChange={(e) => setBillingInfo(prev => ({ ...prev, phone: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="company">Company Name</Label>
                <Input
                  id="company"
                  value={billingInfo.company}
                  onChange={(e) => setBillingInfo(prev => ({ ...prev, company: e.target.value }))}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="address">Address *</Label>
              <Input
                id="address"
                value={billingInfo.address}
                onChange={(e) => setBillingInfo(prev => ({ ...prev, address: e.target.value }))}
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  value={billingInfo.city}
                  onChange={(e) => setBillingInfo(prev => ({ ...prev, city: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="state">State</Label>
                <Select value={billingInfo.state} onValueChange={(value) => setBillingInfo(prev => ({ ...prev, state: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select state" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lagos">Lagos</SelectItem>
                    <SelectItem value="abuja">Abuja</SelectItem>
                    <SelectItem value="kano">Kano</SelectItem>
                    <SelectItem value="rivers">Rivers</SelectItem>
                    <SelectItem value="oyo">Oyo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="zipCode">ZIP Code</Label>
                <Input
                  id="zipCode"
                  value={billingInfo.zipCode}
                  onChange={(e) => setBillingInfo(prev => ({ ...prev, zipCode: e.target.value }))}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="taxId">Tax ID / RC Number (Optional)</Label>
              <Input
                id="taxId"
                placeholder="e.g., RC123456"
                value={billingInfo.taxId}
                onChange={(e) => setBillingInfo(prev => ({ ...prev, taxId: e.target.value }))}
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-medium mb-4">Select Payment Method</h3>
              <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                <div className="space-y-3">
                  {paymentMethods.map((method) => (
                    <div key={method.id} className="flex items-center space-x-3">
                      <RadioGroupItem value={method.id} id={method.id} />
                      <label
                        htmlFor={method.id}
                        className="flex-1 flex items-center space-x-3 cursor-pointer p-3 border rounded-lg hover:bg-muted/50"
                      >
                        <span className="text-2xl">{method.icon}</span>
                        <div>
                          <div className="font-medium">{method.name}</div>
                          <div className="text-sm text-muted-foreground">{method.description}</div>
                        </div>
                      </label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </div>

            {paymentMethod === 'card' && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="cardName">Cardholder Name</Label>
                  <Input
                    id="cardName"
                    value={cardInfo.name}
                    onChange={(e) => setCardInfo(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <Input
                    id="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    value={cardInfo.number}
                    onChange={(e) => setCardInfo(prev => ({ ...prev, number: e.target.value }))}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="cardExpiry">Expiry Date</Label>
                    <Input
                      id="cardExpiry"
                      placeholder="MM/YY"
                      value={cardInfo.expiry}
                      onChange={(e) => setCardInfo(prev => ({ ...prev, expiry: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="cardCvv">CVV</Label>
                    <Input
                      id="cardCvv"
                      placeholder="123"
                      value={cardInfo.cvv}
                      onChange={(e) => setCardInfo(prev => ({ ...prev, cvv: e.target.value }))}
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'bank-transfer' && (
              <Card className="p-4 bg-blue-50 border-blue-200">
                <div className="flex items-start space-x-3">
                  <Building className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-900">Bank Transfer Details</h4>
                    <p className="text-sm text-blue-700 mt-1">
                      After placing your order, you'll receive bank details to complete the transfer. 
                      Your booking will be confirmed once payment is received.
                    </p>
                  </div>
                </div>
              </Card>
            )}
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">Review Your Order</h3>
              <p className="text-muted-foreground">
                Please review your order details before completing the purchase
              </p>
            </div>

            <Card className="p-4">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Campaign:</span>
                  <span className="font-medium">{campaignInfo.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Media Spaces:</span>
                  <span className="font-medium">{validItems.length} location{validItems.length > 1 ? 's' : ''}</span>
                </div>
                <div className="flex justify-between">
                  <span>Payment Method:</span>
                  <span className="font-medium">
                    {paymentMethods.find(m => m.id === paymentMethod)?.name || 'Not selected'}
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between font-medium">
                  <span>Total Amount:</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
            </Card>

            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <Checkbox
                  checked={termsAccepted}
                  onCheckedChange={setTermsAccepted}
                  id="terms"
                />
                <label htmlFor="terms" className="text-sm leading-relaxed">
                  I agree to the <a href="#" className="text-blue-600 hover:underline">Terms of Service</a> and{' '}
                  <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>. 
                  I understand that this booking is subject to availability confirmation.
                </label>
              </div>

              <div className="flex items-start space-x-2">
                <Checkbox
                  checked={marketingOptIn}
                  onCheckedChange={setMarketingOptIn}
                  id="marketing"
                />
                <label htmlFor="marketing" className="text-sm">
                  I would like to receive marketing communications and updates about Flashboard services
                </label>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <ShoppingCart className="w-5 h-5" />
            <span>Checkout</span>
          </DialogTitle>
          <DialogDescription>
            Complete your media space booking by following the checkout process below.
          </DialogDescription>
        </DialogHeader>

        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-6">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                index <= currentStep 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-200 text-gray-600'
              }`}>
                {index < currentStep ? <CheckCircle className="w-4 h-4" /> : index + 1}
              </div>
              {index < steps.length - 1 && (
                <div className={`w-12 h-1 mx-2 ${
                  index < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>

        <div className="mb-4">
          <h3 className="font-medium">{steps[currentStep].title}</h3>
          <p className="text-sm text-muted-foreground">{steps[currentStep].description}</p>
        </div>

        {/* Step Content */}
        <div className="mb-6">
          {getStepContent()}
        </div>

        {/* Order Summary Sidebar */}
        {currentStep > 0 && (
          <Card className="mb-6 bg-muted/30">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>{validItems.length} media space{validItems.length > 1 ? 's' : ''}</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>VAT & Fees</span>
                <span>{formatPrice(vat + processingFee)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-medium">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Navigation */}
        <div className="flex justify-between pt-6 border-t">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 0}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>

          <div className="flex space-x-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            {currentStep === steps.length - 1 ? (
              <Button
                onClick={handlePlaceOrder}
                disabled={!validateStep(currentStep) || isProcessing}
                className="bg-green-600 hover:bg-green-700"
              >
                {isProcessing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4 mr-2" />
                    Place Order {formatPrice(total)}
                  </>
                )}
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                disabled={!validateStep(currentStep)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}