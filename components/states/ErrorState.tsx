import Button from "@/components/ui/button";

interface ErrorStateProps {
  message?: string;
  subMessage?: string;
  onRetry?: () => void;
}

export default function ErrorState({
  message = "404 - Data not found",
  subMessage = "We couldn't load the countries data. Please check your connection or try again.",
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex min-h-75 items-center justify-center px-4">
      <div className="flex flex-col items-center text-center space-y-4 max-w-md">
    
        <div className="text-5xl">😕</div>

     
        <h2 className="text-xl font-bold text-gray-800">
          {message}
        </h2>

        
        <p className="text-sm text-gray-600">
          {subMessage}
        </p>

        {/* Retry button */}
        {onRetry && (
          <Button variant="primary" onClick={onRetry}>
            Try Again
          </Button>
        )}
      </div>
    </div>
  );
}