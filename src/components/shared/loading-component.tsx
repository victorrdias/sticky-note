import Spinner from "./spinner";

export const LoadingComponent = () => {
  return (
    <div className="absolute inset-0 flex items-center flex-col justify-center">
      <Spinner className="h-10 w-10" />
      <div className="text-gray-600 text-lg">We are preparing your notes</div>
    </div>
  );
};
