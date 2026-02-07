import { createContext, useEffect } from "react";
import { food_list } from "../assets/assets";
import { useState } from "react";
export const StoreContext=createContext(null);
const StoreContextProvider = (props) =>{

    const [cartItems,setCartItems] = useState({});
    const AddtoCart = (itemId)=>{
        if(!cartItems[itemId]){
            setCartItems((prev)=>({...prev,[itemId]:1}))
        }
        else{
            setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}))
        }
    }

    const RemoveFromCart = (itemId)=>{
         setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
    }

    const getTotalCartAmount=()=>{
        let totalAmount=0;
        for(const item in cartItems){
            if(cartItems[item]>0){
            let itemInfo = food_list.find((product)=>product._id===item);
            totalAmount+=itemInfo.price*cartItems[item];
            }
        }
        return totalAmount;
    }

    const ConstextValue={
         food_list,
         cartItems,
         setCartItems,
         AddtoCart,
         RemoveFromCart,
        getTotalCartAmount
    }
    return (
        <StoreContext.Provider value={ConstextValue}>
            {props.children}
        </StoreContext.Provider>
    )
}
export default StoreContextProvider