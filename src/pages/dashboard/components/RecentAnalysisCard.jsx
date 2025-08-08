import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecentAnalysisCard = ({ project }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-success text-success-foreground';
      case 'processing':
        return 'bg-warning text-warning-foreground';
      case 'failed':
        return 'bg-error text-error-foreground';
      case 'queued':
        return 'bg-secondary text-secondary-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return 'CheckCircle';
      case 'processing':
        return 'Clock';
      case 'failed':
        return 'XCircle';
      case 'queued':
        return 'Timer';
      default:
        return 'Circle';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-elevation transition-shadow duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-text-primary mb-1">{project?.name}</h3>
          <p className="text-sm text-text-secondary">{project?.description}</p>
        </div>
        <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getStatusColor(project?.status)}`}>
          <Icon name={getStatusIcon(project?.status)} size={12} />
          <span className="capitalize">{project?.status}</span>
        </div>
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-secondary">Reviews Processed</span>
          <span className="font-medium text-text-primary">{project?.reviewsProcessed?.toLocaleString()}</span>
        </div>

        {project?.status === 'processing' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-secondary">Progress</span>
              <span className="font-medium text-text-primary">{project?.progress}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-300" 
                style={{ width: `${project?.progress}%` }}
              ></div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between text-sm">
          <span className="text-text-secondary">Created</span>
          <span className="font-medium text-text-primary">{project?.createdAt}</span>
        </div>

        {project?.sentimentSummary && (
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border">
            <div className="text-center">
              <div className="text-xs text-text-secondary">Positive</div>
              <div className="text-sm font-medium text-success">{project?.sentimentSummary?.positive}%</div>
            </div>
            <div className="text-center">
              <div className="text-xs text-text-secondary">Neutral</div>
              <div className="text-sm font-medium text-text-secondary">{project?.sentimentSummary?.neutral}%</div>
            </div>
            <div className="text-center">
              <div className="text-xs text-text-secondary">Negative</div>
              <div className="text-sm font-medium text-error">{project?.sentimentSummary?.negative}%</div>
            </div>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm">
            <Icon name="Eye" size={14} />
          </Button>
          <Button variant="ghost" size="sm">
            <Icon name="Copy" size={14} />
          </Button>
          <Button variant="ghost" size="sm">
            <Icon name="Trash2" size={14} />
          </Button>
        </div>
        <Link to={`/analysis-results?project=${project?.id}`}>
          <Button variant="outline" size="sm">
            View Results
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default RecentAnalysisCard;