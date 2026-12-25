package com.portfolio.tests;

import com.portfolio.base.BaseTest;
import com.portfolio.pages.InventoryPage;
import com.portfolio.pages.LoginPage;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.Assert;
import org.testng.annotations.Test;

import java.time.Duration;

import static com.portfolio.data.TestData.*;

public class LoginTest extends BaseTest {

    @Test(description = "TC-01: user can log in with valid credentials")
    public void userCanLoginWithValidCredentials() {
        InventoryPage inventory = new LoginPage(driver).login(STANDARD_USER, PASSWORD);

        new WebDriverWait(driver, Duration.ofSeconds(10))
                .until(ExpectedConditions.urlContains("inventory.html"));
        Assert.assertEquals(inventory.getTitle(), "Products");
    }

    @Test(description = "TC-02: locked out user sees an error message")
    public void lockedOutUserSeesError() {
        LoginPage loginPage = new LoginPage(driver);
        loginPage.login(LOCKED_OUT_USER, PASSWORD);

        Assert.assertEquals(loginPage.getErrorMessage(), MSG_LOCKED_OUT);
    }

    @Test(description = "TC-03: invalid credentials show an error message")
    public void invalidCredentialsShowError() {
        LoginPage loginPage = new LoginPage(driver);
        loginPage.login(INVALID_USER, INVALID_PASSWORD);

        Assert.assertEquals(loginPage.getErrorMessage(), MSG_INVALID_CREDENTIALS);
    }
}
