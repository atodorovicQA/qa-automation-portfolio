package com.portfolio.tests;

import com.portfolio.base.BaseTest;
import com.portfolio.pages.CartPage;
import com.portfolio.pages.InventoryPage;
import com.portfolio.pages.LoginPage;
import org.testng.Assert;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

import static com.portfolio.data.TestData.*;

public class CartTest extends BaseTest {

    private InventoryPage inventory;

    @BeforeMethod
    public void login() {
        // Runs after BaseTest.setUp(), because TestNG calls parent configuration methods first
        inventory = new LoginPage(driver).login(STANDARD_USER, PASSWORD);
    }

    @Test(description = "TC-04: adding products updates the cart badge and cart content")
    public void addingProductsUpdatesCart() {
        inventory.addToCart(BACKPACK);
        inventory.addToCart(BIKE_LIGHT);
        Assert.assertEquals(inventory.getCartBadgeCount(), "2");

        CartPage cart = inventory.openCart();
        Assert.assertEquals(cart.getItemCount(), 2);
        Assert.assertTrue(cart.getItemNames().contains("Sauce Labs Backpack"));
        Assert.assertTrue(cart.getItemNames().contains("Sauce Labs Bike Light"));
    }

    @Test(description = "TC-05: removing a product empties the cart badge")
    public void removingProductEmptiesBadge() {
        inventory.addToCart(BACKPACK);
        Assert.assertEquals(inventory.getCartBadgeCount(), "1");

        inventory.removeFromCart(BACKPACK);
        Assert.assertFalse(inventory.isCartBadgeDisplayed(), "Cart badge should not be displayed");
    }

    @Test(description = "TC-06: products can be sorted by price from low to high")
    public void productsSortedByPriceLowToHigh() {
        inventory.sortBy("lohi");

        List<Double> prices = inventory.getPrices();
        List<Double> sorted = new ArrayList<>(prices);
        Collections.sort(sorted);
        Assert.assertEquals(prices, sorted);
    }
}
