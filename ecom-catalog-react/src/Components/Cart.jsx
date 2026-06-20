import Checkout from "./Checkout"

function Cart({ cart }) {

const total = cart.reduce((sum,item)=> sum + item.price,0)

return(

<div>

<h2>Your Cart</h2>

{cart.length === 0 ? (
<p>Cart is empty</p>
) : (

<>

<ul className="list-group mb-3">

{cart.map((item,index)=>(
<li key={index} className="list-group-item">
<img src={item.imageUrl} alt={item.name} style={{ maxWidth: '100px', maxHeight: '150px', margin: '0 auto', padding: '10px', alignItems: 'center' }} />
{item.name} - ${item.price}
</li>
))}

</ul>


<h4>Total : ${total}</h4>

<Checkout amount={total} />

</>

)}

</div>

)

}

export default Cart