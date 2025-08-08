import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';

import Button from '../../components/ui/Button';
import MetricsCard from './components/MetricsCard';
import RecentAnalysisCard from './components/RecentAnalysisCard';
import SentimentChart from './components/SentimentChart';
import QuickUploadWidget from './components/QuickUploadWidget';
import SystemNotifications from './components/SystemNotifications';
import ProcessingQueue from './components/ProcessingQueue';

const Dashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  // Mock data for metrics
  const metricsData = [
    {
      title: "Total Reviews Processed",
      value: "2,847,392",
      change: "+12.5% from last month",
      changeType: "positive",
      icon: "FileText",
      color: "primary"
    },
    {
      title: "Active Analyses",
      value: "23",
      change: "+3 from yesterday",
      changeType: "positive",
      icon: "Activity",
      color: "success"
    },
    {
      title: "Processing Queue",
      value: "8",
      change: "-2 from last hour",
      changeType: "positive",
      icon: "Clock",
      color: "warning"
    },
    {
      title: "Accuracy Rate",
      value: "94.7%",
      change: "+0.3% improvement",
      changeType: "positive",
      icon: "Target",
      color: "success"
    }
  ];

  // Mock data for recent analysis projects
  const recentProjects = [
    {
      id: "PR-2024-001",
      name: "Amazon Product Reviews Q4 2024",
      description: "Comprehensive sentiment analysis of electronics category reviews",
      status: "completed",
      reviewsProcessed: 45672,
      createdAt: "Dec 15, 2024",
      sentimentSummary: {
        positive: 67,
        neutral: 21,
        negative: 12
      }
    },
    {
      id: "PR-2024-002",
      name: "Customer Feedback Analysis",
      description: "Multi-platform customer feedback sentiment tracking",
      status: "processing",
      reviewsProcessed: 23891,
      progress: 73,
      createdAt: "Dec 16, 2024"
    },
    {
      id: "PR-2024-003",
      name: "Social Media Sentiment Tracking",
      description: "Real-time social media mentions and sentiment analysis",
      status: "queued",
      reviewsProcessed: 0,
      createdAt: "Dec 16, 2024"
    },
    {
      id: "PR-2024-004",
      name: "E-commerce Reviews Batch",
      description: "Large-scale e-commerce platform review analysis",
      status: "failed",
      reviewsProcessed: 12043,
      createdAt: "Dec 14, 2024"
    }
  ];

  // Mock data for sentiment trends chart
  const sentimentTrendsData = [
    { date: "Dec 1", positive: 65, neutral: 23, negative: 12 },
    { date: "Dec 2", positive: 68, neutral: 21, negative: 11 },
    { date: "Dec 3", positive: 62, neutral: 25, negative: 13 },
    { date: "Dec 4", positive: 70, neutral: 19, negative: 11 },
    { date: "Dec 5", positive: 67, neutral: 22, negative: 11 },
    { date: "Dec 6", positive: 72, neutral: 18, negative: 10 },
    { date: "Dec 7", positive: 69, neutral: 20, negative: 11 },
    { date: "Dec 8", positive: 74, neutral: 17, negative: 9 },
    { date: "Dec 9", positive: 71, neutral: 19, negative: 10 },
    { date: "Dec 10", positive: 73, neutral: 18, negative: 9 },
    { date: "Dec 11", positive: 76, neutral: 16, negative: 8 },
    { date: "Dec 12", positive: 75, neutral: 17, negative: 8 },
    { date: "Dec 13", positive: 78, neutral: 15, negative: 7 },
    { date: "Dec 14", positive: 77, neutral: 16, negative: 7 },
    { date: "Dec 15", positive: 79, neutral: 14, negative: 7 }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb />
          
          {/* Welcome Section */}
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-3xl font-bold text-text-primary">Welcome back!</h1>
                <p className="text-text-secondary mt-1">
                  {currentTime.toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
              <div className="mt-4 sm:mt-0 flex items-center space-x-3">
                <Link to="/file-upload">
                  <Button variant="default" iconName="Plus" iconPosition="left">
                    New Analysis
                  </Button>
                </Link>
                <Link to="/project-management">
                  <Button variant="outline">
                    View All Projects
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {metricsData?.map((metric, index) => (
              <MetricsCard
                key={index}
                title={metric?.title}
                value={metric?.value}
                change={metric?.change}
                changeType={metric?.changeType}
                icon={metric?.icon}
                color={metric?.color}
              />
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Left Column - Recent Analysis Projects */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-text-primary">Recent Analysis Projects</h2>
                <Link to="/project-management">
                  <Button variant="ghost" size="sm" iconName="ArrowRight" iconPosition="right">
                    View All
                  </Button>
                </Link>
              </div>
              
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {recentProjects?.map((project) => (
                  <RecentAnalysisCard key={project?.id} project={project} />
                ))}
              </div>
            </div>

            {/* Right Column - Quick Actions & Notifications */}
            <div className="space-y-6">
              <QuickUploadWidget />
              <SystemNotifications />
            </div>
          </div>

          {/* Charts and Analytics Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sentiment Trends Chart */}
            <div className="lg:col-span-2">
              <SentimentChart data={sentimentTrendsData} />
            </div>

            {/* Processing Queue */}
            <div>
              <ProcessingQueue />
            </div>
          </div>

          {/* Quick Stats Footer */}
          <div className="mt-8 bg-card border border-border rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">99.2%</div>
                <div className="text-sm text-text-secondary">System Uptime</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-success mb-1">2.3s</div>
                <div className="text-sm text-text-secondary">Avg Response Time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-warning mb-1">156</div>
                <div className="text-sm text-text-secondary">Active Users</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-text-primary mb-1">4.8/5</div>
                <div className="text-sm text-text-secondary">User Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;