# React Mini Market

A front-end e-commerce single-page application built with React. The project demonstrates dynamic catalog rendering and global state management for a computer electronics store using React Context API.

## Key Features
* **Product Catalog:** Renders dynamic product cards featuring electronics and accessories (laptops, peripherals, displays) with responsive grid architecture.
* **Cart State Management:** Utilizes custom React Context (`CartContext`) to handle adding items to the cart and updating cart status globally without prop drilling.
* **Responsive Interface:** Clean CSS-driven layout optimized for browsing electronic goods on various screen sizes.

---

## Tech Stack & Tools
* **Framework:** React.js
* **State Management:** React Context API
* **Styling:** CSS
* **Build Tooling:** Create React App

## Architecture & System Design
The application is structured into clean components and context-driven state handling:

* `src/components`: Reusable UI components including product cards, catalog lists, and shopping cart elements.
* `src/context`: Global application state management for cart operations (adding/removing items, total calculation).
* `src/index.js`: Application entry point.

## Getting Started

### Prerequisites
* **Node.js** (v16+ recommended)
* **npm** or **yarn**

### Installation

1. **Clone the repository:**
   ```
   git clone [https://github.com/maychenko/ReactMiniMarket.git](https://github.com/maychenko/ReactMiniMarket.git)
   cd ReactMiniMarket
    ```

   
Install dependencies:

npm install
Run the development server:

npm start
Build for production:

npm run build
