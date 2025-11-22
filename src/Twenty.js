// ! 20. Implement a shopping cart using context and a reducer, with features like adding, removing, updating items in the cart.

import React from 'react'
import {useCart} from './CartContext'
import './styles/Twenty.css'

export default function Twenty() {

    const {cartState,cartDispatch} = useCart();

    const addToCart = (item) => {
        const existingCartItem = cartState.cartItems.find((cartItem)=> cartItem.id === item.id)
        
        if(existingCartItem){
            cartDispatch({type:'UPDATE_QUANTITY',payload:{id:item.id,quantity:existingCartItem.quantity+1}})
        }
        else{
        cartDispatch({type:'ADD_TO_CART',payload:{...item,quantity:1}})
        }
        
    }

    const updateQuantity = (itemId,quantity) =>{
        if(quantity>0){
            cartDispatch({type:'UPDATE_QUANTITY',payload:{id:itemId,quantity}});
        }
    }

    const removeFromCart = (itemId) =>{
        cartDispatch({type:'REMOVE_FROM_CART',payload:itemId})
    }

    const products = [
        {id:1,name:'product A'},
        {id:2,name:'product B'},
        {id:3,name:'product C'}
    ]
  return (
    <div className='cart-container'>
        <h2 className='section-title'>Shopping Cart</h2>
        <ul className='cart-list'>
            {
            cartState.cartItems.map((item)=>(
            <li key={item.id} className='cart-item'>
                <span className='item-name'>{item.name}</span>
                <span className='item-quantity'>Qty: {item.quantity}</span>
                
                <div className='qty-buttons'>
                    <button className='btn qty-btn' onClick={()=>updateQuantity(item.id,item.quantity+1)}>+</button>
                    <button className='btn qty-btn' onClick={()=>updateQuantity(item.id,item.quantity-1)}>-</button>
                </div>
                <button className='btn remove-btn' onClick={()=>removeFromCart(item.id)}>Remove</button>
            </li>
             ))
        }
        </ul>
        <h2 className='section-title'>Product List</h2>
        <ul className='product-list'>
            {
                products.map((product)=> (
                    <li key={product.id} className='product-item'>
                        {product.name} 
                        <button className='btn add-btn' onClick={()=>addToCart(product)}>Add to cart</button>
                    </li>
                ))
            }
        </ul>
    </div>
  )
}
