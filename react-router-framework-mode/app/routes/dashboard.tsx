import { Outlet } from "react-router"


function dashboard() {
  return (
    <div>
        <h1>dashboard - shortcut</h1>
        {/* //childern တွေကိုပြပေးတယ်။ */}
        <Outlet/>

        <h1>Footer</h1>           
    </div>
  )
}

export default dashboard