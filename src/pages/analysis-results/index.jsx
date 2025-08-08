import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import FilterSidebar from '../../components/ui/FilterSidebar';
import SummaryMetrics from './components/SummaryMetrics';
import TabNavigation from './components/TabNavigation';
import OverviewTab from './components/OverviewTab';
import ReviewsTab from './components/ReviewsTab';
import TopicsTab from './components/TopicsTab';
import InsightsTab from './components/InsightsTab';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const AnalysisResults = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isFilterSidebarOpen, setIsFilterSidebarOpen] = useState(false);
  const [filters, setFilters] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Mock data for analysis results
  const analysisData = {
    totalReviews: 4629,
    positiveSentiment: 52.3,
    avgConfidence: 87.3,
    keyTopics: 15,
    analysisDate: '2024-08-08',
    projectName: 'E-commerce Product Reviews Q2 2024'
  };

  const mockReviews = [
    {
      id: 1,
      text: "This product exceeded my expectations! The build quality is outstanding and the customer service was incredibly helpful when I had questions. The delivery was fast and the packaging was secure. I would definitely recommend this to others and will be purchasing again in the future.",
      product: "Wireless Bluetooth Headphones",
      sentiment: "Positive",
      sentimentScore: 0.89,
      confidence: 92,
      rating: 5,
      date: "2024-08-05",
      keyPhrases: ["exceeded expectations", "outstanding quality", "helpful service"],
      extractedFeatures: [
        { name: "Build Quality", sentiment: "positive" },
        { name: "Customer Service", sentiment: "positive" },
        { name: "Delivery", sentiment: "positive" }
      ],
      reasoning: "Review contains multiple positive indicators including superlative language, specific praise for product attributes, and strong recommendation intent."
    },
    {
      id: 2,
      text: "The product is okay but way too expensive for what you get. The quality is decent but I expected more for this price point. Customer service took forever to respond to my inquiry. Shipping was delayed by 3 days without any notification.",
      product: "Smart Home Security Camera",
      sentiment: "Negative",
      sentimentScore: -0.65,
      confidence: 88,
      rating: 2,
      date: "2024-08-04",
      keyPhrases: ["too expensive", "expected more", "took forever"],
      extractedFeatures: [
        { name: "Pricing", sentiment: "negative" },
        { name: "Quality", sentiment: "neutral" },
        { name: "Customer Service", sentiment: "negative" },
        { name: "Shipping", sentiment: "negative" }
      ],
      reasoning: "Review expresses clear dissatisfaction with pricing, service response time, and shipping delays, outweighing neutral quality assessment."
    },
    {
      id: 3,
      text: "Average product with standard features. Nothing particularly impressive but it does what it's supposed to do. The price is reasonable for the functionality provided. Delivery was on time and packaging was adequate.",
      product: "USB-C Charging Cable",
      sentiment: "Neutral",
      sentimentScore: 0.12,
      confidence: 79,
      rating: 3,
      date: "2024-08-03",
      keyPhrases: ["average product", "does what it's supposed to", "reasonable price"],
      extractedFeatures: [
        { name: "Features", sentiment: "neutral" },
        { name: "Pricing", sentiment: "positive" },
        { name: "Delivery", sentiment: "neutral" }
      ],
      reasoning: "Review contains balanced language with no strong positive or negative sentiment indicators, expressing basic satisfaction."
    },
    {
      id: 4,
      text: "Love the design and functionality! Easy to use interface and great performance. However, the price is quite steep and the battery life could be better. Overall satisfied with the purchase despite these minor issues.",
      product: "Fitness Tracker Watch",
      sentiment: "Positive",
      sentimentScore: 0.58,
      confidence: 85,
      rating: 4,
      date: "2024-08-02",
      keyPhrases: ["love the design", "great performance", "overall satisfied"],
      extractedFeatures: [
        { name: "Design", sentiment: "positive" },
        { name: "Performance", sentiment: "positive" },
        { name: "Pricing", sentiment: "negative" },
        { name: "Battery Life", sentiment: "negative" }
      ],
      reasoning: "Review shows mixed sentiment with strong positive elements outweighing specific concerns, indicating overall satisfaction."
    },
    {
      id: 5,
      text: "Terrible experience! The product broke after just one week of use. Customer service was unhelpful and refused to provide a refund. The quality is extremely poor and not worth the money. Would not recommend to anyone.",
      product: "Portable Phone Charger",
      sentiment: "Negative",
      sentimentScore: -0.92,
      confidence: 95,
      rating: 1,
      date: "2024-08-01",
      keyPhrases: ["terrible experience", "broke after one week", "extremely poor"],
      extractedFeatures: [
        { name: "Durability", sentiment: "negative" },
        { name: "Customer Service", sentiment: "negative" },
        { name: "Quality", sentiment: "negative" },
        { name: "Value", sentiment: "negative" }
      ],
      reasoning: "Review contains strong negative language, specific product failure, and explicit anti-recommendation, indicating severe dissatisfaction."
    }
  ];

  const breadcrumbItems = [
    { label: 'Dashboard', path: '/dashboard', isActive: false },
    { label: 'Projects', path: '/project-management', isActive: false },
    { label: 'Analysis Results', path: '/analysis-results', isActive: true }
  ];

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    // In a real app, this would trigger data refetch
    console.log('Filters changed:', newFilters);
  };

  const handleApplyFilters = (appliedFilters) => {
    setIsLoading(true);
    setFilters(appliedFilters);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      console.log('Filters applied:', appliedFilters);
    }, 1000);
  };

  const handleClearFilters = () => {
    setFilters({});
    console.log('Filters cleared');
  };

  const toggleFilterSidebar = () => {
    setIsFilterSidebarOpen(!isFilterSidebarOpen);
  };

  useEffect(() => {
    // Simulate initial data loading
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 800);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="flex">
          {/* Main Content */}
          <div className={`flex-1 transition-all duration-300 ${isFilterSidebarOpen ? 'mr-80' : 'mr-0'}`}>
            <div className="p-6">
              {/* Breadcrumb */}
              <Breadcrumb customItems={breadcrumbItems} />

              {/* Page Header */}
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h1 className="text-2xl font-bold text-text-primary mb-2">Analysis Results</h1>
                  <p className="text-text-secondary">
                    {analysisData?.projectName} • Analyzed on {new Date(analysisData.analysisDate)?.toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={toggleFilterSidebar}
                    iconName="Filter"
                    iconPosition="left"
                  >
                    {isFilterSidebarOpen ? 'Hide Filters' : 'Show Filters'}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="RefreshCw"
                    iconPosition="left"
                    loading={isLoading}
                  >
                    Refresh
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    iconName="Share"
                    iconPosition="left"
                  >
                    Share Results
                  </Button>
                </div>
              </div>

              {/* Loading State */}
              {isLoading && (
                <div className="flex items-center justify-center py-12">
                  <div className="flex items-center space-x-3">
                    <Icon name="Loader2" size={20} className="animate-spin text-primary" />
                    <span className="text-text-secondary">Loading analysis results...</span>
                  </div>
                </div>
              )}

              {/* Content */}
              {!isLoading && (
                <>
                  {/* Summary Metrics */}
                  <SummaryMetrics data={analysisData} />

                  {/* Tab Navigation */}
                  <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

                  {/* Tab Content */}
                  <div className="tab-content">
                    {activeTab === 'overview' && (
                      <OverviewTab data={analysisData} />
                    )}
                    {activeTab === 'reviews' && (
                      <ReviewsTab 
                        reviews={mockReviews} 
                        onFilterChange={handleFilterChange}
                      />
                    )}
                    {activeTab === 'topics' && (
                      <TopicsTab topicsData={analysisData} />
                    )}
                    {activeTab === 'insights' && (
                      <InsightsTab insights={analysisData} />
                    )}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Filter Sidebar */}
          <FilterSidebar
            isOpen={isFilterSidebarOpen}
            onToggle={toggleFilterSidebar}
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
            onApplyFilters={handleApplyFilters}
          />
        </div>
      </main>
    </div>
  );
};

export default AnalysisResults;