import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RegistrationHeader from './components/RegistrationHeader';
import RegistrationForm from './components/RegistrationForm';
import WelcomeSection from './components/WelcomeSection';
import SuccessModal from './components/SuccessModal';

const Register = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState('');

  // Mock credentials for testing
  const mockCredentials = {
    email: "demo@reviewsense.com",
    password: "ReviewSense123!",
    fullName: "Demo User",
    companyName: "ReviewSense Demo",
    jobTitle: "Data Analyst",
    userRole: "data-scientist"
  };

  const handleRegistration = async (formData) => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock registration logic
      console.log('Registration data:', formData);
      
      // Set registered email for success modal
      setRegisteredEmail(formData?.email);
      
      // Show success modal
      setShowSuccessModal(true);
      
    } catch (error) {
      console.error('Registration failed:', error);
      // Handle error (show error message, etc.)
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuccessModalClose = () => {
    setShowSuccessModal(false);
    // Optionally redirect to login after a delay
    setTimeout(() => {
      navigate('/login');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <RegistrationHeader />
      {/* Main Content */}
      <main className="pt-16">
        <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-6">
          <div className="w-full max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Side - Welcome Section */}
              <div className="hidden lg:block">
                <WelcomeSection />
              </div>

              {/* Right Side - Registration Form */}
              <div className="w-full max-w-md mx-auto lg:mx-0">
                <div className="bg-card border border-border rounded-2xl shadow-elevation p-8">
                  {/* Form Header */}
                  <div className="text-center space-y-2 mb-8">
                    <h2 className="text-2xl font-bold text-text-primary">
                      Create Your Account
                    </h2>
                    <p className="text-text-secondary">
                      Join thousands of professionals using ReviewSense for sentiment analysis
                    </p>
                  </div>

                  {/* Mobile Welcome Section */}
                  <div className="lg:hidden mb-8">
                    <div className="text-center space-y-4">
                      <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl mx-auto">
                        <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
                          <span className="text-white text-xs font-bold">RS</span>
                        </div>
                      </div>
                      <p className="text-sm text-text-secondary">
                        Transform review data into actionable insights
                      </p>
                    </div>
                  </div>

                  {/* Registration Form */}
                  <RegistrationForm 
                    onSubmit={handleRegistration}
                    isLoading={isLoading}
                  />

                  {/* Mock Credentials Info */}
                  <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-border/50">
                    <p className="text-xs text-text-secondary text-center">
                      For testing purposes, you can use any valid email format and create a password with at least 8 characters including uppercase, lowercase, and numbers.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Success Modal */}
      <SuccessModal
        isOpen={showSuccessModal}
        onClose={handleSuccessModalClose}
        userEmail={registeredEmail}
      />
      {/* Footer */}
      <footer className="border-t border-border bg-surface">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-6 text-sm text-text-secondary">
              <a href="#" className="hover:text-text-primary transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-text-primary transition-colors">
                Support
              </a>
            </div>
            <div className="text-sm text-text-secondary">
              © {new Date()?.getFullYear()} ReviewSense. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Register;