package com.portfolio.data;

/** Public demo credentials published on https://www.saucedemo.com */
public final class TestData {

    private TestData() {
    }

    public static final String PASSWORD = "secret_sauce";
    public static final String STANDARD_USER = "standard_user";
    public static final String LOCKED_OUT_USER = "locked_out_user";
    public static final String INVALID_USER = "wrong_user";
    public static final String INVALID_PASSWORD = "wrong_password";

    public static final String FIRST_NAME = "Aleksandar";
    public static final String LAST_NAME = "Tester";
    public static final String POSTAL_CODE = "21000";

    public static final String BACKPACK = "sauce-labs-backpack";
    public static final String BIKE_LIGHT = "sauce-labs-bike-light";

    public static final String MSG_LOCKED_OUT = "Epic sadface: Sorry, this user has been locked out.";
    public static final String MSG_INVALID_CREDENTIALS =
            "Epic sadface: Username and password do not match any user in this service";
    public static final String MSG_FIRST_NAME_REQUIRED = "Error: First Name is required";
    public static final String MSG_ORDER_COMPLETE = "Thank you for your order!";
}
