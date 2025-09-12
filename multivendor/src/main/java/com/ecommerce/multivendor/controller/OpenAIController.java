    package com.ecommerce.multivendor.controller;


    import com.ecommerce.multivendor.model.User;
    import com.ecommerce.multivendor.request.ChatRequest;
    import com.ecommerce.multivendor.service.OpenAIService;
    import com.ecommerce.multivendor.service.UserService;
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
        private final UserService userService;
        @PostMapping()
        public String askGemini(@RequestBody ChatRequest req, @RequestHeader("Authorization") String token) throws Exception {
            User user = userService.findUserByJwtToken(token);
            return openAIService.askGemini(req.getQ(),user.getId(),req.getProductId());
        }

    }
