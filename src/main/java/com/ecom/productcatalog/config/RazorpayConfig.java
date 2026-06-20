package com.ecom.productcatalog.config;

import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RazorpayConfig {
        @Bean
        public RazorpayClient razorpayClient() throws RazorpayException {

            return new RazorpayClient(
                    "YOUR_KEY_ID",
                    "YOUR_KEY_SECRET"
            );
        }
}
