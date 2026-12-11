import React from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';
import { CURRENCY_SYMBOLS } from '../utils/currency';

export function ChartWidget({
  data,
  title,
  type = 'area',
  currency = 'USD',
  color = '#3b82f6',
  subtitle,
}) {
  const currencySymbol = CURRENCY_SYMBOLS[currency] || '$';
  const gradientId = `grad-${type}-${title.replace(/[^a-zA-Z0-9]/g, '')}`;

  const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload || !payload.length) return null;
    const point = payload[0].payload;

    return (
      <div className="bg-white dark:bg-gray-800 p-3.5 border border-gray-200 dark:border-gray-700 rounded-xl shadow-xl text-sm">
        <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5">
          {point.date}
        </p>
        {point.price !== undefined && (
          <p className="text-gray-700 dark:text-gray-200">
            <span className="font-medium">Price: </span>
            <span className="font-bold text-gray-900 dark:text-white">
              {currencySymbol}
              {Number(point.price).toLocaleString()}
            </span>
          </p>
        )}
        {point.high !== undefined && point.low !== undefined && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            H: {currencySymbol}
            {Number(point.high).toLocaleString()} / L: {currencySymbol}
            {Number(point.low).toLocaleString()}
          </p>
        )}
        {point.volume !== undefined && (
          <p className="text-gray-700 dark:text-gray-200 mt-1">
            <span className="font-medium">Volume: </span>
            <span className="font-bold text-gray-900 dark:text-white">
              {currencySymbol}
              {(Number(point.volume) / 1e9).toFixed(2)}B
            </span>
          </p>
        )}
      </div>
    );
  };

  const renderChart = () => {
    if (type === 'line') {
      return (
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeOpacity={0.5} vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11 }}
            stroke="#9ca3af"
            axisLine={false}
            tickLine={false}
            dy={8}
          />
          <YAxis
            tick={{ fontSize: 11 }}
            stroke="#9ca3af"
            axisLine={false}
            tickLine={false}
            domain={['auto', 'auto']}
            tickFormatter={(v) => `${currencySymbol}${Number(v).toLocaleString()}`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend verticalAlign="top" height={32} />
          <Line
            type="monotone"
            dataKey="price"
            stroke={color}
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, strokeWidth: 0 }}
            name="Price"
          />
        </LineChart>
      );
    }

    if (type === 'bar') {
      return (
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeOpacity={0.5} vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11 }}
            stroke="#9ca3af"
            axisLine={false}
            tickLine={false}
            dy={8}
          />
          <YAxis
            tick={{ fontSize: 11 }}
            stroke="#9ca3af"
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${currencySymbol}${(v / 1e9).toFixed(1)}B`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(59,130,246,0.06)' }} />
          <Legend verticalAlign="top" height={32} />
          <Bar
            dataKey="volume"
            fill={color}
            name="Volume"
            radius={[6, 6, 0, 0]}
            maxBarSize={36}
          />
        </BarChart>
      );
    }

    return (
      <AreaChart data={data}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.28} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeOpacity={0.5} vertical={false} />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 11 }}
          stroke="#9ca3af"
          axisLine={false}
          tickLine={false}
          dy={8}
        />
        <YAxis
          tick={{ fontSize: 11 }}
          stroke="#9ca3af"
          axisLine={false}
          tickLine={false}
          domain={['auto', 'auto']}
          tickFormatter={(v) => `${currencySymbol}${Number(v).toLocaleString()}`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend verticalAlign="top" height={32} />
        <Area
          type="monotone"
          dataKey="price"
          stroke={color}
          strokeWidth={2.5}
          fillOpacity={1}
          fill={`url(#${gradientId})`}
          name="Price"
        />
      </AreaChart>
    );
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-800 dark:text-white">{title}</h3>
          {subtitle && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>
      <div className="h-[290px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          {renderChart()}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
