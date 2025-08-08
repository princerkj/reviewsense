import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const CreateProjectModal = ({ isOpen, onClose, onCreateProject }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    datasetType: '',
    source: '',
    assignedUser: '',
    priority: 'medium'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const datasetTypeOptions = [
    { value: '', label: 'Select dataset type' },
    { value: 'amazon-reviews', label: 'Amazon Reviews' },
    { value: 'yelp-reviews', label: 'Yelp Reviews' },
    { value: 'product-reviews', label: 'Product Reviews' },
    { value: 'social-media', label: 'Social Media' },
    { value: 'survey-data', label: 'Survey Data' },
    { value: 'custom', label: 'Custom Dataset' }
  ];

  const userOptions = [
    { value: '', label: 'Assign to user' },
    { value: 'john-doe', label: 'John Doe' },
    { value: 'jane-smith', label: 'Jane Smith' },
    { value: 'mike-johnson', label: 'Mike Johnson' },
    { value: 'sarah-wilson', label: 'Sarah Wilson' }
  ];

  const priorityOptions = [
    { value: 'low', label: 'Low Priority' },
    { value: 'medium', label: 'Medium Priority' },
    { value: 'high', label: 'High Priority' },
    { value: 'urgent', label: 'Urgent' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newProject = {
        id: Date.now()?.toString(),
        name: formData?.name,
        description: formData?.description,
        source: formData?.datasetType,
        status: 'pending',
        progress: 0,
        createdAt: new Date()?.toISOString(),
        lastModified: new Date()?.toISOString(),
        assignedUser: formData?.assignedUser,
        priority: formData?.priority
      };

      onCreateProject(newProject);
      handleClose();
    } catch (error) {
      console.error('Error creating project:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setFormData({
      name: '',
      description: '',
      datasetType: '',
      source: '',
      assignedUser: '',
      priority: 'medium'
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-1000 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
      />
      {/* Modal */}
      <div className="relative bg-card border border-border rounded-lg shadow-modal w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Plus" size={16} color="white" />
            </div>
            <h2 className="text-lg font-semibold text-text-primary">Create New Project</h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClose}
            iconName="X"
            className="h-8 w-8 p-0"
          />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <Input
            label="Project Name"
            type="text"
            placeholder="Enter project name"
            value={formData?.name}
            onChange={(e) => handleInputChange('name', e?.target?.value)}
            required
          />

          <Input
            label="Description"
            type="text"
            placeholder="Brief description of the project"
            value={formData?.description}
            onChange={(e) => handleInputChange('description', e?.target?.value)}
            description="Optional: Describe the purpose of this analysis"
          />

          <Select
            label="Dataset Type"
            placeholder="Select dataset type"
            options={datasetTypeOptions}
            value={formData?.datasetType}
            onChange={(value) => handleInputChange('datasetType', value)}
            required
          />

          <Select
            label="Assign to User"
            placeholder="Select user"
            options={userOptions}
            value={formData?.assignedUser}
            onChange={(value) => handleInputChange('assignedUser', value)}
            description="Optional: Assign this project to a team member"
          />

          <Select
            label="Priority"
            options={priorityOptions}
            value={formData?.priority}
            onChange={(value) => handleInputChange('priority', value)}
          />

          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-border">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="default"
              loading={isSubmitting}
              iconName="Plus"
              iconPosition="left"
            >
              Create Project
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProjectModal;