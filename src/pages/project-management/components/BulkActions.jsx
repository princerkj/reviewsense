import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const BulkActions = ({ selectedProjects, onBulkAction, totalProjects }) => {
  const [selectedAction, setSelectedAction] = useState('');
  const [isConfirming, setIsConfirming] = useState(false);

  const actionOptions = [
    { value: '', label: 'Select action...' },
    { value: 'duplicate', label: 'Duplicate Projects' },
    { value: 'export', label: 'Export Results' },
    { value: 'archive', label: 'Archive Projects' },
    { value: 'delete', label: 'Delete Projects' }
  ];

  const handleActionSelect = (action) => {
    setSelectedAction(action);
    if (action === 'delete') {
      setIsConfirming(true);
    } else if (action) {
      handleExecuteAction(action);
    }
  };

  const handleExecuteAction = (action) => {
    onBulkAction(action, selectedProjects);
    setSelectedAction('');
    setIsConfirming(false);
  };

  const handleConfirmDelete = () => {
    handleExecuteAction('delete');
  };

  const handleCancelDelete = () => {
    setSelectedAction('');
    setIsConfirming(false);
  };

  if (selectedProjects?.length === 0) {
    return null;
  }

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Icon name="CheckSquare" size={20} className="text-primary" />
            <span className="font-medium text-text-primary">
              {selectedProjects?.length} of {totalProjects} projects selected
            </span>
          </div>
          
          {selectedProjects?.length === totalProjects && (
            <span className="text-sm text-text-secondary">(All projects selected)</span>
          )}
        </div>

        <div className="flex items-center space-x-3">
          {!isConfirming ? (
            <>
              <div className="w-48">
                <Select
                  placeholder="Bulk actions"
                  options={actionOptions}
                  value={selectedAction}
                  onChange={handleActionSelect}
                />
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => onBulkAction('clear', [])}
                iconName="X"
              >
                Clear Selection
              </Button>
            </>
          ) : (
            <div className="flex items-center space-x-3 bg-error/10 px-4 py-2 rounded-lg">
              <Icon name="AlertTriangle" size={16} className="text-error" />
              <span className="text-sm text-error font-medium">
                Delete {selectedProjects?.length} project{selectedProjects?.length > 1 ? 's' : ''}?
              </span>
              <div className="flex space-x-2">
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={handleConfirmDelete}
                >
                  Delete
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCancelDelete}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Action descriptions */}
      {selectedAction && !isConfirming && (
        <div className="mt-3 pt-3 border-t border-border">
          <div className="text-sm text-text-secondary">
            {selectedAction === 'duplicate' && (
              <div className="flex items-center space-x-2">
                <Icon name="Copy" size={14} />
                <span>Create copies of selected projects with "_copy" suffix</span>
              </div>
            )}
            {selectedAction === 'export' && (
              <div className="flex items-center space-x-2">
                <Icon name="Download" size={14} />
                <span>Export analysis results and project configurations to CSV/JSON</span>
              </div>
            )}
            {selectedAction === 'archive' && (
              <div className="flex items-center space-x-2">
                <Icon name="Archive" size={14} />
                <span>Move selected projects to archive (can be restored later)</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default BulkActions;