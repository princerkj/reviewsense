import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecentFilesPanel = ({ onFileSelect }) => {
  const recentFiles = [
    {
      id: 1,
      name: "amazon_reviews_2024.csv",
      uploadDate: "2024-08-07",
      size: "15.2 MB",
      rows: 12847,
      status: "completed",
      sentiment: { positive: 45, negative: 25, neutral: 30 },
      lastAnalysis: "2024-08-07 14:30"
    },
    {
      id: 2,
      name: "product_feedback_july.json",
      uploadDate: "2024-08-05",
      size: "8.7 MB",
      rows: 6523,
      status: "completed",
      sentiment: { positive: 52, negative: 18, neutral: 30 },
      lastAnalysis: "2024-08-05 16:45"
    },
    {
      id: 3,
      name: "customer_reviews_electronics.csv",
      uploadDate: "2024-08-03",
      size: "22.1 MB",
      rows: 18934,
      status: "completed",
      sentiment: { positive: 38, negative: 35, neutral: 27 },
      lastAnalysis: "2024-08-03 11:20"
    },
    {
      id: 4,
      name: "app_store_reviews.json",
      uploadDate: "2024-08-01",
      size: "5.4 MB",
      rows: 4267,
      status: "processing",
      sentiment: null,
      lastAnalysis: null
    },
    {
      id: 5,
      name: "social_media_mentions.csv",
      uploadDate: "2024-07-30",
      size: "12.8 MB",
      rows: 9876,
      status: "error",
      sentiment: null,
      lastAnalysis: null,
      error: "Invalid column format detected"
    }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <Icon name="CheckCircle" size={16} className="text-green-500" />;
      case 'processing':
        return <Icon name="Loader2" size={16} className="text-yellow-500 animate-spin" />;
      case 'error':
        return <Icon name="XCircle" size={16} className="text-red-500" />;
      default:
        return <Icon name="File" size={16} className="text-gray-500" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'processing':
        return 'Processing';
      case 'error':
        return 'Error';
      default:
        return 'Unknown';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (dateTimeString) => {
    if (!dateTimeString) return null;
    const date = new Date(dateTimeString);
    return date?.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getSentimentColor = (type) => {
    switch (type) {
      case 'positive':
        return 'text-green-600';
      case 'negative':
        return 'text-red-600';
      case 'neutral':
        return 'text-gray-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border bg-muted/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Icon name="Clock" size={20} />
            <div>
              <h3 className="font-semibold text-text-primary">Recent Files</h3>
              <p className="text-sm text-text-secondary">Previously uploaded datasets</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" iconName="RefreshCw">
            Refresh
          </Button>
        </div>
      </div>
      {/* File List */}
      <div className="max-h-96 overflow-y-auto">
        {recentFiles?.map((file) => (
          <div
            key={file?.id}
            className="p-4 border-b border-border last:border-b-0 hover:bg-muted/30 transition-colors cursor-pointer"
            onClick={() => onFileSelect && onFileSelect(file)}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3 flex-1 min-w-0">
                <div className="mt-1">
                  {getStatusIcon(file?.status)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="text-sm font-medium text-text-primary truncate">
                      {file?.name}
                    </h4>
                    <span className="text-xs text-text-secondary">
                      {getStatusText(file?.status)}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-3 text-xs text-text-secondary mb-2">
                    <span>{file?.size}</span>
                    <span>•</span>
                    <span>{file?.rows?.toLocaleString()} rows</span>
                    <span>•</span>
                    <span>{formatDate(file?.uploadDate)}</span>
                  </div>

                  {/* Sentiment Distribution */}
                  {file?.sentiment && (
                    <div className="flex items-center space-x-4 text-xs">
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className={getSentimentColor('positive')}>
                          {file?.sentiment?.positive}% Positive
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span className={getSentimentColor('negative')}>
                          {file?.sentiment?.negative}% Negative
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                        <span className={getSentimentColor('neutral')}>
                          {file?.sentiment?.neutral}% Neutral
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Error Message */}
                  {file?.status === 'error' && file?.error && (
                    <div className="text-xs text-red-600 mt-1">
                      <Icon name="AlertCircle" size={12} className="inline mr-1" />
                      {file?.error}
                    </div>
                  )}

                  {/* Last Analysis */}
                  {file?.lastAnalysis && (
                    <div className="text-xs text-text-secondary mt-1">
                      Last analyzed: {formatDate(file?.lastAnalysis)} at {formatTime(file?.lastAnalysis)}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center space-x-1 ml-2">
                {file?.status === 'completed' && (
                  <>
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Eye"
                      onClick={(e) => {
                        e?.stopPropagation();
                        // Handle view results
                      }}
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Download"
                      onClick={(e) => {
                        e?.stopPropagation();
                        // Handle download
                      }}
                    />
                  </>
                )}
                {file?.status === 'error' && (
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="RefreshCw"
                    onClick={(e) => {
                      e?.stopPropagation();
                      // Handle retry
                    }}
                  />
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="MoreVertical"
                  onClick={(e) => {
                    e?.stopPropagation();
                    // Handle more options
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Empty State */}
      {recentFiles?.length === 0 && (
        <div className="p-8 text-center">
          <Icon name="FileText" size={48} className="mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-semibold text-text-primary mb-2">No Recent Files</h3>
          <p className="text-text-secondary">Upload your first dataset to get started</p>
        </div>
      )}
      {/* Footer */}
      <div className="p-4 border-t border-border bg-muted/30">
        <div className="flex items-center justify-between text-xs text-text-secondary">
          <span>Showing {recentFiles?.length} recent files</span>
          <Button variant="ghost" size="sm" className="text-xs">
            View All Files
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RecentFilesPanel;