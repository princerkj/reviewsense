import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const ProcessingConfigPanel = ({ onConfigChange, config = {}, isAnalysisReady = false, onStartAnalysis }) => {
  const [localConfig, setLocalConfig] = useState({
    removeDuplicates: true,
    minReviewLength: 10,
    dateRange: { start: '', end: '' },
    sentimentModel: 'bert-base',
    batchSize: 100,
    enableTopicModeling: true,
    enableFeatureExtraction: true,
    confidenceThreshold: 0.7,
    ...config
  });

  const sentimentModelOptions = [
    { value: 'bert-base', label: 'BERT Base (Recommended)', description: 'Balanced accuracy and speed' },
    { value: 'roberta-large', label: 'RoBERTa Large', description: 'Higher accuracy, slower processing' },
    { value: 'distilbert', label: 'DistilBERT', description: 'Faster processing, good accuracy' },
    { value: 'vader', label: 'VADER', description: 'Rule-based, very fast' }
  ];

  const batchSizeOptions = [
    { value: 50, label: '50 reviews per batch' },
    { value: 100, label: '100 reviews per batch (Recommended)' },
    { value: 200, label: '200 reviews per batch' },
    { value: 500, label: '500 reviews per batch' }
  ];

  const handleConfigUpdate = (key, value) => {
    const updatedConfig = { ...localConfig, [key]: value };
    setLocalConfig(updatedConfig);
    onConfigChange(updatedConfig);
  };

  const handleDateRangeChange = (field, value) => {
    const updatedDateRange = { ...localConfig?.dateRange, [field]: value };
    handleConfigUpdate('dateRange', updatedDateRange);
  };

  const getEstimatedProcessingTime = () => {
    const baseTime = localConfig?.batchSize === 50 ? 2 : localConfig?.batchSize === 100 ? 1.5 : localConfig?.batchSize === 200 ? 1.2 : 1;
    const modelMultiplier = localConfig?.sentimentModel === 'roberta-large' ? 2 : localConfig?.sentimentModel === 'distilbert' ? 0.7 : localConfig?.sentimentModel === 'vader' ? 0.3 : 1;
    return Math.round(baseTime * modelMultiplier * 100) / 100;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Icon name="Settings" size={20} className="text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-text-primary">Processing Configuration</h3>
          <p className="text-sm text-text-secondary">Configure analysis parameters</p>
        </div>
      </div>
      {/* Data Preprocessing */}
      <div className="space-y-4">
        <h4 className="font-medium text-text-primary flex items-center">
          <Icon name="Filter" size={16} className="mr-2" />
          Data Preprocessing
        </h4>
        
        <div className="space-y-3">
          <Checkbox
            label="Remove duplicate reviews"
            description="Automatically detect and remove duplicate entries"
            checked={localConfig?.removeDuplicates}
            onChange={(e) => handleConfigUpdate('removeDuplicates', e?.target?.checked)}
          />

          <Input
            type="number"
            label="Minimum review length (characters)"
            description="Reviews shorter than this will be filtered out"
            value={localConfig?.minReviewLength}
            onChange={(e) => handleConfigUpdate('minReviewLength', parseInt(e?.target?.value) || 0)}
            min="1"
            max="1000"
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              type="date"
              label="Start date (optional)"
              value={localConfig?.dateRange?.start}
              onChange={(e) => handleDateRangeChange('start', e?.target?.value)}
            />
            <Input
              type="date"
              label="End date (optional)"
              value={localConfig?.dateRange?.end}
              onChange={(e) => handleDateRangeChange('end', e?.target?.value)}
            />
          </div>
        </div>
      </div>
      {/* Sentiment Analysis */}
      <div className="space-y-4">
        <h4 className="font-medium text-text-primary flex items-center">
          <Icon name="Brain" size={16} className="mr-2" />
          Sentiment Analysis
        </h4>

        <Select
          label="Sentiment model"
          description="Choose the model for sentiment classification"
          options={sentimentModelOptions}
          value={localConfig?.sentimentModel}
          onChange={(value) => handleConfigUpdate('sentimentModel', value)}
        />

        <Input
          type="number"
          label="Confidence threshold"
          description="Minimum confidence score for classification (0.0 - 1.0)"
          value={localConfig?.confidenceThreshold}
          onChange={(e) => handleConfigUpdate('confidenceThreshold', parseFloat(e?.target?.value) || 0)}
          min="0"
          max="1"
          step="0.1"
        />
      </div>
      {/* Advanced Features */}
      <div className="space-y-4">
        <h4 className="font-medium text-text-primary flex items-center">
          <Icon name="Zap" size={16} className="mr-2" />
          Advanced Features
        </h4>

        <div className="space-y-3">
          <Checkbox
            label="Enable topic modeling"
            description="Extract key topics and themes from reviews"
            checked={localConfig?.enableTopicModeling}
            onChange={(e) => handleConfigUpdate('enableTopicModeling', e?.target?.checked)}
          />

          <Checkbox
            label="Enable feature extraction"
            description="Identify product features mentioned in reviews"
            checked={localConfig?.enableFeatureExtraction}
            onChange={(e) => handleConfigUpdate('enableFeatureExtraction', e?.target?.checked)}
          />
        </div>
      </div>
      {/* Batch Processing */}
      <div className="space-y-4">
        <h4 className="font-medium text-text-primary flex items-center">
          <Icon name="Layers" size={16} className="mr-2" />
          Batch Processing
        </h4>

        <Select
          label="Batch size"
          description="Number of reviews to process simultaneously"
          options={batchSizeOptions}
          value={localConfig?.batchSize}
          onChange={(value) => handleConfigUpdate('batchSize', value)}
        />
      </div>
      {/* Processing Estimate */}
      <div className="bg-muted/50 rounded-lg p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-text-primary">Estimated Processing Time</span>
          <span className="text-sm text-text-secondary">~{getEstimatedProcessingTime()} min per 1000 reviews</span>
        </div>
        <div className="text-xs text-text-secondary">
          Based on selected model and batch size
        </div>
      </div>
      {/* Start Analysis Button */}
      <div className="pt-4 border-t border-border">
        <Button
          variant="default"
          fullWidth
          disabled={!isAnalysisReady}
          onClick={onStartAnalysis}
          iconName="Play"
          iconPosition="left"
        >
          {isAnalysisReady ? 'Start Analysis' : 'Configure Column Mapping First'}
        </Button>
        
        {!isAnalysisReady && (
          <p className="text-xs text-text-secondary mt-2 text-center">
            Please map the review text and rating columns to enable analysis
          </p>
        )}
      </div>
    </div>
  );
};

export default ProcessingConfigPanel;