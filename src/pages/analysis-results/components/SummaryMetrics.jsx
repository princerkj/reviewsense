import React from 'react';
import Icon from '../../../components/AppIcon';

const SummaryMetrics = ({ data }) => {
  const metrics = [
    {
      id: 'total-reviews',
      title: 'Total Reviews',
      value: data?.totalReviews?.toLocaleString(),
      change: '+12.5%',
      changeType: 'positive',
      icon: 'FileText',
      description: 'Reviews analyzed'
    },
    {
      id: 'positive-sentiment',
      title: 'Positive Sentiment',
      value: `${data?.positiveSentiment}%`,
      change: '+3.2%',
      changeType: 'positive',
      icon: 'ThumbsUp',
      description: 'Overall positive reviews'
    },
    {
      id: 'avg-confidence',
      title: 'Avg Confidence',
      value: `${data?.avgConfidence}%`,
      change: '+1.8%',
      changeType: 'positive',
      icon: 'Target',
      description: 'Analysis confidence'
    },
    {
      id: 'key-topics',
      title: 'Key Topics',
      value: data?.keyTopics?.toString(),
      change: '+2',
      changeType: 'positive',
      icon: 'Tag',
      description: 'Topics identified'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {metrics?.map((metric) => (
        <div
          key={metric?.id}
          className="bg-card border border-border rounded-lg p-6 hover:shadow-elevation transition-shadow duration-200"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-lg bg-primary/10`}>
              <Icon name={metric?.icon} size={24} className="text-primary" />
            </div>
            <div className={`flex items-center space-x-1 text-sm font-medium ${
              metric?.changeType === 'positive' ? 'text-success' : 'text-error'
            }`}>
              <Icon 
                name={metric?.changeType === 'positive' ? 'TrendingUp' : 'TrendingDown'} 
                size={16} 
              />
              <span>{metric?.change}</span>
            </div>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-text-primary">{metric?.value}</h3>
            <p className="text-sm font-medium text-text-primary">{metric?.title}</p>
            <p className="text-xs text-text-secondary">{metric?.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryMetrics;