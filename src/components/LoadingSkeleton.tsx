export function LoadingSkeleton() {
    return (
        <div className="animate-pulse">
            <div className="bg-gray-300 dark:bg-gray-700 aspect-[2/3] rounded-lg mb-4" />
            <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-2" />
            <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2" />
        </div>
    );
}