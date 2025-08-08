import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const LoginFooter = () => {
  const currentYear = new Date()?.getFullYear();

  return (
    <div className="space-y-6">
      {/* Sign Up Link */}
      <div className="text-center">
        <p className="text-sm text-text-secondary">
          Don't have an account?{' '}
          <Link 
            to="/register" 
            className="font-medium text-primary hover:text-primary/80 transition-colors micro-feedback"
          >
            Create Account
          </Link>
        </p>
      </div>

      {/* Security Indicators */}
      <div className="flex items-center justify-center space-x-6 py-4 border-t border-border">
        <div className="flex items-center space-x-2 text-xs text-text-secondary">
          <Icon name="Shield" size={14} className="text-success" />
          <span>SSL Secured</span>
        </div>
        <div className="flex items-center space-x-2 text-xs text-text-secondary">
          <Icon name="Lock" size={14} className="text-success" />
          <span>Privacy Protected</span>
        </div>
      </div>

      {/* Footer Links */}
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center space-x-4 text-xs text-text-secondary">
          <Link 
            to="/privacy" 
            className="hover:text-text-primary transition-colors micro-feedback"
          >
            Privacy Policy
          </Link>
          <span>•</span>
          <Link 
            to="/terms" 
            className="hover:text-text-primary transition-colors micro-feedback"
          >
            Terms of Service
          </Link>
          <span>•</span>
          <Link 
            to="/support" 
            className="hover:text-text-primary transition-colors micro-feedback"
          >
            Support
          </Link>
        </div>
        <p className="text-xs text-text-secondary">
          © {currentYear} ReviewSense. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default LoginFooter;