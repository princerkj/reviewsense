import React, { useState, useMemo } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const ProjectTable = ({ 
  projects, 
  selectedProjects, 
  onSelectProject, 
  onSelectAll, 
  onSort, 
  sortConfig,
  onViewProject,
  onEditProject,
  onDuplicateProject,
  onDeleteProject
}) => {
  const [hoveredRow, setHoveredRow] = useState(null);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'processing':
        return { icon: 'Loader2', color: 'text-warning', bgColor: 'bg-warning/10' };
      case 'completed':
        return { icon: 'CheckCircle', color: 'text-success', bgColor: 'bg-success/10' };
      case 'failed':
        return { icon: 'XCircle', color: 'text-error', bgColor: 'bg-error/10' };
      case 'pending':
        return { icon: 'Clock', color: 'text-secondary', bgColor: 'bg-secondary/10' };
      default:
        return { icon: 'Circle', color: 'text-muted-foreground', bgColor: 'bg-muted' };
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    return new Date(dateString)?.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleSort = (column) => {
    const direction = sortConfig?.key === column && sortConfig?.direction === 'asc' ? 'desc' : 'asc';
    onSort({ key: column, direction });
  };

  const getSortIcon = (column) => {
    if (sortConfig?.key !== column) return 'ArrowUpDown';
    return sortConfig?.direction === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  const allSelected = projects?.length > 0 && selectedProjects?.length === projects?.length;
  const someSelected = selectedProjects?.length > 0 && selectedProjects?.length < projects?.length;

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="w-12 px-4 py-3">
                <Checkbox
                  checked={allSelected}
                  indeterminate={someSelected}
                  onChange={(e) => onSelectAll(e?.target?.checked)}
                />
              </th>
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center space-x-2 text-sm font-medium text-text-primary hover:text-primary transition-colors"
                >
                  <span>Project Name</span>
                  <Icon name={getSortIcon('name')} size={14} />
                </button>
              </th>
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => handleSort('source')}
                  className="flex items-center space-x-2 text-sm font-medium text-text-primary hover:text-primary transition-colors"
                >
                  <span>Dataset Source</span>
                  <Icon name={getSortIcon('source')} size={14} />
                </button>
              </th>
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => handleSort('createdAt')}
                  className="flex items-center space-x-2 text-sm font-medium text-text-primary hover:text-primary transition-colors"
                >
                  <span>Created</span>
                  <Icon name={getSortIcon('createdAt')} size={14} />
                </button>
              </th>
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => handleSort('status')}
                  className="flex items-center space-x-2 text-sm font-medium text-text-primary hover:text-primary transition-colors"
                >
                  <span>Status</span>
                  <Icon name={getSortIcon('status')} size={14} />
                </button>
              </th>
              <th className="text-left px-4 py-3">Progress</th>
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => handleSort('lastModified')}
                  className="flex items-center space-x-2 text-sm font-medium text-text-primary hover:text-primary transition-colors"
                >
                  <span>Last Modified</span>
                  <Icon name={getSortIcon('lastModified')} size={14} />
                </button>
              </th>
              <th className="text-right px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects?.map((project) => {
              const statusConfig = getStatusIcon(project?.status);
              const isSelected = selectedProjects?.includes(project?.id);
              const isHovered = hoveredRow === project?.id;

              return (
                <tr
                  key={project?.id}
                  className={`border-b border-border hover:bg-muted/30 transition-colors ${
                    isSelected ? 'bg-primary/5' : ''
                  }`}
                  onMouseEnter={() => setHoveredRow(project?.id)}
                  onMouseLeave={() => setHoveredRow(null)}
                >
                  <td className="px-4 py-4">
                    <Checkbox
                      checked={isSelected}
                      onChange={(e) => onSelectProject(project?.id, e?.target?.checked)}
                    />
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-col">
                      <span className="font-medium text-text-primary">{project?.name}</span>
                      <span className="text-sm text-text-secondary">{project?.description}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-2">
                      <Icon name="Database" size={16} className="text-text-secondary" />
                      <span className="text-sm text-text-primary">{project?.source}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm text-text-primary">{formatDate(project?.createdAt)}</span>
                      <span className="text-xs text-text-secondary">{formatTime(project?.createdAt)}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium ${statusConfig?.bgColor} ${statusConfig?.color}`}>
                      <Icon 
                        name={statusConfig?.icon} 
                        size={12} 
                        className={project?.status === 'processing' ? 'animate-spin' : ''} 
                      />
                      <span className="capitalize">{project?.status}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${
                            project?.status === 'completed' ? 'bg-success' :
                            project?.status === 'processing' ? 'bg-warning' :
                            project?.status === 'failed' ? 'bg-error' : 'bg-secondary'
                          }`}
                          style={{ width: `${project?.progress}%` }}
                        />
                      </div>
                      <span className="text-xs text-text-secondary">{project?.progress}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm text-text-primary">{formatDate(project?.lastModified)}</span>
                      <span className="text-xs text-text-secondary">{formatTime(project?.lastModified)}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className={`flex items-center space-x-1 transition-opacity ${
                      isHovered ? 'opacity-100' : 'opacity-0'
                    }`}>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onViewProject(project)}
                        iconName="Eye"
                        className="h-8 w-8 p-0"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEditProject(project)}
                        iconName="Edit"
                        className="h-8 w-8 p-0"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDuplicateProject(project)}
                        iconName="Copy"
                        className="h-8 w-8 p-0"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDeleteProject(project)}
                        iconName="Trash2"
                        className="h-8 w-8 p-0 text-error hover:text-error"
                      />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {/* Mobile/Tablet Cards */}
      <div className="lg:hidden space-y-4 p-4">
        {projects?.map((project) => {
          const statusConfig = getStatusIcon(project?.status);
          const isSelected = selectedProjects?.includes(project?.id);

          return (
            <div
              key={project?.id}
              className={`bg-card border border-border rounded-lg p-4 ${
                isSelected ? 'ring-2 ring-primary/20 border-primary/30' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    checked={isSelected}
                    onChange={(e) => onSelectProject(project?.id, e?.target?.checked)}
                  />
                  <div>
                    <h3 className="font-medium text-text-primary">{project?.name}</h3>
                    <p className="text-sm text-text-secondary">{project?.description}</p>
                  </div>
                </div>
                <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${statusConfig?.bgColor} ${statusConfig?.color}`}>
                  <Icon 
                    name={statusConfig?.icon} 
                    size={10} 
                    className={project?.status === 'processing' ? 'animate-spin' : ''} 
                  />
                  <span className="capitalize">{project?.status}</span>
                </div>
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Dataset:</span>
                  <span className="text-text-primary">{project?.source}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Created:</span>
                  <span className="text-text-primary">{formatDate(project?.createdAt)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Progress:</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${
                          project?.status === 'completed' ? 'bg-success' :
                          project?.status === 'processing' ? 'bg-warning' :
                          project?.status === 'failed' ? 'bg-error' : 'bg-secondary'
                        }`}
                        style={{ width: `${project?.progress}%` }}
                      />
                    </div>
                    <span className="text-xs text-text-secondary">{project?.progress}%</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-border">
                <span className="text-xs text-text-secondary">
                  Modified {formatDate(project?.lastModified)}
                </span>
                <div className="flex items-center space-x-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onViewProject(project)}
                    iconName="Eye"
                    className="h-8 w-8 p-0"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onEditProject(project)}
                    iconName="Edit"
                    className="h-8 w-8 p-0"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDuplicateProject(project)}
                    iconName="Copy"
                    className="h-8 w-8 p-0"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDeleteProject(project)}
                    iconName="Trash2"
                    className="h-8 w-8 p-0 text-error hover:text-error"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {projects?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="FolderOpen" size={48} className="mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No projects found</h3>
          <p className="text-text-secondary">Create your first sentiment analysis project to get started.</p>
        </div>
      )}
    </div>
  );
};

export default ProjectTable;