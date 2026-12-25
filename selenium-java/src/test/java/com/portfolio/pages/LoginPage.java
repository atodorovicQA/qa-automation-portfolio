package com.portfolio.pages;

import com.portfolio.base.BasePage;
import org.openqa.selenium.WebDriver;

public class LoginPage extends BasePage {

    public LoginPage(WebDriver driver) {
        super(driver);
    }

    public InventoryPage login(String username, String password) {
        type(testId("username"), username);
        type(testId("password"), password);
        click(testId("login-button"));
        return new InventoryPage(driver);
    }

    public String getErrorMessage() {
        return text(testId("error"));
    }
}
