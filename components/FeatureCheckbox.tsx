import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';

interface FeatureCheckboxProps {
  feature: {
    id: string;
    name: string;
    description: string;
    price: number;
    required?: boolean;
    recommended?: boolean;
  };
  selectedFeatures: string[];
  onToggle: (featureId: string) => void;
}

export function FeatureCheckbox({ feature, selectedFeatures, onToggle }: FeatureCheckboxProps) {
  const isDisabled = feature.required;
  const isChecked = selectedFeatures.includes(feature.id);
  const isRecommended = feature.recommended && !isDisabled;

  return (
    <div className="space-y-2">
      <div 
        onClick={() => !isDisabled && onToggle(feature.id)}
        className={`flex items-start space-x-2 sm:space-x-3 p-4 sm:p-4 rounded-lg border hover:bg-gray-50 transition-colors ${isDisabled ? 'bg-gray-50' : 'cursor-pointer'}`}
      >
        <div className="mt-1">
          <Checkbox
            id={feature.id}
            checked={isChecked}
            onCheckedChange={() => {
              if (!isDisabled) {
                onToggle(feature.id);
              }
            }}
            onClick={(e) => {
              e.stopPropagation();
              if (isDisabled) {
                e.preventDefault();
              }
            }}
            disabled={isDisabled}
            className="h-5 w-5"
          />
        </div>
        <div className="flex-1 space-y-1">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
            <label
              htmlFor={feature.id}
              className={`text-base sm:text-lg font-semibold ${!isDisabled ? 'cursor-pointer' : 'cursor-default'}`}
            >
              {feature.name}
            </label>
            {feature.required && (
              <Badge variant="outline" className="text-xs w-fit">
                Obligatorio
              </Badge>
            )}
            {isRecommended && (
              <Badge variant="outline" className="text-xs w-fit bg-green-50 text-green-700 border-green-200">
                Recomendado
              </Badge>
            )}
          </div>
          <p className="text-gray-600 text-sm">{feature.description}</p>
          <p className="text-blue-600 font-semibold text-sm sm:text-base mt-2">
            {feature.required 
              ? `$${feature.price.toLocaleString('en-US')} USD` 
              : `+$${feature.price.toLocaleString('en-US')} USD`
            }
          </p>
        </div>
      </div>
    </div>
  );
}
