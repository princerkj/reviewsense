import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProcessingQueue = () => {
  const queueItems = [
    {
      id: 'PR-2024-008',
      name: 'E-commerce Reviews Batch 3',
      type: 'CSV Analysis',
      status: 'processing',
      progress: 67,
      estimatedTime: '8 minutes',
      priority: 'high'
    },
    {
      id: 'PR-2024-009',
      name: 'Social Media Sentiment',
      type: 'JSON Analysis',
      status: 'queued',
      progress: 0,
      estimatedTime: '12 minutes',
      priority: 'medium'
    },
    {
      id: 'PR-2024-010',
      name: 'Product Feedback Analysis',
      type: 'CSV Analysis',
      status: 'queued',
      progress: 0,
      estimatedTime: '15 minutes',
      priority: 'low'
    }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'processing':
        return 'Play';
      case 'queued':
        return 'Clock';
      case 'paused':
        return 'Pause';
      default:
        return 'Circle';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'processing':
        return 'text-primary';
      case 'queued':
        return 'text-warning';
      case 'paused':
        return 'text-text-secondary';
      default:
        return 'text-text-secondary';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-error text-error-foreground';
      case 'medium':
        return 'bg-warning text-warning-foreground';
      case 'low':
        return 'bg-secondary text-secondary-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text-primary">Processing Queue</h3>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-text-secondary">{queueItems?.length} items</span>
          <Button variant="ghost" size="sm">
            <Icon name="Settings" size={16} />
          </Button>
        </div>
      </div>
      <div className="space-y-4">
        {queueItems?.map((item, index) => (
          <div key={item?.id} className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`p-1 rounded ${getStatusColor(item?.status)}`}>
                  <Icon name={getStatusIcon(item?.status)} size={16} />
                </div>
                <div>
                  <h4 className="font-medium text-text-primary">{item?.name}</h4>
                  <p className="text-sm text-text-secondary">{item?.type} • {item?.id}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(item?.priority)}`}>
                  {item?.priority}
                </span>
                <Button variant="ghost" size="sm">
                  <Icon name="MoreVertical" size={16} />
                </Button>
              </div>
            </div>

            {item?.status === 'processing' && (
              <div className="space-y-2 mb-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Progress</span>
                  <span className="font-medium text-text-primary">{item?.progress}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300" 
                    style={{ width: `${item?.progress}%` }}
                  ></div>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-4">
                <span className="text-text-secondary">
                  Est. Time: <span className="font-medium">{item?.estimatedTime}</span>
                </span>
                <span className="text-text-secondary">
                  Position: <span className="font-medium">#{index + 1}</span>
                </span>
              </div>
              <div className="flex items-center space-x-2">
                {item?.status === 'processing' && (
                  <Button variant="ghost" size="sm">
                    <Icon name="Pause" size={14} />
                  </Button>
                )}
                <Button variant="ghost" size="sm">
                  <Icon name="X" size={14} />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="text-sm text-text-secondary">
            System Load: <span className="font-medium text-text-primary">67%</span>
          </div>
          <Button variant="outline" size="sm">
            Manage Queue
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProcessingQueue;