import React from 'react'
import {product} from '../product'
const Image = () => {
  return (
    <div>
      <img src={product.image} alt={product.name} style={{width:'200px'}}/>
    </div>
  )
}

export default Image
