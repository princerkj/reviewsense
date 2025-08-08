import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InsightsTab = ({ insights }) => {
  const keyFindings = [
    {
      id: 'sentiment-improvement',
      title: 'Overall Sentiment Improvement',
      description: 'Customer sentiment has improved by 8.2% compared to the previous quarter, with positive reviews increasing from 44.1% to 52.3%.',
      impact: 'high',
      category: 'positive',
      icon: 'TrendingUp',
      recommendations: [
        'Continue current product quality initiatives',
        'Leverage positive feedback in marketing campaigns',
        'Identify and replicate successful practices across product lines'
      ]
    },
    {
      id: 'pricing-concerns',
      title: 'Pricing Sensitivity Issues',
      description: 'Pricing remains the most negatively perceived aspect with 55% negative sentiment. This represents a 3% increase in pricing complaints.',
      impact: 'high',
      category: 'negative',
      icon: 'AlertTriangle',
      recommendations: [
        'Review pricing strategy and competitive positioning',
        'Communicate value proposition more effectively',
        'Consider introducing budget-friendly product variants',
        'Implement loyalty programs or volume discounts'
      ]
    },
    {
      id: 'service-excellence',
      title: 'Customer Service Excellence',
      description: 'Customer service sentiment improved significantly with 62% positive feedback, up from 54% last quarter.',
      impact: 'medium',
      category: 'positive',
      icon: 'Users',
      recommendations: [
        'Document and share best practices from high-performing service teams',
        'Expand successful service training programs',
        'Consider increasing service team capacity during peak periods'
      ]
    },
    {
      id: 'delivery-satisfaction',
      title: 'Strong Delivery Performance',
      description: 'Delivery and shipping maintain high satisfaction with 68% positive sentiment, indicating reliable logistics operations.',
      impact: 'medium',
      category: 'positive',
      icon: 'Truck',
      recommendations: [
        'Maintain current delivery standards',
        'Use delivery excellence as a competitive advantage',
        'Consider premium delivery options for time-sensitive customers'
      ]
    }
  ];

  const actionableInsights = [
    {
      priority: 'high',
      title: 'Address Pricing Perception',
      description: 'Implement value communication strategy to address pricing concerns',
      timeframe: '2-4 weeks',
      effort: 'medium',
      expectedImpact: 'Reduce negative pricing sentiment by 15-20%'
    },
    {
      priority: 'high',
      title: 'Leverage Quality Feedback',
      description: 'Create marketing content highlighting product quality improvements',
      timeframe: '1-2 weeks',
      effort: 'low',
      expectedImpact: 'Increase positive sentiment awareness by 10%'
    },
    {
      priority: 'medium',
      title: 'Service Team Expansion',
      description: 'Scale successful customer service practices to underperforming regions',
      timeframe: '4-8 weeks',
      effort: 'high',
      expectedImpact: 'Improve overall service sentiment by 8-12%'
    },
    {
      priority: 'low',
      title: 'UX Enhancement Initiative',
      description: 'Address user experience pain points identified in reviews',
      timeframe: '6-12 weeks',
      effort: 'high',
      expectedImpact: 'Improve UX sentiment by 5-8%'
    }
  ];

  const trendAnalysis = {
    quarterOverQuarter: {
      positive: { current: 52.3, previous: 44.1, change: 8.2 },
      negative: { current: 37.4, previous: 42.8, change: -5.4 },
      neutral: { current: 10.3, previous: 13.1, change: -2.8 }
    },
    topImprovedTopics: [
      { topic: 'Product Quality', improvement: 12.4 },
      { topic: 'Customer Service', improvement: 8.0 },
      { topic: 'User Experience', improvement: 5.2 }
    ],
    topDeclinedTopics: [
      { topic: 'Pricing', decline: -3.1 },
      { topic: 'Feature Requests', decline: -1.8 }
    ]
  };

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'high': return 'text-error bg-error/10';
      case 'medium': return 'text-warning bg-warning/10';
      case 'low': return 'text-success bg-success/10';
      default: return 'text-text-secondary bg-muted';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'positive': return 'text-success bg-success/10';
      case 'negative': return 'text-error bg-error/10';
      case 'neutral': return 'text-text-secondary bg-muted';
      default: return 'text-text-secondary bg-muted';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-error bg-error/10 border-error/20';
      case 'medium': return 'text-warning bg-warning/10 border-warning/20';
      case 'low': return 'text-success bg-success/10 border-success/20';
      default: return 'text-text-secondary bg-muted border-border';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-text-primary">Key Insights & Recommendations</h3>
        <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
          Export Report
        </Button>
      </div>
      {/* Trend Analysis Summary */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h4 className="text-base font-semibold text-text-primary mb-4">Quarter-over-Quarter Analysis</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Icon name="TrendingUp" size={20} className="text-success" />
              <span className="text-2xl font-bold text-success">+{trendAnalysis?.quarterOverQuarter?.positive?.change}%</span>
            </div>
            <p className="text-sm text-text-secondary">Positive Sentiment</p>
            <p className="text-xs text-text-secondary mt-1">
              {trendAnalysis?.quarterOverQuarter?.positive?.previous}% → {trendAnalysis?.quarterOverQuarter?.positive?.current}%
            </p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Icon name="TrendingDown" size={20} className="text-success" />
              <span className="text-2xl font-bold text-success">{trendAnalysis?.quarterOverQuarter?.negative?.change}%</span>
            </div>
            <p className="text-sm text-text-secondary">Negative Sentiment</p>
            <p className="text-xs text-text-secondary mt-1">
              {trendAnalysis?.quarterOverQuarter?.negative?.previous}% → {trendAnalysis?.quarterOverQuarter?.negative?.current}%
            </p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Icon name="Minus" size={20} className="text-text-secondary" />
              <span className="text-2xl font-bold text-text-secondary">{trendAnalysis?.quarterOverQuarter?.neutral?.change}%</span>
            </div>
            <p className="text-sm text-text-secondary">Neutral Sentiment</p>
            <p className="text-xs text-text-secondary mt-1">
              {trendAnalysis?.quarterOverQuarter?.neutral?.previous}% → {trendAnalysis?.quarterOverQuarter?.neutral?.current}%
            </p>
          </div>
        </div>
      </div>
      {/* Key Findings */}
      <div className="space-y-6">
        <h4 className="text-base font-semibold text-text-primary">Key Findings</h4>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {keyFindings?.map((finding) => (
            <div key={finding?.id} className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-lg ${getCategoryColor(finding?.category)}`}>
                  <Icon name={finding?.icon} size={20} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-semibold text-text-primary">{finding?.title}</h5>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getImpactColor(finding?.impact)}`}>
                      {finding?.impact} impact
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary mb-4">{finding?.description}</p>
                  
                  <div>
                    <h6 className="text-sm font-medium text-text-primary mb-2">Recommendations:</h6>
                    <ul className="space-y-1">
                      {finding?.recommendations?.map((rec, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <Icon name="ArrowRight" size={12} className="text-text-secondary mt-1 flex-shrink-0" />
                          <span className="text-xs text-text-secondary">{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Actionable Insights */}
      <div className="space-y-6">
        <h4 className="text-base font-semibold text-text-primary">Action Plan</h4>
        <div className="space-y-4">
          {actionableInsights?.map((insight, index) => (
            <div key={index} className={`border rounded-lg p-4 ${getPriorityColor(insight?.priority)}`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(insight?.priority)}`}>
                    {insight?.priority} priority
                  </span>
                  <h5 className="font-semibold text-text-primary">{insight?.title}</h5>
                </div>
                <div className="text-sm text-text-secondary">
                  {insight?.timeframe}
                </div>
              </div>
              
              <p className="text-sm text-text-secondary mb-3">{insight?.description}</p>
              
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-4">
                  <span className="text-text-secondary">
                    Effort: <span className="font-medium text-text-primary">{insight?.effort}</span>
                  </span>
                </div>
                <span className="text-text-secondary">
                  Expected Impact: <span className="font-medium text-text-primary">{insight?.expectedImpact}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Topic Performance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <h4 className="text-base font-semibold text-text-primary mb-4">Most Improved Topics</h4>
          <div className="space-y-3">
            {trendAnalysis?.topImprovedTopics?.map((topic, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm text-text-primary">{topic?.topic}</span>
                <div className="flex items-center space-x-2">
                  <Icon name="TrendingUp" size={16} className="text-success" />
                  <span className="text-sm font-medium text-success">+{topic?.improvement}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h4 className="text-base font-semibold text-text-primary mb-4">Areas Needing Attention</h4>
          <div className="space-y-3">
            {trendAnalysis?.topDeclinedTopics?.map((topic, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm text-text-primary">{topic?.topic}</span>
                <div className="flex items-center space-x-2">
                  <Icon name="TrendingDown" size={16} className="text-error" />
                  <span className="text-sm font-medium text-error">{topic?.decline}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Executive Summary */}
      <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
        <div className="flex items-start space-x-3">
          <Icon name="Lightbulb" size={24} className="text-primary mt-1" />
          <div>
            <h4 className="text-base font-semibold text-text-primary mb-2">Executive Summary</h4>
            <p className="text-sm text-text-secondary leading-relaxed">
              The analysis reveals a positive trajectory in customer sentiment with significant improvements in product quality perception and customer service satisfaction. However, pricing concerns remain a critical challenge requiring immediate attention. The recommended action plan focuses on addressing pricing perception through enhanced value communication while leveraging strengths in product quality and service excellence. Implementation of these recommendations is expected to drive overall sentiment improvement by 12-15% over the next quarter.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsightsTab;