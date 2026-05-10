import { NavLink, Outlet } from "react-router"


function header() {
  return (
    <section>
        <div>
        <h1>LOGO</h1>
        <div>
            <NavLink to={"/"} 
            className={({isActive}) => isActive ? "text-black font-medium" : undefined }>
                Home 
            </NavLink>

            <NavLink to={"/about"} 
            className={({isActive}) => isActive ? "text-black font-medium" : undefined }>
                About 
            </NavLink>

            <NavLink to={"/contact"} 
            className={({isActive}) => isActive ? "text-black font-medium" : undefined }>
                Content 
            </NavLink>
        </div>
    </div>
    <Outlet/>
    </section>
  )
}

export default header