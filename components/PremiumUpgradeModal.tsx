import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { toast } from 'sonner@2.0.3';
import { 
  Crown, 
  Zap, 
  BarChart3, 
  Target, 
  Shield, 
  Clock, 
  Users, 
  MapPin, 
  Eye, 
  TrendingUp, 
  Filter, 
  Bell, 
  Headphones,
  Star,
  Check,
  Sparkles,
  Trophy,
  Rocket,
  ChevronRight,
  X
} from 'lucide-react';

interface PremiumUpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpgrade: (plan: 'professional' | 'enterprise') => void;
}

interface PremiumFeature {
  icon: React.ComponentType<any>;
  title: string;
  description: string;
  category: 'analytics' | 'access' | 'support' | 'tools';
  isNew?: boolean;
  comingSoon?: boolean;
}

const premiumFeatures: PremiumFeature[] = [
  {
    icon: BarChart3,
    title: 'Advanced Analytics Dashboard',
    description: 'Real-time performance tracking, impression heatmaps, and audience insights with 50+ metrics',
    category: 'analytics'
  },
  {
    icon: Target,
    title: 'Premium Media Inventory Access',
    description: 'Exclusive access to high-value media spaces and prime locations not available to free users',
    category: 'access',
    isNew: true
  },
  {
    icon: Eye,
    title: 'Real-time Impression Tracking',
    description: 'Live monitoring of campaign performance with minute-by-minute impression updates',
    category: 'analytics'
  },
  {
    icon: Users,
    title: 'Detailed Audience Insights',
    description: 'Advanced demographic breakdowns, behavior patterns, and engagement analytics',
    category: 'analytics'
  },
  {
    icon: Filter,
    title: 'Advanced Search & Filtering',
    description: '20+ filter options including audience targeting, venue types, and performance metrics',
    category: 'tools'
  },
  {
    icon: MapPin,
    title: 'Geofencing & Location Intelligence',
    description: 'Precise location targeting with competitor analysis and foot traffic data',
    category: 'tools',
    isNew: true
  },
  {
    icon: TrendingUp,
    title: 'Campaign Optimization AI',
    description: 'Machine learning recommendations for budget allocation and creative optimization',
    category: 'tools'
  },
  {
    icon: Headphones,
    title: 'Priority Customer Support',
    description: '24/7 dedicated support with guaranteed 1-hour response time and phone support',
    category: 'support'
  },
  {
    icon: Shield,
    title: 'Enhanced Security & Compliance',
    description: 'Advanced data encryption, GDPR compliance, and audit trails for enterprise security',
    category: 'support'
  },
  {
    icon: Bell,
    title: 'Smart Notifications & Alerts',
    description: 'Customizable alerts for campaign performance, inventory changes, and optimization opportunities',
    category: 'tools'
  },
  {
    icon: Crown,
    title: 'White-label Reporting',
    description: 'Branded reports with your logo and custom styling for client presentations',
    category: 'analytics',
    comingSoon: true
  },
  {
    icon: Rocket,
    title: 'API Access & Integrations',
    description: 'Connect with 50+ marketing tools including Google Analytics, Facebook Ads, and CRM systems',
    category: 'tools',
    comingSoon: true
  }
];

const pricingPlans = [
  {
    id: 'professional',
    name: 'Professional',
    price: 49,
    period: 'month',
    description: 'Perfect for growing agencies and businesses',
    features: [
      'All premium features included',
      'Up to 10 active campaigns',
      'Advanced analytics dashboard',
      'Priority customer support',
      'API access & integrations',
      'Custom reporting (up to 20 reports/month)'
    ],
    highlighted: true,
    savings: '2 months free with annual billing'
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 149,
    period: 'month',
    description: 'For large agencies and enterprises',
    features: [
      'Everything in Professional',
      'Unlimited active campaigns',
      'Dedicated account manager',
      'White-label reporting',
      'Custom integrations',
      'SLA guarantees',
      'Advanced security features',
      'Training & onboarding'
    ],
    highlighted: false,
    savings: '3 months free with annual billing'
  }
];

