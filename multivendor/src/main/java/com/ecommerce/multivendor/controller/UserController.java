package com.ecommerce.multivendor.controller;

import com.ecommerce.multivendor.model.Address;
import com.ecommerce.multivendor.model.User;
import com.ecommerce.multivendor.repository.AddressRepository;
import com.ecommerce.multivendor.repository.UserRepository;
import com.ecommerce.multivendor.service.UserService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class UserController {
    UserRepository userRepository;
    UserService userService;
    AddressRepository addressRepository;
    @GetMapping("/users/profile")
    public ResponseEntity<User> findUserByJwtToken(@RequestHeader("Authorization") String jwt) throws Exception {
        User user = userService.findUserByJwtToken(jwt);
        return ResponseEntity.ok(user);
    }

    @PostMapping("/users/add/address")
    public ResponseEntity<User> addAddress(@RequestHeader("Authorization") String jwt, @RequestBody Address req) throws Exception {
        User user = userService.findUserByJwtToken(jwt);
        if(user.getAddresses().contains(req)) {
            return ResponseEntity.ok(user);
        }
        Address savedAddress = addressRepository.save(req);
        user.getAddresses().add(savedAddress);

        return ResponseEntity.ok(userRepository.save(user));
    }
}
