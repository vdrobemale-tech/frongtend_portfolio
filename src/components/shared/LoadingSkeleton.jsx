export default function LoadingSkeleton({ className = "h-6 w-full", rounded = "rounded-md" }) {
  return <div className={`shimmer-bg ${rounded} ${className}`} />;
}
