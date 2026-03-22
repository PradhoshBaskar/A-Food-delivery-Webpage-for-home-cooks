package com.frommykitchen.config;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.test.context.ContextConfiguration;
import org.springframework.test.context.junit.jupiter.SpringExtension;

import javax.sql.DataSource;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.Mockito.mock;

@ExtendWith(SpringExtension.class)
@ContextConfiguration(classes = {DataSourceConfig.class, DataSourceConfigTest.TestConfig.class})
public class DataSourceConfigTest {

    @Configuration
    static class TestConfig {
        @Bean
        public DataSource dataSource() {
            // Create a mock DataSource bean for the test context
            return mock(DataSource.class);
        }
    }

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Autowired
    private NamedParameterJdbcTemplate namedParameterJdbcTemplate;

    @Test
    public void testJdbcTemplateBeanIsCreated() {
        // Assert that the JdbcTemplate bean is successfully created and injected
        assertNotNull(jdbcTemplate, "JdbcTemplate should not be null");
    }

    @Test
    public void testNamedParameterJdbcTemplateBeanIsCreated() {
        // Assert that the NamedParameterJdbcTemplate bean is successfully created and injected
        assertNotNull(namedParameterJdbcTemplate, "NamedParameterJdbcTemplate should not be null");
    }
}
