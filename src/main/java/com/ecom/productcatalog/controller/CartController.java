package com.ecom.productcatalog.controller;

import com.ecom.productcatalog.model.Cart;
import com.ecom.productcatalog.repository.CartRepository;
import com.ecom.productcatalog.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "http://localhost:5173")
public class CartController {

    @Autowired
    CartService cartService;
    private final CartRepository cartRepository;

    public CartController(CartRepository cartRepository){
        this.cartRepository = cartRepository;
    }

    @PostMapping
    public Cart addToCart(@RequestBody Cart cart){
        return cartRepository.save(cart);
    }

    @GetMapping
    public List<Cart> getCartItems(){
        return cartRepository.findAll();
    }

    @DeleteMapping("/{id}")
    public void removeFromCart(@PathVariable Long id){
        cartRepository.deleteById(id);
    }
    @PutMapping("/{id}")
    public Cart updateCart(@PathVariable Long id,
                           @RequestBody Cart cart) {
        return cartService.updateCartItem(id, cart);
    }
}