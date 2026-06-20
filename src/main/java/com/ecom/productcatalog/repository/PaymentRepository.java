package com.ecom.productcatalog.repository;

import com.ecom.productcatalog.model.Payment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PaymentRepository extends JpaRepository<Payment,Long> {
}
