import React from 'react';
import Icon from '../../../components/AppIcon';

const WelcomeSection = () => {
  const features = [
    {
      icon: 'Upload',
      title: 'Easy Data Upload',
      description: 'Upload CSV/JSON review datasets from Kaggle or other sources with drag-and-drop simplicity'
    },
    {
      icon: 'Brain',
      title: 'AI-Powered Analysis',
      description: 'Advanced sentiment classification and natural language processing for accurate insights'
    },
    {
      icon: 'BarChart3',
      title: 'Interactive Dashboards',
      description: 'Visualize sentiment trends, topic modeling, and key phrase extraction in real-time'
    },
    {
      icon: 'Filter',
      title: 'Advanced Filtering',
      description: 'Filter by sentiment, date ranges, ratings, and categories for targeted analysis'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mx-auto">
          <Icon name="Sparkles" size={32} className="text-primary" />
        </div>
        <h1 className="text-3xl font-bold text-text-primary">
          Welcome to ReviewSense
        </h1>
        <p className="text-lg text-text-secondary max-w-md mx-auto">
          Transform your product review data into actionable insights with our powerful sentiment analysis platform
        </p>
      </div>
      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features?.map((feature, index) => (
          <div
            key={index}
            className="flex items-start space-x-4 p-4 rounded-lg bg-muted/30 border border-border/50"
          >
            <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg flex-shrink-0">
              <Icon name={feature?.icon} size={20} className="text-primary" />
            </div>
            <div className="space-y-1">
              <h3 className="font-semibold text-text-primary">{feature?.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {feature?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      {/* Trust Signals */}
      <div className="flex items-center justify-center space-x-6 pt-6 border-t border-border">
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Icon name="Shield" size={16} className="text-success" />
          <span>SSL Secured</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Icon name="Lock" size={16} className="text-success" />
          <span>Data Privacy</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Icon name="Award" size={16} className="text-success" />
          <span>Academic Partners</span>
        </div>
      </div>
    </div>
  );
};

export default WelcomeSection;