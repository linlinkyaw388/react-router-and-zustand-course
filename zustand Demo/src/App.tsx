
// import { useCounterStore } from "./store";
import Cart from "./component/Cart"
import { FakeData } from "./data/FakeData"
import { useCartStore } from "./store"


function App() {

  const addTocart = useCartStore((state) => state.addToCart);
  // const {addToCart} = useCartStore((state) => state);           //state တစ်ခုလုံးကို ပြန်မယူပါနဲ့။

  //         //ပြန်ခေါ်သုံး            parameter   -> count 
  // const count = useCounterStore((state) => state.count);
  // const increment = useCounterStore((state) => state.increment);
  // const decrement = useCounterStore((state) => state.decrement);      

  return (

    
    <div>
      {/* <h2>Counter App with zustand</h2>
      <h1>{count}</h1>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button> */}

      <h2>Product</h2>

      <div>
        {FakeData.map(data => (
          <div key= {data.id}>
            <h2>{data.title}</h2>
            <p>{data.price}</p>

            <button onClick={()=>
              addTocart({id : data.id, title : data.title , price : data.price})}
              >Add to cart</button>
          </div>
        ))}
      </div>

      <Cart/>


    </div>
  )
}

export default App