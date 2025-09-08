import CartItem from '../CartItem'
import CartContext from '../../context/CartContext'

import './index.css'

const CartListView = () => (
  <CartContext.Consumer>
    {value => {
      // prettier-ignore
      const {cartList, incrementCartItemQuantity, decrementCartItemQuantity} = value

      return (
        <ul className="cart-list">
          {cartList.map(eachCartItem => (
            <CartItem
              key={eachCartItem.id}
              cartItemDetails={eachCartItem}
              incrementCartItemQuantity={incrementCartItemQuantity}
              decrementCartItemQuantity={decrementCartItemQuantity}
            />
          ))}
        </ul>
      )
    }}
  </CartContext.Consumer>
)

export default CartListView
