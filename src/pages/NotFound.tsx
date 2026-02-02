import { useLocation, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="text-center max-w-md">
        <div className="mb-6 inline-flex items-center justify-center w-20 h-20 rounded-full bg-indigo-100 text-indigo-600">
          <span className="text-3xl font-bold">404</span>
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Oops! Page not found</h1>
        <p className="text-slate-600 mb-8">
          It looks like this study session doesn't exist. Let's get you back to your dashboard.
        </p>
        <Button asChild className="bg-indigo-600 hover:bg-indigo-700">
          <Link to="/">
            <Home className="w-4 h-4 mr-2" />
            Return to Dashboard
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;