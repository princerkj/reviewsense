import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UploadProgressTracker = ({ files = [], onRemoveFile, onCancelAll }) => {
  if (files?.length === 0) {
    return null;
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'uploading':
        return <Icon name="Upload" size={16} className="text-blue-500 animate-pulse" />;
      case 'processing':
        return <Icon name="Loader2" size={16} className="text-yellow-500 animate-spin" />;
      case 'completed':
        return <Icon name="CheckCircle" size={16} className="text-green-500" />;
      case 'error':
        return <Icon name="XCircle" size={16} className="text-red-500" />;
      case 'cancelled':
        return <Icon name="X" size={16} className="text-gray-500" />;
      default:
        return <Icon name="File" size={16} className="text-gray-500" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'uploading':
        return 'Uploading...';
      case 'processing':
        return 'Processing...';
      case 'completed':
        return 'Completed';
      case 'error':
        return 'Error';
      case 'cancelled':
        return 'Cancelled';
      default:
        return 'Pending';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'uploading':
        return 'text-blue-600';
      case 'processing':
        return 'text-yellow-600';
      case 'completed':
        return 'text-green-600';
      case 'error':
        return 'text-red-600';
      case 'cancelled':
        return 'text-gray-600';
      default:
        return 'text-gray-600';
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  const formatTimeRemaining = (seconds) => {
    if (!seconds || seconds <= 0) return 'Calculating...';
    if (seconds < 60) return `${Math.round(seconds)}s remaining`;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}m ${Math.round(remainingSeconds)}s remaining`;
  };

  const overallProgress = files?.reduce((acc, file) => acc + (file?.progress || 0), 0) / files?.length;
  const hasActiveUploads = files?.some(file => file?.status === 'uploading' || file?.status === 'processing');

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border bg-muted/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Icon name="Upload" size={20} />
            <div>
              <h3 className="font-semibold text-text-primary">Upload Progress</h3>
              <p className="text-sm text-text-secondary">
                {files?.length} file{files?.length !== 1 ? 's' : ''} • {Math.round(overallProgress)}% complete
              </p>
            </div>
          </div>
          {hasActiveUploads && (
            <Button
              variant="outline"
              size="sm"
              onClick={onCancelAll}
              iconName="X"
              iconPosition="left"
            >
              Cancel All
            </Button>
          )}
        </div>

        {/* Overall Progress Bar */}
        <div className="mt-3">
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>
      </div>
      {/* File List */}
      <div className="max-h-80 overflow-y-auto">
        {files?.map((file, index) => (
          <div key={`${file?.name}-${index}`} className="p-4 border-b border-border last:border-b-0">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-3 flex-1 min-w-0">
                {getStatusIcon(file?.status)}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate">
                    {file?.name}
                  </p>
                  <div className="flex items-center space-x-2 text-xs text-text-secondary">
                    <span>{formatFileSize(file?.size)}</span>
                    <span>•</span>
                    <span className={getStatusColor(file?.status)}>
                      {getStatusText(file?.status)}
                    </span>
                    {file?.estimatedTime && file?.status === 'uploading' && (
                      <>
                        <span>•</span>
                        <span>{formatTimeRemaining(file?.estimatedTime)}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                {file?.status === 'completed' && (
                  <span className="text-xs text-green-600 font-medium">
                    {file?.rowsProcessed || 0} rows
                  </span>
                )}
                {(file?.status === 'uploading' || file?.status === 'processing') && (
                  <span className="text-xs text-text-secondary">
                    {Math.round(file?.progress || 0)}%
                  </span>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemoveFile(index)}
                  iconName="X"
                />
              </div>
            </div>

            {/* Individual Progress Bar */}
            {(file?.status === 'uploading' || file?.status === 'processing') && (
              <div className="w-full bg-muted rounded-full h-1.5">
                <div
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    file?.status === 'uploading' ? 'bg-blue-500' : 'bg-yellow-500'
                  }`}
                  style={{ width: `${file?.progress || 0}%` }}
                />
              </div>
            )}

            {/* Error Message */}
            {file?.status === 'error' && file?.error && (
              <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-xs text-red-700">
                <Icon name="AlertCircle" size={12} className="inline mr-1" />
                {file?.error}
              </div>
            )}

            {/* Processing Details */}
            {file?.status === 'processing' && file?.processingStage && (
              <div className="mt-2 text-xs text-text-secondary">
                <Icon name="Loader2" size={12} className="inline mr-1 animate-spin" />
                {file?.processingStage}
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Summary */}
      {files?.length > 0 && (
        <div className="p-4 bg-muted/30 border-t border-border">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-xs text-text-secondary">Total Files</p>
              <p className="text-sm font-semibold text-text-primary">{files?.length}</p>
            </div>
            <div>
              <p className="text-xs text-text-secondary">Completed</p>
              <p className="text-sm font-semibold text-green-600">
                {files?.filter(f => f?.status === 'completed')?.length}
              </p>
            </div>
            <div>
              <p className="text-xs text-text-secondary">Processing</p>
              <p className="text-sm font-semibold text-yellow-600">
                {files?.filter(f => f?.status === 'uploading' || f?.status === 'processing')?.length}
              </p>
            </div>
            <div>
              <p className="text-xs text-text-secondary">Errors</p>
              <p className="text-sm font-semibold text-red-600">
                {files?.filter(f => f?.status === 'error')?.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadProgressTracker;