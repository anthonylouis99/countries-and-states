interface EmptyStateProps {
  message?: string;
}

export default function EmptyState({
  message = "No countries found",
}: EmptyStateProps) {
  return (
    <div className="flex min-h-50 items-center justify-center">
      <p className="text-sm text-gray-500">{message}</p>
    </div>
  );
}