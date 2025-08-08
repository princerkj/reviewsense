import React from 'react';

const LoginBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/30 to-background"></div>
      
      {/* Subtle Pattern Overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, var(--color-primary) 2px, transparent 2px),
                           radial-gradient(circle at 75% 75%, var(--color-accent) 1px, transparent 1px)`,
          backgroundSize: '60px 60px, 40px 40px'
        }}></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full blur-xl animate-ambient-pulse"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent/5 rounded-full blur-xl animate-ambient-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-success/5 rounded-full blur-xl animate-ambient-pulse" style={{ animationDelay: '2s' }}></div>

      {/* Geometric Shapes */}
      <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-primary/20 rotate-45 animate-ambient-pulse"></div>
      <div className="absolute bottom-1/3 left-1/3 w-3 h-3 bg-accent/20 rounded-full animate-ambient-pulse" style={{ animationDelay: '0.5s' }}></div>
      <div className="absolute top-2/3 right-1/3 w-1 h-8 bg-success/20 animate-ambient-pulse" style={{ animationDelay: '1.5s' }}></div>
    </div>
  );
};

export default LoginBackground;