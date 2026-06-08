import React from 'react';
import { Button } from '@/components/ui/button';
import { Save, XCircle } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const FilterPanel = ({ filters, setFilters, onClear }) => {
  const { toast } = useToast();

  const toggleFilter = (category, value) => {
    setFilters(prev => {
      const current = prev[category] || [];
      const updated = current.includes(value)
        ? current.filter(item => item !== value)
        : [...current, value];
      
      return { ...prev, [category]: updated };
    });
  };

  const handleSave = () => {
    toast({
      title: "Filter Saved",
      description: "Your filter preferences have been saved successfully.",
      duration: 3000,
    });
  };

  const categories = {
    demographics: ['Male', 'Female', 'Other'],
    patientType: ['OPD', 'IPD', 'Emergency'],
    status: ['Active', 'Critical', 'Follow-up']
  };

  return (
    <div className="bg-[#0f172a] text-slate-100 rounded-xl p-6 shadow-lg mb-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
        
        {/* Demographics */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-slate-400 uppercase tracking-wider">Demographics</h4>
          <div className="flex flex-wrap gap-2">
            {categories.demographics.map(option => (
              <Button
                key={option}
                variant="outline"
                size="sm"
                onClick={() => toggleFilter('demographics', option)}
                className={`rounded-full border-slate-700 bg-slate-800/50 hover:bg-slate-700 hover:text-white ${
                  filters.demographics?.includes(option) ? 'bg-primary text-primary-foreground border-primary' : 'text-slate-300'
                }`}
              >
                {option}
              </Button>
            ))}
          </div>
        </div>

        {/* Patient Type */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-slate-400 uppercase tracking-wider">Patient Type</h4>
          <div className="flex flex-wrap gap-2">
            {categories.patientType.map(option => (
              <Button
                key={option}
                variant="outline"
                size="sm"
                onClick={() => toggleFilter('patientType', option)}
                className={`rounded-full border-slate-700 bg-slate-800/50 hover:bg-slate-700 hover:text-white ${
                  filters.patientType?.includes(option) ? 'bg-primary text-primary-foreground border-primary' : 'text-slate-300'
                }`}
              >
                {option}
              </Button>
            ))}
          </div>
        </div>

        {/* Status */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-slate-400 uppercase tracking-wider">Status</h4>
          <div className="flex flex-wrap gap-2">
            {categories.status.map(option => (
              <Button
                key={option}
                variant="outline"
                size="sm"
                onClick={() => toggleFilter('status', option)}
                className={`rounded-full border-slate-700 bg-slate-800/50 hover:bg-slate-700 hover:text-white ${
                  filters.status?.includes(option) ? 'bg-primary text-primary-foreground border-primary' : 'text-slate-300'
                }`}
              >
                {option}
              </Button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3 flex flex-col justify-end h-full">
          <h4 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-auto hidden md:block">&nbsp;</h4>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button 
              onClick={handleSave}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white"
            >
              <Save className="w-4 h-4 mr-2" />
              Save Filter
            </Button>
            <Button 
              variant="outline" 
              onClick={onClear}
              className="flex-1 border-slate-700 bg-transparent hover:bg-slate-800 text-slate-300 hover:text-white"
            >
              <XCircle className="w-4 h-4 mr-2" />
              Clear All
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default FilterPanel;