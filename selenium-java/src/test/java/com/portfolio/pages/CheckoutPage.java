package com.portfolio.pages;

import com.portfolio.base.BasePage;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;

public class CheckoutPage extends BasePage {

    private final By completeHeader = By.className("complete-header");

    public CheckoutPage(WebDriver driver) {
        super(driver);
    }

    public void fillCustomerInfo(String firstName, String lastName, String postalCode) {
        if (!firstName.isEmpty()) type(testId("firstName"), firstName);
        if (!lastName.isEmpty()) type(testId("lastName"), lastName);
        if (!postalCode.isEmpty()) type(testId("postalCode"), postalCode);
        click(testId("continue"));
    }

    public boolean isOnOverviewStep() {
        return wait.until(ExpectedConditions.urlContains("checkout-step-two.html"));
    }

    public void finish() {
        click(testId("finish"));
    }

    public String getErrorMessage() {
        return text(testId("error"));
    }

    public String getCompleteHeader() {
        return text(completeHeader);
    }
}
