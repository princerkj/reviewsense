import React from 'react';
import Icon from '../../../components/AppIcon';

const TabNavigation = ({ activeTab, onTabChange }) => {
  const tabs = [
    {
      id: 'overview',
      label: 'Overview',
      icon: 'BarChart3',
      description: 'Charts and visualizations'
    },
    {
      id: 'reviews',
      label: 'Detailed Reviews',
      icon: 'MessageSquare',
      description: 'Individual review analysis'
    },
    {
      id: 'topics',
      label: 'Topics',
      icon: 'Tag',
      description: 'Topic modeling results'
    },
    {
      id: 'insights',
      label: 'Insights',
      icon: 'Lightbulb',
      description: 'Key findings and recommendations'
    }
  ];

  return (
    <div className="border-b border-border mb-8">
      <nav className="flex space-x-8 overflow-x-auto">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => onTabChange(tab?.id)}
            className={`flex items-center space-x-2 px-4 py-3 border-b-2 font-medium text-sm whitespace-nowrap transition-colors duration-200 micro-feedback ${
              activeTab === tab?.id
                ? 'border-primary text-primary' :'border-transparent text-text-secondary hover:text-text-primary hover:border-muted-foreground'
            }`}
          >
            <Icon name={tab?.icon} size={16} />
            <span>{tab?.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default TabNavigation;