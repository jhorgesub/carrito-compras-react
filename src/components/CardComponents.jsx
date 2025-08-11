import { useEffect, useState } from "react"
import '../styles/CardComponents.css'
import Button from '@mui/material/Button';
import { CartContext } from '../context/CartContext'
import { useContext } from 'react';

export const CardComponents = ({ id, image, title, description, price, handlerAdd, handlerRemove}) => {

    const [added, setAdded] = useState(false)

    const { shoppingList } = useContext(CartContext)


    const addProduct = () => {
        handlerAdd()
        setAdded(true)
    }

    const removeProduct = () => {
        handlerRemove()
        setAdded(false)
    }

    const chechAdded = () => {
        const boolean = shoppingList.some(product => product.id === id)
        setAdded(boolean)
    }

    useEffect(() => {
      chechAdded()
    }, [])
    

    return (
        <>
            {<div className="card" >
                <img src={image} className="card-img" alt={title} />
                <div className="card-body">
                    <h5 className="card-title">{title}</h5>
                    <p className="card-description">{description}</p>
                    <p className="card-price">${price}</p>
                    {
                        added ? <Button variant="contained" color="error" onClick={removeProduct}>Quitar del carrito</Button>
                            : <Button variant="contained" color="success" onClick={addProduct}>Agregar al carrito</Button>
                    }
                </div>
            </div >}
        </>

    )
}
