package com.portfolio.api;

import io.restassured.RestAssured;
import io.restassured.builder.RequestSpecBuilder;
import io.restassured.filter.log.LogDetail;
import io.restassured.http.ContentType;
import io.restassured.specification.RequestSpecification;
import org.testng.annotations.BeforeClass;

/** Shared request settings for all Restful Booker API tests. */
public abstract class BaseApiTest {

    protected static final String BASE_URI = "https://restful-booker.herokuapp.com";
    protected RequestSpecification spec;

    @BeforeClass
    public void setUpSpec() {
        spec = new RequestSpecBuilder()
                .setBaseUri(BASE_URI)
                .setContentType(ContentType.JSON)
                // Exact value: Restful Booker answers 418 to Rest Assured's default list of JSON types
                .setAccept("application/json")
                .build();

        // Print the request and response only when a check fails, to keep the output readable
        RestAssured.enableLoggingOfRequestAndResponseIfValidationFails(LogDetail.ALL);
    }
}
