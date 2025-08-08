import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickUploadWidget = () => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleDragOver = (e) => {
    e?.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e?.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e?.dataTransfer?.files);
    handleFiles(files);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e?.target?.files);
    handleFiles(files);
  };

  const handleFiles = (files) => {
    const validFiles = files?.filter(file => 
      file?.type === 'text/csv' || 
      file?.type === 'application/json'|| file?.name?.endsWith('.csv') ||
      file?.name?.endsWith('.json')
    );

    if (validFiles?.length > 0) {
      setIsUploading(true);
      // Simulate upload process
      setTimeout(() => {
        setIsUploading(false);
        navigate('/file-upload', { state: { files: validFiles } });
      }, 1500);
    }
  };

  const openFileDialog = () => {
    fileInputRef?.current?.click();
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Upload</h3>
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors duration-200 ${
          isDragOver 
            ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 hover:bg-muted/50'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {isUploading ? (
          <div className="space-y-4">
            <div className="animate-spin mx-auto">
              <Icon name="Loader2" size={32} className="text-primary" />
            </div>
            <p className="text-text-secondary">Processing files...</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="Upload" size={24} className="text-primary" />
            </div>
            <div>
              <p className="font-medium text-text-primary mb-1">
                Drop your files here
              </p>
              <p className="text-sm text-text-secondary">
                Support CSV and JSON files up to 10MB
              </p>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={openFileDialog}
              className="mt-4"
            >
              Browse Files
            </Button>
          </div>
        )}
      </div>
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".csv,.json"
        onChange={handleFileSelect}
        className="hidden"
      />
      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-secondary">Recent uploads</span>
          <Button variant="ghost" size="sm" onClick={() => navigate('/file-upload')}>
            View All
          </Button>
        </div>
        <div className="space-y-2">
          {[
            { name: "product_reviews_2024.csv", size: "2.4 MB", status: "completed" },
            { name: "customer_feedback.json", size: "1.8 MB", status: "processing" }
          ]?.map((file, index) => (
            <div key={index} className="flex items-center justify-between p-2 bg-muted rounded-md">
              <div className="flex items-center space-x-2">
                <Icon name="FileText" size={16} className="text-text-secondary" />
                <div>
                  <p className="text-sm font-medium text-text-primary">{file?.name}</p>
                  <p className="text-xs text-text-secondary">{file?.size}</p>
                </div>
              </div>
              <div className={`px-2 py-1 rounded-full text-xs ${
                file?.status === 'completed' 
                  ? 'bg-success/10 text-success' :'bg-warning/10 text-warning'
              }`}>
                {file?.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickUploadWidget;