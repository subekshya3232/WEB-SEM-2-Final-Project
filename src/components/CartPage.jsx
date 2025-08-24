import { useDispatch, useSelector } from 'react-redux'
import { setQty, removeItem, selectSubtotal } from '../features/cartSlice.js'

export default function CartPage(){
  const items = useSelector(state => state.cart.items)
  const subtotal = useSelector(selectSubtotal)
  const dispatch = useDispatch()

  if(items.length === 0){
    return (
      <div className="container py-5">
        <h3>Your cart is empty</h3>
      </div>
    )
  }

  return (
    <div className="container py-4">
      <h3 className="mb-3">Your Cart</h3>
      <div className="table-responsive">
        <table className="table align-middle">
          <thead><tr><th>Item</th><th>Price</th><th style={{width:160}}>Qty</th><th>Total</th><th></th></tr></thead>
          <tbody>
            {items.map(it => (
              <tr key={it.id}>
                <td className="d-flex align-items-center gap-2">
                  <img src={it.image} alt={it.title} width="64" height="64" style={{objectFit:'cover', borderRadius:8}} />
                  <div>{it.title}</div>
                </td>
                <td>Rs. {it.price}</td>
                <td>
                  <div className="input-group" style={{maxWidth:140}}>
                    <button className="btn btn-outline-secondary" onClick={() => dispatch(setQty({ id: it.id, qty: it.qty - 1 }))}>−</button>
                    <input className="form-control text-center" value={it.qty} readOnly />
                    <button className="btn btn-outline-secondary" onClick={() => dispatch(setQty({ id: it.id, qty: it.qty + 1 }))}>+</button>
                  </div>
                </td>
                <td>Rs. {Number(it.price) * it.qty}</td>
                <td>
                  <button className="btn btn-outline-danger btn-sm" onClick={() => dispatch(removeItem(it.id))}>
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="d-flex justify-content-end">
        <div className="box" style={{minWidth:280}}>
          <div className="d-flex justify-content-between">
            <strong>Subtotal</strong>
            <strong>Rs. {subtotal}</strong>
          </div>
          <button className="btn btn-warning w-100 mt-3">Proceed to Checkout</button>
        </div>
      </div>
    </div>
  )
}