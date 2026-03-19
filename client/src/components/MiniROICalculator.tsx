import { useState, useEffect } from 'react';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ArrowRight, DollarSign, Phone, AlertCircle } from 'lucide-react';
import { Link } from 'wouter';

export default function MiniROICalculator() {
  // State for inputs
  const [weeklyCalls, setWeeklyCalls] = useState<number>(50);
  const [missedCallRate, setMissedCallRate] = useState<number>(35);
  const [customerValue, setCustomerValue] = useState<number>(500);
  
  // State for calculation result
  const [annualLost, setAnnualLost] = useState<number>(0);

  // Constants
  const GONE_FOREVER_RATE = 0.8; // 80% of callers won't call back
  const DEFAULT_CLOSE_RATE = 0.25; // Assumed 25% close rate for quick calc
  const WEEKS_PER_MONTH = 4.33;

  useEffect(() => {
    // Calculation Logic
    const missedPerWeek = weeklyCalls * (missedCallRate / 100);
    const lostOpportunitiesPerWeek = missedPerWeek * GONE_FOREVER_RATE;
    const lostDealsPerWeek = lostOpportunitiesPerWeek * DEFAULT_CLOSE_RATE;
    
    const monthlyLostRevenue = lostDealsPerWeek * customerValue * WEEKS_PER_MONTH;
    const annualLostRevenue = monthlyLostRevenue * 12;

    setAnnualLost(Math.round(annualLostRevenue));
  }, [weeklyCalls, missedCallRate, customerValue]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  // Construct URL with query parameters for the full calculator
  const fullCalculatorUrl = `/roi?calls=${weeklyCalls}&missed=${missedCallRate}&value=${customerValue}`;

  return (
    <div className="relative z-10 border border-white/10 bg-black/60 backdrop-blur-md p-6 rounded-xl shadow-2xl shadow-primary/10 w-full max-w-md mx-auto lg:mx-0">
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 blur-[80px] rounded-full pointer-events-none" />
      
      <div className="relative z-20 space-y-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-rose-500/10 flex items-center justify-center border border-rose-500/30">
            <AlertCircle className="text-rose-400 w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Instant Insight</div>
            <div className="text-white font-sans font-bold text-lg">Revenue Risk Calculator</div>
          </div>
        </div>

        {/* Inputs */}
        <div className="space-y-4">
          {/* Weekly Calls */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-gray-400 flex justify-between">
              Weekly Calls
              <span className="text-white font-bold">{weeklyCalls}</span>
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <Input 
                type="number" 
                value={weeklyCalls} 
                onChange={(e) => setWeeklyCalls(Number(e.target.value))}
                className="bg-black/50 border-white/10 text-white font-sans pl-9 h-10 text-sm focus:border-primary/50 transition-colors"
              />
            </div>
          </div>

          {/* Missed Call Rate Slider */}
          <div className="space-y-3">
            <label className="text-xs font-medium text-gray-400 flex justify-between">
              Missed Call Rate
              <span className="text-rose-400 font-bold">{missedCallRate}%</span>
            </label>
            <Slider 
              value={[missedCallRate]} 
              onValueChange={(val) => setMissedCallRate(val[0])} 
              max={100} 
              step={5}
              className="py-2"
            />
          </div>

          {/* Customer Value */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-gray-400 flex justify-between">
              Avg Customer Value
              <span className="text-gray-200 font-bold">${customerValue}</span>
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <Input 
                type="number" 
                value={customerValue} 
                onChange={(e) => setCustomerValue(Number(e.target.value))}
                className="bg-black/50 border-white/10 text-white font-sans pl-9 h-10 text-sm focus:border-primary/50 transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Result Display */}
        <div className="pt-4 border-t border-white/10 text-center">
          <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Potential Annual Loss</div>
          <div className="text-3xl md:text-4xl font-sans font-bold text-rose-500 tracking-tight animate-in fade-in zoom-in duration-300 key={annualLost}">
            {formatCurrency(annualLost)}
          </div>
        </div>

        {/* CTA Button */}
        <Button className="w-full bg-white text-black hover:bg-gray-200 font-sans font-bold py-6 text-base rounded-lg shadow-lg shadow-white/5 transition-all duration-300 group" asChild>
          <Link href={fullCalculatorUrl}>
            <span className="flex items-center justify-center gap-2">
              Recover This Revenue <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </Button>
      </div>
    </div>
  );
}
