import { useState, useEffect } from 'react';
import Layout from '@/components/Layout';
import ChromeCard from '@/components/ChromeCard';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { DollarSign, Phone, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ROICalculator() {
  const searchParams = new URLSearchParams(window.location.search);

  const [weeklyCalls, setWeeklyCalls] = useState<number>(() => {
    const param = searchParams.get('calls');
    return param ? Number(param) : 50;
  });
  const [missedCallRate, setMissedCallRate] = useState<number>(() => {
    const param = searchParams.get('missed');
    return param ? Number(param) : 35;
  });
  const [closeRate, setCloseRate] = useState<number>(25);
  const [customerValue, setCustomerValue] = useState<number>(() => {
    const param = searchParams.get('value');
    return param ? Number(param) : 500;
  });
  const [currentRevenue, setCurrentRevenue] = useState<number>(20000);

  const [monthlyLost, setMonthlyLost] = useState<number>(0);
  const [annualLost, setAnnualLost] = useState<number>(0);
  const [missedCallsPerWeek, setMissedCallsPerWeek] = useState<number>(0);
  const [lostDealsPerMonth, setLostDealsPerMonth] = useState<number>(0);
  const [chartData, setChartData] = useState<any[]>([]);

  const GONE_FOREVER_RATE = 0.8;
  const WEEKS_PER_MONTH = 4.33;

  useEffect(() => {
    const missedPerWeek = weeklyCalls * (missedCallRate / 100);
    const lostOpportunitiesPerWeek = missedPerWeek * GONE_FOREVER_RATE;
    const lostDealsPerWeek = lostOpportunitiesPerWeek * (closeRate / 100);

    const monthlyLostRevenue = lostDealsPerWeek * customerValue * WEEKS_PER_MONTH;
    const annualLostRevenue = monthlyLostRevenue * 12;

    setMissedCallsPerWeek(Math.round(missedPerWeek));
    setLostDealsPerMonth(Math.round(lostDealsPerWeek * WEEKS_PER_MONTH));
    setMonthlyLost(Math.round(monthlyLostRevenue));
    setAnnualLost(Math.round(annualLostRevenue));

    const data = [];
    let cumulativeCurrent = 0;
    let cumulativePotential = 0;

    for (let i = 1; i <= 12; i++) {
      cumulativeCurrent += currentRevenue;
      cumulativePotential += (currentRevenue + monthlyLostRevenue);

      data.push({
        month: `Mo ${i}`,
        current: Math.round(cumulativeCurrent),
        potential: Math.round(cumulativePotential),
        gap: Math.round(cumulativePotential - cumulativeCurrent)
      });
    }
    setChartData(data);

  }, [weeklyCalls, missedCallRate, closeRate, customerValue, currentRevenue]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <Layout>
      <div className="min-h-screen pt-32 pb-20 bg-background">
        <div className="container max-w-7xl mx-auto px-4">

          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wide border border-primary/20 mb-4">
                <span className="diamond-dot" />
                Live Strategy Tool
              </div>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground tracking-tight">
                Revenue Impact <span className="text-destructive">Analysis</span>
              </h1>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="bg-card p-4 md:p-8 rounded-xl border border-border">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

              {/* LEFT COLUMN: INPUTS */}
              <div className="lg:col-span-4 space-y-6">
                <ChromeCard className="p-6 space-y-8 h-full">
                  <h3 className="text-xl font-serif font-bold text-foreground flex items-center gap-2 border-b border-border pb-4">
                    <TrendingUp className="w-5 h-5 text-primary" /> Discovery Metrics
                  </h3>

                  <div className="space-y-4">
                    <label className="text-sm font-medium text-foreground/80 flex justify-between">
                      Total Weekly Calls
                      <span className="text-primary font-bold text-lg">{weeklyCalls}</span>
                    </label>
                    <div className="flex items-center gap-4">
                      <Phone className="w-5 h-5 text-muted-foreground" />
                      <Input
                        type="number"
                        value={weeklyCalls}
                        onChange={(e) => setWeeklyCalls(Number(e.target.value))}
                        className="bg-secondary/50 border-border text-foreground font-sans text-lg"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-sm font-medium text-foreground/80 flex justify-between">
                      Missed Call Rate
                      <span className="text-destructive font-bold text-lg">{missedCallRate}%</span>
                    </label>
                    <Slider
                      value={[missedCallRate]}
                      onValueChange={(val) => setMissedCallRate(val[0])}
                      max={100}
                      step={1}
                      className="py-4"
                    />
                    <p className="text-xs text-muted-foreground italic">Average: 35%</p>
                  </div>

                  <div className="space-y-4">
                    <label className="text-sm font-medium text-foreground/80 flex justify-between">
                      Close Rate
                      <span className="text-primary font-bold text-lg">{closeRate}%</span>
                    </label>
                    <Slider
                      value={[closeRate]}
                      onValueChange={(val) => setCloseRate(val[0])}
                      max={100}
                      step={1}
                      className="py-4"
                    />
                    <p className="text-xs text-muted-foreground italic">Avg conversion of answered calls</p>
                  </div>

                  <div className="space-y-4">
                    <label className="text-sm font-medium text-foreground/80 flex justify-between">
                      Avg Customer Value
                      <span className="text-foreground font-bold text-lg">${customerValue}</span>
                    </label>
                    <div className="flex items-center gap-4">
                      <DollarSign className="w-5 h-5 text-muted-foreground" />
                      <Input
                        type="number"
                        value={customerValue}
                        onChange={(e) => setCustomerValue(Number(e.target.value))}
                        className="bg-secondary/50 border-border text-foreground font-sans text-lg"
                      />
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-border">
                    <label className="text-sm font-medium text-foreground/80 flex justify-between">
                      Est. Current Monthly Revenue
                      <span className="text-muted-foreground">${currentRevenue}</span>
                    </label>
                    <Input
                      type="number"
                      value={currentRevenue}
                      onChange={(e) => setCurrentRevenue(Number(e.target.value))}
                      className="bg-secondary/50 border-border text-foreground font-sans text-sm"
                    />
                  </div>

                </ChromeCard>
              </div>

              {/* RIGHT COLUMN: RESULTS & GRAPH */}
              <div className="lg:col-span-8 space-y-6">

                {/* Big Numbers Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <ChromeCard className="p-6 flex flex-col justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground uppercase tracking-wider font-medium mb-1">Monthly Revenue Loss</p>
                      <p className="text-xs text-destructive/70 mb-4">Based on {missedCallsPerWeek} missed calls/week</p>
                    </div>
                    <div className="text-4xl md:text-5xl font-serif font-bold text-foreground tracking-tight">
                      {formatCurrency(monthlyLost)}
                    </div>
                  </ChromeCard>

                  <ChromeCard className="p-6 flex flex-col justify-between border-primary/30">
                    <div>
                      <p className="text-sm text-primary uppercase tracking-wider font-bold mb-1">Annual Revenue Opportunity</p>
                      <p className="text-xs text-primary/70 mb-4">Recoverable with AI system</p>
                    </div>
                    <div className="text-4xl md:text-5xl font-serif font-bold text-foreground tracking-tight">
                      {formatCurrency(annualLost)}
                    </div>
                  </ChromeCard>
                </div>

                {/* Advanced Graph */}
                <ChromeCard className="p-6 h-[400px] flex flex-col">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-serif font-bold text-foreground">12-Month Cumulative Revenue Projection</h3>
                    <div className="flex gap-4 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-destructive/50" />
                        <span className="text-muted-foreground">Current Trajectory</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-primary" />
                        <span className="text-foreground font-bold">With AI System</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex-grow w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorPotential" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#C4A265" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#C4A265" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#C0392B" stopOpacity={0.1}/>
                            <stop offset="95%" stopColor="#C0392B" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E0D9CE" vertical={false} />
                        <XAxis
                          dataKey="month"
                          stroke="#8A7D6B"
                          tick={{fill: '#8A7D6B', fontSize: 12}}
                          tickLine={false}
                          axisLine={false}
                          interval={0}
                        />
                        <YAxis
                          stroke="#8A7D6B"
                          tick={{fill: '#8A7D6B', fontSize: 12}}
                          tickFormatter={(value) => `$${value / 1000}k`}
                          tickLine={false}
                          axisLine={false}
                        />
                        <Tooltip
                          contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E0D9CE', borderRadius: '8px', color: '#2C2418' }}
                          itemStyle={{ color: '#2C2418' }}
                          formatter={(value: number) => formatCurrency(value)}
                        />
                        <Area
                          type="monotone"
                          dataKey="potential"
                          stroke="#C4A265"
                          strokeWidth={3}
                          fillOpacity={1}
                          fill="url(#colorPotential)"
                          name="Potential Revenue"
                        />
                        <Area
                          type="monotone"
                          dataKey="current"
                          stroke="#C0392B"
                          strokeWidth={2}
                          strokeDasharray="5 5"
                          fillOpacity={1}
                          fill="url(#colorCurrent)"
                          name="Current Revenue"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </ChromeCard>

              </div>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}
