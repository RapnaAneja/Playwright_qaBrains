import { test, expect } from '@playwright/test';

test('Test Login', async ({ page }) => {
  await page.goto('https://practice.qabrains.com/');
  await page.getByRole('textbox', { name: 'Email*' }).click();
  await page.getByRole('textbox', { name: 'Email*' }).fill('qa_testers@qabrains.com');
  await page.getByRole('textbox', { name: 'Password*' }).click();
  await page.getByRole('textbox', { name: 'Password*' }).fill('Password123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.locator('#success-msg')).toContainText('Login Successful');
  await page.getByRole('button', { name: 'Logout' }).click();
  await expect(page.getByText('Login Page')).toBeVisible();
});


test('Test Registration', async ({ page }) => {
  await page.goto('https://practice.qabrains.com/');
  await page.getByText('Registration').click();
  await expect(page.getByRole('heading', { name: 'User Authentication' })).toBeVisible();
  await page.getByRole('textbox', { name: 'Name*' }).click();
  await page.getByRole('textbox', { name: 'Name*' }).fill('Carly');
  await page.getByRole('textbox', { name: 'Name*' }).click();
  await page.getByRole('textbox', { name: 'Name*' }).fill('Carly Scott');
  await page.getByLabel('Select Country*').selectOption('Australia');
  await page.getByLabel('Account Type*').selectOption('Government Job');
  await page.getByRole('textbox', { name: 'Email*' }).click();
  await page.getByRole('textbox', { name: 'Email*' }).fill('test@gmail.com');
  await page.getByRole('textbox', { name: 'Password*', exact: true }).click();
  await page.getByRole('textbox', { name: 'Password*', exact: true }).fill('Password123');
  await page.getByRole('textbox', { name: 'Confirm Password*' }).click();
  await page.getByRole('textbox', { name: 'Confirm Password*' }).fill('Password123');
  await page.getByRole('button').nth(1).click();
  await page.getByRole('button', { name: 'Signup' }).click();
  await expect(page.locator('#success-msg')).toContainText('Registration Successful');
});


test('Test Form Submission', async ({ page }) => {
  await page.goto('https://practice.qabrains.com/');
  await page.getByText('Form Submission').click();
  await page.getByRole('textbox', { name: 'Name*' }).fill('Sandra Smith');
  await page.getByRole('textbox', { name: 'Email*' }).click();
  await page.getByRole('textbox', { name: 'Email*' }).fill('sandas@gmail.com');
  await page.getByRole('textbox', { name: 'Contact Number*' }).click();
  await page.getByRole('textbox', { name: 'Contact Number*' }).fill('0488995566');
  await page.getByRole('textbox', { name: 'Date' }).fill('2025-08-09');
  await page.getByRole('button', { name: 'Upload File*' }).click();
  await page.getByRole('button', { name: 'Upload File*' }).setInputFiles('Annotations.jpg');
  await page.locator('label').filter({ hasText: 'Green' }).click();
  await page.getByRole('checkbox', { name: 'Sandwich' }).check();
  await page.getByLabel('Select Country*').selectOption('Australia');
  await page.locator('form').getByRole('button', { name: 'Submit' }).click();
  await page.getByRole('textbox', { name: 'Contact Number*' }).fill('04895623148');
  await page.locator('form').getByRole('button', { name: 'Submit' }).click();
  await page.getByRole('heading', { name: 'successfully submitted' }).click();
  await expect(page.locator('#success-msg')).toContainText('successfully submitted');
  await expect(page.locator('#success-msg')).toContainText('Congratulations. You have successfully submitted user registration form');
});


test('test @eCommerce', async ({ page }) => {
  await page.goto('https://practice.qabrains.com/ecommerce/login');
  await page.getByRole('textbox', { name: 'Email*' }).click();
  await page.getByRole('textbox', { name: 'Email*' }).fill('test@qabrains.com');
  await page.getByRole('textbox', { name: 'Password*' }).click();
  await page.getByRole('textbox', { name: 'Password*' }).fill('Password123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await page.getByText('$89.00Add to cart').click();
  await page.getByRole('button', { name: 'Add to cart' }).nth(1).click();
  await page.getByRole('button', { name: 'Add to cart' }).nth(2).click();
  await page.getByRole('button', { name: 'Add to cart' }).nth(2).click();
  await page.getByRole('button', { name: 'Add to cart' }).nth(4).click();
  await page.getByRole('button', { name: 'Remove from cart' }).nth(1).click();
  await page.getByRole('button', { name: '4' }).click();
  await page.getByRole('button', { name: '4' }).click();
  await page.getByRole('button', { name: '+' }).nth(1).click();
  await page.getByRole('button', { name: '+' }).nth(2).click();
  await page.getByRole('button', { name: '+' }).nth(2).click();
  await page.getByRole('button', { name: '-' }).nth(3).click();
  await page.getByRole('button', { name: 'Remove' }).click();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByRole('textbox', { name: 'Ex. John' }).click();
  await page.getByRole('textbox', { name: 'Ex. John' }).fill('John');
  await page.getByRole('textbox', { name: 'Ex. Doe' }).click();
  await page.getByRole('textbox', { name: 'Ex. Doe' }).fill('Smith');
  await page.getByRole('textbox').nth(3).click();
  await page.getByRole('textbox').nth(3).fill('1234');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Finish' }).click();
  await expect(page.locator('#checkout-complete')).toContainText('Thank you for your order!');
  await page.getByRole('button', { name: 'Continue Shopping' }).click();
  await expect(page.locator('#product-sort')).toContainText('Products');
});