import { cn } from "./ui/cn";

const Container = ({ children, className }) => {
  return (
    <div className={cn("max-w-screen-xl mx-auto px-4 py-10 rounded-3xl shadow-soft bg-white/90 dark:bg-gray-900/90", className)}>
      {children}
    </div>
  );
};

export default Container;
