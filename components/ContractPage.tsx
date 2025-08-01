import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { NegotiationData } from './NegotiateModal';
import { MediaSpace } from './MediaDetailModal';
import { toast } from 'sonner@2.0.3';
import { 
  ChevronLeft, 
  FileText, 
  Calendar, 
  DollarSign, 
  MapPin,
  Pen,
  Download,
  Upload,
  CheckCircle,
  AlertCircle,
  Eye
} from 'lucide-react';

interface ContractPageProps {
  negotiationData: NegotiationData;
  media: MediaSpace;
  onBack: () => void;
  onContractSigned: () => void;
}

export function ContractPage({ negotiationData, media, onBack, onContractSigned }: ContractPageProps) {
  const [signatureMethod, setSignatureMethod] = useState<'digital' | 'upload' | 'manual'>('digital');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [agreedToPrivacy, setAgreedToPrivacy] = useState(false);
  const [digitalSignature, setDigitalSignature] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const contractNumber = `FLB-${Date.now().toString().slice(-8)}`;
  const contractDate = new Date().toLocaleDateString();

  const formatPrice = (price: number) => {
    return `NGN ${price.toLocaleString()}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const isFormValid = () => {
    const hasSignature = signatureMethod === 'digital' ? digitalSignature.trim().length > 0 : true;
    return agreedToTerms && agreedToPrivacy && hasSignature;
  };

  const handleSignContract = async () => {
    if (!isFormValid()) {
      toast.error('Please complete all required fields and agreements');
      return;
    }

    setIsProcessing(true);
    
    // Simulate contract processing
    setTimeout(() => {
      setIsProcessing(false);
      toast.success('Contract signed successfully!');
      onContractSigned();
    }, 2000);
  };

  const mockTermsAndConditions = `
MEDIA ADVERTISING CONTRACT

This Media Advertising Contract ("Agreement") is entered into on ${contractDate} between Flashboard Media Ltd. ("Company") and the Client ("Advertiser").

1. ADVERTISING SERVICES
Company agrees to provide advertising space on the specified media board for the duration and price as negotiated.

2. PAYMENT TERMS
- Total Contract Value: ${formatPrice(negotiationData.offerSubTotal)}
- Payment Schedule: Monthly in advance
- Late fees apply for payments over 30 days

3. CAMPAIGN DETAILS
- Media Space: ${media.name}
- Location: ${media.location}
- Duration: ${negotiationData.duration} month(s)
- Start Date: ${formatDate(negotiationData.startDate)}
- End Date: ${formatDate(negotiationData.endDate)}

4. CONTENT REQUIREMENTS
- All creative content must be approved by Company before display
- Content must comply with local advertising standards
- Client is responsible for providing print-ready materials

5. CANCELLATION POLICY
- 30 days written notice required for cancellation
- Cancellation fees may apply based on production costs incurred

6. LIABILITY
Company's liability is limited to the contract value. Client assumes responsibility for content accuracy and legal compliance.

7. FORCE MAJEURE
Neither party shall be liable for delays due to circumstances beyond their reasonable control.

By signing below, both parties agree to the terms and conditions outlined in this contract.
  `;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" onClick={onBack}>
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back to Negotiation
            </Button>
            <div>
              <h1>Contract Agreement</h1>
              <p className="text-sm text-muted-foreground">Contract #{contractNumber}</p>
            </div>
          </div>
          <Badge variant="outline">Draft</Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contract Summary */}
            <Card className="p-6">
              <div className="flex items-center space-x-2 mb-4">
                <FileText className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-medium">Contract Summary</h2>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Media Space</p>
                    <p className="font-medium">{media.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Duration</p>
                    <p className="font-medium">{negotiationData.duration} month(s)</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Start Date</p>
                    <p className="font-medium">{formatDate(negotiationData.startDate)}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Monthly Rate</p>
                    <p className="font-medium">{formatPrice(negotiationData.offerPrice)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Value</p>
                    <p className="font-medium">{formatPrice(negotiationData.offerSubTotal)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">End Date</p>
                    <p className="font-medium">{formatDate(negotiationData.endDate)}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-16 h-12 rounded overflow-hidden">
                    <ImageWithFallback
                      src={media.image}
                      alt={media.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-medium">{media.name}</h3>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span className="flex items-center">
                        <MapPin className="w-3 h-3 mr-1" />
                        {media.location}
                      </span>
                      <span>{media.boardStats.dimensions}</span>
                      <Badge variant="secondary" className="text-xs">
                        {media.type === 'static' ? 'Static' : 'Digital'}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Terms and Conditions */}
            <Card className="p-6">
              <h2 className="text-lg font-medium mb-4">Terms and Conditions</h2>
              
              <div className="bg-gray-50 rounded-lg p-4 max-h-96 overflow-y-auto">
                <pre className="whitespace-pre-wrap text-sm leading-relaxed">
                  {mockTermsAndConditions}
                </pre>
              </div>

              <div className="flex items-center justify-between mt-4">
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
                <Button variant="outline" size="sm">
                  <Eye className="w-4 h-4 mr-2" />
                  Full Screen View
                </Button>
              </div>
            </Card>

            {/* Agreement Checkboxes */}
            <Card className="p-6">
              <h3 className="font-medium mb-4">Agreements</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="terms"
                    checked={agreedToTerms}
                    onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
                  />
                  <div>
                    <label htmlFor="terms" className="text-sm font-medium cursor-pointer">
                      I agree to the Terms and Conditions
                    </label>
                    <p className="text-xs text-muted-foreground">
                      By checking this box, you confirm that you have read and agree to all terms and conditions outlined in this contract.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="privacy"
                    checked={agreedToPrivacy}
                    onCheckedChange={(checked) => setAgreedToPrivacy(checked as boolean)}
                  />
                  <div>
                    <label htmlFor="privacy" className="text-sm font-medium cursor-pointer">
                      I agree to the Privacy Policy
                    </label>
                    <p className="text-xs text-muted-foreground">
                      Your personal and business information will be handled according to our privacy policy.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Signature Section */}
            <Card className="p-6">
              <h3 className="font-medium mb-4">Digital Signature</h3>
              
              <Tabs value={signatureMethod} onValueChange={(value) => setSignatureMethod(value as any)}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="digital">Type</TabsTrigger>
                  <TabsTrigger value="upload">Upload</TabsTrigger>
                </TabsList>
                
                <TabsContent value="digital" className="space-y-4">
                  <div>
                    <label htmlFor="signature" className="text-sm font-medium">
                      Type your full name
                    </label>
                    <div className="mt-2">
                      <input
                        id="signature"
                        type="text"
                        value={digitalSignature}
                        onChange={(e) => setDigitalSignature(e.target.value)}
                        placeholder="John Doe"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 font-serif text-lg"
                        style={{ fontFamily: 'cursive' }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      This will serve as your legal signature
                    </p>
                  </div>
                </TabsContent>
                
                <TabsContent value="upload" className="space-y-4">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Upload your signature image
                    </p>
                    <Button variant="outline" size="sm" className="mt-2">
                      Choose File
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>

              <Separator className="my-4" />

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date:</span>
                  <span>{contractDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Contract ID:</span>
                  <span>{contractNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  <Badge variant="outline">Pending Signature</Badge>
                </div>
              </div>
            </Card>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button 
                onClick={handleSignContract}
                disabled={!isFormValid() || isProcessing}
                className="w-full"
              >
                {isProcessing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <Pen className="w-4 h-4 mr-2" />
                    Sign Contract
                  </>
                )}
              </Button>
              
              <Button variant="outline" className="w-full">
                <Download className="w-4 h-4 mr-2" />
                Download Contract
              </Button>
              
              <Button variant="ghost" className="w-full">
                Save as Draft
              </Button>
            </div>

            {/* Validation Status */}
            {!isFormValid() && (
              <Card className="p-4 border-yellow-200 bg-yellow-50">
                <div className="flex items-center space-x-2 text-yellow-800">
                  <AlertCircle className="w-4 h-4" />
                  <span className="text-sm font-medium">Action Required</span>
                </div>
                <ul className="text-xs text-yellow-700 mt-2 space-y-1">
                  {!agreedToTerms && <li>• Agree to Terms and Conditions</li>}
                  {!agreedToPrivacy && <li>• Agree to Privacy Policy</li>}
                  {signatureMethod === 'digital' && !digitalSignature && <li>• Provide digital signature</li>}
                </ul>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}