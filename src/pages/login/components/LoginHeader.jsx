import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const LoginHeader = () => {
  return (
    <div className="text-center mb-8">
      {/* Logo */}
      <Link to="/" className="inline-flex items-center justify-center mb-6">
        <div className="flex items-center justify-center w-12 h-12 bg-primary rounded-xl shadow-subtle">
          <Icon name="BarChart3" size={28} color="white" />
        </div>
        <span className="ml-3 text-2xl font-bold text-text-primary">ReviewSense</span>
      </Link>

      {/* Welcome Text */}
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold text-text-primary">
          Welcome Back
        </h1>
        <p className="text-text-secondary">
          Sign in to access your sentiment analysis dashboard
        </p>
      </div>
    </div>
  );
};

export default LoginHeader;