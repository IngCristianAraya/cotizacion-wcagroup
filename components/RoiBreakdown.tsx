'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, BarChart2, DollarSign, Clock, CheckCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface RoiBreakdownProps {
  selectedFeatures: string[];
  totalPrice: number;
}

interface RoiImpact {
  clientRetentionIncrease?: number;
  orderValueIncrease?: number;
  conversionRateIncrease?: number;
  costReduction?: number;
  timeSavings?: number;
  timeValue?: number;
}

interface Feature {
  id: string;
  name: string;
  roiImpact: RoiImpact;
}

// Business scenario constants
const MONTHLY_CLIENTS = 10;
const MONTHLY_SHIPMENTS = 15; // 1.5 envíos por cliente
const AVERAGE_ORDER_VALUE = 1300; // USD
const PROFIT_MARGIN = 0.3; // 30%
const AVERAGE_CLIENT_LIFETIME = 12; // meses
const HOURS_WORKED_PER_MONTH = 160; // horas/mes

// Sample features data (should match the one in ProjectQuoteCalculator)
const features: Record<string, Feature> = {
  tracking: {
    id: 'tracking',
    name: 'Sistema de Tracking Avanzado',
    roiImpact: {
      clientRetentionIncrease: 0.15,
      costReduction: 800,
      timeSavings: 20,
      timeValue: 15
    }
  },
  quoter: {
    id: 'quoter',
    name: 'Cotizador Interactivo',
    roiImpact: {
      conversionRateIncrease: 0.25,
      timeSavings: 15,
      timeValue: 15,
      orderValueIncrease: 0.10
    }
  },
  landing: {
    id: 'landing',
    name: 'Landing Page',
    roiImpact: {
      conversionRateIncrease: 0.20,
      clientRetentionIncrease: 0.10,
      timeSavings: 10,
      timeValue: 15
    }
  },
  admin: {
    id: 'admin',
    name: 'Panel de Administración',
    roiImpact: {
      timeSavings: 40,
      timeValue: 15,
      costReduction: 1000,
      clientRetentionIncrease: 0.05
    }
  },
  whatsapp: {
    id: 'whatsapp',
    name: 'Notificaciones WhatsApp',
    roiImpact: {
      clientRetentionIncrease: 0.20,
      timeSavings: 10,
      timeValue: 15,
      conversionRateIncrease: 0.15
    }
  },
  marketing_basico: {
    id: 'marketing_basico',
    name: 'Plan de Marketing Básico',
    roiImpact: {
      conversionRateIncrease: 0.30,
      clientRetentionIncrease: 0.10,
      orderValueIncrease: 0.15,
      costReduction: 300
    }
  },
  facebook_pixel: {
    id: 'facebook_pixel',
    name: 'Facebook Pixel',
    roiImpact: {
      conversionRateIncrease: 0.15,
      costReduction: 200,
      orderValueIncrease: 0.10
    }
  },
  google_analytics: {
    id: 'google_analytics',
    name: 'Google Analytics 4',
    roiImpact: {
      conversionRateIncrease: 0.10,
      clientRetentionIncrease: 0.05,
      timeSavings: 5,
      timeValue: 15
    }
  },
  seo_basico: {
    id: 'seo_basico',
    name: 'SEO Básico',
    roiImpact: {
      conversionRateIncrease: 0.15,
      clientRetentionIncrease: 0.05,
      orderValueIncrease: 0.10,
      costReduction: 200
    }
  },
  email_marketing: {
    id: 'email_marketing',
    name: 'Email Marketing',
    roiImpact: {
      clientRetentionIncrease: 0.25,
      conversionRateIncrease: 0.20,
      orderValueIncrease: 0.15,
      timeSavings: 5,
      timeValue: 15
    }
  }
};

