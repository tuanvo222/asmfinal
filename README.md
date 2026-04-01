# Phone Store Website

## Overview
This project is a web application for selling phones, featuring a modern design and user-friendly interface. It allows users to browse products, manage their accounts, and handle their shopping cart seamlessly.

## Features
- **Home Page**: Displays featured products and navigation to other sections.
- **Contact Page**: Users can reach out via a contact form with validation.
- **Login Page**: Users can log in with validation to ensure correct input.
- **Register Page**: New users can create an account with validation for input fields.
- **Profile Page**: Displays user information retrieved from localStorage.
- **My Cart Page**: Shows items in the user's cart, total price, and options to checkout or continue shopping.

## Technologies Used
- **HTML5**: For structuring the web pages.
- **CSS3**: For styling the application, with custom styles in `styles.css`.
- **JavaScript**: For client-side functionality, including form validation and localStorage management.
- **Bootstrap**: For responsive design and layout.

## File Structure
```
phone-store-website
├── index.html
├── contact.html
├── login.html
├── register.html
├── profile.html
├── cart.html
├── css
│   └── styles.css
├── js
│   ├── main.js
│   ├── auth.js
│   ├── validation.js
│   ├── cart.js
│   └── storage.js
├── data
│   └── products.json
├── .github
│   └── workflows
│       └── deploy.yml
├── .nojekyll
└── README.md
```

## Setup Instructions
1. Clone the repository to your local machine.
2. Open the project in your preferred code editor.
3. Open `index.html` in a web browser to view the application.
4. Ensure you have a local server running if you want to test features that require JavaScript.

## Contributing
Contributions are welcome! Please fork the repository and submit a pull request with your changes. Ensure that your code adheres to the project's coding standards and includes appropriate tests.

## License
This project is open-source and available under the MIT License.