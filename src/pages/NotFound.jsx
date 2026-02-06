import { Link } from "react-router-dom";
import PageTransition from "../components/layout/PageTransition";

const NotFound = () => {
  return (
    <PageTransition>
      <div className="h-screen flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-9xl font-bold text-gray-200">404</h1>
        <p className="text-2xl text-gray-600 mt-4">Page not found</p>
        <Link to="/" className="mt-8 text-primary underline">
          Go Home
        </Link>
      </div>
    </PageTransition>
  );
};

export default NotFound;
