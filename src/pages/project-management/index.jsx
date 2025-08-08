import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ProjectTable from './components/ProjectTable';
import ProjectFilters from './components/ProjectFilters';
import BulkActions from './components/BulkActions';
import ProjectSidebar from './components/ProjectSidebar';
import CreateProjectModal from './components/CreateProjectModal';

const ProjectManagement = () => {
  const [projects, setProjects] = useState([]);
  const [selectedProjects, setSelectedProjects] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    datasetType: '',
    assignedUser: '',
    dateRange: { start: '', end: '' }
  });
  const [sortConfig, setSortConfig] = useState({ key: 'lastModified', direction: 'desc' });
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);

  // Mock project data
  const mockProjects = [
    {
      id: '1',
      name: 'Amazon Product Reviews Analysis',
      description: 'Sentiment analysis of electronics product reviews',
      source: 'amazon-reviews',
      status: 'completed',
      progress: 100,
      createdAt: '2025-08-01T10:30:00Z',
      lastModified: '2025-08-07T15:45:00Z',
      assignedUser: 'john-doe',
      priority: 'high'
    },
    {
      id: '2',
      name: 'Yelp Restaurant Reviews',
      description: 'Customer satisfaction analysis for restaurant chains',
      source: 'yelp-reviews',
      status: 'processing',
      progress: 65,
      createdAt: '2025-08-05T14:20:00Z',
      lastModified: '2025-08-08T09:15:00Z',
      assignedUser: 'jane-smith',
      priority: 'medium'
    },
    {
      id: '3',
      name: 'Social Media Brand Sentiment',
      description: 'Twitter and Facebook brand mention analysis',
      source: 'social-media',
      status: 'failed',
      progress: 25,
      createdAt: '2025-08-03T11:45:00Z',
      lastModified: '2025-08-06T16:30:00Z',
      assignedUser: 'mike-johnson',
      priority: 'low'
    },
    {
      id: '4',
      name: 'Customer Survey Analysis',
      description: 'Post-purchase satisfaction survey sentiment analysis',
      source: 'survey-data',
      status: 'pending',
      progress: 0,
      createdAt: '2025-08-07T09:00:00Z',
      lastModified: '2025-08-07T09:00:00Z',
      assignedUser: 'sarah-wilson',
      priority: 'urgent'
    },
    {
      id: '5',
      name: 'E-commerce Product Feedback',
      description: 'Multi-platform product review sentiment tracking',
      source: 'product-reviews',
      status: 'processing',
      progress: 40,
      createdAt: '2025-08-02T16:15:00Z',
      lastModified: '2025-08-08T11:20:00Z',
      assignedUser: 'john-doe',
      priority: 'medium'
    },
    {
      id: '6',
      name: 'Mobile App Reviews Analysis',
      description: 'App store review sentiment and feature analysis',
      source: 'custom',
      status: 'completed',
      progress: 100,
      createdAt: '2025-07-28T13:30:00Z',
      lastModified: '2025-08-04T10:45:00Z',
      assignedUser: 'jane-smith',
      priority: 'high'
    }
  ];

  // Mock statistics
  const statistics = {
    total: mockProjects?.length,
    completed: mockProjects?.filter(p => p?.status === 'completed')?.length,
    processing: mockProjects?.filter(p => p?.status === 'processing')?.length,
    failed: mockProjects?.filter(p => p?.status === 'failed')?.length,
    pending: mockProjects?.filter(p => p?.status === 'pending')?.length
  };

  // Mock recent activity
  const recentActivity = [
    {
      projectName: 'Amazon Product Reviews',
      action: 'was completed',
      type: 'completed',
      timestamp: '2025-08-07T15:45:00Z'
    },
    {
      projectName: 'Yelp Restaurant Reviews',
      action: 'processing started',
      type: 'updated',
      timestamp: '2025-08-08T09:15:00Z'
    },
    {
      projectName: 'Social Media Brand Sentiment',
      action: 'failed with errors',
      type: 'failed',
      timestamp: '2025-08-06T16:30:00Z'
    },
    {
      projectName: 'Customer Survey Analysis',
      action: 'was created',
      type: 'created',
      timestamp: '2025-08-07T09:00:00Z'
    }
  ];

  // Initialize projects
  useEffect(() => {
    setProjects(mockProjects);
  }, []);

  // Filter and sort projects
  const filteredAndSortedProjects = useMemo(() => {
    let filtered = projects?.filter(project => {
      const matchesSearch = !filters?.search || 
        project?.name?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
        project?.description?.toLowerCase()?.includes(filters?.search?.toLowerCase());
      
      const matchesStatus = !filters?.status || project?.status === filters?.status;
      const matchesDatasetType = !filters?.datasetType || project?.source === filters?.datasetType;
      const matchesUser = !filters?.assignedUser || project?.assignedUser === filters?.assignedUser;
      
      const matchesDateRange = (!filters?.dateRange?.start || new Date(project.createdAt) >= new Date(filters.dateRange.start)) &&
        (!filters?.dateRange?.end || new Date(project.createdAt) <= new Date(filters.dateRange.end));

      return matchesSearch && matchesStatus && matchesDatasetType && matchesUser && matchesDateRange;
    });

    // Sort projects
    if (sortConfig?.key) {
      filtered?.sort((a, b) => {
        let aValue = a?.[sortConfig?.key];
        let bValue = b?.[sortConfig?.key];

        if (sortConfig?.key === 'createdAt' || sortConfig?.key === 'lastModified') {
          aValue = new Date(aValue);
          bValue = new Date(bValue);
        }

        if (aValue < bValue) {
          return sortConfig?.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig?.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return filtered;
  }, [projects, filters, sortConfig]);

  // Handle project selection
  const handleSelectProject = (projectId, isSelected) => {
    setSelectedProjects(prev => 
      isSelected 
        ? [...prev, projectId]
        : prev?.filter(id => id !== projectId)
    );
  };

  const handleSelectAll = (isSelected) => {
    setSelectedProjects(isSelected ? filteredAndSortedProjects?.map(p => p?.id) : []);
  };

  // Handle sorting
  const handleSort = (config) => {
    setSortConfig(config);
  };

  // Handle filters
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      status: '',
      datasetType: '',
      assignedUser: '',
      dateRange: { start: '', end: '' }
    });
  };

  // Handle bulk actions
  const handleBulkAction = (action, projectIds) => {
    switch (action) {
      case 'duplicate':
        const duplicatedProjects = projectIds?.map(id => {
          const original = projects?.find(p => p?.id === id);
          return {
            ...original,
            id: Date.now()?.toString() + Math.random(),
            name: `${original?.name} (Copy)`,
            status: 'pending',
            progress: 0,
            createdAt: new Date()?.toISOString(),
            lastModified: new Date()?.toISOString()
          };
        });
        setProjects(prev => [...prev, ...duplicatedProjects]);
        break;
      
      case 'export':
        console.log('Exporting projects:', projectIds);
        // Implement export logic
        break;
      
      case 'archive': console.log('Archiving projects:', projectIds);
        // Implement archive logic
        break;
      
      case 'delete':
        setProjects(prev => prev?.filter(p => !projectIds?.includes(p?.id)));
        break;
      
      case 'clear':
        setSelectedProjects([]);
        break;
    }
    
    if (action !== 'clear') {
      setSelectedProjects([]);
    }
  };

  // Handle project actions
  const handleViewProject = (project) => {
    console.log('Viewing project:', project);
    // Navigate to project details or analysis results
  };

  const handleEditProject = (project) => {
    console.log('Editing project:', project);
    // Open edit modal or navigate to edit page
  };

  const handleDuplicateProject = (project) => {
    const duplicated = {
      ...project,
      id: Date.now()?.toString(),
      name: `${project?.name} (Copy)`,
      status: 'pending',
      progress: 0,
      createdAt: new Date()?.toISOString(),
      lastModified: new Date()?.toISOString()
    };
    setProjects(prev => [...prev, duplicated]);
  };

  const handleDeleteProject = (project) => {
    if (window.confirm(`Are you sure you want to delete "${project?.name}"?`)) {
      setProjects(prev => prev?.filter(p => p?.id !== project?.id));
    }
  };

  const handleCreateProject = (newProject) => {
    setProjects(prev => [newProject, ...prev]);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <div className="flex">
          {/* Main Content */}
          <div className={`flex-1 transition-all duration-300 ${isSidebarVisible ? 'lg:mr-80' : ''}`}>
            <div className="p-6">
              <Breadcrumb />
              
              {/* Page Header */}
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-text-primary mb-2">Project Management</h1>
                  <p className="text-text-secondary">
                    Manage and monitor your sentiment analysis projects
                  </p>
                </div>
                
                <div className="flex items-center space-x-3 mt-4 lg:mt-0">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsSidebarVisible(!isSidebarVisible)}
                    iconName={isSidebarVisible ? "PanelRightClose" : "PanelRightOpen"}
                    className="lg:hidden xl:flex"
                  >
                    {isSidebarVisible ? 'Hide' : 'Show'} Sidebar
                  </Button>
                  
                  <Link to="/file-upload">
                    <Button
                      variant="outline"
                      iconName="Upload"
                      iconPosition="left"
                    >
                      Upload Data
                    </Button>
                  </Link>
                  
                  <Button
                    variant="default"
                    onClick={() => setIsCreateModalOpen(true)}
                    iconName="Plus"
                    iconPosition="left"
                  >
                    New Project
                  </Button>
                </div>
              </div>

              {/* Filters */}
              <ProjectFilters
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearFilters={handleClearFilters}
              />

              {/* Bulk Actions */}
              <BulkActions
                selectedProjects={selectedProjects}
                totalProjects={filteredAndSortedProjects?.length}
                onBulkAction={handleBulkAction}
              />

              {/* Projects Table */}
              <ProjectTable
                projects={filteredAndSortedProjects}
                selectedProjects={selectedProjects}
                onSelectProject={handleSelectProject}
                onSelectAll={handleSelectAll}
                onSort={handleSort}
                sortConfig={sortConfig}
                onViewProject={handleViewProject}
                onEditProject={handleEditProject}
                onDuplicateProject={handleDuplicateProject}
                onDeleteProject={handleDeleteProject}
              />

              {/* Empty State */}
              {filteredAndSortedProjects?.length === 0 && projects?.length > 0 && (
                <div className="text-center py-12">
                  <Icon name="Search" size={48} className="mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium text-text-primary mb-2">No projects found</h3>
                  <p className="text-text-secondary mb-4">
                    Try adjusting your search criteria or filters
                  </p>
                  <Button
                    variant="outline"
                    onClick={handleClearFilters}
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          {isSidebarVisible && (
            <div className="hidden lg:block fixed right-0 top-16 h-[calc(100vh-4rem)] overflow-y-auto border-l border-border bg-background p-6">
              <ProjectSidebar
                statistics={statistics}
                recentActivity={recentActivity}
                onCreateProject={() => setIsCreateModalOpen(true)}
              />
            </div>
          )}
        </div>
      </div>
      {/* Create Project Modal */}
      <CreateProjectModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreateProject={handleCreateProject}
      />
    </div>
  );
};

export default ProjectManagement;