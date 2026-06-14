package com.ai.sqlassistant.service;

import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.DriverManagerDataSource;
import org.springframework.stereotype.Service;

import java.sql.Connection;
import java.sql.DatabaseMetaData;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentMap;

@Service
@RequiredArgsConstructor
public class DatabaseService {

    private final Map<String, DatabaseCredentials> activeSessions = new ConcurrentHashMap<>();

    public static class DatabaseCredentials {
        public String username;
        public String password;
        public String url;
        public String Schema;
        public DatabaseCredentials(String username, String password, String url, String Schema) {
            this.username = username;
            this.password = password;
            this.url = url;
            this.Schema = Schema;
        }
    }

    public String createSession(String username, String password, String url, String schema) {
        String sessionId = UUID.randomUUID().toString();

        activeSessions.put(sessionId, new DatabaseCredentials(username, password, url, schema));

        return sessionId;

    }

    public DatabaseCredentials getCredentials(String sessionId) {
        return activeSessions.get(sessionId);
    }




    public String extractSchema(String jdbcUrl, String username, String password) throws Exception {

        StringBuilder schemaBuilder = new StringBuilder();
        try (Connection connection = DriverManager
                .getConnection(jdbcUrl,username,password)) {

            DatabaseMetaData metaData = connection.getMetaData();

            ResultSet tables = metaData.getTables(null, "public","%", new String[] {"TABLE"});

            while (tables.next()) {
                String tableName = tables.getString("TABLE_NAME");
                schemaBuilder.append("Table: ").append(tableName).append("\nColumns:");

                ResultSet columns = metaData.getColumns(null, "public", tableName, "%");

                List<String> columnNames = new ArrayList<>();
                while (columns.next()) {
                    columnNames.add(columns.getString("COLUMN_NAME")+ " (" + columns.getString("TYPE_NAME") + ")");
                }

                schemaBuilder.append(String.join(", ", columnNames)).append("\n\n");
            }
        }

        return schemaBuilder.toString();
    }



    public List<Map<String, Object>> executeDynamicQuery(String url, String username, String password, String sql) {

        // 1. Create a dynamic connection to the specific database
        DriverManagerDataSource dataSource = new DriverManagerDataSource();
        dataSource.setUrl(url);
        dataSource.setUsername(username);
        dataSource.setPassword(password);
        // 2. Wrap it in a Spring JdbcTemplate
        JdbcTemplate jdbcTemplate = new JdbcTemplate(dataSource);
        // 3. Execute the SQL and return the rows!
        // queryForList automatically converts SQL rows into a JSON-friendly Map structure
        return jdbcTemplate.queryForList(sql);
    }
}
