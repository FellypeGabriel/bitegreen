from playwright.sync_api import sync_playwright, Page, expect

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    context = browser.new_context()
    page = context.new_page()

    # Verify Auth Page
    page.goto("http://localhost:3000/auth")
    expect(page.get_by_role("heading", name="Crie sua conta de Lojista")).to_be_visible()
    page.screenshot(path="jules-scratch/verification/01_auth_page.png")

    # Verify Create Promotion Page
    page.goto("http://localhost:3000/dashboard/promotions/create")
    expect(page.get_by_role("heading", name="Criar Nova Promoção")).to_be_visible()
    page.screenshot(path="jules-scratch/verification/02_create_promo_page.png")

    # Verify Dashboard Page
    page.goto("http://localhost:3000/dashboard")
    expect(page.get_by_role("heading", name="Olá, Supermercado XYZ")).to_be_visible()
    page.screenshot(path="jules-scratch/verification/03_dashboard_page.png")

    browser.close()

with sync_playwright() as playwright:
    run(playwright)