const hiddenInsights = [
  {
    title: 'Performance Insights You\'re Missing',
    items: [
      { label: 'Real-time CTR optimization', value: '+34%' },
      { label: 'Audience engagement patterns', value: 'Hidden' },
      { label: 'Competitive positioning data', value: 'Hidden' },
      { label: 'Peak performance time slots', value: 'Hidden' }
    ]
  },
  {
    title: 'Premium Inventory Access',
    items: [
      { label: 'Prime downtown locations', value: '12 available' },
      { label: 'High-traffic shopping centers', value: '8 available' },
      { label: 'Premium digital billboards', value: '15 available' },
      { label: 'Airport & transit advertising', value: '6 available' }
    ]
  }
];

export function PremiumUpgradeModal({ isOpen, onClose, onUpgrade }: PremiumUpgradeModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<'professional' | 'enterprise'>('professional');
  const [showAnnualBilling, setShowAnnualBilling] = useState(false);

  const handleUpgrade = () => {
    onUpgrade(selectedPlan);
    toast.success(`Upgrading to ${selectedPlan} plan...`);
    onClose();
  };

  const getFeaturesByCategory = (category: string) => {
    return premiumFeatures.filter(feature => feature.category === category);
  };

  const calculateAnnualPrice = (monthlyPrice: number) => {
    const annualDiscount = selectedPlan === 'professional' ? 2 : 3;
    return (monthlyPrice * 12) - (monthlyPrice * annualDiscount);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg">
                <Crown className="w-6 h-6 text-white" />
              </div>
              <div>
                <DialogTitle className="text-2xl">Unlock Premium Features</DialogTitle>
                <DialogDescription className="text-muted-foreground mt-1">
                  See the hidden insights and advanced tools that will transform your campaigns
                </DialogDescription>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-8">
          {/* Hidden Insights Preview */}
          <div className="grid md:grid-cols-2 gap-6">
            {hiddenInsights.map((insight, index) => (
              <Card key={index} className="border-dashed border-2 border-purple-200 bg-purple-50/50">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center space-x-2 text-lg">
                    <Sparkles className="w-5 h-5 text-purple-600" />
                    <span>{insight.title}</span>
                    <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                      Premium Only
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {insight.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">{item.label}</span>
                        <Badge 
                          variant={item.value === 'Hidden' ? 'secondary' : 'outline'}
                          className={item.value === 'Hidden' ? 'bg-gray-200 text-gray-600' : ''}
                        >
                          {item.value}
                        </Badge>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 p-3 bg-white rounded-lg border">
                    <div className="flex items-center justify-center text-muted-foreground">
                      <Eye className="w-4 h-4 mr-2" />
                      <span className="text-sm">Unlock to view detailed insights</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Feature Categories */}
          <Tabs defaultValue="analytics" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="analytics" className="flex items-center space-x-2">
                <BarChart3 className="w-4 h-4" />
                <span>Analytics</span>
              </TabsTrigger>
              <TabsTrigger value="access" className="flex items-center space-x-2">
                <Target className="w-4 h-4" />
                <span>Access</span>
              </TabsTrigger>
              <TabsTrigger value="tools" className="flex items-center space-x-2">
                <Zap className="w-4 h-4" />
                <span>Tools</span>
              </TabsTrigger>
              <TabsTrigger value="support" className="flex items-center space-x-2">
                <Shield className="w-4 h-4" />
                <span>Support</span>
              </TabsTrigger>
            </TabsList>

            {['analytics', 'access', 'tools', 'support'].map(category => (
              <TabsContent key={category} value={category} className="space-y-4 mt-6">
                <div className="grid md:grid-cols-2 gap-4">
                  {getFeaturesByCategory(category).map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                      <Card key={index} className="relative">
                        <CardContent className="p-4">
                          <div className="flex items-start space-x-3">
                            <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex-shrink-0">
                              <Icon className="w-4 h-4 text-white" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center space-x-2 mb-2">
                                <h4 className="font-medium">{feature.title}</h4>
                                {feature.isNew && (
                                  <Badge variant="default" className="bg-green-600 text-xs">
                                    New
                                  </Badge>
                                )}
                                {feature.comingSoon && (
                                  <Badge variant="outline" className="text-xs">
                                    Coming Soon
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground">{feature.description}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </TabsContent>
            ))}
          </Tabs>

          <Separator />

          {/* Pricing Plans */}
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-medium mb-2">Choose Your Plan</h3>
              <div className="flex items-center justify-center space-x-4">
                <span className={!showAnnualBilling ? 'text-foreground' : 'text-muted-foreground'}>
                  Monthly
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowAnnualBilling(!showAnnualBilling)}
                  className="h-6 w-12 p-0"
                >
                  <div className={`w-4 h-4 rounded-full bg-primary transition-transform ${
                    showAnnualBilling ? 'translate-x-2' : '-translate-x-2'
                  }`} />
                </Button>
                <span className={showAnnualBilling ? 'text-foreground' : 'text-muted-foreground'}>
                  Annual
                  <Badge variant="secondary" className="ml-2 bg-green-100 text-green-700">
                    Save up to 25%
                  </Badge>
                </span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {pricingPlans.map((plan) => {
                const isSelected = selectedPlan === plan.id;
                const price = showAnnualBilling ? calculateAnnualPrice(plan.price) : plan.price;
                const period = showAnnualBilling ? 'year' : plan.period;
                
                return (
                  <Card 
                    key={plan.id} 
                    className={`relative cursor-pointer transition-all ${
                      isSelected 
                        ? 'border-primary ring-2 ring-primary/20 shadow-lg' 
                        : 'hover:shadow-md'
                    } ${plan.highlighted ? 'border-primary' : ''}`}
                    onClick={() => setSelectedPlan(plan.id as 'professional' | 'enterprise')}
                  >
                    {plan.highlighted && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
                          <Star className="w-3 h-3 mr-1" />
                          Most Popular
                        </Badge>
                      </div>
                    )}
                    
                    <CardHeader className="text-center">
                      <CardTitle className="flex items-center justify-center space-x-2">
                        <span>{plan.name}</span>
                        {isSelected && <Check className="w-5 h-5 text-primary" />}
                      </CardTitle>
                      <div className="space-y-2">
                        <div className="text-3xl font-bold">
                          ${showAnnualBilling ? Math.round(price / 12) : price}
                          <span className="text-base font-normal text-muted-foreground">
                            /{showAnnualBilling ? 'month' : period}
                          </span>
                        </div>
                        {showAnnualBilling && (
                          <div className="text-sm text-muted-foreground">
                            ${price} billed annually
                          </div>
                        )}
                        <p className="text-sm text-muted-foreground">{plan.description}</p>
                        {showAnnualBilling && (
                          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                            {plan.savings}
                          </Badge>
                        )}
                      </div>
                    </CardHeader>
                    
                    <CardContent>
                      <div className="space-y-3">
                        {plan.features.map((feature, index) => (
                          <div key={index} className="flex items-start space-x-2">
                            <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Call to Action */}
          <div className="flex flex-col space-y-4">
            <Button 
              size="lg" 
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              onClick={handleUpgrade}
            >
              <Crown className="w-5 h-5 mr-2" />
              Upgrade to {selectedPlan === 'professional' ? 'Professional' : 'Enterprise'}
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
            
            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                ✨ Start your 14-day free trial • Cancel anytime • No setup fees
              </p>
              <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
                <div className="flex items-center">
                  <Shield className="w-3 h-3 mr-1" />
                  <span>Secure billing</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-3 h-3 mr-1" />
                  <span>Instant activation</span>
                </div>
                <div className="flex items-center">
                  <Trophy className="w-3 h-3 mr-1" />
                  <span>30-day money back</span>
                </div>
              </div>
            </div>
          </div>

          {/* Social Proof */}
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
            <CardContent className="p-4">
              <div className="text-center">
                <div className="flex items-center justify-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-sm font-medium ml-2">4.9/5 from 2,500+ agencies</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  "Premium features increased our campaign performance by 40% and saved us 15 hours per week"
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  — Sarah Chen, Creative Director at AdVantage Agency
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}