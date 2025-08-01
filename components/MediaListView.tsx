import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { MediaSpace } from './MediaDetailModal';
import { Eye, MapPin, DollarSign, Maximize, Users, ShoppingCart, Heart, Check, Bell } from 'lucide-react';

interface MediaListViewProps {
  mediaSpaces: MediaSpace[];
  onMediaClick: (media: MediaSpace) => void;
  onAddToCart?: (media: MediaSpace) => void;
  isInCart?: (mediaId: string) => boolean;
  onNotifyWhenAvailable?: (media: MediaSpace) => void;
}

export function MediaListView({ mediaSpaces, onMediaClick, onAddToCart, isInCart, onNotifyWhenAvailable }: MediaListViewProps) {
  const formatPrice = (price: number) => {
    return `₦${price.toLocaleString()}`;
  };

  const formatImpressions = (impressions: number) => {
    if (impressions >= 1000000) {
      return `${(impressions / 1000000).toFixed(1)}M`;
    }
    if (impressions >= 1000) {
      return `${(impressions / 1000).toFixed(0)}K`;
    }
    return impressions.toString();
  };

  const handleCardClick = (media: MediaSpace, e: React.MouseEvent) => {
    // Don't trigger card click if clicking on buttons
    if ((e.target as HTMLElement).closest('button')) {
      return;
    }
    onMediaClick(media);
  };

  const handleAddToCart = (media: MediaSpace, e: React.MouseEvent) => {
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart(media);
    }
  };

  const handleViewDetails = (media: MediaSpace, e: React.MouseEvent) => {
    e.stopPropagation();
    onMediaClick(media);
  };

  const handleNotifyMe = (media: MediaSpace, e: React.MouseEvent) => {
    e.stopPropagation();
    if (onNotifyWhenAvailable) {
      onNotifyWhenAvailable(media);
    }
  };

  return (
    <div className="p-6 space-y-4 overflow-y-auto h-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mediaSpaces.map((media) => (
          <Card 
            key={media.id} 
            className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-[1.02]"
            onClick={(e) => handleCardClick(media, e)}
          >
            <div className="relative">
              <div className="aspect-video rounded-t-lg overflow-hidden">
                <ImageWithFallback
                  src={media.image}
                  alt={media.name}
                  className="w-full h-full object-cover transition-transform duration-200 hover:scale-105"
                />
              </div>
              <div className="absolute top-3 left-3">
                <Badge 
                  variant={media.available ? 'default' : 'destructive'}
                  className={media.available ? 'bg-green-600 text-white' : 'bg-orange-600 text-white'}
                >
                  {media.available ? 'Available' : 'Purchased'}
                </Badge>
              </div>
              <div className="absolute top-3 right-3 flex space-x-2">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="bg-white/80 hover:bg-white text-gray-600 hover:text-gray-800"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Heart className="w-4 h-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="bg-white/80 hover:bg-white text-gray-600 hover:text-gray-800"
                  onClick={(e) => handleViewDetails(media, e)}
                >
                  <Eye className="w-4 h-4" />
                </Button>
              </div>
              <div className="absolute bottom-3 left-3">
                <Badge variant="secondary" className="bg-blue-600 text-white">
                  {media.type === 'static' ? 'Static' : 'Digital'}
                </Badge>
              </div>
            </div>
            
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h3 className="font-medium text-sm mb-1 line-clamp-2">{media.name}</h3>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <MapPin className="w-3 h-3 mr-1 flex-shrink-0" />
                    <span className="line-clamp-1">{media.location}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Price</span>
                  <span className="font-semibold text-green-600">{formatPrice(media.price)}/month</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Impressions</span>
                  <span className="font-medium">{formatImpressions(media.impressions)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Size</span>
                  <span className="font-medium">{media.boardStats.dimensions}</span>
                </div>
              </div>

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center text-xs text-muted-foreground">
                  <Users className="w-3 h-3 mr-1" />
                  <span>{media.viewers} viewing</span>
                </div>
                <div className="flex items-center text-xs text-muted-foreground">
                  <span>ID: {media.id}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1"
                  onClick={(e) => handleViewDetails(media, e)}
                >
                  <Eye className="w-3 h-3 mr-2" />
                  View Details
                </Button>
                {media.available && onAddToCart && (
                  <Button 
                    size="sm" 
                    className={`flex-1 ${
                      isInCart && isInCart(media.id) 
                        ? 'bg-green-600 hover:bg-green-700 text-white' 
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}
                    onClick={(e) => handleAddToCart(media, e)}
                    disabled={isInCart && isInCart(media.id)}
                  >
                    {isInCart && isInCart(media.id) ? (
                      <>
                        <Check className="w-3 h-3 mr-2" />
                        Added
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-3 h-3 mr-2" />
                        Add to Cart
                      </>
                    )}
                  </Button>
                )}
                {!media.available && onNotifyWhenAvailable && (
                  <Button 
                    variant="secondary"
                    size="sm" 
                    className="flex-1 bg-orange-100 hover:bg-orange-200 text-orange-700 border-orange-200"
                    onClick={(e) => handleNotifyMe(media, e)}
                  >
                    <Bell className="w-3 h-3 mr-2" />
                    Notify me
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {mediaSpaces.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <MapPin className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium mb-2">No media spaces found</h3>
          <p className="text-muted-foreground">Try adjusting your filters to see more results</p>
        </div>
      )}
    </div>
  );
}