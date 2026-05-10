import { Link, NavLink, Outlet } from "react-router"


function Homepage() {

    const students = ["kyaw","lin","tun","nu nu","yu yu"];

  return (
    <div>
        <h1>Homepage</h1>
        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, </p>

        <div style={{display:"flex",gap:"10px",flexDirection:"column"}}>
            {students.map((student,index) =>(
            <Link to={`/students/${student}`} key={index}>
                {student}
            </Link>
        ))}
        </div>

        {/* children တွေကို reder ချတာ။  များသောအားဖြင့် nav link အောက်မှာသုံး။*/}
        <Outlet/>       

        <NavLink     
                //  {about page ကိုနှိပ်ရင် active ဖြစ်။}
            className={({isActive}) => (isActive ? "isActive" : "none")}
            to={"/about"}>Go to about page
        </NavLink>
    </div>
  )
}

export default Homepage