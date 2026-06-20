import axios from "axios"

function Checkout({amount}){

const payNow = async () => {

 const res = await axios.post(
   "http://localhost:8080/api/payment/create-order",
   {amount:amount}
 )

 const order = res.data

 const options = {

   key: "YOUR_RAZORPAY_KEY",

   amount: order.amount,

   currency: "INR",

   order_id: order.orderId,

   handler: async function (response){

      await axios.post(
        "http://localhost:8080/api/payment/verify",
        response
      )

      alert("Payment Successful")

   }

 }

 const rzp = new window.Razorpay(options)

 rzp.open()

}

return(

<button
className="btn btn-primary"
onClick={payNow}
>

Checkout & Pay

</button>

)

}

export default Checkout