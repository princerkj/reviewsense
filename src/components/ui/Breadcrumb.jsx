import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const Breadcrumb = ({ customItems = null }) => {
  const location = useLocation();
  
  const pathMap = {
    '/dashboard': 'Dashboard',
    '/project-management': 'Projects',
    '/file-upload': 'Upload',
    '/analysis-results': 'Analysis Results',
    '/login': 'Login',
    '/register': 'Register',
  };

  const generateBreadcrumbs = () => {
    if (customItems) {
      return customItems;
    }

    const pathSegments = location.pathname?.split('/')?.filter(segment => segment);
    const breadcrumbs = [];

    // Always start with Dashboard for authenticated pages
    if (location.pathname !== '/login' && location.pathname !== '/register') {
      breadcrumbs?.push({
        label: 'Dashboard',
        path: '/dashboard',
        isActive: false
      });
    }

    // Build breadcrumb trail
    let currentPath = '';
    pathSegments?.forEach((segment, index) => {
      currentPath += `/${segment}`;
      const isLast = index === pathSegments?.length - 1;
      
      if (pathMap?.[currentPath] && currentPath !== '/dashboard') {
        breadcrumbs?.push({
          label: pathMap?.[currentPath],
          path: currentPath,
          isActive: isLast
        });
      }
    });

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  // Don't show breadcrumbs on login/register pages or if only one item
  if (location.pathname === '/login' || location.pathname === '/register' || breadcrumbs?.length <= 1) {
    return null;
  }

  return (
    <nav className="flex items-center space-x-2 text-sm text-text-secondary mb-6" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2">
        {breadcrumbs?.map((crumb, index) => (
          <li key={crumb?.path} className="flex items-center">
            {index > 0 && (
              <Icon name="ChevronRight" size={14} className="mx-2 text-muted-foreground" />
            )}
            {crumb?.isActive ? (
              <span className="font-medium text-text-primary" aria-current="page">
                {crumb?.label}
              </span>
            ) : (
              <Link
                to={crumb?.path}
                className="hover:text-text-primary transition-colors duration-200 micro-feedback"
              >
                {crumb?.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;