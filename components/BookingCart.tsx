import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { MediaSpace } from './MediaDetailModal';
import { PaymentCheckoutModal } from './PaymentCheckoutModal';
import { useSharedData } from '../hooks/useSharedData';
import { toast } from 'sonner@2.0.3';
import { ShoppingCart, Trash2, Plus, Minus, X } from 'lucide-react';

// Updated interface to match useBookingCart structure
interface CartItem {
  id: string;
  media: MediaSpace;
  duration: number;
  price: number;
  impressions: number;
}

interface BookingCartProps {
  items: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
  onOrderComplete: (orderId: string) => void;
  currentUser: any;
}

export function BookingCart({
  items,
  isOpen,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  onOrderComplete,
  currentUser
}: BookingCartProps) {
  const [showCheckout, setShowCheckout] = useState(false);
  const { addPaidOrder } = useSharedData();

  const validItems = items.filter(item => item.duration > 0);
  const total = validItems.reduce((sum, item) => sum + item.price, 0);

  const handleCheckoutClick = () => {
    if (validItems.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    setShowCheckout(true);
  };

  const handlePaymentSuccess = (orderDetails: any) => {
    // Enhanced order details to ensure proper synchronization
    const enhancedOrderDetails = {
      ...orderDetails,
      // Ensure buyer information is properly set from currentUser
      buyer: {
        id: currentUser.id,
        name: currentUser.name,
        company: currentUser.company,
        email: currentUser.email
      },
      // Ensure userId matches currentUser.id for consistency
      userId: currentUser.id,
      userEmail: currentUser.email,
      // Ensure items have proper structure with media owner information preserved
      items: orderDetails.items.map((item: any) => ({
        ...item,
        // Ensure space has proper owner information
        space: {
          ...item.space,
          // Preserve original media space owner information
          owner: item.space.owner || {
            id: 'OWNER-001', // Fallback - in real app this would come from the media space
            name: 'Unknown Owner',
            company: 'Unknown Company',
            email: 'unknown@example.com'
          }
        }
      }))
    };

    // Add enhanced order to shared data
    addPaidOrder(enhancedOrderDetails);
    
    // Close modals and clear cart
    setShowCheckout(false);
    onClose();
    onOrderComplete(enhancedOrderDetails.orderId);

    // Show success notification with order synchronization confirmation
    toast.success('Payment successful! 🎉', {
      description: `Your media spaces have been booked successfully. Order ${enhancedOrderDetails.orderId} is now visible to both you and the media owners.`
    });
  };

  const handleRemoveItem = (itemId: string) => {
    onRemoveItem(itemId);
    toast.success('Item removed from cart');
  };

  const handleQuantityChange = (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) {
      handleRemoveItem(itemId);
      return;
    }
    onUpdateQuantity(itemId, newQuantity);
  };

  const formatDateRange = (duration: number) => {
    const start = new Date();
    const end = new Date();
    end.setDate(start.getDate() + duration);
    return `${start.toLocaleDateString()} - ${end.toLocaleDateString()}`;
  };

  // Transform cart items for payment modal to match expected structure
  const transformItemsForCheckout = (items: CartItem[]) => {
    return items.map(item => ({
      id: item.id,
      space: {
        ...item.media, // Map media to space for payment modal
        // Ensure owner information is properly preserved
        owner: item.media.owner || {
          id: 'OWNER-001', // Fallback - in real app this would come from the media space
          name: 'Unknown Owner',
          company: 'Unknown Company',
          email: 'unknown@example.com'
        }
      },
      quantity: item.duration, // Use duration as quantity
      duration: item.duration,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + item.duration * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      totalPrice: item.price
    }));
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Cart Overlay */}
      <div className="fixed inset-0 bg-black/50 z-50 flex">
        <div className="ml-auto w-full max-w-md bg-card h-full flex flex-col">
          {/* Cart Header */}
          <div className="p-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShoppingCart className="w-5 h-5" />
              <h2 className="font-medium">Shopping Cart</h2>
              {validItems.length > 0 && (
                <Badge variant="secondary" className="text-xs">
                  {validItems.length}
                </Badge>
              )}
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Cart Content */}
          <div className="flex-1 overflow-y-auto">
            {validItems.length === 0 ? (
              <div className="p-6 text-center">
                <ShoppingCart className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="font-medium mb-2">Your cart is empty</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Browse our media spaces and add them to your cart
                </p>
                <Button onClick={onClose} variant="outline">
                  Continue Shopping
                </Button>
              </div>
            ) : (
              <div className="p-4 space-y-4">
                {validItems.map((item) => (
                  <Card key={item.id} className="relative">
                    <div className="p-3">
                      <div className="flex space-x-3">
                        <ImageWithFallback
                          src={item.media?.image || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=80&h=80&fit=crop'}
                          alt={item.media?.name || 'Media Space'}
                          className="w-16 h-16 rounded object-cover flex-shrink-0"
                        />
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-medium text-sm truncate pr-2">
                              {item.media?.name || 'Media Space'}
                            </h4>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRemoveItem(item.id)}
                              className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                          
                          <div className="space-y-1 text-xs text-muted-foreground">
                            <p>{item.media?.location || 'Location not specified'}</p>
                            <p>{formatDateRange(item.duration)}</p>
                            <p>{item.duration} day{item.duration > 1 ? 's' : ''}</p>
                            <p>{item.impressions.toLocaleString()} estimated impressions</p>
                            {item.media?.owner && (
                              <p className="text-blue-600">
                                Owner: {item.media.owner.name || item.media.owner.company}
                              </p>
                            )}
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleQuantityChange(item.id, item.duration - 1)}
                                className="h-6 w-6 p-0"
                                disabled={item.duration <= 1}
                              >
                                <Minus className="w-3 h-3" />
                              </Button>
                              <span className="text-sm font-medium min-w-[20px] text-center">
                                {item.duration}
                              </span>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleQuantityChange(item.id, item.duration + 1)}
                                className="h-6 w-6 p-0"
                              >
                                <Plus className="w-3 h-3" />
                              </Button>
                            </div>
                            
                            <div className="text-right">
                              <p className="font-medium text-sm">
                                ₦{item.price.toLocaleString()}
                              </p>
                              {item.duration > 1 && (
                                <p className="text-xs text-muted-foreground">
                                  ₦{(item.price / item.duration).toLocaleString()} per day
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Cart Footer */}
          {validItems.length > 0 && (
            <div className="border-t border-border p-4 space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal ({validItems.length} item{validItems.length > 1 ? 's' : ''})</span>
                  <span>₦{total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Processing Fee</span>
                  <span>₦0</span>
                </div>
                <Separator />
                <div className="flex justify-between items-center">
                  <span className="font-medium">Total</span>
                  <span className="text-lg font-semibold">₦{total.toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-2">
                <Button 
                  onClick={handleCheckoutClick} 
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  disabled={validItems.length === 0}
                >
                  Proceed to Checkout
                </Button>
                <Button 
                  variant="outline" 
                  onClick={onClose}
                  className="w-full"
                >
                  Continue Shopping
                </Button>
              </div>

              <div className="text-xs text-muted-foreground text-center">
                Secure checkout with 256-bit SSL encryption<br/>
                Orders will be visible to both you and media owners
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Payment Checkout Modal */}
      <PaymentCheckoutModal
        isOpen={showCheckout}
        onClose={() => setShowCheckout(false)}
        items={transformItemsForCheckout(validItems)}
        total={total}
        currentUser={currentUser}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </>
  );
}