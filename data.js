// Standard 4 Subject Question Bank - 25 Questions each
const DEFAULT_TESTS = [
  {
    "id": "math",
    "title": "Mathematics",
    "questionCount": 25,
    "questions": [
      {
        "id": 1,
        "question": "What is the derivative of f(x) = 3x^2 + 5x - 7 with respect to x?",
        "options": [
          "6x + 5",
          "3x + 5",
          "6x^2 + 5",
          "6x - 7"
        ],
        "correctIndex": 0,
        "hint": "Apply the power rule: d/dx(x^n) = n*x^(n-1).",
        "explanation": "d/dx(3x^2) = 6x, d/dx(5x) = 5, and the derivative of a constant (-7) is 0. So f'(x) = 6x + 5."
      },
      {
        "id": 2,
        "question": "What is the value of log10(1000)?",
        "options": [
          "2",
          "3",
          "10",
          "100"
        ],
        "correctIndex": 1,
        "hint": "10 raised to what power equals 1000?",
        "explanation": "10^3 = 1000, so log10(1000) = 3."
      },
      {
        "id": 3,
        "question": "If a right-angled triangle has legs of length 6 and 8, what is the length of the hypotenuse?",
        "options": [
          "9",
          "10",
          "12",
          "14"
        ],
        "correctIndex": 1,
        "hint": "Use the Pythagorean theorem: a^2 + b^2 = c^2.",
        "explanation": "6^2 + 8^2 = 36 + 64 = 100. The square root of 100 is 10."
      },
      {
        "id": 4,
        "question": "What is the sum of the interior angles of a hexagon (6-sided polygon)?",
        "options": [
          "540 degrees",
          "720 degrees",
          "900 degrees",
          "1080 degrees"
        ],
        "correctIndex": 1,
        "hint": "The formula for the sum of interior angles is (n - 2) * 180.",
        "explanation": "(6 - 2) * 180 = 4 * 180 = 720 degrees."
      },
      {
        "id": 5,
        "question": "What is the value of sin(90 degrees)?",
        "options": [
          "0",
          "0.5",
          "1",
          "-1"
        ],
        "correctIndex": 2,
        "hint": "At 90 degrees on the unit circle, the y-coordinate is at its maximum.",
        "explanation": "sin(90 degrees) = sin(pi/2) = 1."
      },
      {
        "id": 6,
        "question": "What is the solution to the equation 2x + 7 = 19?",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "correctIndex": 2,
        "hint": "Subtract 7 from both sides, then divide by 2.",
        "explanation": "2x = 19 - 7 = 12. x = 12 / 2 = 6."
      },
      {
        "id": 7,
        "question": "What is the value of the factorial 5!?",
        "options": [
          "24",
          "60",
          "120",
          "720"
        ],
        "correctIndex": 2,
        "hint": "Multiply 5 * 4 * 3 * 2 * 1.",
        "explanation": "5! = 5 * 4 * 3 * 2 * 1 = 120."
      },
      {
        "id": 8,
        "question": "What is the area of a circle with a radius of 7 units? (Use pi = 22/7)",
        "options": [
          "44",
          "88",
          "154",
          "308"
        ],
        "correctIndex": 2,
        "hint": "Formula for the area of a circle is Area = pi * r^2.",
        "explanation": "Area = (22/7) * 7 * 7 = 22 * 7 = 154."
      },
      {
        "id": 9,
        "question": "If you roll a standard fair 6-sided die, what is the probability of rolling an even number?",
        "options": [
          "1/6",
          "1/3",
          "1/2",
          "2/3"
        ],
        "correctIndex": 2,
        "hint": "The even numbers are 2, 4, 6.",
        "explanation": "There are 3 favorable outcomes (2, 4, 6) out of 6 possible outcomes, so 3/6 = 1/2."
      },
      {
        "id": 10,
        "question": "What is the slope of a line passing through (2, 3) and (6, 11)?",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "correctIndex": 1,
        "hint": "Slope m = (y2 - y1) / (x2 - x1).",
        "explanation": "m = (11 - 3) / (6 - 2) = 8 / 4 = 2."
      },
      {
        "id": 11,
        "question": "What are the roots of the quadratic equation x^2 - 5x + 6 = 0?",
        "options": [
          "x = 2 and x = 3",
          "x = -2 and x = -3",
          "x = 1 and x = 6",
          "x = -1 and x = 5"
        ],
        "correctIndex": 0,
        "hint": "Factor into (x - a)(x - b) = 0.",
        "explanation": "(x - 2)(x - 3) = 0, so x = 2 and x = 3."
      },
      {
        "id": 12,
        "question": "What is the integral of 2x dx?",
        "options": [
          "x + C",
          "x^2 + C",
          "2x^2 + C",
          "x^2 / 2 + C"
        ],
        "correctIndex": 1,
        "hint": "Reverse the power rule of differentiation.",
        "explanation": "Integral of 2x dx = 2 * (x^2 / 2) + C = x^2 + C."
      },
      {
        "id": 13,
        "question": "What is 15% of 240?",
        "options": [
          "24",
          "30",
          "36",
          "42"
        ],
        "correctIndex": 2,
        "hint": "10% of 240 is 24, and 5% is 12.",
        "explanation": "10% is 24, 5% is 12. 24 + 12 = 36. (0.15 * 240 = 36)."
      },
      {
        "id": 14,
        "question": "What is the perimeter of a rectangle with length 12 cm and width 5 cm?",
        "options": [
          "17 cm",
          "34 cm",
          "60 cm",
          "70 cm"
        ],
        "correctIndex": 1,
        "hint": "Perimeter = 2 * (length + width).",
        "explanation": "2 * (12 + 5) = 2 * 17 = 34 cm."
      },
      {
        "id": 15,
        "question": "In a geometric progression, if the first term is 3 and the common ratio is 2, what is the 4th term?",
        "options": [
          "12",
          "18",
          "24",
          "48"
        ],
        "correctIndex": 2,
        "hint": "Formula: a_n = a * r^(n-1).",
        "explanation": "a_4 = 3 * 2^(4-1) = 3 * 2^3 = 3 * 8 = 24."
      },
      {
        "id": 16,
        "question": "What is the value of cos(0 degrees)?",
        "options": [
          "0",
          "0.5",
          "1",
          "undefined"
        ],
        "correctIndex": 2,
        "hint": "On the unit circle, the x-coordinate at angle 0 is at maximum.",
        "explanation": "cos(0) = 1."
      },
      {
        "id": 17,
        "question": "What is the median of the data set: 3, 7, 2, 9, 5?",
        "options": [
          "3",
          "5",
          "6",
          "7"
        ],
        "correctIndex": 1,
        "hint": "Order the numbers first: 2, 3, 5, 7, 9.",
        "explanation": "In sorted order (2, 3, 5, 7, 9), the middle number is 5."
      },
      {
        "id": 18,
        "question": "Simplify: (x^3)^4",
        "options": [
          "x^7",
          "x^12",
          "x^64",
          "4x^3"
        ],
        "correctIndex": 1,
        "hint": "When raising a power to another power, multiply the exponents.",
        "explanation": "(x^3)^4 = x^(3*4) = x^12."
      },
      {
        "id": 19,
        "question": "What is the volume of a cube with side length 4 cm?",
        "options": [
          "16 cm^3",
          "48 cm^3",
          "64 cm^3",
          "96 cm^3"
        ],
        "correctIndex": 2,
        "hint": "Volume = side^3.",
        "explanation": "4^3 = 4 * 4 * 4 = 64 cm^3."
      },
      {
        "id": 20,
        "question": "If 3x - y = 10 and y = 2, what is the value of x?",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "correctIndex": 2,
        "hint": "Substitute y = 2 into 3x - 2 = 10.",
        "explanation": "3x - 2 = 10 => 3x = 12 => x = 4."
      },
      {
        "id": 21,
        "question": "What is the value of 2^0 + 3^0 + 4^0?",
        "options": [
          "0",
          "1",
          "3",
          "9"
        ],
        "correctIndex": 2,
        "hint": "Any non-zero number raised to the power of 0 equals 1.",
        "explanation": "1 + 1 + 1 = 3."
      },
      {
        "id": 22,
        "question": "Two parallel lines have slopes m1 and m2. What is their relationship?",
        "options": [
          "m1 = -m2",
          "m1 * m2 = -1",
          "m1 = m2",
          "m1 + m2 = 0"
        ],
        "correctIndex": 2,
        "hint": "Parallel lines have the same steepness.",
        "explanation": "Parallel lines have identical slopes: m1 = m2."
      },
      {
        "id": 23,
        "question": "What is the matrix determinant of [[2, 3], [1, 4]]?",
        "options": [
          "5",
          "8",
          "11",
          "14"
        ],
        "correctIndex": 0,
        "hint": "Determinant of [[a, b], [c, d]] is ad - bc.",
        "explanation": "det = (2 * 4) - (3 * 1) = 8 - 3 = 5."
      },
      {
        "id": 24,
        "question": "What is the value of tan(45 degrees)?",
        "options": [
          "0",
          "1/sqrt(3)",
          "1",
          "sqrt(3)"
        ],
        "correctIndex": 2,
        "hint": "sin(45) / cos(45).",
        "explanation": "At 45 degrees, sin and cos are equal, so tan(45 degrees) = 1."
      },
      {
        "id": 25,
        "question": "What is the mean of the numbers: 10, 20, 30, 40, 50?",
        "options": [
          "25",
          "30",
          "35",
          "40"
        ],
        "correctIndex": 1,
        "hint": "Sum all numbers and divide by 5.",
        "explanation": "(10 + 20 + 30 + 40 + 50) / 5 = 150 / 5 = 30."
      }
    ]
  },
  {
    "id": "physics",
    "title": "Physics",
    "questionCount": 25,
    "questions": [
      {
        "id": 1,
        "question": "What is the SI unit of electric force?",
        "options": [
          "Joule",
          "Newton",
          "Pascal",
          "Watt"
        ],
        "correctIndex": 1,
        "hint": "The standard SI unit for any force is named after Isaac Newton.",
        "explanation": "Force in the SI system is measured in Newtons (N)."
      },
      {
        "id": 2,
        "question": "What is the acceleration due to gravity near the Earth's surface approximately?",
        "options": [
          "8.9 m/s^2",
          "9.8 m/s^2",
          "10.8 m/s^2",
          "12.0 m/s^2"
        ],
        "correctIndex": 1,
        "hint": "Often rounded to 9.8 or 10 in quick calculations.",
        "explanation": "Standard acceleration due to Earth's gravity is approximately 9.8 m/s^2."
      },
      {
        "id": 3,
        "question": "According to Newton's First Law of Motion, an object at rest will remain at rest unless acted upon by:",
        "options": [
          "Internal energy",
          "An unbalanced external force",
          "Gravity alone",
          "Frictional velocity"
        ],
        "correctIndex": 1,
        "hint": "Also known as the law of inertia.",
        "explanation": "An object maintains its state of rest or constant motion unless an net external force acts upon it."
      },
      {
        "id": 4,
        "question": "What is the formula for kinetic energy of an object with mass m and velocity v?",
        "options": [
          "m * v",
          "m * v^2",
          "0.5 * m * v^2",
          "m * g * h"
        ],
        "correctIndex": 2,
        "hint": "It depends on half the mass and the square of velocity.",
        "explanation": "Kinetic Energy KE = (1/2) * m * v^2."
      },
      {
        "id": 5,
        "question": "Which type of electromagnetic radiation has the highest frequency and shortest wavelength?",
        "options": [
          "Radio waves",
          "Infrared",
          "X-rays",
          "Gamma rays"
        ],
        "correctIndex": 3,
        "hint": "These rays are emitted during nuclear reactions.",
        "explanation": "Gamma rays possess the highest frequency and energy in the electromagnetic spectrum."
      },
      {
        "id": 6,
        "question": "What is the SI unit of electrical resistance?",
        "options": [
          "Volt",
          "Ampere",
          "Ohm",
          "Farad"
        ],
        "correctIndex": 2,
        "hint": "Symbolized by the Greek letter Omega (\u03a9).",
        "explanation": "Resistance is measured in Ohms (\u03a9)."
      },
      {
        "id": 7,
        "question": "According to Ohm's Law, what is the relationship between Voltage (V), Current (I), and Resistance (R)?",
        "options": [
          "V = I / R",
          "V = I * R",
          "I = V * R",
          "R = V * I"
        ],
        "correctIndex": 1,
        "hint": "Voltage equals current multiplied by resistance.",
        "explanation": "V = I * R is Ohm's Law."
      },
      {
        "id": 8,
        "question": "What phenomenon occurs when light bends as it passes from one medium to another of different optical density?",
        "options": [
          "Reflection",
          "Refraction",
          "Diffraction",
          "Polarization"
        ],
        "correctIndex": 1,
        "hint": "Why a straw looks bent in a glass of water.",
        "explanation": "Refraction is the bending of light caused by a change in speed when entering a new medium."
      },
      {
        "id": 9,
        "question": "What does a barometer measure?",
        "options": [
          "Humidity",
          "Atmospheric pressure",
          "Wind velocity",
          "Temperature"
        ],
        "correctIndex": 1,
        "hint": "Used by meteorologists to forecast weather shifts.",
        "explanation": "A barometer measures atmospheric (air) pressure."
      },
      {
        "id": 10,
        "question": "What is the speed of light in a vacuum approximately?",
        "options": [
          "300,000 m/s",
          "3 * 10^8 m/s",
          "3 * 10^6 m/s",
          "3 * 10^10 m/s"
        ],
        "correctIndex": 1,
        "hint": "Roughly 300,000 kilometers per second.",
        "explanation": "c = 3.0 * 10^8 m/s (approx 299,792,458 m/s)."
      },
      {
        "id": 11,
        "question": "What is the work done on an object if a force of 10 N moves it by 5 meters in the direction of the force?",
        "options": [
          "2 Joules",
          "15 Joules",
          "50 Joules",
          "100 Joules"
        ],
        "correctIndex": 2,
        "hint": "Work = Force * Distance.",
        "explanation": "Work = 10 N * 5 m = 50 Joules."
      },
      {
        "id": 12,
        "question": "Which thermodynamic principle states that energy cannot be created or destroyed, only transformed?",
        "options": [
          "Zeroth Law",
          "First Law of Thermodynamics",
          "Second Law of Thermodynamics",
          "Third Law of Thermodynamics"
        ],
        "correctIndex": 1,
        "hint": "The Law of Conservation of Energy.",
        "explanation": "The First Law of Thermodynamics is the principle of conservation of energy."
      },
      {
        "id": 13,
        "question": "In a transverse wave, the particles of the medium vibrate:",
        "options": [
          "Parallel to wave direction",
          "Perpendicular to wave direction",
          "In circular loops",
          "Randomly"
        ],
        "correctIndex": 1,
        "hint": "Think of ocean surface ripples or light waves.",
        "explanation": "Transverse wave particles vibrate at right angles (perpendicular) to the direction of propagation."
      },
      {
        "id": 14,
        "question": "What is the SI unit of power?",
        "options": [
          "Joule",
          "Coulomb",
          "Watt",
          "Newton"
        ],
        "correctIndex": 2,
        "hint": "Equivalent to 1 Joule per second.",
        "explanation": "Power is measured in Watts (W) = J/s."
      },
      {
        "id": 15,
        "question": "What property of sound determines its pitch?",
        "options": [
          "Amplitude",
          "Frequency",
          "Speed",
          "Wavelength"
        ],
        "correctIndex": 1,
        "hint": "Higher vibrations per second mean a sharper, higher pitch.",
        "explanation": "Pitch is directly proportional to wave frequency."
      },
      {
        "id": 16,
        "question": "What is the value of absolute zero in Celsius?",
        "options": [
          "-100 \u00b0C",
          "-273.15 \u00b0C",
          "-373.15 \u00b0C",
          "0 \u00b0C"
        ],
        "correctIndex": 1,
        "hint": "0 Kelvin corresponds to this Celsius temperature.",
        "explanation": "Absolute zero is 0 K = -273.15 \u00b0C."
      },
      {
        "id": 17,
        "question": "Which lens type is thicker in the middle and converges parallel light rays to a focal point?",
        "options": [
          "Convex lens",
          "Concave lens",
          "Plano-concave lens",
          "Cylindrical lens"
        ],
        "correctIndex": 0,
        "hint": "Used in magnifying glasses.",
        "explanation": "Convex (converging) lenses are thicker in the center and focus light rays inward."
      },
      {
        "id": 18,
        "question": "What is the momentum of a 2 kg object moving at 5 m/s?",
        "options": [
          "2.5 kg*m/s",
          "7 kg*m/s",
          "10 kg*m/s",
          "25 kg*m/s"
        ],
        "correctIndex": 2,
        "hint": "Momentum p = mass * velocity.",
        "explanation": "p = m * v = 2 kg * 5 m/s = 10 kg*m/s."
      },
      {
        "id": 19,
        "question": "A hydraulic press operates on which physics principle?",
        "options": [
          "Bernoulli's Principle",
          "Archimedes' Principle",
          "Pascal's Principle",
          "Hooke's Law"
        ],
        "correctIndex": 2,
        "hint": "Pressure applied to an enclosed fluid is transmitted undiminished.",
        "explanation": "Pascal's principle states that pressure applied to an enclosed fluid is transmitted equally in all directions."
      },
      {
        "id": 20,
        "question": "What force acts towards the center of curvature when an object moves in a circular path?",
        "options": [
          "Centrifugal force",
          "Centripetal force",
          "Frictional drag",
          "Gravitational drift"
        ],
        "correctIndex": 1,
        "hint": "'Center-seeking' force.",
        "explanation": "Centripetal force pulls the object inward toward the center of rotation."
      },
      {
        "id": 21,
        "question": "What does Archimedes' principle relate to?",
        "options": [
          "Thermal expansion",
          "Buoyant force on submerged bodies",
          "Electric induction",
          "Capillary action"
        ],
        "correctIndex": 1,
        "hint": "Explains why huge steel ships float in water.",
        "explanation": "Archimedes' principle states buoyant force equals the weight of displaced fluid."
      },
      {
        "id": 22,
        "question": "What is the rate of change of velocity called?",
        "options": [
          "Speed",
          "Displacement",
          "Acceleration",
          "Momentum"
        ],
        "correctIndex": 2,
        "hint": "Delta v divided by Delta t.",
        "explanation": "Acceleration is defined as the change in velocity over time."
      },
      {
        "id": 23,
        "question": "Two like magnetic poles (e.g. North and North) will:",
        "options": [
          "Attract each other",
          "Repel each other",
          "Neutralize each other",
          "Rotate 90 degrees"
        ],
        "correctIndex": 1,
        "hint": "Opposites attract; likes repel.",
        "explanation": "Like magnetic poles exert repulsive forces against each other."
      },
      {
        "id": 24,
        "question": "What is the SI unit of electric charge?",
        "options": [
          "Ampere",
          "Volt",
          "Coulomb",
          "Ohm"
        ],
        "correctIndex": 2,
        "hint": "Named after Charles-Augustin de Coulomb.",
        "explanation": "Electric charge is measured in Coulombs (C)."
      },
      {
        "id": 25,
        "question": "What is the frequency of a wave with a period of 0.02 seconds?",
        "options": [
          "20 Hz",
          "50 Hz",
          "100 Hz",
          "200 Hz"
        ],
        "correctIndex": 1,
        "hint": "Frequency f = 1 / Period T.",
        "explanation": "f = 1 / 0.02 = 50 Hz."
      }
    ]
  },
  {
    "id": "chemistry",
    "title": "Chemistry",
    "questionCount": 25,
    "questions": [
      {
        "id": 1,
        "question": "What is the atomic number of Carbon?",
        "options": [
          "4",
          "6",
          "12",
          "14"
        ],
        "correctIndex": 1,
        "hint": "It has 6 protons in its nucleus.",
        "explanation": "Carbon's atomic number is 6; its most common isotope has an atomic mass of 12."
      },
      {
        "id": 2,
        "question": "What is the pH value of pure distilled water at 25 \u00b0C?",
        "options": [
          "0",
          "5",
          "7",
          "14"
        ],
        "correctIndex": 2,
        "hint": "Neutral pH is right in the center of the 0-14 scale.",
        "explanation": "Pure water is neutral with a pH of 7."
      },
      {
        "id": 3,
        "question": "Which gas is released when a metal reacts with an acid?",
        "options": [
          "Oxygen",
          "Carbon dioxide",
          "Hydrogen",
          "Nitrogen"
        ],
        "correctIndex": 2,
        "hint": "Produces a squeaky 'pop' sound when exposed to a lit splint.",
        "explanation": "Metal + Acid -> Salt + Hydrogen gas (H2)."
      },
      {
        "id": 4,
        "question": "What is the chemical formula of Table Salt?",
        "options": [
          "KCl",
          "NaCl",
          "Na2CO3",
          "NaHCO3"
        ],
        "correctIndex": 1,
        "hint": "Composed of Sodium and Chlorine ions.",
        "explanation": "Common table salt is Sodium Chloride (NaCl)."
      },
      {
        "id": 5,
        "question": "Which element is the most abundant gas in the Earth's atmosphere?",
        "options": [
          "Oxygen",
          "Nitrogen",
          "Argon",
          "Carbon dioxide"
        ],
        "correctIndex": 1,
        "hint": "Makes up roughly 78% of the air we breathe.",
        "explanation": "Nitrogen accounts for about 78% of atmospheric volume."
      },
      {
        "id": 6,
        "question": "What type of chemical bond involves the sharing of electron pairs between atoms?",
        "options": [
          "Ionic bond",
          "Covalent bond",
          "Hydrogen bond",
          "Metallic bond"
        ],
        "correctIndex": 1,
        "hint": "Co-valent = shared valence electrons.",
        "explanation": "Covalent bonding consists of the mutual sharing of one or more pairs of electrons."
      },
      {
        "id": 7,
        "question": "What is Avogadro's constant approximately?",
        "options": [
          "6.022 * 10^21",
          "6.022 * 10^23",
          "3.0 * 10^8",
          "1.602 * 10^-19"
        ],
        "correctIndex": 1,
        "hint": "The number of particles in one mole of substance.",
        "explanation": "Avogadro's number is 6.022 * 10^23 mol^-1."
      },
      {
        "id": 8,
        "question": "What is the chemical symbol for Gold?",
        "options": [
          "Ag",
          "Au",
          "Fe",
          "Pb"
        ],
        "correctIndex": 1,
        "hint": "Derived from the Latin word 'Aurum'.",
        "explanation": "Gold's symbol is Au. (Ag is silver, Fe is iron, Pb is lead)."
      },
      {
        "id": 9,
        "question": "An acid turns blue litmus paper to which color?",
        "options": [
          "Green",
          "Yellow",
          "Red",
          "Colorless"
        ],
        "correctIndex": 2,
        "hint": "Acids turn litmus red; bases turn litmus blue.",
        "explanation": "Acids change blue litmus to red."
      },
      {
        "id": 10,
        "question": "What is the common name for NaHCO3?",
        "options": [
          "Washing soda",
          "Baking soda",
          "Bleaching powder",
          "Caustic soda"
        ],
        "correctIndex": 1,
        "hint": "Sodium bicarbonate, widely used in baking pastries.",
        "explanation": "NaHCO3 is Sodium Bicarbonate, commonly called baking soda."
      },
      {
        "id": 11,
        "question": "Which subatomic particle carries a negative electrical charge?",
        "options": [
          "Proton",
          "Neutron",
          "Electron",
          "Positron"
        ],
        "correctIndex": 2,
        "hint": "Orbits outside the atomic nucleus.",
        "explanation": "Electrons carry a charge of -1 e."
      },
      {
        "id": 12,
        "question": "What state of matter has a definite volume but no fixed shape?",
        "options": [
          "Solid",
          "Liquid",
          "Gas",
          "Plasma"
        ],
        "correctIndex": 1,
        "hint": "Conforms to the shape of any container holding it.",
        "explanation": "Liquids have fixed volume but assume the shape of their container."
      },
      {
        "id": 13,
        "question": "What is the oxidation number of oxygen in most of its compounds (like H2O)?",
        "options": [
          "-1",
          "-2",
          "+1",
          "+2"
        ],
        "correctIndex": 1,
        "hint": "Except in peroxides, oxygen almost always gains 2 electrons.",
        "explanation": "Oxygen usually exhibits an oxidation state of -2."
      },
      {
        "id": 14,
        "question": "Which metal is in a liquid state at room temperature?",
        "options": [
          "Mercury",
          "Gallium",
          "Sodium",
          "Lead"
        ],
        "correctIndex": 0,
        "hint": "Historically used in medical glass thermometers.",
        "explanation": "Mercury (Hg) is the only metal that is liquid at standard room temperature."
      },
      {
        "id": 15,
        "question": "What is the process called when a solid turns directly into a gas without becoming a liquid?",
        "options": [
          "Evaporation",
          "Sublimation",
          "Condensation",
          "Deposition"
        ],
        "correctIndex": 1,
        "hint": "Dry ice (solid CO2) demonstrates this clearly.",
        "explanation": "Sublimation is the direct transition from solid to gas phase."
      },
      {
        "id": 16,
        "question": "What is the most electronegative element on the periodic table?",
        "options": [
          "Oxygen",
          "Chlorine",
          "Fluorine",
          "Nitrogen"
        ],
        "correctIndex": 2,
        "hint": "Top right halogen with Pauling value 3.98.",
        "explanation": "Fluorine is the most electronegative chemical element."
      },
      {
        "id": 17,
        "question": "What gas do plants absorb during photosynthesis?",
        "options": [
          "Oxygen",
          "Nitrogen",
          "Carbon dioxide",
          "Carbon monoxide"
        ],
        "correctIndex": 2,
        "hint": "Formula CO2.",
        "explanation": "Plants take in CO2 and release O2 during photosynthesis."
      },
      {
        "id": 18,
        "question": "Which law states that at constant temperature, pressure is inversely proportional to volume for a gas?",
        "options": [
          "Charles's Law",
          "Boyle's Law",
          "Gay-Lussac's Law",
          "Dalton's Law"
        ],
        "correctIndex": 1,
        "hint": "P1 * V1 = P2 * V2.",
        "explanation": "Boyle's Law relates pressure and volume at constant temperature."
      },
      {
        "id": 19,
        "question": "What is the main component of Natural Gas?",
        "options": [
          "Ethane",
          "Propane",
          "Methane",
          "Butane"
        ],
        "correctIndex": 2,
        "hint": "CH4 - the simplest hydrocarbon.",
        "explanation": "Methane (CH4) makes up the vast majority of natural gas."
      },
      {
        "id": 20,
        "question": "What is the product of a neutralization reaction between an acid and a base?",
        "options": [
          "Salt and Hydrogen",
          "Salt and Water",
          "Acid and Carbonate",
          "Oxide and Water"
        ],
        "correctIndex": 1,
        "hint": "HCl + NaOH -> NaCl + H2O.",
        "explanation": "Acid + Base -> Salt + Water."
      },
      {
        "id": 21,
        "question": "Which group in the periodic table is known as the Noble Gases?",
        "options": [
          "Group 1",
          "Group 2",
          "Group 17",
          "Group 18"
        ],
        "correctIndex": 3,
        "hint": "Inert elements with completely filled valence electron shells.",
        "explanation": "Group 18 elements (Helium, Neon, Argon, etc.) are the noble gases."
      },
      {
        "id": 22,
        "question": "What is the chemical formula for Ozone?",
        "options": [
          "O",
          "O2",
          "O3",
          "O4"
        ],
        "correctIndex": 2,
        "hint": "Contains three oxygen atoms.",
        "explanation": "Ozone is an allotrope of oxygen with formula O3."
      },
      {
        "id": 23,
        "question": "What substance speeds up a chemical reaction without being consumed?",
        "options": [
          "Inhibitor",
          "Catalyst",
          "Solvent",
          "Precipitate"
        ],
        "correctIndex": 1,
        "hint": "Enzymes in our body act as biological examples.",
        "explanation": "A catalyst lowers the activation energy and increases the reaction rate without being depleted."
      },
      {
        "id": 24,
        "question": "What is the molar mass of water (H2O)? (H=1, O=16)",
        "options": [
          "17 g/mol",
          "18 g/mol",
          "20 g/mol",
          "32 g/mol"
        ],
        "correctIndex": 1,
        "hint": "2 * 1 + 16 = ?",
        "explanation": "2*(1.01) + 16 = 18.02 g/mol."
      },
      {
        "id": 25,
        "question": "What is an isotope?",
        "options": [
          "Atoms of different elements with equal mass",
          "Atoms of the same element with different numbers of neutrons",
          "Atoms that have gained electrons",
          "Molecules with the same formula but different structure"
        ],
        "correctIndex": 1,
        "hint": "Same protons (atomic number), different mass number.",
        "explanation": "Isotopes are variants of a particular chemical element which differ in neutron number."
      }
    ]
  },
  {
    "id": "biology",
    "title": "Biology",
    "questionCount": 25,
    "questions": [
      {
        "id": 1,
        "question": "What is known as the powerhouse of the eukaryotic cell?",
        "options": [
          "Nucleus",
          "Ribosome",
          "Mitochondria",
          "Golgi apparatus"
        ],
        "correctIndex": 2,
        "hint": "Produces adenosine triphosphate (ATP).",
        "explanation": "Mitochondria generate most of the cell's chemical energy supply in the form of ATP."
      },
      {
        "id": 2,
        "question": "What molecule carries genetic instructions in all living organisms?",
        "options": [
          "RNA",
          "DNA",
          "ATP",
          "Hemoglobin"
        ],
        "correctIndex": 1,
        "hint": "Double-helix structure discovered by Watson and Crick.",
        "explanation": "DNA (Deoxyribonucleic acid) stores hereditary genetic information."
      },
      {
        "id": 3,
        "question": "Which organelle in plant cells is responsible for photosynthesis?",
        "options": [
          "Chloroplast",
          "Vacuole",
          "Mitochondrion",
          "Endoplasmic Reticulum"
        ],
        "correctIndex": 0,
        "hint": "Contains the green pigment chlorophyll.",
        "explanation": "Chloroplasts conduct photosynthesis to capture sunlight and produce glucose."
      },
      {
        "id": 4,
        "question": "What is the normal human body temperature in Celsius?",
        "options": [
          "35.5 \u00b0C",
          "37.0 \u00b0C",
          "38.5 \u00b0C",
          "39.0 \u00b0C"
        ],
        "correctIndex": 1,
        "hint": "Equivalent to 98.6 \u00b0F.",
        "explanation": "Average normal human body temperature is around 37 \u00b0C (98.6 \u00b0F)."
      },
      {
        "id": 5,
        "question": "Which blood cells are primarily responsible for fighting infections?",
        "options": [
          "Red blood cells",
          "White blood cells",
          "Platelets",
          "Plasma"
        ],
        "correctIndex": 1,
        "hint": "Also known as leukocytes.",
        "explanation": "White blood cells (leukocytes) form the immune system defense against pathogens."
      },
      {
        "id": 6,
        "question": "Which blood type is known as the universal donor for red blood cells?",
        "options": [
          "A positive",
          "B negative",
          "AB positive",
          "O negative"
        ],
        "correctIndex": 3,
        "hint": "Lacks A, B, and Rh antigens on its surface.",
        "explanation": "Type O-negative blood can be transfused to individuals of any ABO/Rh blood group."
      },
      {
        "id": 7,
        "question": "What is the basic functional and structural unit of the nervous system?",
        "options": [
          "Nephron",
          "Neuron",
          "Axon",
          "Synapse"
        ],
        "correctIndex": 1,
        "hint": "Transmits electrical nerve impulses throughout the body.",
        "explanation": "A neuron (nerve cell) is the fundamental unit of the nervous system."
      },
      {
        "id": 8,
        "question": "How many pairs of chromosomes do normal human body cells contain?",
        "options": [
          "21 pairs",
          "22 pairs",
          "23 pairs",
          "46 pairs"
        ],
        "correctIndex": 2,
        "hint": "Totaling 46 individual chromosomes.",
        "explanation": "Humans have 23 pairs of chromosomes (46 total in somatic cells)."
      },
      {
        "id": 9,
        "question": "Which protein in red blood cells is responsible for transporting oxygen?",
        "options": [
          "Myoglobin",
          "Insulin",
          "Hemoglobin",
          "Keratin"
        ],
        "correctIndex": 2,
        "hint": "Contains iron and gives blood its red color.",
        "explanation": "Hemoglobin binds oxygen in the lungs and releases it in peripheral tissues."
      },
      {
        "id": 10,
        "question": "What is the process of cell division that results in four genetically diverse haploid daughter cells?",
        "options": [
          "Mitosis",
          "Meiosis",
          "Binary fission",
          "Budding"
        ],
        "correctIndex": 1,
        "hint": "Produces gametes (sperm and egg cells).",
        "explanation": "Meiosis produces gametes with half the chromosome number (haploid)."
      },
      {
        "id": 11,
        "question": "Which organ in the human body produces the hormone insulin?",
        "options": [
          "Liver",
          "Pancreas",
          "Gallbladder",
          "Kidney"
        ],
        "correctIndex": 1,
        "hint": "Secreted by the Islets of Langerhans beta cells.",
        "explanation": "The pancreas regulates blood glucose levels by releasing insulin."
      },
      {
        "id": 12,
        "question": "What type of organism can produce its own food through photosynthesis or chemosynthesis?",
        "options": [
          "Autotroph",
          "Heterotroph",
          "Decomposer",
          "Parasite"
        ],
        "correctIndex": 0,
        "hint": "'Auto' means self, 'troph' means nourishment.",
        "explanation": "Autotrophs (producers) make their own organic compounds from inorganic sources."
      },
      {
        "id": 13,
        "question": "Which vitamin is synthesized in human skin upon exposure to sunlight (UVB rays)?",
        "options": [
          "Vitamin A",
          "Vitamin C",
          "Vitamin D",
          "Vitamin K"
        ],
        "correctIndex": 2,
        "hint": "Essential for calcium absorption and bone health.",
        "explanation": "Vitamin D is synthesized when skin is exposed to sunlight."
      },
      {
        "id": 14,
        "question": "What is the largest organ of the human body?",
        "options": [
          "Liver",
          "Skin",
          "Small intestine",
          "Brain"
        ],
        "correctIndex": 1,
        "hint": "The integumentary system that covers the external body surface.",
        "explanation": "Skin is the body's largest organ by mass and surface area."
      },
      {
        "id": 15,
        "question": "In genetics, what term describes having two identical alleles for a particular trait (e.g., BB or bb)?",
        "options": [
          "Heterozygous",
          "Homozygous",
          "Hemizygous",
          "Dominant"
        ],
        "correctIndex": 1,
        "hint": "'Homo' means identical or same.",
        "explanation": "Homozygous organisms have two identical alleles of a gene."
      },
      {
        "id": 16,
        "question": "Which chamber of the human heart pumps oxygenated blood into the aorta to supply the entire body?",
        "options": [
          "Right atrium",
          "Right ventricle",
          "Left atrium",
          "Left ventricle"
        ],
        "correctIndex": 3,
        "hint": "Has the thickest muscular wall of all four heart chambers.",
        "explanation": "The left ventricle pumps oxygen-rich blood into systemic circulation through the aorta."
      },
      {
        "id": 17,
        "question": "What is the functional filtering unit of the kidney?",
        "options": [
          "Neuron",
          "Alveolus",
          "Nephron",
          "Hepatocyte"
        ],
        "correctIndex": 2,
        "hint": "Each kidney contains roughly one million of these units.",
        "explanation": "The nephron filters blood and produces urine in the kidney."
      },
      {
        "id": 18,
        "question": "What is the primary green photosynthetic pigment found in plants?",
        "options": [
          "Carotenoid",
          "Anthocyanin",
          "Chlorophyll",
          "Xanthophyll"
        ],
        "correctIndex": 2,
        "hint": "Absorbs red and blue light, reflecting green wavelengths.",
        "explanation": "Chlorophyll is the primary pigment driving plant photosynthesis."
      },
      {
        "id": 19,
        "question": "Which enzyme in human saliva begins the digestion of dietary starch?",
        "options": [
          "Pepsin",
          "Amylase",
          "Lipase",
          "Trypsin"
        ],
        "correctIndex": 1,
        "hint": "Also known as ptyalin.",
        "explanation": "Salivary amylase breaks down complex starches into maltose and simpler sugars."
      },
      {
        "id": 20,
        "question": "Which group of organisms lacks a membrane-bound nucleus?",
        "options": [
          "Eukaryotes",
          "Prokaryotes",
          "Fungi",
          "Protists"
        ],
        "correctIndex": 1,
        "hint": "Bacteria and Archaea belong to this group.",
        "explanation": "Prokaryotes have circular DNA not enclosed by a nuclear envelope."
      },
      {
        "id": 21,
        "question": "What are the tiny air sacs in the lungs where gas exchange occurs called?",
        "options": [
          "Bronchi",
          "Bronchioles",
          "Alveoli",
          "Trachea"
        ],
        "correctIndex": 2,
        "hint": "Surrounded by rich capillary networks.",
        "explanation": "Alveoli provide high surface area for oxygen and CO2 diffusion in the lungs."
      },
      {
        "id": 22,
        "question": "In DNA base pairing, Adenine (A) always pairs with which base?",
        "options": [
          "Cytosine (C)",
          "Guanine (G)",
          "Thymine (T)",
          "Uracil (U)"
        ],
        "correctIndex": 2,
        "hint": "A pairs with T in DNA, forming two hydrogen bonds.",
        "explanation": "Adenine pairs with Thymine (A-T) via two hydrogen bonds."
      },
      {
        "id": 23,
        "question": "What is the biological term for the maintenance of a stable internal physiological environment?",
        "options": [
          "Homeostasis",
          "Metabolism",
          "Osmosis",
          "Anabolism"
        ],
        "correctIndex": 0,
        "hint": "Regulates temperature, pH, fluid balance, and blood pressure.",
        "explanation": "Homeostasis is the state of steady internal conditions maintained by living organisms."
      },
      {
        "id": 24,
        "question": "What plant tissue conducts water and dissolved mineral nutrients upward from the roots?",
        "options": [
          "Phloem",
          "Xylem",
          "Cortex",
          "Epidermis"
        ],
        "correctIndex": 1,
        "hint": "Phloem transports sugars; xylem transports water.",
        "explanation": "Xylem vessels conduct water and minerals upward throughout the plant."
      },
      {
        "id": 25,
        "question": "Which kingdom includes organisms such as mushrooms, molds, and yeasts?",
        "options": [
          "Plantae",
          "Protista",
          "Fungi",
          "Animalia"
        ],
        "correctIndex": 2,
        "hint": "Heterotrophic organisms with cell walls made of chitin.",
        "explanation": "Fungi are eukaryotic non-photosynthetic organisms with chitinous cell walls."
      }
    ]
  }
];
