export const ErrorComponent = (error: Error) => {
  return (
    <div className="text-red-600 text-lg">
      Error loading notes: {error.message}
    </div>
  );
};
