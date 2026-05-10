// import { create } from "zustand";

import { create } from "zustand"
import type { CartItem } from "./type/CartItem"


// type CounterStore = {
//     count : number;
//     increment : ()=>void
//     decrement : ()=>void            // <= function
// };
//              //state       //zustand code counterstore shpae သွားမယ်။
// export const useCounterStore = create<CounterStore>((set) => ({       //call back fun ()-{return}
//     count : 0,           //initial value - 0
//     increment : ()=> set((state)=> ({count : state.count + 1})), //({object return})     //set - update     set(callback fun)
//     decrement : () => set((state) => ({count : state.count - 1}))       //state - just a para
// }));




type CartStore = {
    cart : CartItem[];
    addToCart : (product : CartItem)=>void;     //para - cartitem အတိုင်းပဲဖြစ်ရမယ်။
    clearCart : ()=> void;
}

export const useCartStore = create<CartStore>((set) => ({
    cart : [],
    addToCart : (product) => set((state) => 
        ({cart : [product, ...state.cart]})),
    // clearCart : () => set((state) => ({cart : state.cart = []}))
    clearCart : () => set(() => ({cart : []})),  // အပေါ်က cart 

}))