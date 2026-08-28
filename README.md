# Energy Consumption Calculator

This project was developed as **Checkpoint #4** for the **Application Development** course.

## Description

The application calculates the monthly electricity consumption of an electrical device based on:

- Power (Watts)
- Hours of use per day
- Days of use per month

The monthly consumption is calculated using the following formula:

```
Consumption (kWh) = (Power × Hours × Days) / 1000
```

After the calculation, the application also classifies the energy consumption according to the following ranges:

- Up to **30 kWh** → Low Consumption
- Above **30 kWh** up to **100 kWh** → Moderate Consumption
- Above **100 kWh** up to **200 kWh** → High Consumption
- Above **200 kWh** → Very High Consumption

## Features

- Monthly energy consumption calculation
- Input validation
- Dynamic result display without page reload
- Consumption classification
- Reset button to clear all fields and results
- Responsive and clean interface using HTML, CSS, and JavaScript

## Technologies

- HTML5
- CSS3
- JavaScript (Vanilla)

## Project Structure

```
├── index.html
├── style.css
├── script.js
└── README.md
```

## Author

Developed as part of the **Application Development** class (Checkpoint #4).
