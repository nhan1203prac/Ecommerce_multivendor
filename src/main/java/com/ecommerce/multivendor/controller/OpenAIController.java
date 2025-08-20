    package com.ecommerce.multivendor.controller;


    import com.ecommerce.multivendor.service.OpenAIService;
    import lombok.RequiredArgsConstructor;
    import org.springframework.ai.chat.client.ChatClient;
    import org.springframework.ai.chat.model.ChatModel;

    import org.springframework.ai.chat.prompt.Prompt;

    import org.springframework.beans.factory.annotation.Autowired;
    import org.springframework.http.ResponseEntity;
    import org.springframework.web.bind.annotation.*;

    @RestController
    @RequestMapping("/chat/openai")
    @RequiredArgsConstructor
    public class OpenAIController {
        private final OpenAIService openAIService;
        @GetMapping()
        public String askGemini(@RequestBody String q) {
            return openAIService.askGemini(q);
        }

    }
