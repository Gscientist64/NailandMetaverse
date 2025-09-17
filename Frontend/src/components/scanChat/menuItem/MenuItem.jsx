import { Link, useLocation, useNavigate } from "react-router-dom";
import "./menuItem.scss";
import { Paths } from "../../../utilities/path";
import { clearDb } from "../../../api/requestHandler";

const MenuItem = ({ item }) => {
  const location = useLocation();
  const pathname = location.pathname;
  const navigate = useNavigate();

  const handleLinkClick = (link) =>{
    if(link === `${Paths.AUTH_ROUTE}/${Paths.LOGIN_ROUTE}`){
      clearDb();
      navigate(`${Paths.AUTH_ROUTE}/${Paths.LOGIN_ROUTE}`)
    }
    navigate(link); 
  }

  return (
    <Link
      to={item.link}
      onClick={()=>handleLinkClick(item.link)}
      className={item.link === pathname ? "menuItem active" : "menuItem"}
      style={{ marginBottom: item.id === 5 ? "20px" : "0px" }}
    >
      <div className="img-container">
        <img src={item.icon} alt="" />
      </div>
      <span className="item-name">{item.name}</span>
    </Link>
  );
};

export default MenuItem;
