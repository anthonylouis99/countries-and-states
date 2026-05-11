import Spinner from "@/components/ui/spinner";

export default function LoadingState() {
  return (
    <div className="flex min-h-50 items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <Spinner size="lg" />
        <p className="text-sm text-gray-600">
          Loading countries...
        </p>
      </div>
    </div>
  );
}