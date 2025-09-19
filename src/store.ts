import { create } from "zustand"
import { Product } from "./entities"

interface CartItem{
    product:Product
    quantity:number
}

interface CartStore{
    cartItems:CartItem[],
    addToCart:(product:Product)=>void
    removeFromCart:(product:Product)=>void
    getItemsCount:()=>number
}

const useCartStore=create<CartStore>((set,get)=>({
    cartItems:[],
    addToCart:(product)=>set((store)=>{
        const item =store.cartItems.find((cartitem)=>cartitem.product.id===product.id)
        return item ? 
        {cartItems: store.cartItems.map(item=>
            item.product.id === product.id ? {...item ,quantity:item.quantity+1} :item
        )} :
         {cartItems:[...store.cartItems,{product,quantity:1}]}
    }),
    removeFromCart:(product)=>set((store)=>{
        const item = store.cartItems.find((item)=>item.product.id===product.id)
       return  !item
        ? {}
        : item.quantity > 1 ?
        {cartItems:store.cartItems.map((item)=>item.product.id===product.id ? {...item,quantity:item.quantity-1}:item)} :
        {cartItems:store.cartItems.filter((item)=>item.product.id !==product.id)}
    }),
    getItemsCount:()=>get().cartItems.reduce((total,item)=>total+item.quantity,0)
}))

export default useCartStore

