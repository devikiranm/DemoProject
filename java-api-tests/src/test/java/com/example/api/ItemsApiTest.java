package com.example.api;

import io.restassured.RestAssured;
import io.restassured.http.ContentType;
import org.hamcrest.Matchers;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.List;

import static io.restassured.RestAssured.given;
import static org.hamcrest.MatcherAssert.assertThat;
import static org.hamcrest.Matchers.*;

class ItemsApiTest {

    @BeforeAll
    static void setup() {
        RestAssured.baseURI = "http://localhost";
        RestAssured.port = 3000;
    }

    @Test
    @DisplayName("GET /api/items returns all items when no query is provided")
    void getItemsWithoutQueryReturnsAllItems() {
        List<String> items =
                given()
                        .accept(ContentType.JSON)
                .when()
                        .get("/api/items")
                .then()
                        .statusCode(200)
                        .contentType(ContentType.JSON)
                        .body("items", notNullValue())
                        .extract()
                        .jsonPath()
                        .getList("items", String.class);

        assertThat(items, contains("Apple", "Banana", "Cherry", "Date", "Elderberry"));
    }

    @Test
    @DisplayName("GET /api/items filters items by query (case-insensitive, substring match)")
    void getItemsWithQueryFiltersResults() {
        List<String> items =
                given()
                        .accept(ContentType.JSON)
                        .queryParam("query", "an")
                .when()
                        .get("/api/items")
                .then()
                        .statusCode(200)
                        .contentType(ContentType.JSON)
                        .body("items", notNullValue())
                        .extract()
                        .jsonPath()
                        .getList("items", String.class);

        assertThat(items, hasItem("Banana"));
        assertThat(items, not(hasItem("Apple")));
    }
}
