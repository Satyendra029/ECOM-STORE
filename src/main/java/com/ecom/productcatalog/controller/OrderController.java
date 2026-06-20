package com.ecom.productcatalog.controller;


import com.ecom.productcatalog.model.Order;
import com.ecom.productcatalog.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/orders")
@CrossOrigin(origins = "http://localhost:5173")
public class OrderController {
    @Autowired
    private OrderRepository orderRepository;

    // Create Order
    @PostMapping
    public Order createOrder(@RequestBody Order order){
        return orderRepository.save(order);
    }

    // Get All Orders
    @GetMapping
    public List<Order> getAllOrders(){
        return orderRepository.findAll();
    }

    // Get Order By Id
    @GetMapping("/{id}")
    public Order getOrderById(@PathVariable Long id){
        return orderRepository.findById(id).orElse(null);
    }

    // Delete Order
    @DeleteMapping("/{id}")
    public String deleteOrder(@PathVariable Long id){
        orderRepository.deleteById(id);
        return "Order deleted";
    }
}
