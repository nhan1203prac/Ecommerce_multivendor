package com.ecommerce.multivendor.service;

import com.ecommerce.multivendor.domain.OrderStatus;
import com.ecommerce.multivendor.exception.ProductException;
import com.ecommerce.multivendor.model.Order;
import com.ecommerce.multivendor.model.Product;
import com.ecommerce.multivendor.repository.OrderRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Slf4j
public class OpenAIService {
    private final ChatClient chatClient;
    private final ProductService productService;
    private final OrderRepository orderRepository;

    public OpenAIService(ChatClient.Builder chatClientBuilder, ProductService productService, OrderRepository orderRepository) {
        this.chatClient = chatClientBuilder.build();
        this.productService = productService;
        this.orderRepository = orderRepository;
    }

    public String askGemini(String prompt, Long userId, Long productId) throws ProductException {
        // If productId is provided → handle product directly
        if (productId != null) {
            return handleProductById(prompt, productId);
        }

        // Otherwise → classify intent
        String intent = chatClient.prompt()
                .user("Classify the following user query: \"" + prompt + "\". " +
                        "If it is about products, return 'PRODUCT'. " +
                        "If it is about orders, return 'ORDER'. " +
                        "Otherwise, return 'OTHER'. " +
                        "Return ONLY one of these three words.")
                .call()
                .content()
                .trim();

        log.info("Intent: {}", intent);

        if (intent.contains("PRODUCT")) {
            return handleProductByName(prompt);
        } else if (intent.contains("ORDER")) {
            return handleOrderIntent(prompt, userId);
        }

        // OTHER → let Gemini answer freely
        return chatClient.prompt()
                .user(prompt)
                .call()
                .content();
    }

    // ----------- ORDER -------------
    private String handleOrderIntent(String prompt, Long userId) {
        String orderIntent = chatClient.prompt()
                .user("User asked: \"" + prompt + "\". " +
                        "Classify into one of the following categories: " +
                        "'ORDER_COUNT' (ask about total number of orders), " +
                        "'ORDER_CANCELLED_COUNT' (ask about cancelled orders), " +
                        "'ORDER_DETAIL' (ask about a specific order). " +
                        "Return ONLY one of these words.")
                .call()
                .content()
                .trim();

        log.info("OrderIntent: {}", orderIntent);

        if (orderIntent.contains("ORDER_COUNT")) {
            int totalOrders = orderRepository.countByUserId(userId);
            return "You have a total of " + totalOrders + " orders.";
        }

        if (orderIntent.contains("ORDER_CANCELLED_COUNT")) {
            int cancelledOrders = orderRepository.countByUserIdAndOrderStatus(userId, OrderStatus.CANCELLED);
            return "You have " + cancelledOrders + " cancelled orders.";
        }

        if (orderIntent.contains("ORDER_DETAIL")) {
            String orderId = chatClient.prompt()
                    .user("From the sentence: \"" + prompt +
                            "\" extract ONLY the order ID (numeric). " +
                            "If there is no order ID mentioned, return exactly 'NONE'. " +
                            "Do not add any extra text.")
                    .call()
                    .content()
                    .trim();

            String cleanOrderId = orderId.replaceAll("[^0-9]", ""); // keep only digits
            Order order = null;

            if (orderId.equalsIgnoreCase("NONE") || cleanOrderId.isEmpty()) {
                order = orderRepository.findTopByUserIdOrderByOrderStatus(userId).orElse(null);
            } else {
                order = orderRepository.findByIdAndUserId(Long.parseLong(cleanOrderId), userId).orElse(null);
            }

            if (order == null) {
                return "You do not have any orders yet.";
            }
            return formatOrderInfo(order);
        }

        return "Sorry, I could not understand your request about orders.";
    }

    // ----------- PRODUCT -------------
    private String handleProductById(String prompt, Long productId) throws ProductException {
        Product product = productService.findProductById(productId);
        String productInfo = formatProductInfo(product);

        return chatClient.prompt()
                .user("User asked: \"" + prompt + "\"\n" +
                        "Here is the product data:\n" + productInfo + "\n\n" +
                        "Based on the product data above, answer the user’s question naturally in English.")
                .call()
                .content()
                .trim();
    }

    private String handleProductByName(String prompt) {
        String productName = chatClient.prompt()
                .user("From the sentence: \"" + prompt +
                        "\" extract ONLY the product name. " +
                        "Return only the name, nothing else.")
                .call()
                .content()
                .trim();
        log.info("productName: {}", productName);

        List<String> products = productService.seacrhProducts(productName).stream()
                .map(this::formatProductInfo)
                .collect(Collectors.toList());

        if (products.isEmpty()) {
            return "Sorry, I could not find any product matching \"" + productName + "\".";
        }

        return String.join("\n\n", products);
    }

    // ----------- FORMAT -------------
    private String formatOrderInfo(Order order) {
        StringBuilder sb = new StringBuilder();
        sb.append("📦 Order #").append(order.getId()).append("\n");
        sb.append("Status: ").append(order.getOrderStatus()).append("\n");
        sb.append("Total: ").append(String.format("%,.2f USD", order.getTotalSellingPrice())).append("\n");
        sb.append("Created on: ").append(order.getOrderDate()).append("\n");

        if (order.getOrderItems() != null && !order.getOrderItems().isEmpty()) {
            sb.append("Items:\n");
            order.getOrderItems().forEach(item ->
                    sb.append(" - ").append(item.getProduct().getTitle())
                            .append(" x ").append(item.getQuantity())
                            .append("\n")
            );
        }
        return sb.toString();
    }

    private String formatProductInfo(Product product) {
        StringBuilder sb = new StringBuilder();
        sb.append("📦 Product Information:\n");
        sb.append("Name: ").append(product.getTitle()).append("\n");

        if (product.getDescription() != null && !product.getDescription().isBlank()) {
            sb.append("Description: ").append(product.getDescription()).append("\n");
        }

        if (product.getMrpPrice() > 0) {
            sb.append("Price: ").append(String.format("%,.2f USD", (double) product.getMrpPrice())).append("\n");
        }

        if (product.getCategory() != null) {
            sb.append("Category: ").append(product.getCategory().getName()).append("\n");
        }

        if (product.getQuantity() > 0) {
            sb.append("Stock: ").append(product.getQuantity()).append(" items\n");
        }

        if (product.getImages() != null && !product.getImages().isEmpty()) {
            sb.append("Image: ").append(product.getImages().get(0)).append("\n");
        }

        return sb.toString();
    }
}
