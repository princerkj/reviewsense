import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TopicsTab = ({ topicsData }) => {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [viewMode, setViewMode] = useState('overview'); // overview, details, clusters

  const topicOverview = [
    {
      id: 'product-quality',
      name: 'Product Quality',
      count: 856,
      sentiment: { positive: 72, negative: 18, neutral: 10 },
      keywords: ['quality', 'durable', 'build', 'materials', 'craftsmanship'],
      avgConfidence: 89.2,
      trend: 'up'
    },
    {
      id: 'customer-service',
      name: 'Customer Service',
      count: 743,
      sentiment: { positive: 62, negative: 28, neutral: 10 },
      keywords: ['support', 'help', 'staff', 'response', 'service'],
      avgConfidence: 85.7,
      trend: 'up'
    },
    {
      id: 'pricing',
      name: 'Pricing',
      count: 621,
      sentiment: { positive: 35, negative: 55, neutral: 10 },
      keywords: ['price', 'cost', 'expensive', 'value', 'money'],
      avgConfidence: 91.4,
      trend: 'down'
    },
    {
      id: 'delivery',
      name: 'Delivery & Shipping',
      count: 489,
      sentiment: { positive: 68, negative: 22, neutral: 10 },
      keywords: ['shipping', 'delivery', 'fast', 'packaging', 'arrival'],
      avgConfidence: 87.9,
      trend: 'stable'
    },
    {
      id: 'user-experience',
      name: 'User Experience',
      count: 412,
      sentiment: { positive: 58, negative: 32, neutral: 10 },
      keywords: ['easy', 'interface', 'usability', 'navigation', 'design'],
      avgConfidence: 83.1,
      trend: 'up'
    }
  ];

  const topicClusters = [
    { topic: 'Product Quality', x: 85, y: 72, size: 856, sentiment: 'positive' },
    { topic: 'Customer Service', x: 78, y: 62, size: 743, sentiment: 'positive' },
    { topic: 'Pricing', x: 91, y: 35, size: 621, sentiment: 'negative' },
    { topic: 'Delivery', x: 88, y: 68, size: 489, sentiment: 'positive' },
    { topic: 'User Experience', x: 83, y: 58, size: 412, sentiment: 'mixed' }
  ];

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positive': return '#059669';
      case 'negative': return '#DC2626';
      case 'mixed': return '#D97706';
      default: return '#64748B';
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return 'TrendingUp';
      case 'down': return 'TrendingDown';
      case 'stable': return 'Minus';
      default: return 'Minus';
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'up': return 'text-success';
      case 'down': return 'text-error';
      case 'stable': return 'text-text-secondary';
      default: return 'text-text-secondary';
    }
  };

  return (
    <div className="space-y-6">
      {/* View Mode Toggle */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-text-primary">Topic Analysis</h3>
        <div className="flex items-center space-x-2">
          <div className="flex bg-muted rounded-lg p-1">
            <button
              onClick={() => setViewMode('overview')}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors micro-feedback ${
                viewMode === 'overview' ?'bg-surface text-text-primary shadow-sm' :'text-text-secondary hover:text-text-primary'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setViewMode('details')}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors micro-feedback ${
                viewMode === 'details' ?'bg-surface text-text-primary shadow-sm' :'text-text-secondary hover:text-text-primary'
              }`}
            >
              Details
            </button>
            <button
              onClick={() => setViewMode('clusters')}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors micro-feedback ${
                viewMode === 'clusters' ?'bg-surface text-text-primary shadow-sm' :'text-text-secondary hover:text-text-primary'
              }`}
            >
              Clusters
            </button>
          </div>
          <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
            Export
          </Button>
        </div>
      </div>
      {/* Overview Mode */}
      {viewMode === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Topic Distribution Chart */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h4 className="text-base font-semibold text-text-primary mb-6">Topic Distribution</h4>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topicOverview}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis 
                    dataKey="name" 
                    stroke="#64748B"
                    fontSize={12}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis stroke="#64748B" fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#1E40AF" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Topic Sentiment Breakdown */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h4 className="text-base font-semibold text-text-primary mb-6">Sentiment by Topic</h4>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topicOverview}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis 
                    dataKey="name" 
                    stroke="#64748B"
                    fontSize={12}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis stroke="#64748B" fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="sentiment.positive" stackId="a" fill="#059669" />
                  <Bar dataKey="sentiment.negative" stackId="a" fill="#DC2626" />
                  <Bar dataKey="sentiment.neutral" stackId="a" fill="#64748B" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
      {/* Details Mode */}
      {viewMode === 'details' && (
        <div className="space-y-6">
          {topicOverview?.map((topic) => (
            <div key={topic?.id} className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <h4 className="text-base font-semibold text-text-primary">{topic?.name}</h4>
                  <span className="px-2 py-1 bg-primary/10 text-primary text-sm rounded-full">
                    {topic?.count} mentions
                  </span>
                  <div className={`flex items-center space-x-1 ${getTrendColor(topic?.trend)}`}>
                    <Icon name={getTrendIcon(topic?.trend)} size={16} />
                  </div>
                </div>
                <div className="text-sm text-text-secondary">
                  Confidence: <span className="font-medium text-text-primary">{topic?.avgConfidence}%</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Sentiment Distribution */}
                <div>
                  <h5 className="text-sm font-medium text-text-primary mb-3">Sentiment Distribution</h5>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-success rounded-full"></div>
                        <span className="text-sm text-text-secondary">Positive</span>
                      </div>
                      <span className="text-sm font-medium text-text-primary">{topic?.sentiment?.positive}%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-error rounded-full"></div>
                        <span className="text-sm text-text-secondary">Negative</span>
                      </div>
                      <span className="text-sm font-medium text-text-primary">{topic?.sentiment?.negative}%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-text-secondary rounded-full"></div>
                        <span className="text-sm text-text-secondary">Neutral</span>
                      </div>
                      <span className="text-sm font-medium text-text-primary">{topic?.sentiment?.neutral}%</span>
                    </div>
                  </div>
                </div>

                {/* Key Keywords */}
                <div>
                  <h5 className="text-sm font-medium text-text-primary mb-3">Key Keywords</h5>
                  <div className="flex flex-wrap gap-2">
                    {topic?.keywords?.map((keyword, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Visual Progress */}
                <div>
                  <h5 className="text-sm font-medium text-text-primary mb-3">Sentiment Breakdown</h5>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-text-secondary">Positive</span>
                        <span className="text-text-primary">{topic?.sentiment?.positive}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="bg-success h-2 rounded-full" 
                          style={{ width: `${topic?.sentiment?.positive}%` }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-text-secondary">Negative</span>
                        <span className="text-text-primary">{topic?.sentiment?.negative}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="bg-error h-2 rounded-full" 
                          style={{ width: `${topic?.sentiment?.negative}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* Clusters Mode */}
      {viewMode === 'clusters' && (
        <div className="bg-card border border-border rounded-lg p-6">
          <h4 className="text-base font-semibold text-text-primary mb-6">Topic Clusters</h4>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis 
                  type="number" 
                  dataKey="x" 
                  name="Confidence" 
                  stroke="#64748B"
                  fontSize={12}
                  label={{ value: 'Confidence Score', position: 'insideBottom', offset: -10 }}
                />
                <YAxis 
                  type="number" 
                  dataKey="y" 
                  name="Positive Sentiment" 
                  stroke="#64748B"
                  fontSize={12}
                  label={{ value: 'Positive Sentiment %', angle: -90, position: 'insideLeft' }}
                />
                <Tooltip 
                  cursor={{ strokeDasharray: '3 3' }}
                  formatter={(value, name) => [
                    name === 'x' ? `${value}%` : name === 'y' ? `${value}%` : value,
                    name === 'x' ? 'Confidence' : name === 'y' ? 'Positive Sentiment' : name
                  ]}
                />
                <Scatter 
                  data={topicClusters} 
                  fill="#1E40AF"
                  shape={(props) => {
                    const { cx, cy, payload } = props;
                    const size = Math.sqrt(payload?.size) / 5;
                    const color = getSentimentColor(payload?.sentiment);
                    return (
                      <circle 
                        cx={cx} 
                        cy={cy} 
                        r={size} 
                        fill={color} 
                        fillOpacity={0.6}
                        stroke={color}
                        strokeWidth={2}
                      />
                    );
                  }}
                />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          
          {/* Legend */}
          <div className="flex items-center justify-center space-x-6 mt-4">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-success rounded-full opacity-60"></div>
              <span className="text-sm text-text-secondary">Positive Dominant</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-error rounded-full opacity-60"></div>
              <span className="text-sm text-text-secondary">Negative Dominant</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-warning rounded-full opacity-60"></div>
              <span className="text-sm text-text-secondary">Mixed Sentiment</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TopicsTab;