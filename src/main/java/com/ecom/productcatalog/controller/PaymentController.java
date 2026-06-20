package com.ecom.productcatalog.controller;

import com.ecom.productcatalog.model.Payment;
import com.ecom.productcatalog.repository.PaymentRepository;

import com.ecom.productcatalog.repository.PaymentRepository;
import com.razorpay.Order;
//import com.razorpay.Payment;
import com.razorpay.RazorpayClient;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/payment")
@CrossOrigin(origins = "http://localhost:5173")

public class PaymentController {

    @Autowired
    RazorpayClient razorpayClient;

    @Autowired
    PaymentRepository paymentRepository;

    @PostMapping("/create-order")
    public Map<String,Object> createOrder() throws Exception {

        JSONObject options = new JSONObject();

        options.put("amount", 50000);
        options.put("currency", "INR");
        options.put("receipt", "order_rcptid_11");

        Order order = razorpayClient.orders.create(options);

        Map<String,Object> response = new HashMap<>();

        response.put("orderId", order.get("id"));
        response.put("amount", order.get("amount"));

        return response;
    }

    // STEP 5 → Payment Verification
    @PostMapping("/verify")
    public String verifyPayment(@RequestBody Map<String,String> data){

        String paymentId = data.get("razorpay_payment_id");
        String orderId = data.get("razorpay_order_id");
        String signature = data.get("razorpay_signature");

        Payment payment = new Payment();
        payment.setPaymentId(paymentId);
        payment.setOrderId(orderId);
        payment.setSignature(signature);
        payment.setStatus("SUCCESS");

        paymentRepository.save(payment);

        return "Payment Verified Successfully";
    }
}
