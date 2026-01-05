


import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import ApoointmentCon from "./ApoointmentCon";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import axios from "axios";

// Publishable Key
const stripePromise = loadStripe("pk_test_51RjGSE2cHaTQHF07MDocJqtsLhqlOL2yHnRkhb2AQfUCZSHQ2RQYIavKBpmHmoQymKY5mK16Yh2vMRpTbOygnwdf00uWMHNYuJ"); // Your actual key


const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);
    const location = useLocation();
  const { doctorId } = useParams(); // agar tum url me doctor._id bhej rahe ho

  const { formData } = location.state || {}; // null safe

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
  e.preventDefault();
  setProcessing(true);

  try {
    
    const { data } = await axios.post("http://localhost:8000/payment/create-payment-intent", {
      amount: 500,
    });

    console.log("Client Secret Received:", data.clientSecret); 

    const result = await stripe.confirmCardPayment(data.clientSecret, {
      payment_method: {
        card: elements.getElement(CardElement),
      },
    });

    console.log("Stripe Result:", result); 

    if (result.error) {
      console.error(" Payment Error:", result.error.message);
      alert("Payment Failed: " + result.error.message);
    } else {
      if (result.paymentIntent.status === "succeeded") {
        

await axios.post("http://localhost:8000/Doctors/payment-success", {
    ...formData,
      // saara data pass karo
})
await axios.post("http://localhost:8000/users/appointment", {
    ...formData,
      // saara data pass karo

      
},
{
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`
  },
}
)

console.log("Sending data to backend:", {
  ...formData,
  docId: doctorId
});

navigate("/ApoointmentCon")
        alert("✅ Payment Successful!");
      }
      
      
    }
  } catch (err) {
if (err.responce && err.responce.status ===400) {
       alert("This time slot is already booked by another patient"); // ❌ This time slot is already booked
    }
// Yaha error aayega agar slot already booked hai
    console.error("Appointment error:", err);

    const msg = err?.response?.data?.message || "Something went wrong";
    alert(msg); // Ab yaha backend ka message show hoga

    // console.error(" Axios/Network Error:", err.message);
    // alert("Something went wrong");
    
  }

  setProcessing(false);
};

  return (
    
    <div className="w-full  h-[300px] flex justify-center items-center">
  <form onSubmit={handleSubmit} className="w-[400px] border p-4 rounded space-y-4">
  <label className="block font-medium text-gray-700">
    Enter your card details:
  </label>
  
  <div className="border p-2 rounded">
    <CardElement options={{
      style: {
        base: {
          fontSize: '16px',
          color: '#424770',
          '::placeholder': {
            color: '#aab7c4',
          },
        },
        invalid: {
          color: '#9e2146',
        },
      }
    }} />
  </div>

  <button
    type="submit"
    disabled={!stripe || processing}
    className="bg-blue-500 text-white px-4 py-2 rounded w-full"
    
  >
    {processing ? "Processing..." : "Pay ₹500"}
   
    
  </button>
</form>
</div>

  );
};

const CheckoutStripe = () => {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  );
};

export default CheckoutStripe;
