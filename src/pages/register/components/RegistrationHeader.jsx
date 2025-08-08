import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RegistrationHeader = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface border-b border-border shadow-subtle">
      <div className="flex items-center justify-between h-16 px-6 max-w-7xl mx-auto">
        {/* Logo */}
        <Link to="/dashboard" className="flex items-center space-x-2">
          <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
            <Icon name="BarChart3" size={20} color="white" />
          </div>
          <span className="text-xl font-semibold text-text-primary">ReviewSense</span>
        </Link>

        {/* Sign In Link */}
        <div className="flex items-center space-x-4">
          <span className="text-sm text-text-secondary hidden sm:inline">
            Already have an account?
          </span>
          <Button
            variant="outline"
            size="sm"
            asChild
          >
            <Link to="/login" className="flex items-center space-x-2">
              <Icon name="LogIn" size={16} />
              <span>Sign In</span>
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default RegistrationHeader;