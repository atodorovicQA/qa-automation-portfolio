package com.portfolio.tests;

import com.portfolio.base.BaseTest;
import com.portfolio.pages.CheckoutPage;
import com.portfolio.pages.InventoryPage;
import com.portfolio.pages.LoginPage;
import org.testng.Assert;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

import static com.portfolio.data.TestData.*;

public class CheckoutTest extends BaseTest {

    private CheckoutPage checkout;

    @BeforeMethod
    public void openCheckout() {
        InventoryPage inventory = new LoginPage(driver).login(STANDARD_USER, PASSWORD);
        inventory.addToCart(BACKPACK);
        checkout = inventory.openCart().checkout();
    }

    @Test(description = "TC-07: user can complete an order end to end")
    public void userCanCompleteOrder() {
        checkout.fillCustomerInfo(FIRST_NAME, LAST_NAME, POSTAL_CODE);
        Assert.assertTrue(checkout.isOnOverviewStep());

        checkout.finish();
        Assert.assertEquals(checkout.getCompleteHeader(), MSG_ORDER_COMPLETE);
    }

    @Test(description = "TC-08: checkout requires a first name")
    public void checkoutRequiresFirstName() {
        checkout.fillCustomerInfo("", LAST_NAME, POSTAL_CODE);

        Assert.assertEquals(checkout.getErrorMessage(), MSG_FIRST_NAME_REQUIRED);
    }
}
