package com.ecommerce.multivendor.service.iml;

import com.ecommerce.multivendor.domain.USER_ROLE;
import com.ecommerce.multivendor.model.User;
import com.ecommerce.multivendor.repository.UserRepository;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class DataInitialComponent implements CommandLineRunner {
    UserRepository userRepository;
    PasswordEncoder passwordEncoder;
    @Override
    public void run(String... args) throws Exception {
        initializeAdmin();
    }
    public void initializeAdmin() {
        String adminUsername = "admin";
        if(userRepository.findByEmail(adminUsername) == null) {
            User user = new User();
            user.setEmail(adminUsername);
            user.setPassword(passwordEncoder.encode(adminUsername));
            user.setFullName("vothanhnhan");
            user.setRole(USER_ROLE.ROLE_ADMIN);
            User admin = userRepository.save(user);
        }
    }
}
