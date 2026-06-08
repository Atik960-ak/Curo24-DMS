import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';

const PatientAnalyticsCard = ({ 
  icon: Icon, 
  title, 
  value, 
  trend, 
  trendValue, 
  color = 'blue',
  sparklineData = [],
  onClick
}) => {
  const getTrendIcon = () => {
    if (trend === 'up') return <TrendingUp className="w-4 h-4" />;
    if (trend === 'down') return <TrendingDown className="w-4 h-4" />;
    return <Minus className="w-4 h-4" />;
  };

  const getTrendColor = () => {
    if (trend === 'up') return 'text-emerald-400';
    if (trend === 'down') return 'text-red-400';
    return 'text-slate-400';
  };

  const themeColors = {
    blue: { stroke: '#3b82f6', fill: '#3b82f6', icon: 'text-blue-400 bg-blue-500/10 border-blue-500/20' },
    green: { stroke: '#10b981', fill: '#10b981', icon: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
    red: { stroke: '#ef4444', fill: '#ef4444', icon: 'text-red-400 bg-red-500/10 border-red-500/20' },
    yellow: { stroke: '#eab308', fill: '#eab308', icon: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20' },
    purple: { stroke: '#a855f7', fill: '#a855f7', icon: 'text-purple-400 bg-purple-500/10 border-purple-500/20' },
    cyan: { stroke: '#06b6d4', fill: '#06b6d4', icon: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20' },
  };

  const currentTheme = themeColors[color] || themeColors.blue;
  
  // Format data for Recharts if it's just an array of numbers
  const chartData = sparklineData.map((val, idx) => 
    typeof val === 'number' ? { value: val, index: idx } : val
  );

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={`bg-slate-900 border border-slate-800 rounded-xl p-5 cursor-pointer flex flex-col justify-between h-full shadow-sm ${onClick ? 'hover:shadow-md' : ''}`}
    >
      <div className="flex items-start justify-between mb-2">
        <div className={`p-2.5 rounded-lg border ${currentTheme.icon}`}>
          <Icon className="w-5 h-5" />
        </div>
        
        <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${getTrendColor()} bg-slate-800/80 border border-slate-700/50`}>
          {getTrendIcon()}
          <span>{trendValue}</span>
        </div>
      </div>
      
      <div className="space-y-1 mb-4 relative z-10">
        <p className="text-sm font-medium text-slate-400">{title}</p>
        <p className="text-3xl font-bold text-slate-50">{value}</p>
      </div>
      
      {chartData.length > 0 && (
        <div className="h-12 w-full mt-auto -mx-1 opacity-70">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id={`gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={currentTheme.fill} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={currentTheme.fill} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke={currentTheme.stroke} 
                strokeWidth={2}
                fillOpacity={1} 
                fill={`url(#gradient-${color})`} 
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </motion.div>
  );
};

export default PatientAnalyticsCard;