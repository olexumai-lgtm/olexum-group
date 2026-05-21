import { useState, useEffect } from 'react';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ArrowRight, DollarSign, Phone, AlertCircle } from 'lucide-react';
import { Link } from 'wouter';

export default function MiniROICalculator() {
  const [weeklyCalls, setWeeklyCalls] = useState<number>(50);
  const [missedCallRate, setMissedCallRate] = useState<number>(35);
  const [customerValue, setCustomerValue] = useState<number>(500);
  const [annualLost, setAnnualLost] = useState<number>(0);

  const GONE_FOREVER_RATE = 0.8;
  const DEFAULT_CLOSE_RATE = 0.25;
  const WEEKS_PER_MONTH = 4.33;

  useEffect(() => {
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

  const fullCalculatorUrl = `/roi?calls=${weeklyCalls}&missed=${missedCallRate}&value=${customerValue}`;

  return (
    <div className="relative z-10 border border-border bg-card p-6 rounded-xl shadow-lg w-full max-w-md mx-auto lg:mx-0">
      <div className="relative z-20 space-y-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center border border-destructive/20">
            <AlertCircle className="text-destructive w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Instant Insight</div>
            <div className="text-foreground font-serif font-bold text-lg">Lost Revenue Calculator</div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground flex justify-between">
              Weekly Calls
              <span className="text-foreground font-bold">{weeklyCalls}</span>
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="number"
                value={weeklyCalls}
                onChange={(e) => setWeeklyCalls(Number(e.target.value))}
                className="bg-secondary/50 border-border text-foreground font-sans pl-9 h-10 text-sm focus:border-primary transition-colors"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-medium text-muted-foreground flex justify-between">
              Missed Call Rate
              <span className="text-destructive font-bold">{missedCallRate}%</span>
            </label>
            <Slider
              value={[missedCallRate]}
              onValueChange={(val) => setMissedCallRate(val[0])}
              max={100}
              step={5}
              className="py-2"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground flex justify-between">
              Avg Customer Value
              <span className="text-foreground font-bold">${customerValue}</span>
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="number"
                value={customerValue}
                onChange={(e) => setCustomerValue(Number(e.target.value))}
                className="bg-secondary/50 border-border text-foreground font-sans pl-9 h-10 text-sm focus:border-primary transition-colors"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-border text-center">
          <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Potential Annual Loss</div>
          <div className="text-3xl md:text-4xl font-serif font-bold text-destructive tracking-tight">
            {formatCurrency(annualLost)}
          </div>
        </div>

        <Button className="w-full bg-primary text-white hover:bg-primary/90 font-sans font-bold py-6 text-base rounded-lg shadow-md transition-all duration-300 group" asChild>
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
