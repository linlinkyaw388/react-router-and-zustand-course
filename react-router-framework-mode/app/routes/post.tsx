import { data, Form, Link, redirect, useFetcher } from "react-router";
import type { Route } from "./+types/post"
import { METHODS } from "http";


//  component render မချခင် မှာ လုပ်မည်။ library useEffect နှင့်တူ။
//              loader လို့ပဲပေးရ။
// export async function loader({params}:Route.LoaderArgs) {       //object destructer Route +types/post ->LoaderArgs
//     const id = params.id;
//     return (id);                                //return မဖြစ်မနေပြန်ရ။
// }

export async function clientLoader({params}:Route.LoaderArgs) {       //object destructer Route +types/post ->LoaderArgs
    const id  = params.id;
    const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`);
    const data = await response.json();
    return {id, data};                                //return မဖြစ်မနေပြန်ရ။ {object နဲ့ပြန်ပေးရ။}
}


export async function clientAction({params}: Route.ClientActionArgs) {
    const id  = params.id;

    try {
        await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`,{
        method : "DELETE",
    });
        return {success:true};
        // return redirect("/");                //fetcher လက်ရှိ နေရာမှာပဲပြချင်။ redirect မသုံး။
    } catch (error) {
        return {success:false};
    }
    
}


function post({loaderData} : Route.ComponentProps) {            //Route.ComponentProps ထဲက loaderData return ပြန်ပေးတဲ့ id ကို ပြန်ဖမ်း

    const fetcher = useFetcher();
    const isSuccess = fetcher.data?.success;

  return <div>Post title - {loaderData.data.title} 
        <p>Post Body : {loaderData.data.body}</p>

        <fetcher.Form method="delete">
            <button type="submit">Delete Post</button>
        </fetcher.Form>

        <Link to="/">Go Back Home</Link>
        </div>       
    
}

export default post;