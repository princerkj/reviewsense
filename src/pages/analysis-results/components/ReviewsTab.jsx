import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ReviewsTab = ({ reviews, onFilterChange }) => {
  const [expandedReview, setExpandedReview] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const reviewsPerPage = 10;

  const filteredReviews = reviews?.filter(review =>
    review?.text?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    review?.product?.toLowerCase()?.includes(searchQuery?.toLowerCase())
  );

  const totalPages = Math.ceil(filteredReviews?.length / reviewsPerPage);
  const startIndex = (currentPage - 1) * reviewsPerPage;
  const paginatedReviews = filteredReviews?.slice(startIndex, startIndex + reviewsPerPage);

  const getSentimentColor = (sentiment) => {
    switch (sentiment?.toLowerCase()) {
      case 'positive': return 'text-success bg-success/10';
      case 'negative': return 'text-error bg-error/10';
      case 'neutral': return 'text-text-secondary bg-muted';
      default: return 'text-text-secondary bg-muted';
    }
  };

  const getSentimentIcon = (sentiment) => {
    switch (sentiment?.toLowerCase()) {
      case 'positive': return 'ThumbsUp';
      case 'negative': return 'ThumbsDown';
      case 'neutral': return 'Minus';
      default: return 'Minus';
    }
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 80) return 'text-success';
    if (confidence >= 60) return 'text-warning';
    return 'text-error';
  };

  const highlightKeyPhrases = (text, keyPhrases) => {
    if (!keyPhrases || keyPhrases?.length === 0) return text;
    
    let highlightedText = text;
    keyPhrases?.forEach(phrase => {
      const regex = new RegExp(`(${phrase})`, 'gi');
      highlightedText = highlightedText?.replace(regex, '<mark class="bg-accent/20 text-accent-foreground">$1</mark>');
    });
    
    return highlightedText;
  };

  const toggleReviewExpansion = (reviewId) => {
    setExpandedReview(expandedReview === reviewId ? null : reviewId);
  };

  return (
    <div className="space-y-6">
      {/* Search and Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0 sm:space-x-4">
        <div className="flex-1 max-w-md">
          <Input
            type="search"
            placeholder="Search reviews, products, or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
            className="w-full"
          />
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-sm text-text-secondary">
            {filteredReviews?.length} of {reviews?.length} reviews
          </span>
          <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
            Export
          </Button>
        </div>
      </div>
      {/* Reviews Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="text-left p-4 text-sm font-medium text-text-primary">Review</th>
                <th className="text-left p-4 text-sm font-medium text-text-primary">Product</th>
                <th className="text-left p-4 text-sm font-medium text-text-primary">Sentiment</th>
                <th className="text-left p-4 text-sm font-medium text-text-primary">Confidence</th>
                <th className="text-left p-4 text-sm font-medium text-text-primary">Date</th>
                <th className="text-left p-4 text-sm font-medium text-text-primary">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedReviews?.map((review) => (
                <React.Fragment key={review?.id}>
                  <tr className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="p-4">
                      <div className="max-w-md">
                        <p className="text-sm text-text-primary line-clamp-2">
                          {review?.text?.substring(0, 120)}...
                        </p>
                        {review?.keyPhrases && review?.keyPhrases?.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {review?.keyPhrases?.slice(0, 3)?.map((phrase, index) => (
                              <span
                                key={index}
                                className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full"
                              >
                                {phrase}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="text-sm text-text-primary font-medium">
                        {review?.product}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getSentimentColor(review?.sentiment)}`}>
                          <Icon name={getSentimentIcon(review?.sentiment)} size={12} />
                          <span>{review?.sentiment}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`text-sm font-medium ${getConfidenceColor(review?.confidence)}`}>
                        {review?.confidence}%
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-sm text-text-secondary">
                        {new Date(review.date)?.toLocaleDateString()}
                      </span>
                    </td>
                    <td className="p-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleReviewExpansion(review?.id)}
                        iconName={expandedReview === review?.id ? "ChevronUp" : "ChevronDown"}
                        iconPosition="right"
                      >
                        {expandedReview === review?.id ? 'Collapse' : 'Expand'}
                      </Button>
                    </td>
                  </tr>
                  
                  {/* Expanded Review Details */}
                  {expandedReview === review?.id && (
                    <tr className="bg-muted/30">
                      <td colSpan="6" className="p-6">
                        <div className="space-y-4">
                          <div>
                            <h4 className="text-sm font-semibold text-text-primary mb-2">Full Review Text</h4>
                            <div 
                              className="text-sm text-text-secondary leading-relaxed"
                              dangerouslySetInnerHTML={{
                                __html: highlightKeyPhrases(review?.text, review?.keyPhrases)
                              }}
                            />
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <h4 className="text-sm font-semibold text-text-primary mb-2">Analysis Details</h4>
                              <div className="space-y-2">
                                <div className="flex justify-between">
                                  <span className="text-xs text-text-secondary">Sentiment Score:</span>
                                  <span className="text-xs font-medium text-text-primary">
                                    {review?.sentimentScore}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-xs text-text-secondary">Confidence Level:</span>
                                  <span className={`text-xs font-medium ${getConfidenceColor(review?.confidence)}`}>
                                    {review?.confidence}%
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-xs text-text-secondary">Rating:</span>
                                  <div className="flex items-center space-x-1">
                                    {[...Array(5)]?.map((_, i) => (
                                      <Icon
                                        key={i}
                                        name="Star"
                                        size={12}
                                        className={i < review?.rating ? 'text-warning fill-current' : 'text-muted-foreground'}
                                      />
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            <div>
                              <h4 className="text-sm font-semibold text-text-primary mb-2">Extracted Features</h4>
                              <div className="space-y-2">
                                {review?.extractedFeatures && review?.extractedFeatures?.map((feature, index) => (
                                  <div key={index} className="flex items-center justify-between">
                                    <span className="text-xs text-text-secondary">{feature?.name}:</span>
                                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${getSentimentColor(feature?.sentiment)}`}>
                                      {feature?.sentiment}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                          
                          {review?.reasoning && (
                            <div>
                              <h4 className="text-sm font-semibold text-text-primary mb-2">Analysis Reasoning</h4>
                              <p className="text-xs text-text-secondary italic">
                                {review?.reasoning}
                              </p>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between p-4 border-t border-border">
            <div className="text-sm text-text-secondary">
              Showing {startIndex + 1} to {Math.min(startIndex + reviewsPerPage, filteredReviews?.length)} of {filteredReviews?.length} results
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                iconName="ChevronLeft"
                iconPosition="left"
              >
                Previous
              </Button>
              <span className="text-sm text-text-secondary">
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                iconName="ChevronRight"
                iconPosition="right"
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewsTab;