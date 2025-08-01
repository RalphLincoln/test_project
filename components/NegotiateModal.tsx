import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { MediaSpace } from './MediaDetailModal';
import { toast } from 'sonner@2.0.3';
import { X, Calendar, AlertCircle } from 'lucide-react';

interface NegotiateModalProps {
  isOpen: boolean;
  onClose: () => void;
  media: MediaSpace;
  originalDuration: number;
  onSubmit: (negotiationData: NegotiationData) => void;
}

export interface NegotiationData {
  mediaId: string;
  offerPrice: number;
  startDate: string;
  duration: number;
  endDate: string;
  originalPrice: number;
  highestOffer: number;
  offerSubTotal: number;
}

const durationOptions = [
  { label: '1 Month', value: 1 },
  { label: '2 Months', value: 2 },
  { label: '3 Months', value: 3 },
  { label: '4 Months', value: 4 },
  { label: '6 Months', value: 6 },
  { label: '12 Months', value: 12 }
];

export function NegotiateModal({ isOpen, onClose, media, originalDuration, onSubmit }: NegotiateModalProps) {
  const [offerPrice, setOfferPrice] = useState('100000');
  const [startDate, setStartDate] = useState('');
  const [duration, setDuration] = useState(originalDuration);
  const [endDate, setEndDate] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Mock data for highest offer (could come from API)
  const highestOffer = media.price * 0.9; // 10% discount as highest offer
  const originalPrice = media.price;

  useEffect(() => {
    // Set default start date to today
    const today = new Date();
    const formattedDate = today.toISOString().split('T')[0];
    setStartDate(formattedDate);
  }, [isOpen]);

  useEffect(() => {
    // Calculate end date based on start date and duration
    if (startDate && duration) {
      const start = new Date(startDate);
      const end = new Date(start);
      end.setMonth(end.getMonth() + duration);
      setEndDate(end.toISOString().split('T')[0]);
    }
  }, [startDate, duration]);

  const formatPrice = (price: number) => {
    return `NGN ${price.toLocaleString()}`;
  };

  const offerSubTotal = (parseInt(offerPrice) || 0) * duration;

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!offerPrice || parseInt(offerPrice) <= 0) {
      newErrors.offerPrice = 'Please enter a valid offer price';
    }

    if (!startDate) {
      newErrors.startDate = 'Please select a start date';
    }

    if (!duration) {
      newErrors.duration = 'Please select a duration';
    }

    if (!endDate) {
      newErrors.endDate = 'Please select an end date';
    }

    // Check if start date is in the future
    const today = new Date();
    const selectedStart = new Date(startDate);
    if (selectedStart < today) {
      newErrors.startDate = 'Start date must be in the future';
    }

    // Check if offer is reasonable (not too low)
    const minOffer = originalPrice * 0.5; // Minimum 50% of original price
    if (parseInt(offerPrice) < minOffer) {
      newErrors.offerPrice = `Offer must be at least ${formatPrice(minOffer)}`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      const negotiationData: NegotiationData = {
        mediaId: media.id,
        offerPrice: parseInt(offerPrice),
        startDate,
        duration,
        endDate,
        originalPrice,
        highestOffer,
        offerSubTotal
      };
      onSubmit(negotiationData);
      onClose();
    } else {
      toast.error('Please fill in all required fields correctly');
    }
  };

  const handleOfferPriceChange = (value: string) => {
    // Only allow numbers
    const numericValue = value.replace(/[^0-9]/g, '');
    setOfferPrice(numericValue);
    
    // Clear error when user starts typing
    if (errors.offerPrice) {
      setErrors(prev => ({ ...prev, offerPrice: '' }));
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <DialogTitle>Negotiate</DialogTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </DialogHeader>

        <div className="space-y-6">
          {/* Media Information */}
          <div className="flex items-center space-x-3 text-blue-600">
            <div className="w-12 h-8 rounded overflow-hidden">
              <ImageWithFallback
                src={media.image}
                alt={media.name}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-medium">{media.name}</span>
          </div>

          {/* Pricing Information */}
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-sm text-muted-foreground">Highest Offer</span>
                <div className="font-medium">{formatPrice(highestOffer)}/month</div>
              </div>
              <div className="text-right">
                <span className="text-sm text-muted-foreground">Original Price</span>
                <div className="font-medium">{formatPrice(originalPrice)}/month</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-sm text-muted-foreground">Offer Price</span>
                <div className="font-medium">{formatPrice(parseInt(offerPrice) || 0)}/month</div>
              </div>
              <div className="text-right">
                <span className="text-sm text-muted-foreground">Offer Sub Total</span>
                <div className="font-medium">{formatPrice(offerSubTotal)} ({duration} month{duration !== 1 ? 's' : ''})</div>
              </div>
            </div>
          </div>

          {/* Offer Input */}
          <div className="space-y-2">
            <Label htmlFor="offer">Enter your offer</Label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-sm text-muted-foreground">
                NGN
              </div>
              <Input
                id="offer"
                value={offerPrice}
                onChange={(e) => handleOfferPriceChange(e.target.value)}
                className={`pl-12 ${errors.offerPrice ? 'border-red-500' : ''}`}
                placeholder="100,000"
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-muted-foreground">
                /month
              </div>
            </div>
            {errors.offerPrice && (
              <div className="flex items-center space-x-1 text-sm text-red-500">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.offerPrice}</span>
              </div>
            )}
          </div>

          {/* Start Date */}
          <div className="space-y-2">
            <Label htmlFor="startDate">Start Date</Label>
            <Input
              id="startDate"
              type="date"
              value={startDate}
              onChange={(e) => {
                setStartDate(e.target.value);
                if (errors.startDate) {
                  setErrors(prev => ({ ...prev, startDate: '' }));
                }
              }}
              className={errors.startDate ? 'border-red-500' : ''}
            />
            {errors.startDate && (
              <div className="flex items-center space-x-1 text-sm text-red-500">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.startDate}</span>
              </div>
            )}
          </div>

          {/* Duration and End Date */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="duration">Select Duration</Label>
              <Select value={duration.toString()} onValueChange={(value) => {
                setDuration(parseInt(value));
                if (errors.duration) {
                  setErrors(prev => ({ ...prev, duration: '' }));
                }
              }}>
                <SelectTrigger className={errors.duration ? 'border-red-500' : ''}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {durationOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value.toString()}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.duration && (
                <div className="flex items-center space-x-1 text-sm text-red-500">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.duration}</span>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="endDate">End Date</Label>
              <Input
                id="endDate"
                type="date"
                value={endDate}
                onChange={(e) => {
                  setEndDate(e.target.value);
                  if (errors.endDate) {
                    setErrors(prev => ({ ...prev, endDate: '' }));
                  }
                }}
                className={errors.endDate ? 'border-red-500' : ''}
              />
              {errors.endDate && (
                <div className="flex items-center space-x-1 text-sm text-red-500">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.endDate}</span>
                </div>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <Button onClick={handleSubmit} className="w-full bg-blue-600 hover:bg-blue-700">
            Submit
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}