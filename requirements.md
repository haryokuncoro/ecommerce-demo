# E-commerce Marketplace Demo - Task Prompt

Build a simple e-commerce marketplace demo as an MVP. Keep the implementation focused, clean, and easy to review. Do not build a production-grade commerce backend. Use mock data, local state, and small reusable UI components.

## Objective

Create a working frontend demo where a user can browse products, search for items, add them to a cart, go through checkout, and see transaction history. The goal is to validate the shopping flow, not to build a full backend-powered store.

## Working Style

Break the work into small tasks and commit each task separately. Do not group multiple features into one big commit. Each task should be focused, reviewable, and testable on its own.

## MVP Scope

### Task 1: Project setup and base UI

- Set up the Next.js app structure.
- Create the base layout and page shell.
- Apply basic styling using Tailwind.
- Keep the app simple and easy to navigate.
- Commit this as a small initial setup task.

### Task 2: Product catalog page

- Create a product listing page.
- Display product cards with image, name, price, and short description.
- Use static mock product data.
- Make sure the catalog looks clean and responsive.
- Commit after the catalog is working.

### Task 3: Product search

- Add a search field to the catalog.
- Use exact keyword matching for the demo.
- Show an empty state when no products match.
- Keep this logic simple and lightweight.
- Commit as a separate search task.

### Task 4: Product detail page

- Add a product detail view.
- Show product image, title, price, description, and quantity options if needed.
- Include an Add to Cart action.
- Keep the page minimal and focused on the purchase decision.
- Commit after the detail flow works.

### Task 5: Cart page and quantity controls

- Build a cart page.
- Show selected products, quantity, price, and total.
- Allow users to increase and decrease quantities.
- Allow users to remove items from the cart.
- Keep cart state in memory for this MVP.
- Commit this as the cart task.

### Task 6: Checkout page

- Create a checkout page with fields for:
  - shipping address
  - shipping method
  - payment method
- Keep the form simple and user-friendly.
- Add a Buy button to submit the order.
- Simulate a successful purchase in the UI.
- Commit after checkout flow is working.

### Task 7: Transaction flow

- After purchase, redirect or navigate to a transaction page.
- Show transaction details such as order summary and purchased items.
- Display a confirmation state that feels clear and complete.
- Commit this as the transaction confirmation task.

### Task 8: Transaction history

- Add a transaction history view.
- Show previous orders in a simple list or table.
- Allow users to open a specific transaction detail page.
- Use mock data for this demo.
- Commit separately from the checkout flow.

## Requirements and Constraints

- Build this as an MVP, not a full production e-commerce system.
- No real database is required.
- No authentication is required.
- No real payment gateway integration is required.
- Use mock or static data for products, cart, and transactions.
- Keep business logic simple and focused on the user flow.
- Prefer reusability and clarity over unnecessary complexity.

## UI and Code Standards

- Use Next.js App Router best practices.
- Prefer server components by default.
- Use client components only when interactivity is required.
- Use Shadcn UI for reusable UI patterns.
- Use Radix UI primitives for accessible interactive elements like dialogs, popovers, and form controls.
- Keep reusable UI pieces in `components/ui/`.
- Reuse shared components instead of building repeated custom markup.
- Use Tailwind for styling.

## Acceptance Criteria

- A user can browse the product list.
- A user can search for products using exact keyword matching.
- A user can open a product detail page.
- A user can add products to the cart.
- A user can change product quantity in the cart.
- A user can complete checkout with address, shipping, and payment information.
- A user can see a transaction confirmation after purchase.
- A user can view transaction history and details.

## Non-Functional Expectations

- The interface should be responsive and easy to use on desktop and mobile.
- The design should be clean, simple, and modern.
- The code should stay maintainable and easy for future updates.
- Avoid over-engineering and keep scope focused on the MVP.

## Out of Scope for This Version

- Real database setup
- User accounts and login
- Real payment processing
- Admin dashboard
- Inventory management backend
- Advanced analytics or real-time features

## Final Guidance

Work in small steps, keep each commit focused, and make sure each task is complete before moving to the next. The project should feel like a polished demo, but it should remain intentionally lightweight and easy to extend later.
