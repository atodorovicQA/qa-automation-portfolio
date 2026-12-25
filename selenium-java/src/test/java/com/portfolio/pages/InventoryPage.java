package com.portfolio.pages;

import com.portfolio.base.BasePage;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.Select;

import java.util.List;
import java.util.stream.Collectors;

public class InventoryPage extends BasePage {

    private final By title = By.className("title");
    private final By cartBadge = By.className("shopping_cart_badge");
    private final By cartLink = By.className("shopping_cart_link");
    private final By sortDropdown = By.className("product_sort_container");
    private final By itemPrices = By.className("inventory_item_price");

    public InventoryPage(WebDriver driver) {
        super(driver);
    }

    public String getTitle() {
        return text(title);
    }

    public void addToCart(String productId) {
        click(testId("add-to-cart-" + productId));
    }

    public void removeFromCart(String productId) {
        click(testId("remove-" + productId));
    }

    public String getCartBadgeCount() {
        return text(cartBadge);
    }

    /** Waits up to 10 s for the badge to disappear; returns false once it is gone. */
    public boolean isCartBadgeDisplayed() {
        try {
            return !wait.until(ExpectedConditions.invisibilityOfElementLocated(cartBadge));
        } catch (org.openqa.selenium.TimeoutException e) {
            return true;
        }
    }

    public void sortBy(String value) {
        new Select(waitVisible(sortDropdown)).selectByValue(value);
    }

    public List<Double> getPrices() {
        wait.until(ExpectedConditions.visibilityOfAllElementsLocatedBy(itemPrices));
        return driver.findElements(itemPrices).stream()
                .map(el -> Double.parseDouble(el.getText().replace("$", "")))
                .collect(Collectors.toList());
    }

    public CartPage openCart() {
        click(cartLink);
        return new CartPage(driver);
    }
}
