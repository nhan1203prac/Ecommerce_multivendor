package com.ecommerce.multivendor.service;


import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

import java.io.FileInputStream;

@Service
@Slf4j
public class OpenAIService {
    private final ChatClient chatClient;

    public OpenAIService(ChatClient.Builder chatClientBuilder) {
        this.chatClient = chatClientBuilder.build();
    }

    public String askGemini(String prompt) {
        return chatClient.prompt()
                .user(prompt)     // nội dung bạn muốn hỏi Gemini
                .call()
                .content();
    }
}
