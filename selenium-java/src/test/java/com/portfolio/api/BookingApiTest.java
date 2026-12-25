package com.portfolio.api;

import org.testng.annotations.Test;

import java.util.HashMap;
import java.util.Map;

import static io.restassured.RestAssured.given;
import static io.restassured.module.jsv.JsonSchemaValidator.matchesJsonSchemaInClasspath;
import static org.hamcrest.Matchers.*;

/**
 * Restful Booker API tests with Rest Assured and TestNG.
 * The tests depend on each other (dependsOnMethods), so they run in order and
 * later tests use the token and booking id saved by earlier ones.
 */
public class BookingApiTest extends BaseApiTest {

    private String token;
    private int bookingId;

    private Map<String, Object> bookingBody(int totalPrice, boolean depositPaid) {
        Map<String, Object> dates = new HashMap<>();
        dates.put("checkin", "2027-03-01");
        dates.put("checkout", "2027-03-05");

        Map<String, Object> booking = new HashMap<>();
        booking.put("firstname", "Aleksandar");
        booking.put("lastname", "Tester");
        booking.put("totalprice", totalPrice);
        booking.put("depositpaid", depositPaid);
        booking.put("bookingdates", dates);
        booking.put("additionalneeds", "Breakfast");
        return booking;
    }

    @Test(description = "API-01: health check")
    public void healthCheck() {
        given().spec(spec)
        .when()
            .get("/ping")
        .then()
            .statusCode(201)
            .time(lessThan(10000L));
    }

    @Test(description = "API-02: create auth token")
    public void createToken() {
        Map<String, String> credentials = Map.of("username", "admin", "password", "password123");

        token = given().spec(spec)
                .body(credentials)
            .when()
                .post("/auth")
            .then()
                .statusCode(200)
                .body("token", not(emptyOrNullString()))
                .extract().path("token");
    }

    @Test(description = "API-03: create booking", dependsOnMethods = "createToken")
    public void createBooking() {
        bookingId = given().spec(spec)
                .body(bookingBody(250, true))
            .when()
                .post("/booking")
            .then()
                .statusCode(200)
                .body("bookingid", notNullValue())
                .body("booking.firstname", equalTo("Aleksandar"))
                .body("booking.totalprice", equalTo(250))
                .body("booking.bookingdates.checkin", equalTo("2027-03-01"))
                .extract().path("bookingid");
    }

    @Test(description = "API-04: get booking by id and validate the JSON schema", dependsOnMethods = "createBooking")
    public void getBookingMatchesSchema() {
        given().spec(spec)
        .when()
            .get("/booking/{id}", bookingId)
        .then()
            .statusCode(200)
            .body(matchesJsonSchemaInClasspath("schemas/booking-schema.json"))
            .body("firstname", equalTo("Aleksandar"))
            .body("depositpaid", equalTo(true));
    }

    @Test(description = "API-05: update booking with token", dependsOnMethods = "getBookingMatchesSchema")
    public void updateBooking() {
        given().spec(spec)
            .cookie("token", token)
            .body(bookingBody(300, false))
        .when()
            .put("/booking/{id}", bookingId)
        .then()
            .statusCode(200)
            .body("totalprice", equalTo(300))
            .body("depositpaid", equalTo(false));
    }

    @Test(description = "API-06: update booking without token is rejected", dependsOnMethods = "updateBooking")
    public void updateWithoutTokenIsRejected() {
        given().spec(spec)
            .body(bookingBody(1, false))
        .when()
            .put("/booking/{id}", bookingId)
        .then()
            .statusCode(403);
    }

    @Test(description = "API-07: delete booking", dependsOnMethods = "updateWithoutTokenIsRejected")
    public void deleteBooking() {
        given().spec(spec)
            .cookie("token", token)
        .when()
            .delete("/booking/{id}", bookingId)
        .then()
            .statusCode(201);
    }

    @Test(description = "API-08: deleted booking is not found", dependsOnMethods = "deleteBooking")
    public void deletedBookingIsNotFound() {
        given().spec(spec)
        .when()
            .get("/booking/{id}", bookingId)
        .then()
            .statusCode(404);
    }
}
