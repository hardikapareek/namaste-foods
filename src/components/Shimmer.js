import React from "react";

const ShimmerCard = () => (
  <div className="shimmer-card">
    <div className="shimmer-block shimmer-img" />
    <div className="shimmer-block shimmer-line shimmer-title" />
    <div className="shimmer-block shimmer-line shimmer-sub" />
    <div className="shimmer-block shimmer-line shimmer-short" />
  </div>
);

// A grid of pulsing placeholder cards - shown instead of a blank screen or
// spinner while we wait on the network request to resolve.
const Shimmer = () => (
  <div className="shimmer-container">
    {Array.from({ length: 8 }).map((_, i) => (
      <ShimmerCard key={i} />
    ))}
  </div>
);

export default Shimmer;
