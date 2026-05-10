import { useCartStore } from "../store"


function Cart() {

    const cart = useCartStore((state) => state.cart);
    const clearcart = useCartStore((state) => state.clearCart);

  return (
    <div>
        <h2>Your Cart {(cart.length)}</h2>
        <div>
            {cart.length === 0 ? (
                <p>Your cart is empty</p>
            ) : (
                <div>
                    {cart.map((product) => (
                        <div key={product.id}>
                            <h2>{product.title}</h2>
                            <p>{product.price}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
        <button onClick={clearcart}>Clear Cart</button>
    </div>
  )
}

export default Cart