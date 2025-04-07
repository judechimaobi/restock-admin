import { Link, useLocation } from "react-router-dom";

const Breadcrumbs = () => {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  return (
    <nav>
      {/* <Link to="/">Home</Link> */}
      {pathnames.map((value, index) => {
        const to = `/${pathnames.slice(0, index + 1).join("/")}`;
        const isLast = index === pathnames.length - 1;

        return (
          <span key={to} style={{color: "#333", fontSize: 12}}>
            {index > 0 && " >> "}
            {isLast ? (
              <span>{decodeURIComponent(value)}</span>
            ) : (
              <Link to={to} style={{marginLeft: 15}}>{decodeURIComponent(value)}</Link>
            )}
          </span>
        );
      })}
    </nav>
  );
};

export default Breadcrumbs;
