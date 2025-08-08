import React, { useState } from 'react';

import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ProjectFilters = ({ filters, onFilterChange, onClearFilters }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const statusOptions = [
    { value: '', label: 'All Statuses' },
    { value: 'pending', label: 'Pending' },
    { value: 'processing', label: 'Processing' },
    { value: 'completed', label: 'Completed' },
    { value: 'failed', label: 'Failed' }
  ];

  const datasetTypeOptions = [
    { value: '', label: 'All Dataset Types' },
    { value: 'amazon-reviews', label: 'Amazon Reviews' },
    { value: 'yelp-reviews', label: 'Yelp Reviews' },
    { value: 'product-reviews', label: 'Product Reviews' },
    { value: 'social-media', label: 'Social Media' },
    { value: 'survey-data', label: 'Survey Data' },
    { value: 'custom', label: 'Custom Dataset' }
  ];

  const userOptions = [
    { value: '', label: 'All Users' },
    { value: 'john-doe', label: 'John Doe' },
    { value: 'jane-smith', label: 'Jane Smith' },
    { value: 'mike-johnson', label: 'Mike Johnson' },
    { value: 'sarah-wilson', label: 'Sarah Wilson' }
  ];

  const handleFilterChange = (key, value) => {
    onFilterChange({
      ...filters,
      [key]: value
    });
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (filters?.search?.trim()) count++;
    if (filters?.status) count++;
    if (filters?.datasetType) count++;
    if (filters?.assignedUser) count++;
    if (filters?.dateRange?.start || filters?.dateRange?.end) count++;
    return count;
  };

  const hasActiveFilters = getActiveFilterCount() > 0;

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      {/* Always visible filters */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-4">
        {/* Search */}
        <div className="flex-1 lg:max-w-sm">
          <Input
            type="search"
            placeholder="Search projects..."
            value={filters?.search || ''}
            onChange={(e) => handleFilterChange('search', e?.target?.value)}
            className="w-full"
          />
        </div>

        {/* Quick Status Filter */}
        <div className="lg:w-48">
          <Select
            placeholder="Filter by status"
            options={statusOptions}
            value={filters?.status || ''}
            onChange={(value) => handleFilterChange('status', value)}
          />
        </div>

        {/* Filter Toggle & Actions */}
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
          >
            More Filters
            {hasActiveFilters && (
              <span className="ml-2 px-2 py-0.5 bg-primary text-primary-foreground text-xs rounded-full">
                {getActiveFilterCount()}
              </span>
            )}
          </Button>

          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              iconName="X"
            >
              Clear
            </Button>
          )}
        </div>
      </div>
      {/* Expanded filters */}
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-border progressive-disclosure">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Dataset Type */}
            <Select
              label="Dataset Type"
              placeholder="Select dataset type"
              options={datasetTypeOptions}
              value={filters?.datasetType || ''}
              onChange={(value) => handleFilterChange('datasetType', value)}
            />

            {/* Assigned User */}
            <Select
              label="Assigned User"
              placeholder="Select user"
              options={userOptions}
              value={filters?.assignedUser || ''}
              onChange={(value) => handleFilterChange('assignedUser', value)}
            />

            {/* Date Range */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">Date Range</label>
              <div className="grid grid-cols-2 gap-2">
                <Input
                  type="date"
                  placeholder="Start date"
                  value={filters?.dateRange?.start || ''}
                  onChange={(e) => handleFilterChange('dateRange', {
                    ...filters?.dateRange,
                    start: e?.target?.value
                  })}
                />
                <Input
                  type="date"
                  placeholder="End date"
                  value={filters?.dateRange?.end || ''}
                  onChange={(e) => handleFilterChange('dateRange', {
                    ...filters?.dateRange,
                    end: e?.target?.value
                  })}
                />
              </div>
            </div>
          </div>

          {/* Quick Filter Tags */}
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-sm text-text-secondary">Quick filters:</span>
            <Button
              variant="ghost"
              size="xs"
              onClick={() => handleFilterChange('status', 'processing')}
              className={filters?.status === 'processing' ? 'bg-warning/10 text-warning' : ''}
            >
              Processing
            </Button>
            <Button
              variant="ghost"
              size="xs"
              onClick={() => handleFilterChange('status', 'completed')}
              className={filters?.status === 'completed' ? 'bg-success/10 text-success' : ''}
            >
              Completed
            </Button>
            <Button
              variant="ghost"
              size="xs"
              onClick={() => handleFilterChange('status', 'failed')}
              className={filters?.status === 'failed' ? 'bg-error/10 text-error' : ''}
            >
              Failed
            </Button>
            <Button
              variant="ghost"
              size="xs"
              onClick={() => handleFilterChange('dateRange', {
                start: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)?.toISOString()?.split('T')?.[0],
                end: new Date()?.toISOString()?.split('T')?.[0]
              })}
            >
              Last 7 days
            </Button>
            <Button
              variant="ghost"
              size="xs"
              onClick={() => handleFilterChange('dateRange', {
                start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)?.toISOString()?.split('T')?.[0],
                end: new Date()?.toISOString()?.split('T')?.[0]
              })}
            >
              Last 30 days
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectFilters;