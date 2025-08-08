import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const FilePreviewTable = ({ file, data, onColumnMapping, columnMapping = {} }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  if (!data || data?.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-8 text-center">
        <Icon name="FileText" size={48} className="mx-auto mb-4 text-muted-foreground" />
        <h3 className="text-lg font-semibold text-text-primary mb-2">No Data Preview</h3>
        <p className="text-text-secondary">Upload a file to see data preview</p>
      </div>
    );
  }

  const headers = Object.keys(data?.[0] || {});
  const totalPages = Math.ceil(data?.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const currentData = data?.slice(startIndex, endIndex);

  const columnOptions = [
    { value: '', label: 'Select column type...' },
    { value: 'review_text', label: 'Review Text' },
    { value: 'rating', label: 'Rating/Score' },
    { value: 'product_name', label: 'Product Name' },
    { value: 'reviewer_name', label: 'Reviewer Name' },
    { value: 'review_date', label: 'Review Date' },
    { value: 'product_category', label: 'Product Category' },
    { value: 'verified_purchase', label: 'Verified Purchase' },
    { value: 'helpful_votes', label: 'Helpful Votes' },
    { value: 'ignore', label: 'Ignore Column' }
  ];

  const handleColumnMappingChange = (header, value) => {
    const newMapping = { ...columnMapping, [header]: value };
    onColumnMapping(newMapping);
  };

  const getColumnTypeColor = (type) => {
    const colors = {
      review_text: 'bg-blue-100 text-blue-800',
      rating: 'bg-green-100 text-green-800',
      product_name: 'bg-purple-100 text-purple-800',
      reviewer_name: 'bg-orange-100 text-orange-800',
      review_date: 'bg-pink-100 text-pink-800',
      product_category: 'bg-indigo-100 text-indigo-800',
      verified_purchase: 'bg-yellow-100 text-yellow-800',
      helpful_votes: 'bg-gray-100 text-gray-800',
      ignore: 'bg-red-100 text-red-800'
    };
    return colors?.[type] || 'bg-gray-100 text-gray-800';
  };

  const isRequiredFieldMapped = () => {
    const mappedValues = Object.values(columnMapping);
    return mappedValues?.includes('review_text') && mappedValues?.includes('rating');
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border bg-muted/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Icon name="FileText" size={20} />
            <div>
              <h3 className="font-semibold text-text-primary">{file?.name}</h3>
              <p className="text-sm text-text-secondary">
                {data?.length} rows • {headers?.length} columns
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {!isRequiredFieldMapped() && (
              <div className="flex items-center space-x-2 text-warning">
                <Icon name="AlertTriangle" size={16} />
                <span className="text-sm">Map required fields</span>
              </div>
            )}
            {isRequiredFieldMapped() && (
              <div className="flex items-center space-x-2 text-success">
                <Icon name="CheckCircle" size={16} />
                <span className="text-sm">Ready for analysis</span>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Column Mapping */}
      <div className="p-4 border-b border-border bg-background">
        <h4 className="font-medium text-text-primary mb-3">Column Mapping</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {headers?.map((header) => (
            <div key={header} className="space-y-2">
              <label className="text-sm font-medium text-text-primary">
                {header}
                {columnMapping?.[header] && (
                  <span className={`ml-2 px-2 py-1 rounded text-xs ${getColumnTypeColor(columnMapping?.[header])}`}>
                    {columnOptions?.find(opt => opt?.value === columnMapping?.[header])?.label}
                  </span>
                )}
              </label>
              <Select
                options={columnOptions}
                value={columnMapping?.[header] || ''}
                onChange={(value) => handleColumnMappingChange(header, value)}
                placeholder="Select type..."
              />
            </div>
          ))}
        </div>
      </div>
      {/* Data Preview */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              {headers?.map((header) => (
                <th key={header} className="px-4 py-3 text-left text-sm font-medium text-text-primary border-r border-border last:border-r-0">
                  <div className="flex items-center space-x-2">
                    <span>{header}</span>
                    {columnMapping?.[header] && (
                      <span className={`px-2 py-1 rounded text-xs ${getColumnTypeColor(columnMapping?.[header])}`}>
                        {columnOptions?.find(opt => opt?.value === columnMapping?.[header])?.label}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {currentData?.map((row, index) => (
              <tr key={index} className="border-b border-border hover:bg-muted/30">
                {headers?.map((header) => (
                  <td key={header} className="px-4 py-3 text-sm text-text-secondary border-r border-border last:border-r-0">
                    <div className="max-w-xs truncate" title={row?.[header]}>
                      {row?.[header]}
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="p-4 border-t border-border bg-muted/30">
          <div className="flex items-center justify-between">
            <p className="text-sm text-text-secondary">
              Showing {startIndex + 1} to {Math.min(endIndex, data?.length)} of {data?.length} rows
            </p>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                iconName="ChevronLeft"
              >
                Previous
              </Button>
              <span className="text-sm text-text-primary">
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                iconName="ChevronRight"
                iconPosition="right"
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilePreviewTable;