import { Link } from "react-router-dom";

const ErrorPage = () => {
  return (
    <div className="error">
      <h1>Error 404 Not Found</h1>
      <p>
        RETURN TO <Link to="/">Home Page</Link>
      </p>
    </div>
  );
};

export default ErrorPage;
