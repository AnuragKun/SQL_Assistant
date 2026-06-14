package com.ai.sqlassistant.service;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.client.advisor.MessageChatMemoryAdvisor;
import org.springframework.ai.chat.memory.ChatMemory;
import org.springframework.ai.chat.memory.InMemoryChatMemoryRepository;
import org.springframework.ai.chat.memory.MessageWindowChatMemory;
import org.springframework.stereotype.Service;


@Service
public class GeminiApiClient {
    private final ChatClient chatClient;
    private final ChatMemory chatMemory;
//    private final ChatClient insightClient;

    public GeminiApiClient(ChatClient.Builder chatClientBuilder) {
        this.chatMemory = MessageWindowChatMemory.builder()
                .chatMemoryRepository(new InMemoryChatMemoryRepository())
                .maxMessages(20)
                .build();

        this.chatClient = chatClientBuilder
                .defaultSystem("You are a senior PostgreSQL expert. "
                        + "You ONLY respond with raw SQL SELECT queries. "
                        + "Do NOT include markdown formatting like ```sql or any explanations. "
                        + "If the user refers to a previous query, "
                        + "use the context of the previous conversation to refine the SQL.")
                .build();

//        this.insightClient = chatClientBuilder
//                .defaultSystem("You are a friendly data analyst. "
//                        + "Given a user's question and the resulting data, "
//                        + "provide a brief, clear, human-readable insight in 1-2 sentences. "
//                        + "Do NOT mention SQL or technical details.")
//                .defaultAdvisors()  // Clear any advisors
//                .build();

    }

    public String generateSql(String schema, String question, String sessionId) {
        String userMessage = "Database schema:\n" + schema +
                "\n\nQuestion:\n" + question;

        return chatClient.prompt()
                .user(userMessage)
                .advisors(MessageChatMemoryAdvisor.builder(chatMemory).build())
                .advisors(a -> a.param(ChatMemory.CONVERSATION_ID,sessionId))
                .call()
                .content();
    }

    public String interpretResults(String question, String data) {
        String userMessage = "The user asked: \"" + question + "\"\n\n"
                + "The query returned this data:\n" + data + "\n\n"
                + "Provide a brief human-readable insight.";

        return chatClient.prompt()
                .system("You are a friendly data analyst. Given a user's question and data, "
                        + "provide a brief human-readable insight in 1-2 sentences. "
                        + "Do NOT mention SQL or technical details.")
                .user("The user asked: \"" + question + "\"\n\nData:\n" + data)
                .call()
                .content();
    }
}
