
package com.empowerher.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;

@Service
public class GeminiService {

    @Value("${gemini.api.key}")
    private String apiKey;

    private static final String API_URL =
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent";

    private final RestTemplate restTemplate = new RestTemplate();

    public String generateResponse(String message, String language) {

        String languageName = switch (language) {
            case "kn" -> "Kannada";
            case "hi" -> "Hindi";
            case "mr" -> "Marathi";
            default -> "English";
        };

        String prompt = """
                You are Sakhi AI, a friendly assistant for the
                HerUnnati platform.

                Help rural women understand:
                - Government schemes
                - Education and digital literacy
                - Employment opportunities
                - Entrepreneurship
                - Women empowerment
                - Sustainable livelihoods

                Use simple words and short sentences.
                Give practical and helpful answers.
                Be respectful, friendly and supportive.
                Reply only in %s.

                User question: %s
                """.formatted(languageName, message);

        Map<String, Object> requestBody = Map.of(
                "contents", List.of(
                        Map.of(
                                "parts", List.of(
                                        Map.of("text", prompt)
                                )
                        )
                )
        );

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("x-goog-api-key", apiKey);

        HttpEntity<Map<String, Object>> request =
                new HttpEntity<>(requestBody, headers);

        try {

            Map response = restTemplate.postForObject(
                    API_URL,
                    request,
                    Map.class
            );

            if (response == null ||
                    !response.containsKey("candidates")) {
                throw new RuntimeException(
                        "Gemini returned an empty response."
                );
            }

            List candidates = (List) response.get("candidates");

            if (candidates.isEmpty()) {
                throw new RuntimeException(
                        "Gemini did not generate a response."
                );
            }

            Map firstCandidate = (Map) candidates.get(0);
            Map content = (Map) firstCandidate.get("content");
            List parts = (List) content.get("parts");
            Map firstPart = (Map) parts.get(0);

            return firstPart.get("text").toString();

        } catch (RestClientException e) {

            System.err.println(
                    "GEMINI API ERROR: " + e.getMessage()
            );

            throw new RuntimeException(
                    "Gemini API request failed."
            );

        } catch (RuntimeException e) {
            throw e;

        } catch (Exception e) {

            System.err.println(
                    "GEMINI RESPONSE ERROR: " + e.getMessage()
            );

            throw new RuntimeException(
                    "Unable to process Gemini response."
            );
        }
    }
}