export function RoiBreakdown({ selectedFeatures, totalPrice }: RoiBreakdownProps) {
  // Calculate base metrics
  const baseMonthlyRevenue = MONTHLY_CLIENTS * AVERAGE_ORDER_VALUE;
  const baseMonthlyProfit = baseMonthlyRevenue * PROFIT_MARGIN;
  
  // Initialize accumulators for combined impact
  let combinedImpact = {
    clientRetentionIncrease: 0,
    orderValueIncrease: 0,
    conversionRateIncrease: 0,
    costReduction: 0,
    timeSavings: 0,
    timeValue: 0
  };

  // Calculate combined impact of all selected features
  selectedFeatures.forEach(featureId => {
    const feature = features[featureId];
    if (feature && feature.roiImpact) {
      Object.keys(combinedImpact).forEach(key => {
        if (feature.roiImpact[key as keyof RoiImpact]) {
          combinedImpact[key as keyof RoiImpact] += feature.roiImpact[key as keyof RoiImpact] || 0;
        }
      });
    }
  });

  // Calculate metrics
  const calculateMetrics = () => {
    // Calculate new client retention rate (capped at 100%)
    const newClientRetentionRate = Math.min(1, 0.7 + combinedImpact.clientRetentionIncrease);
    
    // Calculate new conversion rate (capped at 100%)
    const newConversionRate = Math.min(1, 0.2 + combinedImpact.conversionRateIncrease);
    
    // Calculate new average order value
    const newAverageOrderValue = AVERAGE_ORDER_VALUE * (1 + combinedImpact.orderValueIncrease);
    
    // Calculate new number of clients based on conversion rate improvement
    const newClients = MONTHLY_CLIENTS * (1 + combinedImpact.conversionRateIncrease);
    
    // Calculate new monthly revenue
    const newMonthlyRevenue = newClients * newAverageOrderValue;
    
    // Calculate cost savings
    const laborSavings = (combinedImpact.timeSavings * combinedImpact.timeValue) || 0;
    const totalCostReduction = (combinedImpact.costReduction || 0) + laborSavings;
    
    // Calculate new monthly profit
    const newMonthlyProfit = (newMonthlyRevenue * PROFIT_MARGIN) + totalCostReduction;
    
    // Calculate monthly profit increase
    const monthlyProfitIncrease = newMonthlyProfit - baseMonthlyProfit;
    
    // Calculate months to recover investment
    const monthsToRecover = totalPrice / monthlyProfitIncrease;
    
    // Calculate annual ROI
    const annualRoi = (monthlyProfitIncrease * 12 / totalPrice) * 100;
    
    return {
      newClientRetentionRate,
      newConversionRate,
      newAverageOrderValue,
      newMonthlyRevenue,
      totalCostReduction,
      newMonthlyProfit,
      monthlyProfitIncrease,
      monthsToRecover: Math.ceil(monthsToRecover * 10) / 10, // Round to 1 decimal
      annualRoi: Math.round(annualRoi * 10) / 10 // Round to 1 decimal
    };
  };

  const metrics = calculateMetrics();

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'PEN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Format percentage
  const formatPercent = (value: number) => {
    return new Intl.NumberFormat('es-PE', {
      style: 'percent',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  return (
    <Card className="mt-6 border border-blue-100">
      <CardHeader className="bg-blue-50 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-blue-600" />
          <CardTitle className="text-lg font-semibold text-blue-900">
            Impacto en tu negocio
          </CardTitle>
        </div>
        <p className="text-sm text-blue-700 mt-1">
          Estimación basada en {MONTHLY_CLIENTS} clientes/mes y {MONTHLY_SHIPMENTS} envíos/mes
        </p>
      </CardHeader>
      <CardContent className="p-4 sm:p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="h-4 w-4 text-green-600" />
              <h4 className="font-medium text-sm text-gray-700">Beneficio mensual adicional</h4>
            </div>
            <p className="text-2xl font-bold text-green-700">
              {formatCurrency(metrics.monthlyProfitIncrease)}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {formatPercent(metrics.monthlyProfitIncrease / baseMonthlyProfit)} más que actualmente
            </p>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-4 w-4 text-blue-600" />
              <h4 className="font-medium text-sm text-gray-700">Recuperación de inversión</h4>
            </div>
            <p className="text-2xl font-bold text-blue-700">
              {metrics.monthsToRecover} meses
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Para recuperar la inversión de {formatCurrency(totalPrice)}
            </p>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <BarChart2 className="h-4 w-4 text-purple-600" />
              <h4 className="font-medium text-sm text-gray-700">ROI Anual</h4>
            </div>
            <p className="text-2xl font-bold text-purple-700">
              {metrics.annualRoi}%
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Retorno sobre la inversión en 12 meses
            </p>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <h4 className="font-medium text-sm text-gray-700">Clientes adicionales</h4>
            </div>
            <p className="text-2xl font-bold text-green-700">
              +{Math.round(MONTHLY_CLIENTS * combinedImpact.conversionRateIncrease)}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {formatPercent(combinedImpact.conversionRateIncrease)} más conversiones
            </p>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-100">
          <h4 className="font-medium text-sm text-gray-700 mb-2">Impacto por característica:</h4>
          <div className="space-y-2">
            {selectedFeatures.map(featureId => {
              const feature = features[featureId];
              if (!feature) return null;
              
              const impacts = [];
              if (feature.roiImpact.clientRetentionIncrease) {
                impacts.push(`Retención +${Math.round(feature.roiImpact.clientRetentionIncrease * 100)}%`);
              }
              if (feature.roiImpact.conversionRateIncrease) {
                impacts.push(`Conversiones +${Math.round(feature.roiImpact.conversionRateIncrease * 100)}%`);
              }
              if (feature.roiImpact.orderValueIncrease) {
                impacts.push(`Valor de pedido +${Math.round(feature.roiImpact.orderValueIncrease * 100)}%`);
              }
              if (feature.roiImpact.costReduction) {
                impacts.push(`Ahorro ${formatCurrency(feature.roiImpact.costReduction)}/mes`);
              }
              if (feature.roiImpact.timeSavings) {
                impacts.push(`${feature.roiImpact.timeSavings}h ahorradas/mes`);
              }
              
              return (
                <div key={feature.id} className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">{feature.name}</p>
                    <p className="text-gray-600 text-xs">{impacts.join(' • ')}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-xs text-gray-500">
            * Las estimaciones se basan en promedios de la industria y pueden variar según la implementación y el mercado.
            Se asume un margen de beneficio del {PROFIT_MARGIN * 100}% sobre los ingresos.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
