function ProductCard({product}){

return(

<div className="card h-100">

<img
src={product.imageUrl || 'https://placehold.co/600x400'}
className="card-img-top"
alt={product.name}
/>

<div className="card-body">

<h5>{product.name}</h5>

<p>{product.description}</p>

<strong>₹{product.price}</strong>

</div>

</div>

)

}

export default ProductCard;