import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SuccessModal = ({ isOpen, onClose, userEmail }) => {
  if (!isOpen) return null;

  const nextSteps = [
    {
      step: 1,
      title: 'Check Your Email',
      description: `We've sent a verification link to ${userEmail}. Click the link to verify your account.`
    },
    {
      step: 2,
      title: 'Complete Your Profile',description: 'Add additional details to personalize your ReviewSense experience.'
    },
    {
      step: 3,
      title: 'Upload Your First Dataset',description: 'Start analyzing product reviews by uploading your CSV or JSON files.'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50" onClick={onClose}></div>
      {/* Modal */}
      <div className="relative bg-surface rounded-2xl shadow-modal max-w-md w-full mx-4 p-6">
        {/* Success Icon */}
        <div className="flex items-center justify-center w-16 h-16 bg-success/10 rounded-full mx-auto mb-6">
          <Icon name="CheckCircle" size={32} className="text-success" />
        </div>

        {/* Content */}
        <div className="text-center space-y-4 mb-8">
          <h2 className="text-2xl font-bold text-text-primary">
            Account Created Successfully!
          </h2>
          <p className="text-text-secondary">
            Welcome to ReviewSense! Your account has been created and we're excited to help you analyze your review data.
          </p>
        </div>

        {/* Next Steps */}
        <div className="space-y-4 mb-8">
          <h3 className="font-semibold text-text-primary text-center">Next Steps:</h3>
          <div className="space-y-3">
            {nextSteps?.map((item) => (
              <div key={item?.step} className="flex items-start space-x-3">
                <div className="flex items-center justify-center w-6 h-6 bg-primary text-primary-foreground rounded-full text-xs font-semibold flex-shrink-0 mt-0.5">
                  {item?.step}
                </div>
                <div className="space-y-1">
                  <h4 className="font-medium text-text-primary text-sm">{item?.title}</h4>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {item?.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Email Verification Notice */}
        <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-6">
          <div className="flex items-start space-x-3">
            <Icon name="Mail" size={16} className="text-accent mt-0.5 flex-shrink-0" />
            <div className="space-y-1">
              <p className="text-sm font-medium text-text-primary">
                Email Verification Required
              </p>
              <p className="text-xs text-text-secondary">
                Please check your email and click the verification link before signing in. 
                Didn't receive the email? Check your spam folder or contact support.
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col space-y-3">
          <Button
            variant="default"
            fullWidth
            asChild
          >
            <Link to="/login">
              <Icon name="LogIn" size={16} className="mr-2" />
              Go to Sign In
            </Link>
          </Button>
          
          <Button
            variant="outline"
            fullWidth
            onClick={onClose}
          >
            Continue Exploring
          </Button>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-text-secondary hover:text-text-primary transition-colors"
        >
          <Icon name="X" size={20} />
        </button>
      </div>
    </div>
  );
};

export default SuccessModal;