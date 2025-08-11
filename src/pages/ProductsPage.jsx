import { useContext } from "react"
import { CardComponents } from "../components/CardComponents"
import { ProductContext } from "../context/ProductContext"
import { CartContext } from "../context/CartContext"
import Box from '@mui/material/Box';
import Fab from '@mui/material/Fab';
import useScrollTrigger from '@mui/material/useScrollTrigger'
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'
import Zoom from '@mui/material/Zoom'

export const ProductsPage = () => {

  const { products } = useContext(ProductContext)
  const { addProduct, removeProduct } = useContext(CartContext)

  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 100, // Aparece tras bajar 100px
  })

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <h1>Products</h1>
      <hr />
      {products.map(product => (
        <CardComponents
          key={product.id}
          id={product.id}
          image={product.image}
          title={product.title}
          description={product.description}
          price={product.price}
          handlerAdd={() => addProduct(product)}
          handlerRemove={() => removeProduct(product.id)}
        />
      )
      )}
      <Zoom in={trigger}>
        <Box
          onClick={handleScrollTop}
          role="presentation"
          sx={{ position: 'fixed', bottom: 16, right: 16 }}
        >
          <Fab color="secondary" size="medium" aria-label="scroll back to top">
            <KeyboardArrowUpIcon />
          </Fab>
        </Box>
      </Zoom>
    </>
  )
}
