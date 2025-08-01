import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { X } from 'lucide-react';
import { Creative } from './CreativesDashboard';

interface VettingModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: { regulatoryBody: string; vettingType: string }) => void;
  creative: Creative | null;
}

const regulatoryBodies = [
  'National Broadcasting Authority',
  'Advertising Standards Council',
  'Communications Regulatory Commission',
  'Consumer Protection Agency',
  'Health Regulatory Authority'
];

const vettingTypes = [
  'Standard Review',
  'Fast Track Review',
  'Comprehensive Review',
  'Technical Review',
  'Content Review'
];

export function VettingModal({ open, onClose, onSubmit, creative }: VettingModalProps) {
  const [regulatoryBody, setRegulatoryBody] = useState('');
  const [vettingType, setVettingType] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleSubmit = () => {
    if (regulatoryBody && vettingType && agreedToTerms) {
      onSubmit({ regulatoryBody, vettingType });
      setRegulatoryBody('');
      setVettingType('');
      setAgreedToTerms(false);
    }
  };

  const isValid = regulatoryBody !== '' && vettingType !== '' && agreedToTerms;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="flex flex-row items-center justify-between">
          <div>
            <DialogTitle>Apply for Vetting</DialogTitle>
            <DialogDescription>
              Submit your creative for regulatory review and approval
            </DialogDescription>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </DialogHeader>
        
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Select the Regulatory Body from the drop-down menu. Once you have selected that, select the Vetting Type and click the check box to accept the Terms &amp; Conditions
          </p>

          <div className="space-y-2">
            <Label htmlFor="regulatory-body">Regulatory Body</Label>
            <Select value={regulatoryBody} onValueChange={setRegulatoryBody}>
              <SelectTrigger>
                <SelectValue placeholder="Select regulatory body" />
              </SelectTrigger>
              <SelectContent>
                {regulatoryBodies.map((body) => (
                  <SelectItem key={body} value={body}>
                    {body}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="vetting-type">Vetting Type</Label>
            <Select value={vettingType} onValueChange={setVettingType}>
              <SelectTrigger>
                <SelectValue placeholder="Select vetting type" />
              </SelectTrigger>
              <SelectContent>
                {vettingTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox 
              id="terms" 
              checked={agreedToTerms}
              onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
            />
            <Label htmlFor="terms" className="text-sm">
              I agree to the <span className="text-blue-600 underline cursor-pointer">Terms and Conditions</span>
            </Label>
          </div>

          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              onClick={handleSubmit}
              disabled={!isValid}
            >
              Apply
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}