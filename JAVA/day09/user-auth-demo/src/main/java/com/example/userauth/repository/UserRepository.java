package com.example.userauth.repository;

import com.example.userauth.model.User;
import org.springframework.stereotype.Repository;

import java.util.HashMap;
import java.util.Map;

@Repository
public class UserRepository {
    
    private final Map<String, User> userStore = new HashMap<>();
    
    public void save(User user) {
        userStore.put(user.getUsername(), user);
    }
    
    public User findByUsername(String username) {
        return userStore.get(username);
    }
    
    public boolean existsByUsername(String username) {
        return userStore.containsKey(username);
    }
}