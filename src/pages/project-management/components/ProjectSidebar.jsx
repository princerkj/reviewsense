import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProjectSidebar = ({ statistics, recentActivity, onCreateProject }) => {
  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'created':
        return { icon: 'Plus', color: 'text-success' };
      case 'completed':
        return { icon: 'CheckCircle', color: 'text-success' };
      case 'failed':
        return { icon: 'XCircle', color: 'text-error' };
      case 'updated':
        return { icon: 'Edit', color: 'text-primary' };
      case 'deleted':
        return { icon: 'Trash2', color: 'text-error' };
      default:
        return { icon: 'Activity', color: 'text-text-secondary' };
    }
  };

  return (
    <div className="w-80 space-y-6">
      {/* Quick Actions */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="font-semibold text-text-primary mb-4">Quick Actions</h3>
        <div className="space-y-3">
          <Button
            variant="default"
            fullWidth
            onClick={onCreateProject}
            iconName="Plus"
            iconPosition="left"
          >
            New Analysis Project
          </Button>
          <Link to="/file-upload">
            <Button
              variant="outline"
              fullWidth
              iconName="Upload"
              iconPosition="left"
            >
              Upload Dataset
            </Button>
          </Link>
          <Link to="/analysis-results">
            <Button
              variant="ghost"
              fullWidth
              iconName="BarChart3"
              iconPosition="left"
            >
              View All Results
            </Button>
          </Link>
        </div>
      </div>
      {/* Project Statistics */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="font-semibold text-text-primary mb-4">Project Statistics</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <span className="text-sm text-text-secondary">Total Projects</span>
            </div>
            <span className="font-semibold text-text-primary">{statistics?.total}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-success rounded-full"></div>
              <span className="text-sm text-text-secondary">Completed</span>
            </div>
            <span className="font-semibold text-success">{statistics?.completed}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-warning rounded-full animate-pulse"></div>
              <span className="text-sm text-text-secondary">Processing</span>
            </div>
            <span className="font-semibold text-warning">{statistics?.processing}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-error rounded-full"></div>
              <span className="text-sm text-text-secondary">Failed</span>
            </div>
            <span className="font-semibold text-error">{statistics?.failed}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-secondary rounded-full"></div>
              <span className="text-sm text-text-secondary">Pending</span>
            </div>
            <span className="font-semibold text-secondary">{statistics?.pending}</span>
          </div>
        </div>

        {/* Progress Overview */}
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-text-secondary">Success Rate</span>
            <span className="text-sm font-medium text-text-primary">
              {Math.round((statistics?.completed / statistics?.total) * 100)}%
            </span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-success transition-all duration-300"
              style={{ width: `${(statistics?.completed / statistics?.total) * 100}%` }}
            />
          </div>
        </div>
      </div>
      {/* Recent Activity */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-text-primary">Recent Activity</h3>
          <Button variant="ghost" size="sm" iconName="RefreshCw" className="h-6 w-6 p-0" />
        </div>
        
        <div className="space-y-3">
          {recentActivity?.map((activity, index) => {
            const activityConfig = getActivityIcon(activity?.type);
            
            return (
              <div key={index} className="flex items-start space-x-3">
                <div className={`flex-shrink-0 w-6 h-6 rounded-full bg-muted flex items-center justify-center ${activityConfig?.color}`}>
                  <Icon name={activityConfig?.icon} size={12} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-text-primary">
                    <span className="font-medium">{activity?.projectName}</span>
                    <span className="text-text-secondary"> {activity?.action}</span>
                  </p>
                  <p className="text-xs text-text-secondary">{formatDate(activity?.timestamp)}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 pt-4 border-t border-border">
          <Button variant="ghost" size="sm" fullWidth>
            View All Activity
          </Button>
        </div>
      </div>
      {/* Storage Usage */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="font-semibold text-text-primary mb-4">Storage Usage</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-secondary">Used</span>
            <span className="text-sm font-medium text-text-primary">2.4 GB</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-secondary">Available</span>
            <span className="text-sm font-medium text-text-primary">7.6 GB</span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary transition-all duration-300" style={{ width: '24%' }} />
          </div>
          <p className="text-xs text-text-secondary">24% of 10 GB used</p>
        </div>
      </div>
    </div>
  );
};

export default ProjectSidebar;