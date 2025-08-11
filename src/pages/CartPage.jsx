import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import Swal from 'sweetalert2'


export const CartPage = () => {

  const { shoppingList, removeProduct, incrementQuantity, decrementQuantity } = useContext(CartContext)

  const calculateTotal = () => {
    return shoppingList.reduce((total, product) => total + product.price * product.quantity, 0)
  }

  const handlerPurchase = () => {
    const productsPurchased = shoppingList.map(product => `${product.title} x ${product.quantity}`).join('\n')
    Swal.fire({
      icon: 'success',
      title: 'La compra ha sido exitosa',
      html: `<p>Has comprado: </p> <pre>${productsPurchased}</pre>`
    })
  }
  return (
    <>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">Nombre</th>
            <th scope="col">Precio</th>
            <th scope="col">Cantidad</th>
            <th scope="col">Eliminar</th>
          </tr>
        </thead>
        <tbody>
          {shoppingList.map(product => (
            <tr key={product.id}>
              <th scope="row">{product.title}</th>
              <td>${product.price}</td>
              <td>
                <Button variant="outlined" sx={{ fontSize: '0.8rem', padding: '10px 15px', minWidth: 'auto', lineHeight: 1.2 }} onClick={() => decrementQuantity(product.id)}>-</Button>
                <Button variant="contained" sx={{ fontSize: '0.8rem', padding: '10px 15px', minWidth: 'auto', lineHeight: 1.2 }}>{product.quantity}</Button>
                <Button variant="outlined" sx={{ fontSize: '0.8rem', padding: '10px 15px', minWidth: 'auto', lineHeight: 1.2 }} onClick={() => incrementQuantity(product.id)}>+</Button>
              </td>
              <td>
                <Button variant="contained" color="error" startIcon={<DeleteIcon />} onClick={() => removeProduct(product.id)} >Eliminar</Button>
              </td>
            </tr>
          ))}
          <tr>
            <th><b>Total</b></th>
            <td></td>
            <td></td>
            <td>${calculateTotal().toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
      <Button variant="contained" sx={{ padding: '10px 15px', width: '100%' }} onClick={() => handlerPurchase()}>Comprar</Button>
      
      
    </>
  )
}
