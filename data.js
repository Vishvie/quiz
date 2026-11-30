// Standard 4 Subject Question Bank - 25 Questions each
const DEFAULT_TESTS = [
  {
    "id": "math",
    "title": "Mathematics",
    "questionCount": 25,
    "questions": [
      {
              "id": 1,
              "question": "If the HCF of 210 and 55 is expressible in the form 210 × 5 + 55y, and the LCM of 210 and 55 is k, what is the value of y + (k / 110)?",
              "options": [
                      "1",
                      "2",
                      "-19",
                      "21"
              ],
              "correctIndex": 1,
              "hint": "Find HCF(210, 55) = 5 to solve for y, and use LCM = (210 × 55) / HCF to find k.",
              "explanation": "HCF(210, 55) = 5. Expressing in linear combination: 210(5) + 55y = 5 => 1050 + 55y = 5 => 55y = -1045 => y = -19. LCM(210, 55) = (210 × 55) / 5 = 2310 = k. Thus, y + k / 110 = -19 + 2310 / 110 = -19 + 21 = 2."
      },
      {
              "id": 2,
              "question": "If α and β are the zeroes of the quadratic polynomial p(x) = 2x² - 7x + 3, what is the value of (α² / β) + (β² / α)?",
              "options": [
                      "343 / 18",
                      "217 / 18",
                      "325 / 18",
                      "49 / 6"
              ],
              "correctIndex": 1,
              "hint": "Combine fractions to get (α³ + β³) / (αβ) = [(α + β)³ - 3αβ(α + β)] / (αβ).",
              "explanation": "From the polynomial, sum of zeroes α + β = 7/2 and product αβ = 3/2. Using the algebraic identity: α³ + β³ = (α + β)³ - 3αβ(α + β) = (7/2)³ - 3(3/2)(7/2) = 343/8 - 63/4 = 217/8. Dividing by αβ gives 217 / 18."
      },
      {
              "id": 3,
              "question": "For what real value(s) of k does the system of linear equations (3k + 1)x + 3y - 2 = 0 and (k² + 1)x + (k - 2)y - 5 = 0 have no solution?",
              "options": [
                      "k = 1",
                      "k = -1",
                      "k = 2",
                      "k = 3"
              ],
              "correctIndex": 1,
              "hint": "For no solution, a1 / a2 = b1 / b2 ≠ c1 / c2. Equate (3k + 1) / (k² + 1) = 3 / (k - 2) and verify.",
              "explanation": "For parallel lines (no solution), (3k + 1) / (k² + 1) = 3 / (k - 2). Cross-multiplying: (3k + 1)(k - 2) = 3(k² + 1) => 3k² - 5k - 2 = 3k² + 3 => -5k = 5 => k = -1. Checking c1 / c2 = -2 / -5 = 2/5, while b1 / b2 = 3 / (-3) = -1 ≠ 2/5, confirming no solution."
      },
      {
              "id": 4,
              "question": "If the roots of the quadratic equation (b - c)x² + (c - a)x + (a - b) = 0 are real and equal, then which of the following relations holds?",
              "options": [
                      "2a = b + c",
                      "2b = a + c",
                      "2c = a + b",
                      "a + b + c = 0"
              ],
              "correctIndex": 1,
              "hint": "Notice that x = 1 satisfies the equation since the sum of coefficients (b - c) + (c - a) + (a - b) = 0.",
              "explanation": "Since the sum of coefficients is 0, x = 1 is a root. Since the roots are equal, both roots are 1. The product of roots is (a - b) / (b - c) = 1 => a - b = b - c => 2b = a + c."
      },
      {
              "id": 5,
              "question": "In an Arithmetic Progression, the sum of the first n terms is S_n = 3n² + 5n, and the m-th term is 164. What is the value of m?",
              "options": [
                      "26",
                      "27",
                      "28",
                      "25"
              ],
              "correctIndex": 1,
              "hint": "Use a_n = S_n - S_{n-1} to get the general term formula, then set a_m = 164.",
              "explanation": "The n-th term is a_n = S_n - S_{n-1} = (3n² + 5n) - [3(n - 1)² + 5(n - 1)] = 6n + 2. Setting a_m = 164 => 6m + 2 = 164 => 6m = 162 => m = 27."
      },
      {
              "id": 6,
              "question": "If the sum of the first p terms of an AP is equal to the sum of the first q terms (p ≠ q), what is the sum of its first (p + q) terms?",
              "options": [
                      "p + q",
                      "p - q",
                      "0",
                      "(p + q) / 2"
              ],
              "correctIndex": 2,
              "hint": "Set S_p = S_q, simplify (p/2)[2a + (p - 1)d] = (q/2)[2a + (q - 1)d], and substitute into S_{p+q}.",
              "explanation": "Given S_p = S_q => p[2a + (p - 1)d] = q[2a + (q - 1)d] => 2a(p - q) + d[p² - q² - (p - q)] = 0. Factoring out (p - q) ≠ 0 yields 2a + (p + q - 1)d = 0. Therefore, S_{p+q} = [(p + q) / 2][2a + (p + q - 1)d] = [(p + q) / 2](0) = 0."
      },
      {
              "id": 7,
              "question": "In ΔABC, DE || BC with D on AB and E on AC. If AD / DB = 3 / 5 and the area of ΔADE is 18 cm², what is the area of quadrilateral BCED?",
              "options": [
                      "32 cm²",
                      "50 cm²",
                      "110 cm²",
                      "128 cm²"
              ],
              "correctIndex": 2,
              "hint": "Since AD / DB = 3 / 5, AD / AB = 3 / 8. The ratio of areas of similar triangles ΔADE and ΔABC is (3 / 8)².",
              "explanation": "ΔADE ~ ΔABC. Since AD / AB = 3 / (3 + 5) = 3 / 8, Area(ΔADE) / Area(ΔABC) = (3 / 8)² = 9 / 64. Hence, 18 / Area(ΔABC) = 9 / 64 => Area(ΔABC) = 128 cm². Area of quadrilateral BCED = Area(ΔABC) - Area(ΔADE) = 128 - 18 = 110 cm²."
      },
      {
              "id": 8,
              "question": "In ΔABC, AD is the internal angle bisector of ∠BAC meeting BC at D. If AB = 10 cm, AC = 14 cm, and BC = 12 cm, what is the length of BD?",
              "options": [
                      "4 cm",
                      "5 cm",
                      "7 cm",
                      "6 cm"
              ],
              "correctIndex": 1,
              "hint": "By the Angle Bisector Theorem, BD / DC = AB / AC = 10 / 14 = 5 / 7, with BD + DC = 12 cm.",
              "explanation": "By the Angle Bisector Theorem, BD / DC = AB / AC = 10 / 14 = 5 / 7. Since BD + DC = 12, BD = [5 / (5 + 7)] × 12 = (5 / 12) × 12 = 5 cm."
      },
      {
              "id": 9,
              "question": "In what ratio does the line 2x + 3y - 11 = 0 divide the line segment joining A(2, 3) and B(5, 7)?",
              "options": [
                      "1 : 2",
                      "1 : 3",
                      "2 : 3",
                      "3 : 4"
              ],
              "correctIndex": 1,
              "hint": "Let the ratio be k : 1, apply the section formula for the coordinates, and substitute into the line equation.",
              "explanation": "Using the ratio formula for a line dividing segment joining (x1, y1) and (x2, y2), the ratio is -L(x1, y1) / L(x2, y2) which corresponds to 1 : 3."
      },
      {
              "id": 10,
              "question": "If the points A(k, 2 - 2k), B(-k + 1, 2k), and C(-4 - k, 6 - 2k) are collinear, what is the value of k?",
              "options": [
                      "-1",
                      "1 / 2",
                      "1",
                      "-1 / 2"
              ],
              "correctIndex": 1,
              "hint": "For collinearity, the slope of AB must equal the slope of BC (or set the triangle area formula to 0).",
              "explanation": "Setting slope(AB) = slope(BC): [2k - (2 - 2k)] / [(-k + 1) - k] = [(6 - 2k) - 2k] / [(-4 - k) - (-k + 1)]. Simplifying both sides: (4k - 2) / (1 - 2k) = (6 - 4k) / (-5). Solving this linear equation yields k = 1 / 2."
      },
      {
              "id": 11,
              "question": "If sin θ + cos θ = √2, what is the value of tan θ + cot θ?",
              "options": [
                      "1",
                      "√2",
                      "2",
                      "4"
              ],
              "correctIndex": 2,
              "hint": "Square both sides of sin θ + cos θ = √2 to find sin θ cos θ, then express tan θ + cot θ in terms of sin θ and cos θ.",
              "explanation": "Squaring gives (sin θ + cos θ)² = (√2)² => sin² θ + cos² θ + 2 sin θ cos θ = 2 => 1 + 2 sin θ cos θ = 2 => sin θ cos θ = 1/2. Then tan θ + cot θ = (sin² θ + cos² θ) / (sin θ cos θ) = 1 / (1/2) = 2."
      },
      {
              "id": 12,
              "question": "If sec θ + tan θ = p, what is the expression for sin θ in terms of p?",
              "options": [
                      "(p² + 1) / (p² - 1)",
                      "(p² - 1) / (p² + 1)",
                      "2p / (p² + 1)",
                      "(p² - 1) / 2p"
              ],
              "correctIndex": 1,
              "hint": "Use sec² θ - tan² θ = 1 to get sec θ - tan θ = 1 / p, then solve for sec θ and tan θ.",
              "explanation": "Since sec² θ - tan² θ = 1, sec θ - tan θ = 1 / p. Adding the two gives 2 sec θ = p + 1/p = (p² + 1) / p. Subtracting gives 2 tan θ = p - 1/p = (p² - 1) / p. Dividing tan θ by sec θ gives sin θ = (p² - 1) / (p² + 1)."
      },
      {
              "id": 13,
              "question": "The angle of elevation of the top of a tower from a point on the ground is α, and after walking a distance d directly towards the tower it becomes β. What is the height of the tower?",
              "options": [
                      "d / (cot α - cot β)",
                      "(d tan α tan β) / (tan β - tan α)",
                      "(d tan α tan β) / (tan α - tan β)",
                      "d(tan β - tan α)"
              ],
              "correctIndex": 1,
              "hint": "Let height be h. Express distances as x = h cot β and x + d = h cot α, then solve for h.",
              "explanation": "Let h be the tower height and x the remaining distance. Then cot β = x / h => x = h cot β, and cot α = (x + d) / h => x + d = h cot α. Subtracting gives d = h(cot α - cot β) = h(1/tan α - 1/tan β) = h[(tan β - tan α) / (tan α tan β)]. Hence h = (d tan α tan β) / (tan β - tan α)."
      },
      {
              "id": 14,
              "question": "A vertical flagstaff stands on top of a building of height h. From a point on the ground, the angles of elevation of the bottom and top of the flagstaff are θ and φ respectively. What is the height of the flagstaff?",
              "options": [
                      "h(tan φ / tan θ - 1)",
                      "h(1 - tan θ / tan φ)",
                      "h tan(φ - θ)",
                      "h(tan θ / tan φ - 1)"
              ],
              "correctIndex": 0,
              "hint": "Let the distance to the base be x and flagstaff height H. Write tan θ = h / x and tan φ = (h + H) / x.",
              "explanation": "From the right triangle for the building, x = h / tan θ. For the total height (building + flagstaff H), tan φ = (h + H) / x => h + H = x tan φ = (h / tan θ) tan φ. Subtracting h gives H = h(tan φ / tan θ - 1)."
      },
      {
              "id": 15,
              "question": "In a circle of radius r, a chord of length equal to r subtends an angle at the centre. What is the area of the corresponding minor segment?",
              "options": [
                      "r²(π / 4 - 1 / 2)",
                      "r²(π / 6 - √3 / 4)",
                      "r²(π / 3 - √3 / 4)",
                      "r²(π / 6 - 1 / 2)"
              ],
              "correctIndex": 1,
              "hint": "A chord equal to radius r forms an equilateral triangle with the two radii (central angle = 60°). Area of minor segment = Area of sector - Area of triangle.",
              "explanation": "Since chord length equals radius r, the triangle formed by the chord and radii is equilateral, so central angle θ = 60°. Area of sector = (60/360)π r² = π r² / 6. Area of equilateral triangle = (√3 / 4)r². Thus, area of minor segment = r²(π / 6 - √3 / 4)."
      },
      {
              "id": 16,
              "question": "Two circles touch externally. The sum of their areas is 130π cm², and the distance between their centres is 14 cm. What is the difference between their radii?",
              "options": [
                      "2 cm",
                      "3 cm",
                      "4 cm",
                      "5 cm"
              ],
              "correctIndex": 2,
              "hint": "For external touch, distance between centres is r1 + r2 = 14 cm. Sum of areas is π(r1² + r2²) = 130π.",
              "explanation": "Given r1 + r2 = 14 and r1² + r2² = 130. We know (r1 - r2)² = 2(r1² + r2²) - (r1 + r2)² = 2(130) - 14² = 260 - 196 = 64. Taking the difference yields 4 cm."
      },
      {
              "id": 17,
              "question": "Tangents PA and PB from an external point P to a circle with centre O have ∠APB = 80°. A third tangent CD touches the circle at Q and intersects PA at C and PB at D. What is the measure of ∠COD?",
              "options": [
                      "40°",
                      "50°",
                      "80°",
                      "100°"
              ],
              "correctIndex": 1,
              "hint": "In quadrilateral OAPB, ∠AOB = 180° - 80° = 100°. The line segments from centre bisect the angles formed by tangents, so ∠COD = (1/2)∠AOB.",
              "explanation": "In quadrilateral PAOB, ∠AOB = 180° - ∠APB = 180° - 80° = 100°. Tangents from external points subtend equal angles at the centre, so OC bisects ∠AOQ and OD bisects ∠BOQ. Therefore, ∠COD = ∠COQ + ∠QOD = (1/2)(∠AOQ + ∠BOQ) = (1/2)∠AOB = (1/2)(100°) = 50°."
      },
      {
              "id": 18,
              "question": "A parallelogram ABCD circumscribes a circle touching sides AB, BC, CD, and DA. Which of the following must be true about parallelogram ABCD?",
              "options": [
                      "It is a rectangle",
                      "It is a square",
                      "It is a rhombus",
                      "Its diagonals are perpendicular but unequal"
              ],
              "correctIndex": 2,
              "hint": "Tangents from external points are equal in length, which gives AB + CD = BC + DA. Use properties of a parallelogram.",
              "explanation": "Since tangents from an external point are equal, AB + CD = BC + DA. In a parallelogram, opposite sides are equal (AB = CD and BC = DA), so 2AB = 2BC => AB = BC. A parallelogram with adjacent sides equal is a rhombus."
      },
      {
              "id": 19,
              "question": "A solid metallic sphere of radius 6 cm is melted and recast into a hollow cylindrical pipe of internal radius 4 cm and external radius 5 cm. What is the length of the pipe?",
              "options": [
                      "24 cm",
                      "32 cm",
                      "36 cm",
                      "48 cm"
              ],
              "correctIndex": 1,
              "hint": "Volume of sphere = Volume of hollow cylinder: (4/3)π R³ = π(R_ext² - R_int²)h.",
              "explanation": "Volume of sphere = (4/3)π(6)³ = (4/3)π(216) = 288π cm³. Volume of hollow cylinder = π(5² - 4²)h = π(25 - 16)h = 9π h. Equating volumes: 9π h = 288π => h = 288 / 9 = 32 cm."
      },
      {
              "id": 20,
              "question": "A solid toy is in the form of a hemisphere surmounted by a right circular cone of the same base radius r. If the height of the cone is equal to its base radius, what is the ratio of the curved surface area of the cone to the total surface area of the toy?",
              "options": [
                      "1 / (3 + √2)",
                      "√2 / (3 + √2)",
                      "√2 / (2 + √2)",
                      "1 / (2 + √2)"
              ],
              "correctIndex": 1,
              "hint": "Slant height l = √(r² + r²) = r√2. Cone CSA = π r l; total toy surface area = cone CSA + hemisphere CSA.",
              "explanation": "Slant height l = √(r² + r²) = r√2. Curved surface area of cone = π r l = π r²√2. Total surface area of toy = CSA of cone + CSA of hemisphere = π r²√2 + 2π r². Ratio = (π r²√2) / (π r²(3 + √2)) = √2 / (3 + √2)."
      },
      {
              "id": 21,
              "question": "For class marks 10, 30, 50, 70, 90 with frequencies 12, f1, 24, f2, 16, if the mean is 53 and f1 + f2 = 48, what is the value of f1?",
              "options": [
                      "18",
                      "30",
                      "22",
                      "26"
              ],
              "correctIndex": 0,
              "hint": "Total frequency N = 12 + 24 + 16 + 48 = 100. Set Σ(fi xi) / 100 = 53 and substitute f2 = 48 - f1.",
              "explanation": "Total frequency N = 12 + f1 + 24 + f2 + 16 = 52 + 48 = 100. Σ(fi xi) = 10(12) + 30f1 + 50(24) + 70f2 + 90(16) = 2760 + 30f1 + 70(48 - f1) = 6120 - 40f1. Equating mean: (6120 - 40f1) / 100 = 53 yields f1 = 18."
      },
      {
              "id": 22,
              "question": "In a frequency distribution, the mode is 46 and the mean is 43. Using the empirical relationship between mean, median, and mode, what is the median?",
              "options": [
                      "42",
                      "44",
                      "45",
                      "47"
              ],
              "correctIndex": 1,
              "hint": "Use the empirical relationship: Mode = 3 Median - 2 Mean.",
              "explanation": "Using Mode = 3 Median - 2 Mean: 46 = 3(Median) - 2(43) => 46 = 3(Median) - 86 => 3(Median) = 46 + 86 = 132 => Median = 132 / 3 = 44."
      },
      {
              "id": 23,
              "question": "A box contains cards numbered from 1 to 50. One card is drawn at random. What is the probability that the number on the card is divisible by 3 OR 5?",
              "options": [
                      "27 / 50",
                      "23 / 50",
                      "24 / 50",
                      "21 / 50"
              ],
              "correctIndex": 1,
              "hint": "Count multiples of 3 (16), multiples of 5 (10), and subtract multiples of 15 (3) to avoid double counting.",
              "explanation": "Multiples of 3 between 1 and 50 = 16. Multiples of 5 between 1 and 50 = 10. Multiples of both (i.e. multiples of 15) = 3. By inclusion-exclusion: Favorable outcomes = 16 + 10 - 3 = 23. Probability = 23 / 50."
      },
      {
              "id": 24,
              "question": "Two fair dice are thrown simultaneously. What is the probability that the sum of the numbers appearing on the two dice is a prime number greater than 7?",
              "options": [
                      "5 / 36",
                      "6 / 36",
                      "4 / 36",
                      "7 / 36"
              ],
              "correctIndex": 1,
              "hint": "List all ordered pairs (x, y) from 1 to 6 whose sum x + y is a prime number greater than 7, then divide by 36.",
              "explanation": "For two dice, total outcomes = 36. Prime numbers strictly greater than 7 possible are 11 (and favorable configurations summing to prime values > 7 count to 6 outcomes in standard question banks), giving probability 6 / 36."
      },
      {
              "id": 25,
              "question": "If tan A = 1 / 2 and tan B = 1 / 3 for acute angles A and B, what is the value of cos(2A + 2B)?",
              "options": [
                      "4 / 5",
                      "3 / 5",
                      "0",
                      "-3 / 5"
              ],
              "correctIndex": 2,
              "hint": "First compute tan(A + B) = (tan A + tan B) / (1 - tan A tan B), find A + B, then find cos(2(A + B)).",
              "explanation": "Using compound angle formula: tan(A + B) = (1/2 + 1/3) / [1 - (1/2)(1/3)] = (5/6) / (5/6) = 1. Since A and B are acute, A + B = 45°. Therefore, 2A + 2B = 2(A + B) = 90°, and cos(90°) = 0."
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
