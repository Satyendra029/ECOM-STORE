package com.ecom.productcatalog.service;

import com.ecom.productcatalog.model.Cart;
import com.ecom.productcatalog.repository.CartRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CartService {

    private final CartRepository cartRepository;

    public CartService(CartRepository cartRepository){
        this.cartRepository = cartRepository;
    }

    public Cart addToCart(Cart cart){
        return cartRepository.save(cart);
    }

    public List<Cart> getCartItems(){
        return cartRepository.findAll();
    }

    public void removeItem(Long id){
        cartRepository.deleteById(id);
    }

    public Cart updateCartItem(Long id, Cart updatedCart) {

        Cart cart = cartRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cart item not found"));

        cart.setQuantity(updatedCart.getQuantity());

        return cartRepository.save(cart);
    }
}





