package com.ai.sqlassistant.util;

import org.springframework.stereotype.Component;

@Component
public class QueryValidator {

    public boolean isSafe(String sql) {
        if (sql == null || sql.trim().isEmpty()) {
            return false;
        }

        String upperSql = sql.toUpperCase().trim();

        if(!upperSql.startsWith("SELECT")) {
            return false;
        }

        String[] dangerousKeywords = {"INSERT", "UPDATE", "DELETE", "DROP", "TRUNCATE", "ALTER", "GRANT", "REVOKE", "EXEC", "CREATE"};

        for (String keyword : dangerousKeywords) {
            if (upperSql.contains(" " + (keyword) + " ")|| upperSql.contains("\n" + keyword + " ")) {
                return false;
            }
        }
        return true;
    }
}
