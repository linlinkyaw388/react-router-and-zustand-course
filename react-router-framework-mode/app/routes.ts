import { type RouteConfig, index, layout, prefix, route } from "@react-router/dev/routes";

export default [
    layout("routes/header.tsx" ,[
        index("routes/home.tsx"),
        route("about","routes/about.tsx"),
        route("contact","routes/contact.tsx"),
    ]),
    route("post/:id","routes/post.tsx"),

    //layout -  /layout.tsx - /dashboard ကိုဖြတ်စရာမလိုဘဲ layout တစ်ခုထဲမှာပဲ chidren တွေကိုပေါ်စေချင်တဲ့အခါသုံး။  
    //route - nested route 
    layout("routes/dashboard.tsx",[
        //prefix - route ရှေ့မှာ ခံစေချင်တဲ့အရာ။     
        ...prefix("admin",[
            route("createpost","routes/createPost.tsx"),             //childern တွေ dashboard ကိုဖြတ်ပြီးပေါ်စေချင်တဲ့နေရာ ပေါ်စေချင်တဲ့နေရာ
            route("profile","routes/profile.tsx")
        ])                
    ])
    ] satisfies RouteConfig;

    //select Alt ^ - new shorcut - move 
