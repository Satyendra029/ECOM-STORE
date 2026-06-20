package com.ecom.productcatalog.repository;

import com.ecom.productcatalog.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<Order,Long> {
}

