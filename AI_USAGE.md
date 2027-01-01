# AI usage log

## Week 1

- Tool(s): none
- What I asked for: none
- What I kept, changed or rejected, and why: none
- One thing the AI got wrong and how I fixed it: none

## Week 2

- Tool(s): none
- What I asked for: none
- What I kept, changed or rejected, and why: none
- One thing the AI got wrong and how I fixed it: none

## Week 3

- Tool(s): Copilot in VS Code
- What I asked for: What is the error? What is double quotes and trailing commas.
- What I kept, changed or rejected, and why: Fix the error in app.jsx.--Error: had duplicate cartCount
- One thing the AI got wrong and how I fixed it: none

## Week 4

- Tool(s): Copilot in VS Code
- What I asked for: What the use of useLocalStorage.js and useVendors.js? How to put NavLink in the codes?
- What I kept, changed or rejected, and why: Changed the arrangement of <BrowserRouter> and <CartProvider> in function App().
- One thing the AI got wrong and how I fixed it: AI forgot to put Navlink for MyOrder page and the page dont appear in the web. I fixed it with adding NavLink for MyOrder page in Header.jsx file.

## Week 5

- Tool(s): none
- What I asked for: none
- What I kept, changed or rejected, and why: none
- One thing the AI got wrong and how I fixed it: none

## Week 6

- Tool(s): Copilot in VS Code
- What I asked for: Fix the errors of localhost web become blank screen. Explain the instruction of what personal feature do for this week 6.
- What I kept, changed or rejected, and why: I changed some of the codes that redundant.
- One thing the AI got wrong and how I fixed it: AI delete the personal feature part of codes. I look at GitHub's commit and add it back.

- Tool(s): Gemini
- What I asked for: Explain what the error of blank screen after add personal feature codes for this week.
- What I kept, changed or rejected, and why: I changed the position of variable (activeCategory) declaration in VendorPage.jsx because the activeCategory is called before it declare.
- One thing the AI got wrong and how I fixed it: none

## Week 7

- Tool(s): Copilot in VS Code
- What I asked for: Explain the personal feature: filter the category for lab 7.
- What I kept, changed or rejected, and why: I add new line of const in MenuManager.jsx and changed the form's existing ["name", "description", ....]...
- One thing the AI got wrong and how I fixed it: none

- Tool(s): Gemini
- What I asked for: Explain what the error of blank screen of dashboard page and the error for where() function.
- What I kept, changed or rejected, and why: The error where() function is because there is no "category" variable for in MenuManager.jsx and cause the dashboard page become blank. Fix with add this codes in MenuManager.jsx:
  const [category, setCategory] = useState("All");
  const { data: menu } = useSubscription(
  subscribeToMenu,
  [vendorId, category],
  [],
  );
- One thing the AI got wrong and how I fixed it: AI changed the codes in vendors.js and VendorOrders.jsx but the error is in MenuManager.jsx.

## Week 8

- Tool(s): Copilot in VS Code
- What I asked for: Explain the personal feature: filter the category for lab 8.
- What I kept, changed or rejected, and why: I changed some of the codes VendorPage.jsx and import two new lines:
  import { useEffect, useMemo, useState } from "react";
  import { filterMenuByCategory } from "../features.js";
- One thing the AI got wrong and how I fixed it: none

## Week 9

- Tool(s): Copilot in VS Code
- What I asked for: Guide for lab 9 and explain the personal feature: filter the category for lab 9.
- What I kept, changed or rejected, and why: Change some code in VendorPage.jsx for personal feature.
- One thing the AI got wrong and how I fixed it: none

- Tool(s): Gemini
- What I asked for: Explain how to fix the error that admin page become blank after Lab 9
- What I kept, changed or rejected, and why: Clear cache in Chrome DevTools
- One thing the AI got wrong and how I fixed it: none

## Week 10

- Tool(s): Gemini
- What I asked for: Explain how to fix the error for npm run build not working, guide the personal feature for lab 10
- What I kept, changed or rejected, and why: change codes in MenuManager.jsx and MenuList.jsx. Add categories.js in src/services for categories icons.
- One thing the AI got wrong and how I fixed it: none

## Week 11

- Tool(s): Gemini
- What I asked for: Fix the error of offline network and explain the personal feature for lab 11
- What I kept, changed or rejected, and why: Changed codes in vendors.js for categories link still work offline
- One thing the AI got wrong and how I fixed it: none
