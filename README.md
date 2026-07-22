[![Live Demo](https://img.shields.io/badge/Live_Demo-View_Here-blue?style=for-the-badge)](https://mrajnish013-s.github.io/bmi-calculator-pro/)

# BMI Calculator

A clean, responsive and accessible BMI (Body Mass Index) Calculator
built using HTML, CSS and JavaScript.

The application accepts a user's height in centimetres and weight in
kilograms, validates both values, calculates BMI, and displays the
result with a category, gauge and estimated healthy weight range.

## Features

- Height input in centimetres
- Weight input in kilograms
- Empty and invalid input validation
- BMI rounded to two decimal places
- Underweight, Normal Weight, Overweight and Obese categories
- Color-coded BMI result
- Animated BMI gauge
- Estimated healthy weight range
- Reset button
- Copy result button
- Dark and light themes
- Theme preference saved in Local Storage
- Last five calculations saved in Local Storage
- Clear history option
- Responsive layout for mobile and desktop
- Accessible labels, focus states and live result updates

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Browser Local Storage API

No framework, package manager or external dependency is required.

## Project Structure

```text
bmi-calculator-pro/
├── public/
│   └── bmi-logo.svg
├── index.html
├── style.css
├── script.js
└── README.md
```

## Setup and Execution

### Open directly

1. Download or clone this repository.
2. Open the project folder.
3. Open `index.html` in a modern web browser.

### Run with VS Code Live Server

1. Open the project folder in Visual Studio Code.
2. Install the Live Server extension.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

## BMI Formula

```text
BMI = Weight in kilograms / (Height in metres × Height in metres)
```

The entered height is converted from centimetres to metres before
the calculation.

## BMI Categories

| BMI Range | Category |
|---|---|
| Below 18.5 | Underweight |
| 18.5 to 24.9 | Normal Weight |
| 25 to 29.9 | Overweight |
| 30 or above | Obese |

## Validation Rules

- Height is required.
- Weight is required.
- Height must be between 50 cm and 300 cm.
- Weight must be between 10 kg and 500 kg.
- Only valid numeric values are accepted.

## Assumptions

- Height is entered in centimetres.
- Weight is entered in kilograms.
- The calculator uses commonly used adult BMI categories.
- The healthy weight estimate uses BMI values from 18.5 to 24.9.
- BMI is a general screening measure, not a medical diagnosis.

## Test Cases

| Height | Weight | Expected Result |
|---:|---:|---|
| Empty | Empty | Required-field errors |
| 40 cm | 60 kg | Height range error |
| 170 cm | 5 kg | Weight range error |
| 170 cm | 50 kg | Underweight |
| 170 cm | 65 kg | Normal Weight |
| 170 cm | 80 kg | Overweight |
| 170 cm | 100 kg | Obese |

## Future Improvements

- Imperial units
- Downloadable result report
- Data visualization for calculation history
- Multiple-language support
- Automated unit tests

## Author

Rajneesh Maurya
