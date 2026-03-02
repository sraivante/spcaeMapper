package com.spacemapper.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.jdbc.DataSourceProperties;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;

@Configuration
public class DatabaseInitConfig {

    private static final Logger log = LoggerFactory.getLogger(DatabaseInitConfig.class);

    @Value("${app.db.name}")
    private String dbName;

    @Value("${app.db.host}")
    private String dbHost;

    @Value("${app.db.port}")
    private String dbPort;

    @Value("${spring.datasource.username}")
    private String username;

    @Value("${spring.datasource.password}")
    private String password;

    @Bean
    @Primary
    @ConfigurationProperties("spring.datasource")
    public DataSourceProperties dataSourceProperties() {
        return new DataSourceProperties();
    }

    @Bean
    @Primary
    public DataSource dataSource(DataSourceProperties properties) {
        createDatabaseIfNotExists();
        return properties.initializeDataSourceBuilder().build();
    }

    private void createDatabaseIfNotExists() {
        String adminUrl = "jdbc:postgresql://" + dbHost + ":" + dbPort + "/postgres";
        try (Connection conn = DriverManager.getConnection(adminUrl, username, password)) {
            ResultSet rs = conn.createStatement().executeQuery(
                    "SELECT 1 FROM pg_database WHERE datname = '" + dbName + "'");
            if (!rs.next()) {
                conn.createStatement().execute("CREATE DATABASE " + dbName);
                log.info("Database '{}' created successfully", dbName);
            } else {
                log.info("Database '{}' already exists", dbName);
            }
        } catch (Exception e) {
            log.warn("Could not auto-create database '{}': {}", dbName, e.getMessage());
        }
    }
}
