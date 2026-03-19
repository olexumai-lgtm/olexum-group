import { useState, useEffect } from 'react';
import Layout from '@/components/Layout';
import ChromeCard from '@/components/ChromeCard';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { DollarSign, Phone, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ROICalculator() {
  // Parse query parameters
  const searchParams = new URLSearchParams(window.location.search);
  
  // State for inputs - Initialize from URL params if available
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
  const [currentRevenue, setCurrentRevenue] = useState<number>(20000); // Monthly estimate input

  // State for calculations
  const [monthlyLost, setMonthlyLost] = useState<number>(0);
  const [annualLost, setAnnualLost] = useState<number>(0);
  const [missedCallsPerWeek, setMissedCallsPerWeek] = useState<number>(0);
  const [lostDealsPerMonth, setLostDealsPerMonth] = useState<number>(0);
  const [chartData, setChartData] = useState<any[]>([]);

  // Constants
  const GONE_FOREVER_RATE = 0.8; // 80% of callers won't call back
  const WEEKS_PER_MONTH = 4.33;

  useEffect(() => {
    // Calculation Logic
    const missedPerWeek = weeklyCalls * (missedCallRate / 100);
    const lostOpportunitiesPerWeek = missedPerWeek * GONE_FOREVER_RATE;
    const lostDealsPerWeek = lostOpportunitiesPerWeek * (closeRate / 100);
    
    const monthlyLostRevenue = lostDealsPerWeek * customerValue * WEEKS_PER_MONTH;
    const annualLostRevenue = monthlyLostRevenue * 12;

    setMissedCallsPerWeek(Math.round(missedPerWeek));
    setLostDealsPerMonth(Math.round(lostDealsPerWeek * WEEKS_PER_MONTH));
    setMonthlyLost(Math.round(monthlyLostRevenue));
    setAnnualLost(Math.round(annualLostRevenue));

    // Generate Chart Data (12 Months Projection)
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
      <div className="min-h-screen pt-32 pb-20 bg-black">
        <div className="container max-w-7xl mx-auto px-4">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wide border border-primary/20 mb-4">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Live Strategy Tool
              </div>
              <h1 className="text-4xl md:text-5xl font-sans font-bold text-white tracking-tight">
                Revenue Impact <span className="text-rose-500">Analysis</span>
              </h1>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="bg-black p-4 md:p-8 rounded-xl border border-white/5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* LEFT COLUMN: INPUTS */}
              <div className="lg:col-span-4 space-y-6">
                <ChromeCard className="p-6 space-y-8 h-full">
                  <h3 className="text-xl font-sans font-bold text-white flex items-center gap-2 border-b border-white/10 pb-4">
                    <TrendingUp className="w-5 h-5 text-primary" /> Discovery Metrics
                  </h3>

                  {/* Weekly Calls */}
                  <div className="space-y-4">
                    <label className="text-sm font-medium text-gray-300 flex justify-between">
                      Total Weekly Calls
                      <span className="text-primary font-bold text-lg">{weeklyCalls}</span>
                    </label>
                    <div className="flex items-center gap-4">
                      <Phone className="w-5 h-5 text-gray-500" />
                      <Input 
                        type="number" 
                        value={weeklyCalls} 
                        onChange={(e) => setWeeklyCalls(Number(e.target.value))}
                        className="bg-black/50 border-white/10 text-white font-sans text-lg"
                      />
                    </div>
                  </div>

                  {/* Missed Call Rate */}
                  <div className="space-y-4">
                    <label className="text-sm font-medium text-gray-300 flex justify-between">
                      Missed Call Rate
                      <span className="text-rose-400 font-bold text-lg">{missedCallRate}%</span>
                    </label>
                    <Slider 
                      value={[missedCallRate]} 
                      onValueChange={(val) => setMissedCallRate(val[0])} 
                      max={100} 
                      step={1}
                      className="py-4"
                    />
                    <p className="text-xs text-gray-500 italic">Average: 35%</p>
                  </div>

                  {/* Close Rate */}
                  <div className="space-y-4">
                    <label className="text-sm font-medium text-gray-300 flex justify-between">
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
                    <p className="text-xs text-gray-500 italic">Avg conversion of answered calls</p>
                  </div>

                  {/* Customer Value */}
                  <div className="space-y-4">
                    <label className="text-sm font-medium text-gray-300 flex justify-between">
                      Avg Customer Value
                      <span className="text-gray-200 font-bold text-lg">${customerValue}</span>
                    </label>
                    <div className="flex items-center gap-4">
                      <DollarSign className="w-5 h-5 text-gray-500" />
                      <Input 
                        type="number" 
                        value={customerValue} 
                        onChange={(e) => setCustomerValue(Number(e.target.value))}
                        className="bg-black/50 border-white/10 text-white font-sans text-lg"
                      />
                    </div>
                  </div>

                  {/* Current Revenue (Optional for Graph) */}
                  <div className="space-y-4 pt-4 border-t border-white/10">
                    <label className="text-sm font-medium text-gray-300 flex justify-between">
                      Est. Current Monthly Revenue
                      <span className="text-gray-400">${currentRevenue}</span>
                    </label>
                    <Input 
                      type="number" 
                      value={currentRevenue} 
                      onChange={(e) => setCurrentRevenue(Number(e.target.value))}
                      className="bg-black/50 border-white/10 text-white font-sans text-sm"
                    />
                  </div>

                </ChromeCard>
              </div>

              {/* RIGHT COLUMN: RESULTS & GRAPH */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* Big Numbers Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <ChromeCard className="p-6 flex flex-col justify-between relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-rose-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div>
                      <p className="text-sm text-gray-400 uppercase tracking-wider font-medium mb-1">Monthly Revenue Loss</p>
                      <p className="text-xs text-rose-400/70 mb-4">Based on {missedCallsPerWeek} missed calls/week</p>
                    </div>
                    <div className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                      {formatCurrency(monthlyLost)}
                    </div>
                  </ChromeCard>

                  <ChromeCard className="p-6 flex flex-col justify-between relative overflow-hidden group border-primary/30">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div>
                      <p className="text-sm text-primary uppercase tracking-wider font-bold mb-1">Annual Revenue Opportunity</p>
                      <p className="text-xs text-primary/70 mb-4">Recoverable with AI Receptionist</p>
                    </div>
                    <div className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                      {formatCurrency(annualLost)}
                    </div>
                  </ChromeCard>
                </div>

                {/* Advanced Graph */}
                <ChromeCard className="p-6 h-[400px] flex flex-col">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-white">12-Month Cumulative Revenue Projection</h3>
                    <div className="flex gap-4 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-rose-500/50" />
                        <span className="text-gray-400">Current Trajectory</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-blue-500" />
                        <span className="text-white font-bold">With AI Agent</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-grow w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorPotential" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.1}/>
                            <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                        <XAxis 
                          dataKey="month" 
                          stroke="#666" 
                          tick={{fill: '#666', fontSize: 12}} 
                          tickLine={false}
                          axisLine={false}
                          interval={0}
                        />
                        <YAxis 
                          stroke="#666" 
                          tick={{fill: '#666', fontSize: 12}} 
                          tickFormatter={(value) => `$${value / 1000}k`}
                          tickLine={false}
                          axisLine={false}
                        />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#000', border: '1px solid #333', borderRadius: '8px' }}
                          itemStyle={{ color: '#fff' }}
                          formatter={(value: number) => formatCurrency(value)}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="potential" 
                          stroke="#3b82f6" 
                          strokeWidth={3}
                          fillOpacity={1} 
                          fill="url(#colorPotential)" 
                          name="Potential Revenue"
                        />
                        <Area 
                          type="monotone" 
                          dataKey="current" 
                          stroke="#f43f5e" 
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
