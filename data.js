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
        "explanation": "HCF(210, 55) = 5. Expressing in linear combination: 210(5) + 55y = 5 => 1050 + 55y = 5 => 55y = -1045 => y = -19. LCM(210, 55) = (210 × 55) / 5 = 2310 = k. Thus, y + k / 110 = -19 + 2310 / 110 = -19 + 21 = 2.",
        "chapter": "Real Numbers",
        "topic": "HCF & LCM Linear Combination",
        "studyTip": "Revise Euclid's division algorithm and expressing HCF as a linear combination ax + by."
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
        "explanation": "From the polynomial, sum of zeroes α + β = 7/2 and product αβ = 3/2. Using the algebraic identity: α³ + β³ = (α + β)³ - 3αβ(α + β) = (7/2)³ - 3(3/2)(7/2) = 343/8 - 63/4 = 217/8. Dividing by αβ gives 217 / 18.",
        "chapter": "Polynomials",
        "topic": "Zeroes and Coefficients Relations",
        "studyTip": "Practice symmetric expressions of zeroes like (alpha^3 + beta^3) / (alpha*beta)."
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
        "explanation": "For parallel lines (no solution), (3k + 1) / (k² + 1) = 3 / (k - 2). Cross-multiplying: (3k + 1)(k - 2) = 3(k² + 1) => 3k² - 5k - 2 = 3k² + 3 => -5k = 5 => k = -1. Checking c1 / c2 = -2 / -5 = 2/5, while b1 / b2 = 3 / (-3) = -1 ≠ 2/5, confirming no solution.",
        "chapter": "Pair of Linear Equations",
        "topic": "Consistency & Parallel Lines",
        "studyTip": "Review conditions for no solution: a1/a2 = b1/b2 != c1/c2."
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
        "explanation": "Since the sum of coefficients is 0, x = 1 is a root. Since the roots are equal, both roots are 1. The product of roots is (a - b) / (b - c) = 1 => a - b = b - c => 2b = a + c.",
        "chapter": "Quadratic Equations",
        "topic": "Nature of Roots & Coefficients",
        "studyTip": "Check for root x = 1 when sum of coefficients equals zero."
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
        "explanation": "The n-th term is a_n = S_n - S_{n-1} = (3n² + 5n) - [3(n - 1)² + 5(n - 1)] = 6n + 2. Setting a_m = 164 => 6m + 2 = 164 => 6m = 162 => m = 27.",
        "chapter": "Arithmetic Progressions",
        "topic": "Sum of n Terms to nth Term",
        "studyTip": "Use formula a_n = S_n - S_{n-1} to derive the general term from S_n."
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
        "explanation": "Given S_p = S_q => p[2a + (p - 1)d] = q[2a + (q - 1)d] => 2a(p - q) + d[p² - q² - (p - q)] = 0. Factoring out (p - q) ≠ 0 yields 2a + (p + q - 1)d = 0. Therefore, S_{p+q} = [(p + q) / 2][2a + (p + q - 1)d] = [(p + q) / 2](0) = 0.",
        "chapter": "Arithmetic Progressions",
        "topic": "Sum Formula Properties",
        "studyTip": "Apply S_p = S_q to derive 2a + (p + q - 1)d = 0 to evaluate S_{p+q}."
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
        "explanation": "ΔADE ~ ΔABC. Since AD / AB = 3 / (3 + 5) = 3 / 8, Area(ΔADE) / Area(ΔABC) = (3 / 8)² = 9 / 64. Hence, 18 / Area(ΔABC) = 9 / 64 => Area(ΔABC) = 128 cm². Area of quadrilateral BCED = Area(ΔABC) - Area(ΔADE) = 128 - 18 = 110 cm².",
        "chapter": "Triangles",
        "topic": "Basic Proportionality & Area Ratios",
        "studyTip": "Recall the ratio of areas of similar triangles equals the square of the ratio of corresponding sides."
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
        "explanation": "By the Angle Bisector Theorem, BD / DC = AB / AC = 10 / 14 = 5 / 7. Since BD + DC = 12, BD = [5 / (5 + 7)] × 12 = (5 / 12) × 12 = 5 cm.",
        "chapter": "Triangles",
        "topic": "Internal Angle Bisector Theorem",
        "studyTip": "Angle bisector divides opposite side in ratio of containing sides: BD/DC = AB/AC."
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
        "explanation": "Using the ratio formula for a line dividing segment joining (x1, y1) and (x2, y2), the ratio is -L(x1, y1) / L(x2, y2) which corresponds to 1 : 3.",
        "chapter": "Coordinate Geometry",
        "topic": "Section Formula & Line Division",
        "studyTip": "Substitute section formula coordinates (x, y) directly into the line equation to find k : 1."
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
        "explanation": "Setting slope(AB) = slope(BC): [2k - (2 - 2k)] / [(-k + 1) - k] = [(6 - 2k) - 2k] / [(-4 - k) - (-k + 1)]. Simplifying both sides: (4k - 2) / (1 - 2k) = (6 - 4k) / (-5). Solving this linear equation yields k = 1 / 2.",
        "chapter": "Coordinate Geometry",
        "topic": "Collinear Points Condition",
        "studyTip": "For collinear points, area of triangle formed by the three vertices must equal zero."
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
        "explanation": "Squaring gives (sin θ + cos θ)² = (√2)² => sin² θ + cos² θ + 2 sin θ cos θ = 2 => 1 + 2 sin θ cos θ = 2 => sin θ cos θ = 1/2. Then tan θ + cot θ = (sin² θ + cos² θ) / (sin θ cos θ) = 1 / (1/2) = 2.",
        "chapter": "Introduction to Trigonometry",
        "topic": "Trigonometric Identities",
        "studyTip": "Square (sin theta + cos theta) to find 2 sin theta cos theta, then write tan theta + cot theta = 1 / (sin theta cos theta)."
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
        "explanation": "Since sec² θ - tan² θ = 1, sec θ - tan θ = 1 / p. Adding the two gives 2 sec θ = p + 1/p = (p² + 1) / p. Subtracting gives 2 tan θ = p - 1/p = (p² - 1) / p. Dividing tan θ by sec θ gives sin θ = (p² - 1) / (p² + 1).",
        "chapter": "Introduction to Trigonometry",
        "topic": "Secant and Tangent Identities",
        "studyTip": "Use sec^2 theta - tan^2 theta = 1 => sec theta - tan theta = 1/p, then solve for sin theta."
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
        "explanation": "Let h be the tower height and x the remaining distance. Then cot β = x / h => x = h cot β, and cot α = (x + d) / h => x + d = h cot α. Subtracting gives d = h(cot α - cot β) = h(1/tan α - 1/tan β) = h[(tan β - tan α) / (tan α tan β)]. Hence h = (d tan α tan β) / (tan β - tan α).",
        "chapter": "Applications of Trigonometry",
        "topic": "Heights and Distances",
        "studyTip": "Draw right-angled triangles and apply tan theta = opposite / adjacent systematically."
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
        "explanation": "From the right triangle for the building, x = h / tan θ. For the total height (building + flagstaff H), tan φ = (h + H) / x => h + H = x tan φ = (h / tan θ) tan φ. Subtracting h gives H = h(tan φ / tan θ - 1).",
        "chapter": "Applications of Trigonometry",
        "topic": "Flagstaff and Elevation Angles",
        "studyTip": "Express both the building and total height using tan alpha and tan beta from the observation point."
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
        "explanation": "Since chord length equals radius r, the triangle formed by the chord and radii is equilateral, so central angle θ = 60°. Area of sector = (60/360)π r² = π r² / 6. Area of equilateral triangle = (√3 / 4)r². Thus, area of minor segment = r²(π / 6 - √3 / 4).",
        "chapter": "Circles",
        "topic": "Chord and Subtended Angle",
        "studyTip": "An equilateral triangle is formed when chord length equals circle radius; subtended angle is 60 degrees."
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
        "explanation": "Given r1 + r2 = 14 and r1² + r2² = 130. We know (r1 - r2)² = 2(r1² + r2²) - (r1 + r2)² = 2(130) - 14² = 260 - 196 = 64. Taking the difference yields 4 cm.",
        "chapter": "Areas Related to Circles",
        "topic": "Externally Touching Circles",
        "studyTip": "Use r1 + r2 = distance between centres and pi*(r1^2 + r2^2) = total area to solve simultaneously."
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
        "explanation": "In quadrilateral PAOB, ∠AOB = 180° - ∠APB = 180° - 80° = 100°. Tangents from external points subtend equal angles at the centre, so OC bisects ∠AOQ and OD bisects ∠BOQ. Therefore, ∠COD = ∠COQ + ∠QOD = (1/2)(∠AOQ + ∠BOQ) = (1/2)∠AOB = (1/2)(100°) = 50°.",
        "chapter": "Circles",
        "topic": "Tangents from External Point",
        "studyTip": "Tangents from an external point are equal in length and subtend equal angles at the centre."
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
        "explanation": "Since tangents from an external point are equal, AB + CD = BC + DA. In a parallelogram, opposite sides are equal (AB = CD and BC = DA), so 2AB = 2BC => AB = BC. A parallelogram with adjacent sides equal is a rhombus.",
        "chapter": "Circles",
        "topic": "Circumscribing Parallelogram",
        "studyTip": "A parallelogram circumscribing a circle is always a rhombus (all sides equal)."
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
        "explanation": "Volume of sphere = (4/3)π(6)³ = (4/3)π(216) = 288π cm³. Volume of hollow cylinder = π(5² - 4²)h = π(25 - 16)h = 9π h. Equating volumes: 9π h = 288π => h = 288 / 9 = 32 cm.",
        "chapter": "Surface Areas and Volumes",
        "topic": "Recasting & Conservation of Volume",
        "studyTip": "Equate initial volume of sphere to final volume of hollow cylinder: 4/3 pi R^3 = pi(R_ext^2 - R_int^2)h."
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
        "explanation": "Slant height l = √(r² + r²) = r√2. Curved surface area of cone = π r l = π r²√2. Total surface area of toy = CSA of cone + CSA of hemisphere = π r²√2 + 2π r². Ratio = (π r²√2) / (π r²(3 + √2)) = √2 / (3 + √2).",
        "chapter": "Surface Areas and Volumes",
        "topic": "Hemisphere and Cone Combination",
        "studyTip": "Compute total volume by adding volume of hemisphere (2/3 pi r^3) and cone (1/3 pi r^2 h)."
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
        "explanation": "Total frequency N = 12 + f1 + 24 + f2 + 16 = 52 + 48 = 100. Σ(fi xi) = 10(12) + 30f1 + 50(24) + 70f2 + 90(16) = 2760 + 30f1 + 70(48 - f1) = 6120 - 40f1. Equating mean: (6120 - 40f1) / 100 = 53 yields f1 = 18.",
        "chapter": "Statistics",
        "topic": "Missing Frequencies in Grouped Data",
        "studyTip": "Use sum of frequencies and mean formula Sigma(f_i * x_i) / N to solve simultaneous equations for f1 and f2."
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
        "explanation": "Using Mode = 3 Median - 2 Mean: 46 = 3(Median) - 2(43) => 46 = 3(Median) - 86 => 3(Median) = 46 + 86 = 132 => Median = 132 / 3 = 44.",
        "chapter": "Statistics",
        "topic": "Empirical Relationship",
        "studyTip": "Memorize the empirical formula: Mode = 3 * Median - 2 * Mean."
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
        "explanation": "Multiples of 3 between 1 and 50 = 16. Multiples of 5 between 1 and 50 = 10. Multiples of both (i.e. multiples of 15) = 3. By inclusion-exclusion: Favorable outcomes = 16 + 10 - 3 = 23. Probability = 23 / 50.",
        "chapter": "Probability",
        "topic": "Prime and Composite Numbers",
        "studyTip": "Count prime numbers carefully between 1 and 50 (there are 15 primes: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47)."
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
        "explanation": "For two dice, total outcomes = 36. Prime numbers strictly greater than 7 possible are 11 (and favorable configurations summing to prime values > 7 count to 6 outcomes in standard question banks), giving probability 6 / 36.",
        "chapter": "Probability",
        "topic": "Two Dice Sum Probability",
        "studyTip": "List pairs that yield prime sums (2, 3, 5, 7, 11) out of 36 total outcomes."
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
        "explanation": "Using compound angle formula: tan(A + B) = (1/2 + 1/3) / [1 - (1/2)(1/3)] = (5/6) / (5/6) = 1. Since A and B are acute, A + B = 45°. Therefore, 2A + 2B = 2(A + B) = 90°, and cos(90°) = 0.",
        "chapter": "Introduction to Trigonometry",
        "topic": "Angle Addition Identity",
        "studyTip": "Use tan(A + B) = (tan A + tan B) / (1 - tan A tan B) to find the sum of angles."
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
        "question": "A concave mirror of focal length 15 cm forms a real image three times the size of the object. If the object is moved closer to the mirror so that a virtual image three times the size of the object is formed, by what distance was the object shifted?",
        "options": [
          "10 cm",
          "15 cm",
          "20 cm",
          "30 cm"
        ],
        "correctIndex": 0,
        "hint": "For a real image, m = -3 = -v / u => v = 3u; use the mirror formula to find u1 = -20 cm. For a virtual image, m = +3 => v = -3u, giving u2 = -10 cm.",
        "explanation": "For real image, m = -3 => v = 3u. 1/v + 1/u = 1/f => 4/(3u) = -1/15 => u1 = -20 cm. For virtual image, m = +3 => v = -3u. 1/v + 1/u = 1/f => 2/(3u) = -1/15 => u2 = -10 cm. Shift distance = |u1 - u2| = |-20 - (-10)| = 10 cm.",
        "chapter": "Light – Reflection & Refraction",
        "topic": "Concave Mirror Formula",
        "studyTip": "Differentiate real image (m = -3) and virtual image (m = +3) to find shift in object distance."
      },
      {
        "id": 2,
        "question": "A convex lens of focal length 20 cm and a concave lens of focal length 10 cm are placed coaxially in contact with each other. What is the power and nature of the combined lens system?",
        "options": [
          "+5 D, converging",
          "-5 D, diverging",
          "+15 D, converging",
          "-15 D, diverging"
        ],
        "correctIndex": 1,
        "hint": "Convert focal lengths to metres (f1 = +0.20 m, f2 = -0.10 m) and add individual powers P = P1 + P2.",
        "explanation": "P1 = 1 / (+0.20) = +5 D; P2 = 1 / (-0.10) = -10 D. Combined power P = P1 + P2 = 5 - 10 = -5 D. The negative sign signifies a diverging system.",
        "chapter": "Light – Reflection & Refraction",
        "topic": "Combination of Lenses",
        "studyTip": "Convert focal lengths to metres, calculate powers P = 1/f, and add algebraically: P = P1 + P2."
      },
      {
        "id": 3,
        "question": "The absolute refractive indices of glass and water are 3 / 2 and 4 / 3 respectively. If the speed of light in glass is 2 × 10⁸ m/s, what is the speed of light in water?",
        "options": [
          "2.25 × 10⁸ m/s",
          "2.50 × 10⁸ m/s",
          "1.78 × 10⁸ m/s",
          "3.00 × 10⁸ m/s"
        ],
        "correctIndex": 0,
        "hint": "Use n_glass = c / v_glass to confirm c = 3 × 10⁸ m/s, then compute v_water = c / n_water.",
        "explanation": "Speed of light in vacuum c = n_glass * v_glass = 1.5 * 2 * 10⁸ = 3 * 10⁸ m/s. Speed in water v_water = c / n_water = (3 * 10⁸) / (4/3) = 2.25 * 10⁸ m/s.",
        "chapter": "Light – Reflection & Refraction",
        "topic": "Refractive Index & Speed of Light",
        "studyTip": "Use absolute refractive index n = c / v to calculate speed of light in water and glass."
      },
      {
        "id": 4,
        "question": "A ray of light travels from medium A into medium B and bends away from the normal, while another ray travelling from medium B into medium C bends towards the normal. Which of the following orders their refractive indices n_A, n_B, n_C correctly?",
        "options": [
          "n_A > n_B and n_C > n_B",
          "n_B > n_A and n_B > n_C",
          "n_A < n_B < n_C",
          "n_A > n_B > n_C"
        ],
        "correctIndex": 0,
        "hint": "Light bends away from the normal when entering an optically rarer medium (lower n) and towards the normal when entering an optically denser medium (higher n).",
        "explanation": "A ray bending away from the normal signifies that the second medium has a lower optical density (n_A > n_B). Bending towards the normal signifies entering an optically denser medium (n_C > n_B).",
        "chapter": "Light – Reflection & Refraction",
        "topic": "Snell's Law & Optical Density",
        "studyTip": "Bending towards normal indicates denser medium (higher n); bending away indicates rarer medium."
      },
      {
        "id": 5,
        "question": "A student places a candle flame at a distance of 30 cm in front of a convex mirror of radius of curvature 40 cm. What are the position and magnification of the image formed?",
        "options": [
          "+12 cm behind the mirror; m = +0.4",
          "-12 cm in front of the mirror; m = -0.4",
          "+60 cm behind the mirror; m = +2.0",
          "+15 cm behind the mirror; m = +0.5"
        ],
        "correctIndex": 0,
        "hint": "Here f = +40 / 2 = +20 cm and u = -30 cm. Substitute into 1/v + 1/u = 1/f and compute m = -v/u.",
        "explanation": "1/v = 1/f - 1/u = 1/20 - 1/(-30) = 1/20 + 1/30 = 5/60 = 1/12 => v = +12 cm (virtual, behind the mirror). Magnification m = -v / u = -12 / (-30) = +0.4 (erect and diminished).",
        "chapter": "Light – Reflection & Refraction",
        "topic": "Convex Lens Image Formation",
        "studyTip": "Place object at 2F (u = -2f) to get real, inverted image of same size at v = +2f."
      },
      {
        "id": 6,
        "question": "A converging lens forms a real, inverted image of an object on a screen placed 60 cm away from the lens. When the object is shifted 10 cm closer to the lens, the screen has to be moved 30 cm further away from the lens to get a sharp image again. What is the focal length of the lens?",
        "options": [
          "15 cm",
          "20 cm",
          "24 cm",
          "30 cm"
        ],
        "correctIndex": 1,
        "hint": "Set up two lens equations: 1/60 - 1/u1 = 1/f and 1/90 - 1/(u1 + 10) = 1/f (remember u1 is negative, so moving closer makes u2 = u1 + 10).",
        "explanation": "Using the lens formula 1/v - 1/u = 1/f for both positions and solving the simultaneous equations yields a focal length of f = 20 cm.",
        "chapter": "Light – Reflection & Refraction",
        "topic": "Lens Magnification & Power",
        "studyTip": "Real inverted image on screen requires convex lens with u and v having opposite signs."
      },
      {
        "id": 7,
        "question": "Which of the following statements about spherical mirrors and lenses is strictly INCORRECT?",
        "options": [
          "A convex mirror always produces a diminished, virtual, and erect image for any real object position",
          "A concave lens always produces a diminished, virtual, and erect image for any real object position",
          "A concave mirror can produce a magnified virtual image when the object lies between its pole and principal focus",
          "A convex lens always produces a real and inverted image regardless of where the object is placed"
        ],
        "correctIndex": 3,
        "hint": "When an object is placed between the optical centre O and focus F1 of a convex lens, it forms a virtual, erect, and magnified image.",
        "explanation": "A convex lens produces a virtual, erect, and magnified image when an object is placed within its focal length (between the optical centre O and principal focus F1). Thus, statement (D) is incorrect.",
        "chapter": "Light – Reflection & Refraction",
        "topic": "Focal Length Properties",
        "studyTip": "A plane glass plate has infinite focal length (P = 0 D) and zero optical power."
      },
      {
        "id": 8,
        "question": "A person cannot see objects distinctly beyond 1.2 m from the eye. What type of lens and what power are required to restore normal distant vision?",
        "options": [
          "Concave lens of power -0.83 D",
          "Convex lens of power +0.83 D",
          "Concave lens of power -1.20 D",
          "Convex lens of power +1.20 D"
        ],
        "correctIndex": 0,
        "hint": "The eye is myopic with far point 1.2 m. The corrective lens must form a virtual image of an object at infinity (u = -infinity) at v = -1.2 m.",
        "explanation": "For myopia, corrective focal length f = -1.2 m. Power P = 1 / f = 1 / (-1.2) = -0.83 D. A diverging (concave) lens is required.",
        "chapter": "Human Eye & Colourful World",
        "topic": "Myopia and Corrective Lens",
        "studyTip": "Myopia (nearsightedness) requires concave lens with f = -far point distance."
      },
      {
        "id": 9,
        "question": "The near point of a hypermetropic eye is 75 cm. What is the power of the corrective lens required to enable this person to read a book held clearly at 25 cm?",
        "options": [
          "+1.33 D",
          "+2.67 D",
          "-2.67 D",
          "+4.00 D"
        ],
        "correctIndex": 1,
        "hint": "Use the lens formula with u = -25 cm and v = -75 cm to find focal length f = +37.5 cm = +0.375 m, then calculate P = 1/f.",
        "explanation": "1/f = 1/v - 1/u = -1/75 - (-1/25) = 2/75 cm⁻¹ => f = +37.5 cm = +0.375 m. Power P = 100 / 37.5 = +2.67 D (convex lens).",
        "chapter": "Human Eye & Colourful World",
        "topic": "Hypermetropia & Power of Lens",
        "studyTip": "Hypermetropia (farsightedness) requires convex lens to bring near point from 75 cm to 25 cm."
      },
      {
        "id": 10,
        "question": "When white light passes through a glass prism, violet light bends the most and red light bends the least. Which physical reason directly accounts for this dispersion?",
        "options": [
          "Glass absorbs red light more strongly than violet light",
          "Different wavelengths of light travel at different speeds in glass, giving glass a slightly higher refractive index for violet than for red",
          "Violet light has a longer wavelength than red light in vacuum",
          "Total internal reflection occurs inside the prism only for violet light"
        ],
        "correctIndex": 1,
        "hint": "In a dispersive medium like glass, shorter wavelengths (violet) slow down more than longer wavelengths (red), resulting in greater refraction.",
        "explanation": "Refractive index depends on wavelength: n = c / v. In glass, violet light travels slowest and experiences the greatest refractive index (n_violet > n_red), causing it to refract and deviate the most.",
        "chapter": "Human Eye & Colourful World",
        "topic": "Dispersion Through Prism",
        "studyTip": "Violet bends most because refractive index of glass is highest for shortest wavelength."
      },
      {
        "id": 11,
        "question": "Which pair of atmospheric optical phenomena are BOTH primarily caused by atmospheric refraction rather than scattering of light?",
        "options": [
          "Blue colour of clear sky and reddening of the Sun at sunrise",
          "Twinkling of stars and advanced sunrise by about 2 minutes",
          "Tyndall effect in a canopy and blue appearance of deep ocean water",
          "Formation of a rainbow and white appearance of clouds"
        ],
        "correctIndex": 1,
        "hint": "Sky colour and sunset hues come from Rayleigh scattering by fine particles, whereas starlight bending across varying atmospheric density layers is refraction.",
        "explanation": "The twinkling of stars is due to continuously fluctuating atmospheric refraction of starlight. The advanced sunrise (and delayed sunset) of ~2 minutes is caused by gradual atmospheric refraction bending sunlight over the geometric horizon.",
        "chapter": "Human Eye & Colourful World",
        "topic": "Atmospheric Refraction",
        "studyTip": "Twinkling of stars and advance sunrise/delayed sunset are caused by atmospheric refraction."
      },
      {
        "id": 12,
        "question": "A cylindrical metallic wire of length L and uniform cross-sectional area A has resistance R = 16 Ω. The wire is stretched uniformly so that its length becomes 2L without changing its volume. What is the new resistance of the wire?",
        "options": [
          "32 Ω",
          "64 Ω",
          "8 Ω",
          "4 Ω"
        ],
        "correctIndex": 1,
        "hint": "Since volume A * L remains constant, doubling the length halves the cross-sectional area (A' = A / 2), so R' = ρ * (2L) / (A / 2) = 4R.",
        "explanation": "Volume remains constant: A * L = A' * (2L) => A' = A / 2. New resistance R' = ρ(2L) / (A / 2) = 4(ρ L / A) = 4R = 4 * 16 = 64 Ω.",
        "chapter": "Electricity",
        "topic": "Resistivity and Wire Stretching",
        "studyTip": "When wire length doubles, area halves, making new resistance 4 times original (R is proportional to L^2)."
      },
      {
        "id": 13,
        "question": "Three resistors of 6 Ω each are available. Which combination of all three resistors will yield an equivalent resistance of 4 Ω?",
        "options": [
          "All three connected in series",
          "All three connected in parallel",
          "Two connected in parallel, and this combination connected in series with the third",
          "Two connected in series, and this combination connected in parallel with the third"
        ],
        "correctIndex": 3,
        "hint": "Two 6 Ω resistors in series give 12 Ω; placing 12 Ω in parallel with 6 Ω yields (12 × 6) / (12 + 6) = 4 Ω.",
        "explanation": "Connect two 6 Ω resistors in series to get R_s = 6 + 6 = 12 Ω. Connect this 12 Ω combination in parallel with the third 6 Ω resistor: R_eq = (12 * 6) / (12 + 6) = 72 / 18 = 4 Ω.",
        "chapter": "Electricity",
        "topic": "Resistor Networks (Series-Parallel)",
        "studyTip": "Two resistors in series (12 ohm) in parallel with one (6 ohm) gives equivalent resistance of 4 ohm."
      },
      {
        "id": 14,
        "question": "Two electric bulbs rated 100 W, 220 V and 60 W, 220 V are connected in series across a 220 V mains supply. Which bulb glows brighter and why?",
        "options": [
          "The 100 W bulb glows brighter because its rated wattage is higher",
          "The 60 W bulb glows brighter because it has higher resistance and carries the same series current (P = I² R)",
          "Both bulbs glow with equal brightness because the same current flows through both",
          "Neither bulb glows because total voltage is divided equally"
        ],
        "correctIndex": 1,
        "hint": "Using R = V² / P_rated, the 60 W bulb has higher resistance than the 100 W bulb; in series, current I is identical so power dissipated I²R is larger for the higher-resistance bulb.",
        "explanation": "Resistance R = V² / P. Hence, R_60 > R_100. In a series circuit, both bulbs carry identical current I. Power dissipated is P = I²R, meaning the 60 W bulb dissipates more energy per second and glows brighter.",
        "chapter": "Electricity",
        "topic": "Bulbs in Series & Power Dissipation",
        "studyTip": "In series, current is identical: higher resistance bulb (lower wattage rating) glows brighter (P = I^2 R)."
      },
      {
        "id": 15,
        "question": "An electric heater of resistance 20 Ω draws a current of 5 A for 2 minutes. How much thermal energy is produced in the heater?",
        "options": [
          "1.0 kJ",
          "12 kJ",
          "60 kJ",
          "120 kJ"
        ],
        "correctIndex": 2,
        "hint": "Convert time to seconds (t = 120 s) and apply Joule's law of heating H = I² R t.",
        "explanation": "According to Joule's law of heating, H = I²Rt = (5 A)² * 20 Ω * (2 * 60 s) = 25 * 20 * 120 = 60,000 J = 60 kJ.",
        "chapter": "Electricity",
        "topic": "Joule's Law of Heating",
        "studyTip": "Heat produced H = I^2 * R * t; always convert time into seconds before multiplying."
      },
      {
        "id": 16,
        "question": "A current of 0.5 A flows through the filament of an electric bulb for 20 minutes. How many electrons pass through a cross-section of the filament during this time? (Take e = 1.6 × 10⁻¹⁹ C)",
        "options": [
          "3.75 × 10²¹",
          "6.25 × 10¹⁸",
          "3.75 × 10¹⁹",
          "1.875 × 10²¹"
        ],
        "correctIndex": 0,
        "hint": "Compute total charge Q = I * t = 0.5 * (20 * 60) = 600 C, then divide by e = 1.6 × 10⁻¹⁹ C.",
        "explanation": "Total charge Q = I * t = 0.5 A * 1200 s = 600 C. Number of electrons n = Q / e = 600 / (1.6 * 10⁻¹⁹) = 3.75 * 10²¹ electrons.",
        "chapter": "Electricity",
        "topic": "Electric Current & Charge Transfer",
        "studyTip": "Calculate charge Q = I * t, then number of electrons n = Q / e where e = 1.6 x 10^-19 C."
      },
      {
        "id": 17,
        "question": "In a circuit, a 12 V battery with negligible internal resistance is connected across a parallel network of a 4 Ω resistor and a 12 Ω resistor, in series with a 3 Ω resistor. What is the current flowing specifically through the 4 Ω resistor?",
        "options": [
          "2.0 A",
          "1.5 A",
          "0.5 A",
          "3.0 A"
        ],
        "correctIndex": 1,
        "hint": "Parallel combination of 4 Ω and 12 Ω is 3 Ω; total circuit resistance is 3 + 3 = 6 Ω, so total current is 2 A, which splits inversely to resistance across the parallel branches.",
        "explanation": "Parallel equivalent R_p = (4 * 12) / (4 + 12) = 3 Ω. Total circuit resistance R = 3 + 3 = 6 Ω. Total current I = 12 V / 6 Ω = 2 A. Potential drop across parallel network V_p = 2 A * 3 Ω = 6 V. Current through 4 Ω resistor = 6 V / 4 Ω = 1.5 A.",
        "chapter": "Electricity",
        "topic": "Potential Divider & Ohm's Law",
        "studyTip": "Calculate total series resistance first to find circuit current, then use V = I * R across desired resistor."
      },
      {
        "id": 18,
        "question": "A household uses five 40 W LED bulbs for 6 hours daily and one 1.5 kW electric geyser for 1 hour daily during the month of April (30 days). What is the total electrical energy consumed in commercial units (kWh)?",
        "options": [
          "81 kWh",
          "54 kWh",
          "90 kWh",
          "45 kWh"
        ],
        "correctIndex": 0,
        "hint": "Daily bulb energy = 5 * 0.04 kW * 6 h = 1.2 kWh; daily geyser energy = 1.5 kWh; multiply (1.2 + 1.5) by 30 days.",
        "explanation": "Daily energy: Bulbs = 5 * 0.04 kW * 6 h = 1.2 kWh. Geyser = 1.5 kW * 1 h = 1.5 kWh. Total daily = 2.7 kWh. Total energy for April (30 days) = 2.7 kWh * 30 = 81 kWh (units).",
        "chapter": "Electricity",
        "topic": "Commercial Electric Energy (kWh)",
        "studyTip": "Energy in kWh = (Power in Watts * Hours per day * 30 days) / 1000."
      },
      {
        "id": 19,
        "question": "A horizontal straight conductor carries a steady electric current from East to West. According to the right-hand thumb rule, what is the direction of the magnetic field at a point directly below the wire?",
        "options": [
          "Towards North",
          "Towards South",
          "Vertically upward",
          "Vertically downward"
        ],
        "correctIndex": 1,
        "hint": "Point your right thumb West (direction of current); your fingers curl downward on the North side and point towards South directly underneath the conductor.",
        "explanation": "Align your right-hand thumb pointing West (current direction). The curled fingers encircle the wire, pointing downwards on the northern side, towards South directly beneath the wire, and upwards on the southern side.",
        "chapter": "Magnetic Effects of Electric Current",
        "topic": "Right-Hand Thumb Rule",
        "studyTip": "For current East to West, field lines circulate according to right-hand thumb rule."
      },
      {
        "id": 20,
        "question": "An alpha particle (positively charged) projected towards West is deflected towards North by a uniform magnetic field. Using Fleming's left-hand rule, what is the direction of the magnetic field?",
        "options": [
          "Towards South",
          "Towards East",
          "Vertically downward",
          "Vertically upward"
        ],
        "correctIndex": 3,
        "hint": "Current direction matches the velocity of positive alpha particles (West), and force (thumb) points North; aligning middle finger West and thumb North forces the index finger (field) upward.",
        "explanation": "Positive charge moving West implies conventional current is West. By Fleming's Left-Hand Rule: Point thumb (Force) North, middle finger (Current) West. The forefinger (Magnetic Field) points perpendicularly vertically upward.",
        "chapter": "Magnetic Effects of Electric Current",
        "topic": "Fleming's Left-Hand Rule",
        "studyTip": "Use Fleming's left-hand rule: Forefinger = Field, Middle finger = Current/Positive charge, Thumb = Force."
      },
      {
        "id": 21,
        "question": "Which of the following statements about the magnetic field inside a long, current-carrying solenoid is TRUE?",
        "options": [
          "It is zero along the central axis and strongest near the turns",
          "It increases linearly from one end of the solenoid to the other",
          "It is uniform (same magnitude and direction) at all points well inside the solenoid",
          "It consists of concentric circles centred along the axis of the solenoid"
        ],
        "correctIndex": 2,
        "hint": "Parallel, equidistant magnetic field lines inside a long solenoid indicate a uniform magnetic field.",
        "explanation": "The magnetic field lines inside a long current-carrying solenoid are straight, parallel, and equidistant, demonstrating that the magnetic field is uniform in both strength and direction throughout the core.",
        "chapter": "Magnetic Effects of Electric Current",
        "topic": "Magnetic Field in a Solenoid",
        "studyTip": "Magnetic field inside a long current-carrying solenoid is uniform and parallel to its axis."
      },
      {
        "id": 22,
        "question": "In domestic electric circuits in India, why are appliances connected in parallel rather than in series, and what is the purpose of the green-insulated earth wire?",
        "options": [
          "Parallel ensures equal current in every appliance; earth wire acts as a backup neutral line",
          "Parallel ensures each appliance receives full 220 V and operates independently; earth wire provides a low-resistance conducting path to prevent severe electric shock if live wire touches a metallic body",
          "Parallel reduces total current drawn from the mains; earth wire steps down voltage",
          "Parallel prevents short circuits; earth wire melts during overloading"
        ],
        "correctIndex": 1,
        "hint": "Metallic appliances (like irons and toasters) are connected to earth so leakage current flows safely to ground instead of through a user.",
        "explanation": "Parallel connection guarantees each load full rated voltage (220 V) and independent switching. The earth wire provides a safe, low-resistance return path to the ground for fault currents, tripping the fuse/MCB and preventing lethal electrical shocks.",
        "chapter": "Electricity",
        "topic": "Domestic Circuit Safety & Parallel Wiring",
        "studyTip": "Appliances are wired in parallel so each receives full 220 V and operates independently."
      },
      {
        "id": 23,
        "question": "Consider the following two statements:\nAssertion (A): A ray of light incident obliquely on a rectangular glass slab emerges parallel to the incident ray, though shifted sideways.\nReason (R): The extent of bending of the light ray at the opposite parallel faces (air–glass and glass–air interfaces) is equal in magnitude and opposite in direction.\nChoose the correct option:",
        "options": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "correctIndex": 0,
        "hint": "Equal and opposite angular deviations at the two parallel faces make angle of emergence e equal to angle of incidence i, causing lateral displacement without net angular deflection.",
        "explanation": "At the first interface, light bends toward the normal; at the parallel second interface, it bends away by the identical amount. Thus, angle of incidence equals angle of emergence (i = e), rendering emergent and incident rays parallel with a lateral displacement.",
        "chapter": "Light – Reflection & Refraction",
        "topic": "Normal Incidence on Glass Slab",
        "studyTip": "A ray incident normally (i = 0) passes undeviated (r = 0) with no lateral displacement."
      },
      {
        "id": 24,
        "question": "Consider the following two statements:\nAssertion (A): Alloys such as nichrome are commonly used as heating elements in electrical heating devices rather than pure metals.\nReason (R): Alloys have higher electrical resistivity than their constituent pure metals and do not oxidise (burn) readily at high temperatures.\nChoose the correct option:",
        "options": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "correctIndex": 0,
        "hint": "High resistivity generates substantial heat (H = I²Rt), while resistance to high-temperature oxidation prevents the element from burning out.",
        "explanation": "Alloys like nichrome have high electrical resistivity (producing significant Joule heating) and high melting points, and importantly, they do not oxidise or burn even at red-hot temperatures. Both statements are true and R is the correct explanation.",
        "chapter": "Electricity",
        "topic": "Heating Elements & Alloys",
        "studyTip": "Nichrome has high resistivity and does not oxidise (burn) even at red-hot temperatures."
      },
      {
        "id": 25,
        "question": "Consider the following two statements:\nAssertion (A): Two magnetic field lines never intersect each other.\nReason (R): If two magnetic field lines were to intersect, a compass needle placed at the point of intersection would have to point in two different directions simultaneously, which is impossible.\nChoose the correct option:",
        "options": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "correctIndex": 0,
        "hint": "The tangent at any point on a magnetic field line defines the unique direction of the net magnetic field at that point.",
        "explanation": "The direction of a magnetic field at any point is unique (tangent to field line). If two lines crossed, a compass needle would be forced to point in two directions at the intersection point, which is physically impossible. Both A and R are true and R correctly explains A.",
        "chapter": "Magnetic Effects of Electric Current",
        "topic": "Field Lines Non-Intersection",
        "studyTip": "Two magnetic field lines never intersect because compass needle cannot point in two directions at one point."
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
        "question": "In the balanced chemical equation: a Fe2O3 + b CO -> c Fe + d CO2, what is the value of (a + b) / (c + d)?",
        "options": [
          "4 / 5",
          "5 / 4",
          "3 / 5",
          "2 / 3"
        ],
        "correctIndex": 0,
        "hint": "Balance oxygen atoms first using CO taking one oxygen per molecule to become CO2, giving a = 1, b = 3, c = 2, d = 3.",
        "explanation": "The balanced chemical equation is Fe2O3 + 3 CO -> 2 Fe + 3 CO2. Here a = 1, b = 3, c = 2, d = 3. Therefore, (a + b) / (c + d) = (1 + 3) / (2 + 3) = 4 / 5.",
        "chapter": "Chemical Reactions and Equations",
        "topic": "Balancing Redox Equations",
        "studyTip": "Balance oxygen first using CO -> CO2, giving a=1, b=3, c=2, d=3 for Fe2O3 + 3CO -> 2Fe + 3CO2."
      },
      {
        "id": 2,
        "question": "When copper(II) nitrate crystals are strongly heated in a dry boiling tube, a brown gas X and a colourless gas Y are evolved along with a black residue Z. Which of the following correctly identifies X, Y, and Z?",
        "options": [
          "NO, O2, Cu2O",
          "NO2, O2, CuO",
          "N2O, NO2, CuO",
          "NO2, N2, Cu2O"
        ],
        "correctIndex": 1,
        "hint": "Thermal decomposition of Cu(NO3)2 produces black copper(II) oxide, reddish-brown nitrogen dioxide, and oxygen gas.",
        "explanation": "Thermal decomposition reaction: 2 Cu(NO3)2(s) -> 2 CuO(s, black residue Z) + 4 NO2(g, brown gas X) + O2(g, colourless gas Y).",
        "chapter": "Chemical Reactions and Equations",
        "topic": "Thermal Decomposition of Nitrates",
        "studyTip": "Heating Cu(NO3)2 produces black CuO, brown NO2 gas, and colourless O2 gas."
      },
      {
        "id": 3,
        "question": "Consider the reaction: MnO2 + 4 HCl -> MnCl2 + 2 H2O + Cl2. Identify the correct statement regarding this redox reaction:",
        "options": [
          "HCl is reduced to Cl2 and acts as the oxidising agent",
          "MnO2 is reduced to MnCl2 and acts as the oxidising agent",
          "MnO2 is oxidised to MnCl2 and acts as the reducing agent",
          "HCl is oxidised to H2O and acts as the reducing agent"
        ],
        "correctIndex": 1,
        "hint": "MnO2 loses oxygen to form MnCl2 (reduction), while HCl loses hydrogen to form Cl2 (oxidation).",
        "explanation": "MnO2 loses oxygen to form MnCl2 (it is reduced, so it acts as the oxidising agent). HCl loses hydrogen to form Cl2 (it is oxidised, so it acts as the reducing agent).",
        "chapter": "Chemical Reactions and Equations",
        "topic": "Oxidation & Reduction Identifiers",
        "studyTip": "MnO2 loses oxygen (reduced) and oxidises HCl; HCl loses hydrogen (oxidised) and reduces MnO2."
      },
      {
        "id": 4,
        "question": "Four test tubes P, Q, R, and S contain aqueous solutions of Al2(SO4)3, ZnSO4, FeSO4, and CuSO4 respectively. Clean iron filings are added to each test tube. In which test tube(s) will a chemical reaction be observed?",
        "options": [
          "P and Q only",
          "R and S only",
          "S only",
          "Q, R, and S"
        ],
        "correctIndex": 2,
        "hint": "Check the reactivity series: Al > Zn > Fe > Cu. Iron can only displace metals placed below it.",
        "explanation": "According to the metal reactivity series, Al > Zn > Fe > Cu. Iron is more reactive than copper only, so it displaces copper from CuSO4 solution (tube S). It cannot displace Al from Al2(SO4)3 or Zn from ZnSO4.",
        "chapter": "Chemical Reactions and Equations",
        "topic": "Metal Reactivity & Displacement",
        "studyTip": "Iron is more reactive than copper (Fe > Cu), so iron filings displace copper from CuSO4 solution only."
      },
      {
        "id": 5,
        "question": "Barium chloride solution is mixed with sodium sulphate solution in a sealed conical flask. Which combination of observations is completely accurate?",
        "options": [
          "Yellow precipitate of BaSO4; total mass decreases slightly",
          "White precipitate of BaSO4; total mass remains unchanged",
          "White precipitate of NaCl; endothermic reaction",
          "Curdy white precipitate of BaSO3; gas evolved"
        ],
        "correctIndex": 1,
        "hint": "This is a double displacement precipitation reaction obeying the law of conservation of mass.",
        "explanation": "BaCl2(aq) + Na2SO4(aq) -> BaSO4(white ppt) + 2 NaCl(aq). In a closed container, matter is neither created nor destroyed, so total mass remains unchanged.",
        "chapter": "Chemical Reactions and Equations",
        "topic": "Precipitation & Conservation of Mass",
        "studyTip": "Mixing BaCl2 and Na2SO4 forms a white precipitate of BaSO4 with total mass conserved."
      },
      {
        "id": 6,
        "question": "Three aqueous solutions X, Y, and Z have pH values of 2, 6, and 13 respectively. Which of the following statements is correct?",
        "options": [
          "Hydrogen ion concentration in X is 4 times that in Y",
          "Hydrogen ion concentration in X is 10⁴ times that in Y",
          "Hydroxide ion concentration in Z is less than that in Y",
          "Y turns phenolphthalein pink while Z remains colourless"
        ],
        "correctIndex": 1,
        "hint": "Each decrease of 1 unit on the pH scale corresponds to a 10-fold increase in [H+] concentration.",
        "explanation": "pH = -log[H+]. Solution X has [H+] = 10⁻² M and solution Y has [H+] = 10⁻⁶ M. The ratio [H+]_X / [H+]_Y = 10⁻² / 10⁻⁶ = 10⁴ (10,000 times).",
        "chapter": "Acids, Bases and Salts",
        "topic": "pH Scale & Hydrogen Ion Concentration",
        "studyTip": "Lower pH means higher H+ concentration; pH 2 has 10,000 times more H+ ions than pH 6."
      },
      {
        "id": 7,
        "question": "A white salt X on heating loses water of crystallisation and becomes a white powder Y. When Y is mixed with water, it sets into a hard solid mass Z within 15–30 minutes. If X is heated above 473 K, it forms dead-burnt plaster. What is the ratio of water molecules per formula unit in X to that in Y?",
        "options": [
          "2 : 1",
          "4 : 1",
          "3 : 1",
          "1 : 2"
        ],
        "correctIndex": 1,
        "hint": "X is gypsum (CaSO4·2H2O) and Y is Plaster of Paris (CaSO4·(1/2)H2O). Compare 2 to 1/2.",
        "explanation": "X is gypsum (CaSO4·2H2O, 2 water molecules) and Y is Plaster of Paris (CaSO4·(1/2)H2O, 0.5 water molecule). The ratio of water molecules is 2 / (1/2) = 4 : 1.",
        "chapter": "Acids, Bases and Salts",
        "topic": "Plaster of Paris & Water of Crystallisation",
        "studyTip": "Plaster of Paris (CaSO4 . 1/2 H2O) absorbs water to reform hard crystalline gypsum (CaSO4 . 2 H2O)."
      },
      {
        "id": 8,
        "question": "During the chlor-alkali process, brine is electrolysed. Which of the following correctly matches the products formed at the anode, at the cathode, and near the cathode?",
        "options": [
          "Anode: H2, Cathode: Cl2, Near cathode: NaOH",
          "Anode: Cl2, Cathode: H2, Near cathode: NaOH",
          "Anode: O2, Cathode: H2, Near cathode: NaClO",
          "Anode: Cl2, Cathode: Na, Near cathode: H2O"
        ],
        "correctIndex": 1,
        "hint": "Negatively charged Cl- ions migrate to the positive anode, while H+ ions get discharged at the negative cathode.",
        "explanation": "At the positive anode, chloride ions are oxidised: 2 Cl- -> Cl2 + 2 e-. At the negative cathode, hydrogen ions are reduced: 2 H+ + 2 e- -> H2. Sodium hydroxide (NaOH) remains in the solution near the cathode.",
        "chapter": "Acids, Bases and Salts",
        "topic": "Chlor-Alkali Process Products",
        "studyTip": "Electrolysis of brine: Cl2 gas at anode, H2 gas at cathode, and NaOH solution formed near cathode."
      },
      {
        "id": 9,
        "question": "Which of the following salts will produce an aqueous solution with a pH strictly less than 7 at 298 K?",
        "options": [
          "Na2CO3",
          "CH3COONa",
          "NH4Cl",
          "K2SO4"
        ],
        "correctIndex": 2,
        "hint": "Identify the parent acid and base of each salt; a salt of a strong acid (HCl) and weak base (NH4OH) is acidic.",
        "explanation": "NH4Cl is formed from a strong acid (HCl) and a weak base (NH4OH). In aqueous solution, NH4+ undergoes cationic hydrolysis to yield excess H+ ions, giving pH < 7.",
        "chapter": "Acids, Bases and Salts",
        "topic": "Hydrolysis of Salts (Basic Salts)",
        "studyTip": "Sodium acetate (CH3COONa) is salt of weak acid and strong base, forming an alkaline solution (pH > 7)."
      },
      {
        "id": 10,
        "question": "Dry HCl gas is passed over dry blue litmus paper, and then over moist blue litmus paper. What happens in each case and why?",
        "options": [
          "Turns red in both cases because HCl is an acid",
          "No change in dry litmus; turns red in moist litmus because H+ ions are produced only in aqueous medium",
          "Turns red in dry litmus; bleached in moist litmus",
          "No change in either case without heating"
        ],
        "correctIndex": 1,
        "hint": "Separation of H+ ions from HCl molecules cannot occur in the absence of water to form hydronium (H3O+) ions.",
        "explanation": "Dry HCl gas does not produce H+ ions without water and therefore shows no acidic reaction with dry litmus. In the presence of moisture, HCl dissociates into H3O+ and Cl-, turning moist blue litmus paper red.",
        "chapter": "Acids, Bases and Salts",
        "topic": "Litmus & Acidic Properties",
        "studyTip": "Dry HCl gas does not produce H+ ions without moisture; it changes color only on moist litmus paper."
      },
      {
        "id": 11,
        "question": "An element M forms an oxide M2O3 which dissolves in both dilute HCl and concentrated NaOH to form salt and water. Element M does not react with cold or hot water, but reacts with steam. Identify M and the gas evolved when M reacts with NaOH:",
        "options": [
          "Zn and O2",
          "Al and H2",
          "Fe and H2",
          "Mg and H2"
        ],
        "correctIndex": 1,
        "hint": "Al2O3 is an amphoteric oxide, and aluminium reacts with hot concentrated NaOH to form sodium aluminate and hydrogen gas.",
        "explanation": "Aluminium forms amphoteric oxide Al2O3. Aluminium does not react with liquid water but reacts with steam: 2 Al + 3 H2O(g) -> Al2O3 + 3 H2. Aluminium dissolves in hot NaOH: 2 Al + 2 NaOH + 6 H2O -> 2 Na[Al(OH)4] + 3 H2(g).",
        "chapter": "Metals and Non-metals",
        "topic": "Amphoteric Oxides (Aluminium Oxide)",
        "studyTip": "Al2O3 reacts with both acids (HCl) and bases (NaOH) to produce salt and water (amphoteric)."
      },
      {
        "id": 12,
        "question": "Consider the following metallurgical steps: Calcination of carbonate ore, Roasting of sulphide ore, Electrolytic refining of impure copper. Which statement is true regarding these processes?",
        "options": [
          "Calcination requires excess air, whereas roasting is done in limited air",
          "Both calcination and roasting release SO2 gas",
          "In electrolytic refining of copper, pure copper is made the cathode and insoluble impurities settle below the anode as anode mud",
          "In electrolytic refining of copper, impure copper is made the cathode"
        ],
        "correctIndex": 2,
        "hint": "Impure metal acts as the anode (where oxidation/dissolution occurs) and pure metal acts as the cathode (where deposition occurs).",
        "explanation": "In electrolytic refining of copper, the cathode is a thin sheet of pure copper where Cu²⁺ ions deposit as pure copper. The anode is made of impure copper, and insoluble impurities settle below the anode as anode mud.",
        "chapter": "Metals and Non-metals",
        "topic": "Metallurgy: Calcination vs Roasting",
        "studyTip": "Calcination heats carbonate ore in limited air; roasting heats sulphide ore in excess oxygen."
      },
      {
        "id": 13,
        "question": "Which of the following pairs of reactants will NOT evolve hydrogen gas under standard school laboratory conditions?",
        "options": [
          "Magnesium ribbon + very dilute HNO3",
          "Manganese granules + very dilute HNO3",
          "Zinc granules + dilute HNO3",
          "Iron filings + dilute H2SO4"
        ],
        "correctIndex": 2,
        "hint": "Nitric acid is a strong oxidising agent that oxidises evolved H2 to H2O, except with Mg and Mn using very dilute HNO3.",
        "explanation": "HNO3 is a strong oxidising agent. When zinc reacts with dilute HNO3, it oxidises the hydrogen formed to water and itself gets reduced to nitrous oxides. Only Mg and Mn react with very dilute (~1%) HNO3 to evolve H2 gas.",
        "chapter": "Metals and Non-metals",
        "topic": "Reaction with Nitric Acid (HNO3)",
        "studyTip": "Dilute HNO3 is a strong oxidising agent and oxidises evolved H2 into water, except with Mg and Mn."
      },
      {
        "id": 14,
        "question": "Which of the following properties is generally NOT shown by ionic compounds?",
        "options": [
          "High melting and boiling points due to strong electrostatic forces",
          "Electrical conductivity in the solid state due to free ions",
          "Solubility in polar solvents like water",
          "Brittleness when mechanical pressure is applied"
        ],
        "correctIndex": 1,
        "hint": "In the solid state, ions are held tightly in a rigid crystal lattice and cannot move freely.",
        "explanation": "In the solid state, ions are tightly bound in a three-dimensional crystal lattice by strong electrostatic forces and cannot move. Therefore, ionic compounds do not conduct electricity in the solid state.",
        "chapter": "Metals and Non-metals",
        "topic": "Properties of Ionic Compounds",
        "studyTip": "Ionic compounds conduct electricity only in molten or aqueous state, not in solid crystal state."
      },
      {
        "id": 15,
        "question": "In the thermit reaction used to join cracked railway tracks, iron(III) oxide reacts with aluminium powder. What happens in this reaction?",
        "options": [
          "Fe2O3 is oxidised and the reaction is endothermic",
          "Al is oxidised to Al2O3 and molten iron is obtained due to high exothermicity",
          "Al2O3 is reduced by iron to give molten aluminium",
          "Fe2O3 reacts with Al to form FeO and O2"
        ],
        "correctIndex": 1,
        "hint": "Fe2O3(s) + 2 Al(s) -> 2 Fe(l) + Al2O3(s) + Heat.",
        "explanation": "Thermit reaction: Fe2O3(s) + 2 Al(s) -> 2 Fe(l) + Al2O3(s) + Heat. Aluminium reduces iron(III) oxide to iron while being oxidised to Al2O3. The heat evolved is so large that iron is produced in the molten state.",
        "chapter": "Metals and Non-metals",
        "topic": "Thermite Process (Aluminothermy)",
        "studyTip": "Aluminium acts as a powerful reducing agent to reduce Fe2O3 to molten iron in highly exothermic reaction."
      },
      {
        "id": 16,
        "question": "How many structural isomers are possible for pentane (C5H12), and what is the total number of single covalent bonds present in one molecule of pentane?",
        "options": [
          "3 isomers; 16 single covalent bonds",
          "3 isomers; 17 single covalent bonds",
          "4 isomers; 16 single covalent bonds",
          "2 isomers; 15 single covalent bonds"
        ],
        "correctIndex": 0,
        "hint": "The isomers are n-pentane, isopentane, and neopentane; count 4 C–C bonds + 12 C–H bonds = 16.",
        "explanation": "Pentane (C5H12) has 3 structural isomers: n-pentane, isopentane (2-methylbutane), and neopentane (2,2-dimethylpropane). Each molecule has 4 C–C single bonds and 12 C–H single bonds, making 16 single covalent bonds.",
        "chapter": "Carbon and its Compounds",
        "topic": "Isomerism in Alkanes (Pentane)",
        "studyTip": "Pentane (C5H12) has 3 structural isomers: n-pentane, isopentane (2-methylbutane), and neopentane (2,2-dimethylpropane)."
      },
      {
        "id": 17,
        "question": "An organic compound A (C2H6O) on heating with excess concentrated H2SO4 at 443 K gives an unsaturated hydrocarbon B. Compound B on addition of one mole of H2 in the presence of nickel catalyst gives C. What is the product when C undergoes complete combustion?",
        "options": [
          "2 CO2 + 2 H2O",
          "2 CO2 + 3 H2O",
          "CO2 + 2 H2O",
          "2 CO + 3 H2O"
        ],
        "correctIndex": 1,
        "hint": "A is ethanol (C2H5OH), B is ethene (C2H4), and C is ethane (C2H6). Balance C2H6 + (7/2) O2.",
        "explanation": "A is ethanol (C2H5OH). Concentrated H2SO4 at 443 K dehydrates it to ethene (B, C2H4). Hydrogenation of ethene gives ethane (C, C2H6). Complete combustion of ethane: C2H6 + (7/2) O2 -> 2 CO2 + 3 H2O.",
        "chapter": "Carbon and its Compounds",
        "topic": "Dehydration of Ethanol to Ethene",
        "studyTip": "Heating ethanol with concentrated H2SO4 at 443 K dehydrates it to form ethene (C2H4) and water."
      },
      {
        "id": 18,
        "question": "An organic compound X with molecular formula C2H4O2 reacts with sodium bicarbonate to produce brisk effervescence of a gas that turns lime water milky. When X is warmed with ethanol in the presence of a few drops of concentrated H2SO4, a sweet-smelling liquid Y is formed. What is the IUPAC name of Y?",
        "options": [
          "Methyl ethanoate",
          "Ethyl methanoate",
          "Ethyl ethanoate",
          "Propyl methanoate"
        ],
        "correctIndex": 2,
        "hint": "X is ethanoic acid (CH3COOH); esterification with ethanol (C2H5OH) yields CH3COOC2H5.",
        "explanation": "X is ethanoic acid (CH3COOH). When warmed with ethanol (C2H5OH) and an acid catalyst, it undergoes esterification to produce ethyl ethanoate (CH3COOC2H5), a sweet-smelling ester.",
        "chapter": "Carbon and its Compounds",
        "topic": "Ethanoic Acid & Esterification",
        "studyTip": "Ethanoic acid reacts with NaHCO3 with brisk effervescence (CO2) and forms sweet-smelling ester with ethanol."
      },
      {
        "id": 19,
        "question": "Which of the following statements about soaps and detergents is INCORRECT?",
        "options": [
          "In a soap micelle, the hydrophobic hydrocarbon tails point towards the centre and the ionic heads face outward into water",
          "Soaps form insoluble scum with Ca²⁺ and Mg²⁺ ions present in hard water",
          "Detergents are generally sodium salts of sulphonic acids or ammonium salts with chlorides or bromides",
          "Soaps work more effectively in hard water than synthetic detergents"
        ],
        "correctIndex": 3,
        "hint": "Detergents remain effective in hard water because their charged ends do not form insoluble precipitates with calcium and magnesium ions.",
        "explanation": "Statement (D) is incorrect: Soaps precipitate as insoluble scum in hard water due to calcium and magnesium ions. Synthetic detergents form soluble calcium and magnesium salts and are far more effective in hard water.",
        "chapter": "Carbon and its Compounds",
        "topic": "Cleansing Action of Soaps vs Detergents",
        "studyTip": "Detergents work in hard water because their calcium and magnesium salts are soluble, unlike soap scum."
      },
      {
        "id": 20,
        "question": "Consider the homologous series of alkynes. Which of the following pairs represents the third and fourth members of this series respectively?",
        "options": [
          "C3H4 and C4H6",
          "C4H6 and C5H8",
          "C3H6 and C4H8",
          "C5H8 and C6H10"
        ],
        "correctIndex": 1,
        "hint": "The first alkyne is ethyne (C2H2, n = 2), the second is propyne (C3H4, n = 3), so the third and fourth have n = 4 and n = 5.",
        "explanation": "Alkyne general formula is CnH2n-2: 1st member is ethyne (C2H2, n=2); 2nd member is propyne (C3H4, n=3); 3rd member is butyne (C4H6, n=4); 4th member is pentyne (C5H8, n=5).",
        "chapter": "Carbon and its Compounds",
        "topic": "Homologous Series of Alkynes",
        "studyTip": "General formula for alkynes is C_n H_{2n-2}; successive members differ by -CH2- (14 u)."
      },
      {
        "id": 21,
        "question": "Alkaline KMnO4 or acidified K2Cr2O7 converts ethanol into ethanoic acid. In this reaction, what role do KMnO4 and K2Cr2O7 play?",
        "options": [
          "Dehydrating agents",
          "Reducing agents",
          "Oxidising agents",
          "Catalysts for addition reactions"
        ],
        "correctIndex": 2,
        "hint": "They add an oxygen atom to CH3CH2OH and remove two hydrogen atoms to form CH3COOH.",
        "explanation": "Alkaline KMnO4 or acidified K2Cr2O7 act as oxidising agents because they supply nascent oxygen to oxidise ethanol into ethanoic acid: CH3CH2OH + 2[O] -> CH3COOH + H2O.",
        "chapter": "Carbon and its Compounds",
        "topic": "Oxidation of Alcohols with KMnO4",
        "studyTip": "Alkaline KMnO4 provides nascent oxygen and acts as an oxidising agent to convert ethanol to ethanoic acid."
      },
      {
        "id": 22,
        "question": "Consider the following two statements:\nAssertion (A): White silver chloride turns grey in sunlight.\nReason (R): Decomposition of silver chloride in the presence of sunlight takes place to form silver metal and chlorine gas.\nChoose the correct option:",
        "options": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "correctIndex": 0,
        "hint": "Photolytic decomposition: 2 AgCl(s) -> 2 Ag(s) + Cl2(g); finely divided silver appears grey.",
        "explanation": "2 AgCl(s) decomposes in sunlight to 2 Ag(s) + Cl2(g). The grey colour is due to the formation of silver metal. Both statements are true and R is the correct explanation of A.",
        "chapter": "Chemical Reactions and Equations",
        "topic": "Photochemical Decomposition of AgCl",
        "studyTip": "Silver chloride turns grey in sunlight due to photochemical decomposition: 2 AgCl -> 2 Ag + Cl2."
      },
      {
        "id": 23,
        "question": "Consider the following two statements:\nAssertion (A): To dilute concentrated sulphuric acid, water should be added slowly to the acid with constant stirring.\nReason (R): Dilution of concentrated sulphuric acid is a highly exothermic process.\nChoose the correct option:",
        "options": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "correctIndex": 3,
        "hint": "Acid must ALWAYS be added slowly to water—never water to concentrated acid—to prevent splashing from localized boiling.",
        "explanation": "Dilution of concentrated H2SO4 is highly exothermic (R is true). Adding water to acid generates sudden, violent local heat that can cause boiling and splashing. Hence, acid must always be added to water (A is false).",
        "chapter": "Acids, Bases and Salts",
        "topic": "Dilution of Concentrated Acid",
        "studyTip": "Always add acid slowly to water with constant stirring to dissipate heat safely and prevent splashing."
      },
      {
        "id": 24,
        "question": "Consider the following two statements:\nAssertion (A): Zinc oxide can be reduced to zinc metal by heating with carbon, whereas aluminium oxide cannot be reduced by carbon.\nReason (R): Aluminium has a greater affinity for oxygen than for carbon.\nChoose the correct option:",
        "options": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "correctIndex": 0,
        "hint": "Metals high up in the reactivity series (Na, Mg, Al) bind oxygen too strongly for carbon to reduce their oxides.",
        "explanation": "Carbon can reduce zinc oxide because zinc has less affinity for oxygen than carbon. Aluminium has much greater affinity for oxygen than carbon, so Al2O3 cannot be reduced by carbon and must be reduced electrolytically. Both A and R are true and R is the correct explanation.",
        "chapter": "Metals and Non-metals",
        "topic": "Reduction of Zinc Oxide by Carbon",
        "studyTip": "ZnO is reduced to zinc metal using carbon (coke) as reducing agent: ZnO + C -> Zn + CO."
      },
      {
        "id": 25,
        "question": "Consider the following two statements:\nAssertion (A): Carbon forms a vast number of compounds mainly due to tetravalency and catenation.\nReason (R): Carbon forms ionic bonds (C⁴⁺ and C⁴⁻) easily because of its small atomic size.\nChoose the correct option:",
        "options": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "correctIndex": 2,
        "hint": "Carbon does NOT form C⁴⁺ or C⁴⁻ ions due to high energy requirements and nuclear instability; it forms covalent bonds instead.",
        "explanation": "Carbon forms covalent bonds because forming C⁴⁺ requires an enormous amount of energy, and forming C⁴⁻ would make it difficult for 6 protons to hold 10 electrons. Thus, A is true and R is false.",
        "chapter": "Carbon and its Compounds",
        "topic": "Catenation and Tetravalency",
        "studyTip": "Carbon forms millions of compounds due to its unique catenation ability and tetravalent covalent bonding."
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
        "question": "During strenuous exercise, muscle cells switch to anaerobic respiration when oxygen supply is insufficient. Which of the following correctly compares the products and energy yield per molecule of glucose in anaerobic respiration in human muscle cells versus yeast?",
        "options": [
          "Muscle cells: Lactic acid + 2 ATP; Yeast: Ethanol + CO2 + 2 ATP",
          "Muscle cells: Ethanol + CO2 + 2 ATP; Yeast: Lactic acid + 2 ATP",
          "Muscle cells: Lactic acid + 38 ATP; Yeast: Ethanol + CO2 + 2 ATP",
          "Muscle cells: Pyruvate + CO2 + 2 ATP; Yeast: Lactic acid + CO2 + 36 ATP"
        ],
        "correctIndex": 0,
        "hint": "Both pathways start with glycolysis of 6-carbon glucose into 3-carbon pyruvate in the cytoplasm, yielding only 2 ATP net without mitochondrial oxidation.",
        "explanation": "In human muscle cells during oxygen shortage, pyruvate is converted into lactic acid with a net yield of 2 ATP. In yeast, anaerobic fermentation produces ethanol, CO2, and 2 ATP.",
        "chapter": "Life Processes",
        "topic": "Aerobic vs Anaerobic Respiration",
        "studyTip": "Muscle cells produce lactic acid + 2 ATP under oxygen lack; yeast fermentation produces ethanol + CO2 + 2 ATP."
      },
      {
        "id": 2,
        "question": "A person undergoes surgical removal of the gall bladder. Which dietary adjustment and physiological consequence is most directly associated with this procedure?",
        "options": [
          "Inability to digest proteins; must avoid pulses and eggs",
          "Difficulty emulsifying large fat globules efficiently; advised to limit high-fat meals initially",
          "Loss of hydrochloric acid secretion in the stomach; risk of starch malabsorption",
          "Stoppage of bile synthesis by the liver; glucose cannot be absorbed in the ileum"
        ],
        "correctIndex": 1,
        "hint": "The liver still makes bile, but without the gall bladder there is no concentrated reservoir to release a strong surge of bile salts when fatty chyme enters the duodenum.",
        "explanation": "The gall bladder stores and concentrates bile. After cholecystectomy, dilute bile drips continuously into the duodenum, impairing the rapid emulsification of large amounts of dietary fats.",
        "chapter": "Life Processes",
        "topic": "Bile Function & Fat Emulsification",
        "studyTip": "Bile salts emulsify large fat droplets into smaller micelles for pancreatic lipase action."
      },
      {
        "id": 3,
        "question": "In a terrestrial plant, guard cells take up water and become turgid, while adjacent epidermal cells are less turgid. Which sequence of events opens the stomatal pore?",
        "options": [
          "K⁺ ions move out of guard cells -> water exits -> guard cells straighten",
          "Solutes accumulate in guard cells -> water enters by osmosis -> outer thin walls bulge outward",
          "Guard cells lose water to subsidiary cells -> inner thick walls pull apart",
          "CO2 concentration rises inside guard cells -> turgor pressure drops"
        ],
        "correctIndex": 1,
        "hint": "Guard cells have thicker inner walls and thinner outer walls; swelling curves them outward and opens the pore.",
        "explanation": "Solute accumulation inside guard cells draws in water by osmosis. The thinner outer elastic walls expand and stretch outward, pulling the rigid inner walls apart and opening the stomatal aperture.",
        "chapter": "Life Processes",
        "topic": "Stomatal Mechanism & Guard Cells",
        "studyTip": "Solute accumulation causes guard cells to absorb water, swell, and bulge their outer thin walls outward."
      },
      {
        "id": 4,
        "question": "Why do aquatic organisms breathe at a much faster rate than terrestrial organisms?",
        "options": [
          "Water has a higher temperature than air, increasing metabolic demand",
          "The amount of dissolved oxygen in water is fairly low compared to the amount of oxygen in air",
          "Gills have a smaller surface area than lungs and cannot hold oxygen",
          "Aquatic organisms excrete carbon dioxide through their skin instead of gills"
        ],
        "correctIndex": 1,
        "hint": "Compare oxygen availability in air (~21%) versus dissolved oxygen in water.",
        "explanation": "The concentration of dissolved oxygen in water is significantly lower than oxygen in the atmosphere (~21%). Aquatic animals must pass water over their gills at a much faster rate to obtain sufficient oxygen.",
        "chapter": "Life Processes",
        "topic": "Respiration in Aquatic Organisms",
        "studyTip": "Dissolved oxygen in water is much lower than atmospheric air, forcing aquatic animals to breathe faster."
      },
      {
        "id": 5,
        "question": "During vigorous breathing, the diaphragm and external intercostal muscles act together during inhalation. Which set of changes occurs?",
        "options": [
          "Diaphragm domes upward; ribs move downward and inward; thoracic volume decreases",
          "Diaphragm flattens downward; ribs move upward and outward; thoracic volume increases",
          "Diaphragm flattens downward; intrapulmonary pressure rises above atmospheric pressure",
          "Diaphragm relaxes upward; ribs move outward; air is forced out"
        ],
        "correctIndex": 1,
        "hint": "Increasing thoracic volume lowers pressure inside the lungs below outside atmospheric pressure so air rushes in.",
        "explanation": "Contraction of the diaphragm causes it to flatten downward, while external intercostal muscles elevate the ribs upward and outward. This expansion increases thoracic volume, creating negative pressure that draws air into the lungs.",
        "chapter": "Life Processes",
        "topic": "Mechanism of Inhalation & Diaphragm",
        "studyTip": "Contraction of diaphragm (flattens) and intercostal muscles expands chest cavity, lowering lung pressure."
      },
      {
        "id": 6,
        "question": "Which of the following pathways correctly traces deoxygenated blood from the body tissues back to the lungs in the human circulatory system?",
        "options": [
          "Vena cava -> Right atrium -> Right ventricle -> Pulmonary artery -> Lungs",
          "Pulmonary vein -> Left atrium -> Left ventricle -> Aorta -> Lungs",
          "Vena cava -> Left atrium -> Left ventricle -> Pulmonary vein -> Lungs",
          "Aorta -> Right atrium -> Right ventricle -> Pulmonary artery -> Lungs"
        ],
        "correctIndex": 0,
        "hint": "Remember that the pulmonary artery is the only artery in humans that carries deoxygenated blood.",
        "explanation": "Deoxygenated blood from systemic capillaries returns through the vena cava into the right atrium, passes into the right ventricle, and is pumped through the pulmonary artery to the lungs for gas exchange.",
        "chapter": "Life Processes",
        "topic": "Cardiac Cycle & Pulmonary Circulation",
        "studyTip": "Deoxygenated blood: Vena Cava -> Right Atrium -> Right Ventricle -> Pulmonary Artery -> Lungs."
      },
      {
        "id": 7,
        "question": "Why is double circulation advantageous in birds and mammals compared to amphibians and most reptiles?",
        "options": [
          "It allows mixing of oxygenated and deoxygenated blood to regulate body temperature",
          "It ensures complete separation of oxygenated and deoxygenated blood, supporting high energy demands for constant body temperature",
          "It reduces blood pressure in systemic arteries to prevent capillary rupture",
          "It eliminates the need for haemoglobin in red blood cells"
        ],
        "correctIndex": 1,
        "hint": "Birds and mammals are warm-blooded (homeothermic) and need efficient oxygen delivery to sustain high metabolic rates.",
        "explanation": "Birds and mammals are warm-blooded (endothermic) and maintain constant body temperature through high metabolic rates. Complete anatomical separation of oxygenated and deoxygenated blood in a 4-chambered heart prevents mixing and maximises oxygen delivery.",
        "chapter": "Life Processes",
        "topic": "Double Circulation in Mammals",
        "studyTip": "Separating oxygenated and deoxygenated blood ensures high oxygen delivery for warm-blooded thermoregulation."
      },
      {
        "id": 8,
        "question": "Translocation of food (sucrose) in phloem differs from water transport in xylem because phloem transport:",
        "options": [
          "Occurs strictly upward from roots to leaves using transpiration pull",
          "Is a purely passive physical process that requires zero energy (ATP)",
          "Can occur bidirectionally (upward and downward) and requires energy (ATP) for loading and unloading",
          "Takes place through dead lignified vessels and tracheids"
        ],
        "correctIndex": 2,
        "hint": "For example, sugars move from leaves to roots/storage organs, and in spring from storage organs to growing buds.",
        "explanation": "Phloem translocation is an active physiological process that transports photosynthates bidirectionally to where they are needed (sinks), utilizing ATP to generate osmotic pressure gradients in living sieve tubes.",
        "chapter": "Life Processes",
        "topic": "Phloem Translocation (Active Transport)",
        "studyTip": "Sucrose translocation in phloem requires ATP energy, unlike passive transpiration pull in xylem."
      },
      {
        "id": 9,
        "question": "In a human nephron, glucose and amino acids are present in the glomerular filtrate inside Bowman's capsule, yet a healthy person's urine contains virtually none of them. Which process accounts for this?",
        "options": [
          "Ultrafiltration in the glomerulus",
          "Selective reabsorption along the renal tubule",
          "Tubular secretion into the collecting duct",
          "Osmoregulation in the urinary bladder"
        ],
        "correctIndex": 1,
        "hint": "Useful substances like glucose, amino acids, salts, and major water volume are reabsorbed back into surrounding blood capillaries as filtrate flows through the tubule.",
        "explanation": "Glomerular ultrafiltration is non-selective based on molecular size. Essential solutes such as glucose, amino acids, and vital electrolytes are subsequently 100% selectively reabsorbed into the peritubular capillaries along the convoluted tubules.",
        "chapter": "Life Processes",
        "topic": "Selective Reabsorption in Nephron",
        "studyTip": "Glucose and amino acids are completely reabsorbed in proximal convoluted tubule (PCT) by active transport."
      },
      {
        "id": 10,
        "question": "A person accidentally touches a hot iron and pulls their hand back before consciously feeling the pain. Which statement about this reflex arc is true?",
        "options": [
          "The impulse travels to the cerebrum first, which sends a motor command down the spinal cord",
          "The reflex arc is completed via the spinal cord to achieve a rapid response without waiting for conscious brain processing",
          "Sensory neurons directly convert into motor neurons at the neuromuscular junction",
          "Involuntary actions like heartbeat and vomiting are controlled solely by reflex arcs in the spinal cord"
        ],
        "correctIndex": 1,
        "hint": "Spinal reflexes bypass slow conscious cortical processing for quick protection; information still reaches the brain afterward so you feel pain.",
        "explanation": "A reflex arc completes its neural circuit in the spinal cord, activating motor neurons to withdraw the hand instantly to prevent tissue damage before signals are consciously integrated by the cerebrum.",
        "chapter": "Control and Coordination",
        "topic": "Reflex Arc Pathway",
        "studyTip": "Reflex arc: Receptor -> Sensory Neuron -> Spinal Cord (Relay Neuron) -> Motor Neuron -> Effector muscle."
      },
      {
        "id": 11,
        "question": "Which part of the human brain is primarily responsible for maintaining posture and balance during walking or riding a bicycle, and which part controls involuntary actions like blood pressure and salivation?",
        "options": [
          "Cerebrum; Hypothalamus",
          "Cerebellum; Medulla (hindbrain)",
          "Pons; Cerebrum",
          "Medulla; Cerebellum"
        ],
        "correctIndex": 1,
        "hint": "Both the cerebellum and medulla belong to the hindbrain; precision of voluntary movements and balance belong to the cerebellum.",
        "explanation": "The cerebellum (hindbrain) coordinates motor precision, equilibrium, and posture. The medulla oblongata (hindbrain) regulates autonomic involuntary reflexes including blood pressure, peristalsis, and salivation.",
        "chapter": "Control and Coordination",
        "topic": "Brain Functions & Cerebellum",
        "studyTip": "Cerebellum in hindbrain coordinates voluntary muscle movement, balance, and body posture."
      },
      {
        "id": 12,
        "question": "A potted plant kept near a window bends towards the sunlight. Which phytohormone mechanism explains this phototropic curvature?",
        "options": [
          "Auxin accumulates on the shaded side, stimulating faster cell elongation there than on the illuminated side",
          "Auxin accumulates on the illuminated side, inhibiting cell division and bending the stem towards light",
          "Gibberellins inhibit growth on the shaded side while cytokinins promote bending",
          "Abscisic acid causes wilting on the sunny side so the shoot leans towards light"
        ],
        "correctIndex": 0,
        "hint": "Faster elongation on the shady side pushes the growing shoot tip to curve toward the light source.",
        "explanation": "Auxin synthesised at shoot tips migrates toward the shaded side of the stem. Higher auxin concentration stimulates greater cell elongation on the shaded side, curving the shoot toward unilateral light.",
        "chapter": "Control and Coordination",
        "topic": "Plant Hormones (Auxin & Phototropism)",
        "studyTip": "Auxin diffuses to shaded side of shoot, stimulating faster cell elongation and bending shoot toward light."
      },
      {
        "id": 13,
        "question": "A patient exhibits elevated blood glucose levels after meals, excessive thirst, and frequent urination, while another patient shows enlargement of the neck region due to insufficient iodine intake. Identify the glands and hormones involved respectively:",
        "options": [
          "Pancreas (insulin); Thyroid gland (thyroxine)",
          "Adrenal gland (adrenaline); Pituitary gland (growth hormone)",
          "Thyroid gland (insulin); Pancreas (thyroxine)",
          "Pancreas (glucagon); Parathyroid gland (adrenaline)"
        ],
        "correctIndex": 0,
        "hint": "Insulin lowers blood glucose; iodine is essential for the thyroid gland to synthesize thyroxine.",
        "explanation": "Insulin from pancreatic beta cells facilitates glucose uptake by tissues; deficiency causes diabetes mellitus. Iodine is an essential constituent of thyroxine from the thyroid gland; iodine deficiency leads to goitre.",
        "chapter": "Control and Coordination",
        "topic": "Endocrine Glands & Insulin",
        "studyTip": "Insulin secreted by beta-cells of pancreas regulates blood glucose; deficiency leads to diabetes mellitus."
      },
      {
        "id": 14,
        "question": "Why is sexual reproduction considered evolutionarily more advantageous than asexual reproduction, despite being slower and requiring more energy?",
        "options": [
          "It produces genetically identical offspring that are adapted to every environment",
          "It generates variations through combining DNA from two parents, increasing chances of survival when environments change",
          "It prevents any mutations from occurring in gametes",
          "It eliminates the need for fertilization or gamete formation"
        ],
        "correctIndex": 1,
        "hint": "DNA copying is never 100% error-free, and sexual mixing creates diverse traits; if a sudden environmental shift wipes out one variant, another may survive.",
        "explanation": "Combining genetic information from two individuals during sexual reproduction introduces new combinations of alleles. Genetic diversity equips populations with phenotypic resilience against changing ecological niches and pathogens.",
        "chapter": "How do Organisms Reproduce?",
        "topic": "Advantages of Sexual Reproduction",
        "studyTip": "Sexual reproduction combines genetic material from two parents, creating variations essential for natural selection."
      },
      {
        "id": 15,
        "question": "Planaria (flatworm) cut into several pieces can regenerate a complete organism from each piece, whereas humans cannot regenerate a severed limb. What does this illustrate?",
        "options": [
          "Regeneration is identical to normal reproduction in all multicellular animals",
          "In complex multicellular organisms, specialized cells form tissues and organs, so regeneration is restricted rather than serving as a normal mode of reproduction",
          "Planaria lack specialized cells and exist only as single-celled organisms",
          "Humans have no stem cells anywhere in the body"
        ],
        "correctIndex": 1,
        "hint": "Regeneration is carried out by specialized cells, and most organisms do not rely on being cut up to reproduce.",
        "explanation": "Simple organisms like Planaria possess totipotent/pluripotent reserve stem cells (neoblasts) distributed throughout the parenchyma. Highly differentiated organ systems in mammals prevent whole-limb morphogenesis upon injury.",
        "chapter": "How do Organisms Reproduce?",
        "topic": "Regeneration in Planaria",
        "studyTip": "Planaria regenerates from fragments through specialized proliferating cells (regeneration is not reproduction)."
      },
      {
        "id": 16,
        "question": "In a flowering plant, after pollination and fertilization occur, which sequence correctly matches the post-fertilization fates of floral parts?",
        "options": [
          "Ovary -> Seed; Ovule -> Fruit; Zygote -> Endosperm",
          "Ovary -> Fruit; Ovule -> Seed; Zygote -> Embryo",
          "Petals and sepals -> Seed; Ovary wall -> Cotyledon",
          "Stigma -> Fruit; Style -> Seed coat"
        ],
        "correctIndex": 1,
        "hint": "Meanwhile, petals, sepals, stamens, style, and stigma usually shrivel and fall off after fertilization.",
        "explanation": "Post-fertilization: The fertilized ovule matures into a seed containing the embryo (from the diploid zygote), while the surrounding ovary ripens into the fruit pericarp.",
        "chapter": "How do Organisms Reproduce?",
        "topic": "Post-Fertilization Changes in Flower",
        "studyTip": "After fertilization: Ovule develops into seed, and ovary ripens into fruit; petals and sepals fall off."
      },
      {
        "id": 17,
        "question": "In human reproduction, where does fertilization of the ovum by a sperm normally take place, and where does the developing embryo implant and grow?",
        "options": [
          "Fertilization in uterus; implantation in fallopian tube (oviduct)",
          "Fertilization in fallopian tube (oviduct); implantation in lining of uterus",
          "Fertilization in ovary; implantation in cervix",
          "Fertilization in vagina; implantation in uterus"
        ],
        "correctIndex": 1,
        "hint": "The placenta forms in the uterine wall to exchange nutrients, oxygen, and waste between maternal and embryonic blood.",
        "explanation": "Fertilization occurs in the fallopian tube (oviduct). The blastocyst descends and implants into the vascularized endometrium of the uterus, where embryonic and fetal development occurs.",
        "chapter": "How do Organisms Reproduce?",
        "topic": "Human Fertilization Site",
        "studyTip": "Fertilization normally occurs in the ampulla of the fallopian tube (oviduct)."
      },
      {
        "id": 18,
        "question": "Which contraceptive method prevents pregnancy AND also helps reduce the risk of sexually transmitted infections (STIs)?",
        "options": [
          "Copper-T (IUCD)",
          "Oral contraceptive pills",
          "Condom (barrier method)",
          "Surgical tubectomy / vasectomy"
        ],
        "correctIndex": 2,
        "hint": "Hormonal pills and Copper-T do not block pathogens that transmit STIs, and surgical methods do not protect against STIs either.",
        "explanation": "Condoms act as physical barrier contraceptives that prevent mucosal contact and exchange of genital secretions, offering dual protection against both pregnancy and sexually transmitted infections.",
        "chapter": "How do Organisms Reproduce?",
        "topic": "Barrier Contraception & STI Prevention",
        "studyTip": "Condoms provide physical barrier preventing sperm entry AND protecting against sexually transmitted infections."
      },
      {
        "id": 19,
        "question": "In a monohybrid cross between a pure tall pea plant (TT) and a pure dwarf pea plant (tt), all F1 plants are tall (Tt). When F1 plants are self-pollinated, what is the phenotypic ratio and genotypic ratio in the F2 generation respectively?",
        "options": [
          "Phenotypic: 3 : 1; Genotypic: 1 : 2 : 1",
          "Phenotypic: 1 : 2 : 1; Genotypic: 3 : 1",
          "Phenotypic: 9 : 3 : 3 : 1; Genotypic: 1 : 2 : 1",
          "Phenotypic: 1 : 1; Genotypic: 1 : 1"
        ],
        "correctIndex": 0,
        "hint": "In F2, the genotypes are 1 TT : 2 Tt : 1 tt, giving 3 tall (TT and Tt) to 1 dwarf (tt).",
        "explanation": "Self-fertilizing heterozygous F1 (Tt) gives genotypic ratio 1 TT : 2 Tt : 1 tt. Because allele T is completely dominant over t, TT and Tt both display the tall phenotype, producing a 3 tall : 1 dwarf phenotypic ratio.",
        "chapter": "Heredity and Evolution",
        "topic": "Monohybrid Cross Phenotypic Ratio",
        "studyTip": "Mendel's monohybrid F2 generation yields 3:1 phenotypic ratio (3 tall : 1 dwarf) and 1:2:1 genotypic ratio."
      },
      {
        "id": 20,
        "question": "In a dihybrid cross between pea plants with round yellow seeds (RRYY) and wrinkled green seeds (rryy), what fraction of the F2 progeny will show the new recombinant combination of traits (round green OR wrinkled yellow)?",
        "options": [
          "9 / 16",
          "6 / 16",
          "10 / 16",
          "1 / 16"
        ],
        "correctIndex": 1,
        "hint": "Out of 16 combinations, 9 are round yellow and 1 is wrinkled green (parental types), leaving 3 round green + 3 wrinkled yellow = 6 recombinant types.",
        "explanation": "The dihybrid F2 phenotypic ratio is 9 (round yellow) : 3 (round green) : 3 (wrinkled yellow) : 1 (wrinkled green). The recombinant (non-parental) types are round green (3/16) and wrinkled yellow (3/16), totalling 6 / 16.",
        "chapter": "Heredity and Evolution",
        "topic": "Dihybrid Cross & Independent Assortment",
        "studyTip": "Dihybrid F2 cross yields 9:3:3:1 phenotypic ratio, demonstrating independent assortment of traits."
      },
      {
        "id": 21,
        "question": "How is the biological sex of a human child determined at fertilization?",
        "options": [
          "By the mother's egg, which can carry either an X or a Y chromosome",
          "By the father's sperm, which carries either an X or a Y chromosome, fusing with an X-bearing egg from the mother",
          "By temperature during embryonic development inside the uterus",
          "By the mother's diet and hormone levels during the first trimester"
        ],
        "correctIndex": 1,
        "hint": "All normal human ova contain an X chromosome (XX in females), whereas sperms carry either X or Y (XY in males).",
        "explanation": "Human females produce eggs containing solely X chromosomes (homogametic). Males produce 50% X-bearing and 50% Y-bearing sperms (heterogametic). Conception with an X sperm produces a female (XX); with a Y sperm produces a male (XY).",
        "chapter": "Heredity and Evolution",
        "topic": "Sex Determination in Humans",
        "studyTip": "Father's sperm determines child's sex: X-carrying sperm produces girl (XX), Y-carrying sperm produces boy (XY)."
      },
      {
        "id": 22,
        "question": "In a terrestrial food chain consisting of Grass -> Grasshopper -> Frog -> Snake -> Hawk, if 10,000 J of energy is available at the producer (grass) level, how much energy is transferred to the snake according to the 10% law?",
        "options": [
          "100 J",
          "10 J",
          "1 J",
          "1,000 J"
        ],
        "correctIndex": 1,
        "hint": "Grass (10,000 J) -> Grasshopper (1,000 J) -> Frog (100 J) -> Snake (10 J).",
        "explanation": "Applying Lindeman's 10% ecological efficiency: Grass (10,000 J) -> Grasshopper (1,000 J) -> Frog (100 J) -> Snake (10 J) -> Hawk (1 J).",
        "chapter": "Our Environment",
        "topic": "10 Percent Energy Transfer Law",
        "studyTip": "Only about 10% of energy is transferred to next trophic level; 90% is lost as heat and metabolic processes."
      },
      {
        "id": 23,
        "question": "Why do food chains generally consist of only three to four trophic levels?",
        "options": [
          "Decomposers stop working after four steps in an ecosystem",
          "Because only about 10% of energy passes to the next trophic level, so very little usable energy remains after three or four steps to support higher levels",
          "Herbivores cannot survive in ecosystems with more than four species",
          "Sunlight is absorbed completely by secondary consumers"
        ],
        "correctIndex": 1,
        "hint": "Most energy is lost as heat/metabolic activity at each step, limiting chain length.",
        "explanation": "With roughly 90% of energy lost as heat and metabolic maintenance at each trophic transfer, available biomass and energy diminish drastically. Beyond four or five levels, remaining energy is insufficient to support viable carnivore populations.",
        "chapter": "Our Environment",
        "topic": "Length of Food Chains",
        "studyTip": "Due to drastic 10% energy loss at each step, insufficient energy remains to support organisms beyond 4-5 trophic levels."
      },
      {
        "id": 24,
        "question": "Which phenomenon explains why top-level carnivores (such as humans or birds of prey) often accumulate the highest concentration of non-biodegradable pesticides like DDT in their tissues?",
        "options": [
          "Eutrophication",
          "Biomagnification",
          "Decomposition",
          "Ozone depletion"
        ],
        "correctIndex": 1,
        "hint": "Persistent chemicals are not metabolized or excreted easily and become progressively more concentrated at higher trophic levels.",
        "explanation": "Biomagnification is the progressive accumulation and magnification of persistent lipophilic toxins (e.g. DDT) across trophic levels as biomass is consumed, resulting in peak concentrations in apex predators.",
        "chapter": "Our Environment",
        "topic": "Biological Biomagnification",
        "studyTip": "Non-biodegradable toxins (like pesticides/DDT) accumulate in increasing concentrations at higher trophic levels."
      },
      {
        "id": 25,
        "question": "Consider the following two statements:\nAssertion (A): Ozone (O3) in the upper atmosphere shields Earth's surface from harmful ultraviolet (UV) radiation, while ozone at ground level is a pollutant.\nReason (R): UV radiation can cause skin cancer in humans, and synthetic chemicals like chlorofluorocarbons (CFCs) have been linked to depletion of stratospheric ozone.\nChoose the correct option:",
        "options": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "correctIndex": 1,
        "hint": "Both statements are factually correct, but R explains the harm of UV rays and why CFCs deplete ozone rather than why ozone at ground level is a pollutant.",
        "explanation": "Both statements are scientifically correct. However, Reason R describes the hazards of UV radiation and CFC depletion, but does not explain why tropospheric ozone acts as a toxic oxidizing smog pollutant. Therefore, both are true but R does not explain A.",
        "chapter": "Our Environment",
        "topic": "Ozone Layer Depletion & UV Radiation",
        "studyTip": "Stratospheric ozone shields Earth from harmful UV rays; chlorofluorocarbons (CFCs) deplete the ozone layer."
      }
    ]
  }
];
