import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './Input';

import { Checkbox } from './Checkbox';

const FilterSidebar = ({ 
  isOpen = true, 
  onToggle, 
  filters = {}, 
  onFilterChange,
  onClearFilters,
  onApplyFilters 
}) => {
  const [localFilters, setLocalFilters] = useState({
    sentiment: filters?.sentiment || [],
    dateRange: filters?.dateRange || { start: '', end: '' },
    topics: filters?.topics || [],
    keywords: filters?.keywords || '',
    confidence: filters?.confidence || { min: 0, max: 100 },
    source: filters?.source || [],
    ...filters
  });

  const [expandedSections, setExpandedSections] = useState({
    sentiment: true,
    dateRange: true,
    topics: true,
    keywords: true,
    confidence: false,
    source: false
  });

  const sentimentOptions = [
    { value: 'positive', label: 'Positive', count: 1247 },
    { value: 'negative', label: 'Negative', count: 892 },
    { value: 'neutral', label: 'Neutral', count: 2156 },
    { value: 'mixed', label: 'Mixed', count: 334 }
  ];

  const topicOptions = [
    { value: 'product-quality', label: 'Product Quality', count: 856 },
    { value: 'customer-service', label: 'Customer Service', count: 743 },
    { value: 'pricing', label: 'Pricing', count: 621 },
    { value: 'delivery', label: 'Delivery', count: 489 },
    { value: 'user-experience', label: 'User Experience', count: 412 }
  ];

  const sourceOptions = [
    { value: 'reviews', label: 'Customer Reviews' },
    { value: 'social', label: 'Social Media' },
    { value: 'surveys', label: 'Surveys' },
    { value: 'support', label: 'Support Tickets' }
  ];

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev?.[section]
    }));
  };

  const handleFilterChange = (filterType, value) => {
    const updatedFilters = {
      ...localFilters,
      [filterType]: value
    };
    setLocalFilters(updatedFilters);
    
    if (onFilterChange) {
      onFilterChange(updatedFilters);
    }
  };

  const handleArrayFilterChange = (filterType, value, checked) => {
    const currentArray = localFilters?.[filterType] || [];
    const updatedArray = checked 
      ? [...currentArray, value]
      : currentArray?.filter(item => item !== value);
    
    handleFilterChange(filterType, updatedArray);
  };

  const handleClearAll = () => {
    const clearedFilters = {
      sentiment: [],
      dateRange: { start: '', end: '' },
      topics: [],
      keywords: '',
      confidence: { min: 0, max: 100 },
      source: []
    };
    setLocalFilters(clearedFilters);
    
    if (onClearFilters) {
      onClearFilters();
    }
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (localFilters?.sentiment?.length > 0) count++;
    if (localFilters?.dateRange?.start || localFilters?.dateRange?.end) count++;
    if (localFilters?.topics?.length > 0) count++;
    if (localFilters?.keywords?.trim()) count++;
    if (localFilters?.confidence?.min > 0 || localFilters?.confidence?.max < 100) count++;
    if (localFilters?.source?.length > 0) count++;
    return count;
  };

  if (!isOpen) {
    return (
      <div className="fixed right-4 top-20 z-100">
        <Button
          variant="outline"
          size="sm"
          onClick={onToggle}
          className="shadow-elevation"
        >
          <Icon name="Filter" size={16} />
          <span className="ml-2">Filters</span>
          {getActiveFilterCount() > 0 && (
            <span className="ml-2 px-2 py-1 bg-primary text-primary-foreground text-xs rounded-full">
              {getActiveFilterCount()}
            </span>
          )}
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed right-0 top-16 h-[calc(100vh-4rem)] w-80 bg-surface border-l border-border shadow-elevation z-100 overflow-y-auto lg:relative lg:top-0 lg:h-auto lg:shadow-none">
      {/* Header */}
      <div className="sticky top-0 bg-surface border-b border-border p-4 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon name="Filter" size={20} />
            <h3 className="font-semibold text-text-primary">Filters</h3>
            {getActiveFilterCount() > 0 && (
              <span className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded-full">
                {getActiveFilterCount()}
              </span>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearAll}
              className="text-xs"
            >
              Clear All
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggle}
              className="lg:hidden"
            >
              <Icon name="X" size={16} />
            </Button>
          </div>
        </div>
      </div>
      <div className="p-4 space-y-6">
        {/* Sentiment Filter */}
        <div className="space-y-3">
          <button
            onClick={() => toggleSection('sentiment')}
            className="flex items-center justify-between w-full text-left"
          >
            <h4 className="font-medium text-text-primary">Sentiment</h4>
            <Icon 
              name={expandedSections?.sentiment ? "ChevronUp" : "ChevronDown"} 
              size={16} 
            />
          </button>
          
          {expandedSections?.sentiment && (
            <div className="space-y-2 progressive-disclosure">
              {sentimentOptions?.map((option) => (
                <div key={option?.value} className="flex items-center justify-between">
                  <Checkbox
                    label={option?.label}
                    checked={localFilters?.sentiment?.includes(option?.value)}
                    onChange={(e) => handleArrayFilterChange('sentiment', option?.value, e?.target?.checked)}
                  />
                  <span className="text-xs text-text-secondary">{option?.count}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Date Range Filter */}
        <div className="space-y-3">
          <button
            onClick={() => toggleSection('dateRange')}
            className="flex items-center justify-between w-full text-left"
          >
            <h4 className="font-medium text-text-primary">Date Range</h4>
            <Icon 
              name={expandedSections?.dateRange ? "ChevronUp" : "ChevronDown"} 
              size={16} 
            />
          </button>
          
          {expandedSections?.dateRange && (
            <div className="space-y-3 progressive-disclosure">
              <Input
                type="date"
                label="Start Date"
                value={localFilters?.dateRange?.start || ''}
                onChange={(e) => handleFilterChange('dateRange', {
                  ...localFilters?.dateRange,
                  start: e?.target?.value
                })}
              />
              <Input
                type="date"
                label="End Date"
                value={localFilters?.dateRange?.end || ''}
                onChange={(e) => handleFilterChange('dateRange', {
                  ...localFilters?.dateRange,
                  end: e?.target?.value
                })}
              />
            </div>
          )}
        </div>

        {/* Topics Filter */}
        <div className="space-y-3">
          <button
            onClick={() => toggleSection('topics')}
            className="flex items-center justify-between w-full text-left"
          >
            <h4 className="font-medium text-text-primary">Topics</h4>
            <Icon 
              name={expandedSections?.topics ? "ChevronUp" : "ChevronDown"} 
              size={16} 
            />
          </button>
          
          {expandedSections?.topics && (
            <div className="space-y-2 progressive-disclosure">
              {topicOptions?.map((option) => (
                <div key={option?.value} className="flex items-center justify-between">
                  <Checkbox
                    label={option?.label}
                    checked={localFilters?.topics?.includes(option?.value)}
                    onChange={(e) => handleArrayFilterChange('topics', option?.value, e?.target?.checked)}
                  />
                  <span className="text-xs text-text-secondary">{option?.count}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Keywords Filter */}
        <div className="space-y-3">
          <button
            onClick={() => toggleSection('keywords')}
            className="flex items-center justify-between w-full text-left"
          >
            <h4 className="font-medium text-text-primary">Keywords</h4>
            <Icon 
              name={expandedSections?.keywords ? "ChevronUp" : "ChevronDown"} 
              size={16} 
            />
          </button>
          
          {expandedSections?.keywords && (
            <div className="progressive-disclosure">
              <Input
                type="text"
                placeholder="Enter keywords..."
                value={localFilters?.keywords || ''}
                onChange={(e) => handleFilterChange('keywords', e?.target?.value)}
                description="Separate multiple keywords with commas"
              />
            </div>
          )}
        </div>

        {/* Confidence Score Filter */}
        <div className="space-y-3">
          <button
            onClick={() => toggleSection('confidence')}
            className="flex items-center justify-between w-full text-left"
          >
            <h4 className="font-medium text-text-primary">Confidence Score</h4>
            <Icon 
              name={expandedSections?.confidence ? "ChevronUp" : "ChevronDown"} 
              size={16} 
            />
          </button>
          
          {expandedSections?.confidence && (
            <div className="space-y-3 progressive-disclosure">
              <div className="flex space-x-2">
                <Input
                  type="number"
                  label="Min"
                  min="0"
                  max="100"
                  value={localFilters?.confidence?.min || 0}
                  onChange={(e) => handleFilterChange('confidence', {
                    ...localFilters?.confidence,
                    min: parseInt(e?.target?.value) || 0
                  })}
                />
                <Input
                  type="number"
                  label="Max"
                  min="0"
                  max="100"
                  value={localFilters?.confidence?.max || 100}
                  onChange={(e) => handleFilterChange('confidence', {
                    ...localFilters?.confidence,
                    max: parseInt(e?.target?.value) || 100
                  })}
                />
              </div>
            </div>
          )}
        </div>

        {/* Source Filter */}
        <div className="space-y-3">
          <button
            onClick={() => toggleSection('source')}
            className="flex items-center justify-between w-full text-left"
          >
            <h4 className="font-medium text-text-primary">Source</h4>
            <Icon 
              name={expandedSections?.source ? "ChevronUp" : "ChevronDown"} 
              size={16} 
            />
          </button>
          
          {expandedSections?.source && (
            <div className="space-y-2 progressive-disclosure">
              {sourceOptions?.map((option) => (
                <Checkbox
                  key={option?.value}
                  label={option?.label}
                  checked={localFilters?.source?.includes(option?.value)}
                  onChange={(e) => handleArrayFilterChange('source', option?.value, e?.target?.checked)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
      {/* Apply Button */}
      <div className="sticky bottom-0 bg-surface border-t border-border p-4">
        <Button
          variant="default"
          fullWidth
          onClick={() => onApplyFilters && onApplyFilters(localFilters)}
        >
          Apply Filters
        </Button>
      </div>
    </div>
  );
};

export default FilterSidebar;