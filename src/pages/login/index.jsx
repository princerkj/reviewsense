import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import LoginHeader from './components/LoginHeader';
import LoginForm from './components/LoginForm';
import LoginFooter from './components/LoginFooter';
import LoginBackground from './components/LoginBackground';

const LoginPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already authenticated
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (isAuthenticated === 'true') {
      navigate('/dashboard', { replace: true });
    }
  }, [navigate]);

  return (
    <>
      <Helmet>
        <title>Sign In - ReviewSense | Sentiment Analysis Platform</title>
        <meta name="description" content="Sign in to ReviewSense to access your sentiment analysis dashboard and process product review data with advanced NLP capabilities." />
        <meta name="keywords" content="login, sign in, sentiment analysis, review analysis, data analytics" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <LoginBackground />
        
        <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
          <div className="w-full max-w-md">
            {/* Login Card */}
            <div className="bg-card border border-border rounded-2xl shadow-elevation p-8 backdrop-blur-sm">
              <LoginHeader />
              <LoginForm />
            </div>
            
            {/* Footer Section */}
            <div className="mt-8">
              <LoginFooter />
            </div>
          </div>
        </div>

        {/* Mobile Responsive Adjustments */}
        <style jsx>{`
          @media (max-width: 640px) {
            .bg-card {
              margin: 1rem;
              padding: 1.5rem;
            }
          }
        `}</style>
      </div>
    </>
  );
};

export default LoginPage;