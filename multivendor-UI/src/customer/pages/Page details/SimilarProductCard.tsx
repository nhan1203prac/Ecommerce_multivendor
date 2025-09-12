import React from 'react'

const SimilarProductCard = () => {
  return (
    <div className='group px-4 relative'>
        <div className="card">
            <img className='card-media object-top' 
            src={`https://images-na.ssl-images-amazon.com/images/I/91pu--HQhjL._AC_UL330_SR330,330_.jpg`} alt="" />
            
        </div>
        <div className="details pt-3 space-y-1 group-hover-effect rounded-md">
            <div className="name">
                <h1>Gildan</h1>
                <p>Men's V-Neck T-Shirts</p>
            </div>
            <div className="price flex items-center gap-3">
                <span className='font-sans text-gray-800'>$ 22</span>
                <span className='thin-line-through text-gray-400'>$ 23.99</span>
                <span className='text-primary-color'>60%</span>
            </div>
        </div>
    </div>
  )
}

export default SimilarProductCard
