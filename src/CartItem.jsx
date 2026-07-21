import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './CartItem.css';

const CartItem = ({ onContinueShopping }) => {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  // Calculate total amount for all products in the cart
  const calculateTotalAmount = () => {

    let total = 0;

    cart.forEach(item => {

        const price = parseFloat(
            item.cost.substring(1)
        );

        total += price * item.quantity;

    });

    return total;

 };

  const handleContinueShopping = (e) => {

    onContinueShopping(e);

  };



  const handleIncrement = (item) => {

    dispatch(
        updateQuantity({
            name:item.name,
            quantity:item.quantity + 1
        })
    );

  };

   const handleDecrement = (item) => {


    if(item.quantity > 1){

        dispatch(
            updateQuantity({
                name:item.name,
                quantity:item.quantity - 1
            })
        );


    } else {


        dispatch(
            removeItem(item.name)
        );


    }

  };

  const handleRemove = (item) => {

    dispatch(
        removeItem(item.name)
    );

  };

  // Calculate total cost based on quantity for an item
  const calculateTotalCost = (item) => {

    const price = parseFloat(
        item.cost.substring(1)
    );


    return price * item.quantity;

  };

  const handleCheckoutShopping = (e) => {

    alert(
        'Functionality to be added for future reference'
    );

  };

  return (

    <div className="cart-container">
    
    <h2>Shopping Cart</h2>
    
    
    {
    cart.map(item => (
    
    <div className="cart-item" key={item.name}>
    
    
    <img 
    src={item.image}
    alt={item.name}
    />
    
    
    <h3>{item.name}</h3>
    
    
    <p>
    Unit Price: {item.cost}
    </p>
    
    
    <div>
    
    <button
    onClick={() => handleDecrement(item)}
    >
    -
    </button>
    
    
    <span>
    {item.quantity}
    </span>
    
    
    <button
    onClick={() => handleIncrement(item)}
    >
    +
    </button>
    
    
    </div>
    
    
    <p>
    Subtotal: ${calculateTotalCost(item)}
    </p>
    
    
    <button
    onClick={() => handleRemove(item)}
    >
    Delete
    </button>
    
    
    </div>
    
    ))
    }
    
    
    <h2>
    Total: ${calculateTotalAmount()}
    </h2>
    
    
    <button
    onClick={handleContinueShopping}
    >
    Continue Shopping
    </button>
    
    
    <button
    onClick={handleCheckoutShopping}
    >
    Checkout
    </button>
    
    
    </div>
    
    );
};

export default CartItem;


