import React, { useState, useCallback } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import FileDropZone from './components/FileDropZone';
import FilePreviewTable from './components/FilePreviewTable';
import ProcessingConfigPanel from './components/ProcessingConfigPanel';
import UploadProgressTracker from './components/UploadProgressTracker';
import RecentFilesPanel from './components/RecentFilesPanel';
import ValidationAlerts from './components/ValidationAlerts';

const FileUpload = () => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [currentFile, setCurrentFile] = useState(null);
  const [fileData, setFileData] = useState(null);
  const [columnMapping, setColumnMapping] = useState({});
  const [processingConfig, setProcessingConfig] = useState({});
  const [validationResults, setValidationResults] = useState([]);
  const [showRecentFiles, setShowRecentFiles] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Mock CSV data for preview
  const mockCsvData = [
    {
      review_id: "R001",
      product_name: "Wireless Bluetooth Headphones",
      reviewer_name: "John Smith",
      rating: "5",
      review_text: "Amazing sound quality and comfortable fit. Battery life is excellent and the noise cancellation works perfectly.",
      review_date: "2024-08-01",
      verified_purchase: "Yes",
      helpful_votes: "12"
    },
    {
      review_id: "R002",
      product_name: "Wireless Bluetooth Headphones",
      reviewer_name: "Sarah Johnson",
      rating: "4",
      review_text: "Good headphones overall. Sound is clear but could use better bass. Comfortable for long listening sessions.",
      review_date: "2024-08-02",
      verified_purchase: "Yes",
      helpful_votes: "8"
    },
    {
      review_id: "R003",
      product_name: "Smart Fitness Tracker",
      reviewer_name: "Mike Chen",
      rating: "2",
      review_text: "Battery drains too quickly and the app is buggy. Heart rate monitor seems inaccurate compared to other devices.",
      review_date: "2024-08-03",
      verified_purchase: "No",
      helpful_votes: "15"
    },
    {
      review_id: "R004",
      product_name: "Smart Fitness Tracker",
      reviewer_name: "Emily Davis",
      rating: "5",
      review_text: "Love this tracker! Accurate step counting, great sleep tracking, and the battery lasts for days. Highly recommended.",
      review_date: "2024-08-04",
      verified_purchase: "Yes",
      helpful_votes: "23"
    },
    {
      review_id: "R005",
      product_name: "Laptop Stand",
      reviewer_name: "David Wilson",
      rating: "3",
      review_text: "Decent build quality but not as sturdy as expected. Works fine for light laptops but wobbles with heavier ones.",
      review_date: "2024-08-05",
      verified_purchase: "Yes",
      helpful_votes: "6"
    }
  ];

  const handleFilesSelected = useCallback((files) => {
    const newFiles = files?.map(file => ({
      file,
      name: file?.name,
      size: file?.size,
      status: 'uploading',
      progress: 0,
      estimatedTime: Math.random() * 120 + 30 // Random time between 30-150 seconds
    }));

    setSelectedFiles(prev => [...prev, ...newFiles]);
    setUploadedFiles(prev => [...prev, ...newFiles]);

    // Simulate file upload and processing
    newFiles?.forEach((fileItem, index) => {
      simulateFileUpload(fileItem, files?.length - 1 - index);
    });

    // Set first file as current for preview
    if (files?.length > 0) {
      setCurrentFile(files?.[0]);
      setFileData(mockCsvData);
      
      // Generate validation results
      generateValidationResults();
    }
  }, []);

  const simulateFileUpload = (fileItem, delay) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15 + 5;
      
      setUploadedFiles(prev => prev?.map(f => 
        f?.name === fileItem?.name 
          ? { ...f, progress: Math.min(progress, 100) }
          : f
      ));

      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setUploadedFiles(prev => prev?.map(f => 
            f?.name === fileItem?.name 
              ? { 
                  ...f, 
                  status: 'completed', 
                  progress: 100,
                  rowsProcessed: Math.floor(Math.random() * 10000) + 1000
                }
              : f
          ));
        }, delay * 1000);
      }
    }, 500);
  };

  const generateValidationResults = () => {
    const results = [
      {
        type: 'success',
        title: 'File Format Valid',
        message: 'CSV file structure is correct and readable.',
        details: null
      },
      {
        type: 'warning',
        title: 'Missing Values Detected',
        message: 'Some rows contain empty values in non-critical columns.',
        details: [
          '3 rows missing reviewer_name',
          '1 row missing helpful_votes',
          '2 rows missing verified_purchase status'
        ],
        suggestion: 'Consider filtering out incomplete rows or filling missing values.',
        fixable: true
      },
      {
        type: 'info',
        title: 'Column Mapping Required',
        message: 'Please map columns to enable sentiment analysis.',
        details: 'Map at least review_text and rating columns to proceed.',
        fixable: false
      }
    ];

    setValidationResults(results);
  };

  const handleColumnMapping = useCallback((mapping) => {
    setColumnMapping(mapping);
    
    // Update validation results based on mapping
    const mappedValues = Object.values(mapping);
    const hasRequiredFields = mappedValues?.includes('review_text') && mappedValues?.includes('rating');
    
    if (hasRequiredFields) {
      setValidationResults(prev => prev?.filter(result => result?.title !== 'Column Mapping Required'));
    }
  }, []);

  const handleConfigChange = useCallback((config) => {
    setProcessingConfig(config);
  }, []);

  const handleStartAnalysis = () => {
    setIsAnalyzing(true);
    
    // Simulate analysis process
    setTimeout(() => {
      setIsAnalyzing(false);
      // Redirect to analysis results or show success message
      console.log('Analysis completed');
    }, 3000);
  };

  const handleRemoveFile = (index) => {
    setUploadedFiles(prev => prev?.filter((_, i) => i !== index));
    if (uploadedFiles?.length === 1) {
      setCurrentFile(null);
      setFileData(null);
      setColumnMapping({});
      setValidationResults([]);
    }
  };

  const handleCancelAll = () => {
    setUploadedFiles([]);
    setCurrentFile(null);
    setFileData(null);
    setColumnMapping({});
    setValidationResults([]);
  };

  const handleDismissValidation = (type) => {
    setValidationResults(prev => prev?.filter(result => result?.type !== type));
  };

  const handleFixIssue = (alert) => {
    console.log('Fixing issue:', alert);
    // Implement fix logic based on alert type
  };

  const handleRecentFileSelect = (file) => {
    console.log('Selected recent file:', file);
    setShowRecentFiles(false);
  };

  const isAnalysisReady = () => {
    const mappedValues = Object.values(columnMapping);
    return mappedValues?.includes('review_text') && mappedValues?.includes('rating') && !isAnalyzing;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <Breadcrumb />
          
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Icon name="Upload" size={24} className="text-primary" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-text-primary">File Upload</h1>
                  <p className="text-text-secondary mt-1">
                    Import review datasets and configure sentiment analysis parameters
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => setShowRecentFiles(!showRecentFiles)}
                  iconName="Clock"
                  iconPosition="left"
                >
                  Recent Files
                </Button>
                <Button
                  variant="outline"
                  iconName="HelpCircle"
                  iconPosition="left"
                >
                  Help
                </Button>
              </div>
            </div>
          </div>

          {/* Validation Alerts */}
          {validationResults?.length > 0 && (
            <div className="mb-6">
              <ValidationAlerts
                validationResults={validationResults}
                onDismiss={handleDismissValidation}
                onFixIssue={handleFixIssue}
              />
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-8 space-y-6">
              {/* File Drop Zone */}
              {!currentFile && (
                <FileDropZone
                  onFilesSelected={handleFilesSelected}
                  acceptedFiles={['csv', 'json']}
                  maxSize={50}
                />
              )}

              {/* Upload Progress */}
              {uploadedFiles?.length > 0 && (
                <UploadProgressTracker
                  files={uploadedFiles}
                  onRemoveFile={handleRemoveFile}
                  onCancelAll={handleCancelAll}
                />
              )}

              {/* File Preview */}
              {currentFile && fileData && (
                <FilePreviewTable
                  file={currentFile}
                  data={fileData}
                  onColumnMapping={handleColumnMapping}
                  columnMapping={columnMapping}
                />
              )}

              {/* Recent Files Panel (Mobile) */}
              {showRecentFiles && (
                <div className="lg:hidden">
                  <RecentFilesPanel onFileSelect={handleRecentFileSelect} />
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              {/* Processing Configuration */}
              <ProcessingConfigPanel
                onConfigChange={handleConfigChange}
                config={processingConfig}
                isAnalysisReady={isAnalysisReady()}
                onStartAnalysis={handleStartAnalysis}
              />

              {/* Recent Files Panel (Desktop) */}
              {showRecentFiles && (
                <div className="hidden lg:block">
                  <RecentFilesPanel onFileSelect={handleRecentFileSelect} />
                </div>
              )}

              {/* Quick Stats */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-semibold text-text-primary mb-4 flex items-center">
                  <Icon name="BarChart3" size={16} className="mr-2" />
                  Quick Stats
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Files Uploaded Today</span>
                    <span className="font-medium text-text-primary">12</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Total Reviews Processed</span>
                    <span className="font-medium text-text-primary">45,892</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Average Processing Time</span>
                    <span className="font-medium text-text-primary">2.3 min</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Success Rate</span>
                    <span className="font-medium text-success">98.7%</span>
                  </div>
                </div>
              </div>

              {/* Tips */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-800 mb-2 flex items-center">
                  <Icon name="Lightbulb" size={16} className="mr-2" />
                  Tips for Better Results
                </h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Ensure review text is in a single column</li>
                  <li>• Include rating/score data for accuracy</li>
                  <li>• Remove HTML tags from review text</li>
                  <li>• Use UTF-8 encoding for special characters</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FileUpload;