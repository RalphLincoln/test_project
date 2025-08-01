import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Crown, Lock, Sparkles, Zap } from 'lucide-react';

interface PremiumFeatureLockProps {
  title: string;
  description: string;
  featureType?: 'analytics' | 'access' | 'tools' | 'support';
  size?: 'small' | 'medium' | 'large';
  onUpgrade?: () => void;
  className?: string;
  children?: React.ReactNode;
  showBackground?: boolean;
}

const featureTypeIcons = {
  analytics: Sparkles,
  access: Crown,
  tools: Zap,
  support: Lock
};

const featureTypeColors = {
  analytics: 'from-blue-500 to-purple-600',
  access: 'from-purple-500 to-pink-600',
  tools: 'from-green-500 to-blue-600',
  support: 'from-orange-500 to-red-600'
};

export function PremiumFeatureLock({
  title,
  description,
  featureType = 'access',
  size = 'medium',
  onUpgrade,
  className = '',
  children,
  showBackground = true
}: PremiumFeatureLockProps) {
  const Icon = featureTypeIcons[featureType];
  const gradientColor = featureTypeColors[featureType];

  const sizeClasses = {
    small: 'p-3',
    medium: 'p-4',
    large: 'p-6'
  };

  const titleSizes = {
    small: 'text-sm',
    medium: 'text-base',
    large: 'text-lg'
  };

  const iconSizes = {
    small: 'w-4 h-4',
    medium: 'w-5 h-5',
    large: 'w-6 h-6'
  };

  const content = (
    <div className={`relative ${showBackground ? 'bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-dashed border-gray-300 rounded-lg' : ''} ${sizeClasses[size]} ${className}`}>
      {/* Premium Badge */}
      <div className="flex items-center justify-center mb-3">
        <Badge className={`bg-gradient-to-r ${gradientColor} text-white border-0`}>
          <Crown className="w-3 h-3 mr-1" />
          Premium Only
        </Badge>
      </div>

      {/* Icon */}
      <div className="flex justify-center mb-3">
        <div className={`p-3 bg-gradient-to-r ${gradientColor} rounded-full`}>
          <Icon className={`${iconSizes[size]} text-white`} />
        </div>
      </div>

      {/* Content */}
      <div className="text-center space-y-2">
        <h3 className={`font-medium text-gray-900 ${titleSizes[size]}`}>
          {title}
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed">
          {description}
        </p>
      </div>

      {/* Hidden content preview */}
      {children && (
        <div className="mt-4 relative">
          <div className="filter blur-sm opacity-50 pointer-events-none">
            {children}
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 border border-gray-300">
              <Lock className="w-4 h-4 text-gray-500" />
            </div>
          </div>
        </div>
      )}

      {/* Upgrade Button */}
      {onUpgrade && (
        <div className="mt-4 flex justify-center">
          <Button 
            size={size === 'small' ? 'sm' : 'default'}
            onClick={onUpgrade}
            className={`bg-gradient-to-r ${gradientColor} hover:opacity-90 transition-opacity`}
          >
            <Crown className="w-4 h-4 mr-2" />
            Upgrade Now
          </Button>
        </div>
      )}
    </div>
  );

  return showBackground ? content : (
    <Card className="border-dashed border-2 border-purple-200 bg-purple-50/50">
      <CardContent className="p-0">
        {content}
      </CardContent>
    </Card>
  );
}