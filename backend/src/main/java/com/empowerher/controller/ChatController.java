
package com.empowerher.controller;

import com.empowerher.service.GeminiService;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "http://localhost:5173")
public class ChatController {

    private final GeminiService geminiService;

    public ChatController(GeminiService geminiService) {
        this.geminiService = geminiService;
    }

    @PostMapping
    public ResponseEntity<?> chat(
            @Valid @RequestBody ChatRequest request) {

        try {
            String reply = geminiService.generateResponse(
                    request.getMessage(),
                    request.getLanguage()
            );

            return ResponseEntity.ok(
                    Map.of("reply", reply)
            );

        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_GATEWAY)
                    .body(Map.of(
                            "error",
                            "AI assistant is temporarily unavailable. Please try again."
                    ));
        }
    }

    public static class ChatRequest {

        @NotBlank(message = "Message cannot be empty")
        @Size(max = 2000)
        private String message;

        @NotBlank
        @Pattern(regexp = "en|kn|hi|mr")
        private String language;

        public String getMessage() {
            return message;
        }

        public void setMessage(String message) {
            this.message = message;
        }

        public String getLanguage() {
            return language;
        }

        public void setLanguage(String language) {
            this.language = language;
        }
    }
}
