import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ValidationAlerts = ({ validationResults = [], onDismiss, onFixIssue }) => {
  if (!validationResults || validationResults?.length === 0) {
    return null;
  }

  const getAlertIcon = (type) => {
    switch (type) {
      case 'error':
        return <Icon name="XCircle" size={20} className="text-red-500" />;
      case 'warning':
        return <Icon name="AlertTriangle" size={20} className="text-yellow-500" />;
      case 'info':
        return <Icon name="Info" size={20} className="text-blue-500" />;
      case 'success':
        return <Icon name="CheckCircle" size={20} className="text-green-500" />;
      default:
        return <Icon name="AlertCircle" size={20} className="text-gray-500" />;
    }
  };

  const getAlertStyles = (type) => {
    switch (type) {
      case 'error':
        return 'bg-red-50 border-red-200 text-red-800';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'info':
        return 'bg-blue-50 border-blue-200 text-blue-800';
      case 'success':
        return 'bg-green-50 border-green-200 text-green-800';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  const getAlertTitle = (type) => {
    switch (type) {
      case 'error':
        return 'Error';
      case 'warning':
        return 'Warning';
      case 'info':
        return 'Information';
      case 'success':
        return 'Success';
      default:
        return 'Notice';
    }
  };

  const groupedAlerts = validationResults?.reduce((acc, alert) => {
    if (!acc?.[alert.type]) {
      acc[alert.type] = [];
    }
    acc?.[alert.type]?.push(alert);
    return acc;
  }, {});

  return (
    <div className="space-y-4">
      {Object.entries(groupedAlerts)?.map(([type, alerts]) => (
        <div key={type} className={`border rounded-lg p-4 ${getAlertStyles(type)}`}>
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0 mt-0.5">
              {getAlertIcon(type)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold">
                  {getAlertTitle(type)} ({alerts?.length})
                </h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDismiss && onDismiss(type)}
                  iconName="X"
                />
              </div>
              
              <div className="space-y-2">
                {alerts?.map((alert, index) => (
                  <div key={index} className="text-sm">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-medium mb-1">{alert.title}</p>
                        <p className="opacity-90">{alert.message}</p>
                        
                        {alert.details && (
                          <div className="mt-2 text-xs opacity-75">
                            {Array.isArray(alert.details) ? (
                              <ul className="list-disc list-inside space-y-1">
                                {alert.details?.map((detail, detailIndex) => (
                                  <li key={detailIndex}>{detail}</li>
                                ))}
                              </ul>
                            ) : (
                              <p>{alert.details}</p>
                            )}
                          </div>
                        )}

                        {alert.suggestion && (
                          <div className="mt-2 p-2 bg-white/50 rounded text-xs">
                            <Icon name="Lightbulb" size={12} className="inline mr-1" />
                            <strong>Suggestion:</strong> {alert.suggestion}
                          </div>
                        )}
                      </div>
                      
                      {alert.fixable && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onFixIssue && onFixIssue(alert)}
                          className="ml-3 text-xs"
                        >
                          Fix
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ValidationAlerts;