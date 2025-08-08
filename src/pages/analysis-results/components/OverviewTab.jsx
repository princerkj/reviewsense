import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Area, AreaChart } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const OverviewTab = ({ data }) => {
  const sentimentData = [
    { name: 'Positive', value: 1247, percentage: 52.3, color: '#059669' },
    { name: 'Negative', value: 892, percentage: 37.4, color: '#DC2626' },
    { name: 'Neutral', value: 246, percentage: 10.3, color: '#64748B' }
  ];

  const timelineData = [
    { date: '2024-01', positive: 65, negative: 25, neutral: 10 },
    { date: '2024-02', positive: 68, negative: 22, neutral: 10 },
    { date: '2024-03', positive: 72, negative: 20, neutral: 8 },
    { date: '2024-04', positive: 70, negative: 23, neutral: 7 },
    { date: '2024-05', positive: 75, negative: 18, neutral: 7 },
    { date: '2024-06', positive: 73, negative: 19, neutral: 8 }
  ];

  const topicData = [
    { topic: 'Product Quality', positive: 85, negative: 15, total: 856 },
    { topic: 'Customer Service', positive: 62, negative: 38, total: 743 },
    { topic: 'Pricing', positive: 45, negative: 55, total: 621 },
    { topic: 'Delivery', positive: 78, negative: 22, total: 489 },
    { topic: 'User Experience', positive: 68, negative: 32, total: 412 }
  ];

  const ratingCorrelation = [
    { rating: '1 Star', sentiment: -0.85, count: 156 },
    { rating: '2 Star', sentiment: -0.42, count: 234 },
    { rating: '3 Star', sentiment: 0.12, count: 445 },
    { rating: '4 Star', sentiment: 0.68, count: 789 },
    { rating: '5 Star', sentiment: 0.92, count: 761 }
  ];

  return (
    <div className="space-y-8">
      {/* Export Controls */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-text-primary">Analysis Overview</h3>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
            Export CSV
          </Button>
          <Button variant="outline" size="sm" iconName="FileText" iconPosition="left">
            Generate Report
          </Button>
        </div>
      </div>
      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Sentiment Distribution */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h4 className="text-base font-semibold text-text-primary">Sentiment Distribution</h4>
            <Icon name="PieChart" size={20} className="text-text-secondary" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sentimentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {sentimentData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value, name) => [`${value} reviews`, name]} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center space-x-6 mt-4">
            {sentimentData?.map((item) => (
              <div key={item?.name} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item?.color }}
                ></div>
                <span className="text-sm text-text-secondary">
                  {item?.name} ({item?.percentage}%)
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Sentiment Over Time */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h4 className="text-base font-semibold text-text-primary">Sentiment Trends</h4>
            <Icon name="TrendingUp" size={20} className="text-text-secondary" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis 
                  dataKey="date" 
                  stroke="#64748B"
                  fontSize={12}
                />
                <YAxis stroke="#64748B" fontSize={12} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="positive"
                  stackId="1"
                  stroke="#059669"
                  fill="#059669"
                  fillOpacity={0.6}
                />
                <Area
                  type="monotone"
                  dataKey="negative"
                  stackId="1"
                  stroke="#DC2626"
                  fill="#DC2626"
                  fillOpacity={0.6}
                />
                <Area
                  type="monotone"
                  dataKey="neutral"
                  stackId="1"
                  stroke="#64748B"
                  fill="#64748B"
                  fillOpacity={0.6}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Topic Analysis */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h4 className="text-base font-semibold text-text-primary">Topic Sentiment</h4>
            <Icon name="Tag" size={20} className="text-text-secondary" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topicData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis type="number" stroke="#64748B" fontSize={12} />
                <YAxis 
                  type="category" 
                  dataKey="topic" 
                  stroke="#64748B" 
                  fontSize={12}
                  width={100}
                />
                <Tooltip />
                <Bar dataKey="positive" fill="#059669" />
                <Bar dataKey="negative" fill="#DC2626" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Rating Correlation */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h4 className="text-base font-semibold text-text-primary">Rating vs Sentiment</h4>
            <Icon name="Star" size={20} className="text-text-secondary" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ratingCorrelation}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis 
                  dataKey="rating" 
                  stroke="#64748B"
                  fontSize={12}
                />
                <YAxis 
                  stroke="#64748B" 
                  fontSize={12}
                  domain={[-1, 1]}
                />
                <Tooltip 
                  formatter={(value, name) => [
                    `${(value * 100)?.toFixed(1)}%`, 
                    'Sentiment Score'
                  ]}
                />
                <Line
                  type="monotone"
                  dataKey="sentiment"
                  stroke="#1E40AF"
                  strokeWidth={3}
                  dot={{ fill: '#1E40AF', strokeWidth: 2, r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      {/* Key Insights */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h4 className="text-base font-semibold text-text-primary mb-4">Key Insights</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="flex items-start space-x-3 p-4 bg-success/10 rounded-lg">
            <Icon name="TrendingUp" size={20} className="text-success mt-1" />
            <div>
              <p className="text-sm font-medium text-text-primary">Positive Trend</p>
              <p className="text-xs text-text-secondary">Sentiment improved by 8.2% over last quarter</p>
            </div>
          </div>
          <div className="flex items-start space-x-3 p-4 bg-warning/10 rounded-lg">
            <Icon name="AlertTriangle" size={20} className="text-warning mt-1" />
            <div>
              <p className="text-sm font-medium text-text-primary">Pricing Concerns</p>
              <p className="text-xs text-text-secondary">55% negative sentiment on pricing topics</p>
            </div>
          </div>
          <div className="flex items-start space-x-3 p-4 bg-primary/10 rounded-lg">
            <Icon name="Target" size={20} className="text-primary mt-1" />
            <div>
              <p className="text-sm font-medium text-text-primary">High Confidence</p>
              <p className="text-xs text-text-secondary">87.3% average confidence in analysis</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverviewTab;