// Standard 4 Subject Question Bank - Day 1 & Day 2 (25 Questions each)
const DEFAULT_TESTS = [
  {
    "id": "math",
    "title": "Mathematics",
    "questionCount": 25,
    "questions": [
      {
        "id": 1,
        "question": "If α and β are the zeroes of the quadratic polynomial f(x) = x² - p(x + 1) - c, then what is the value of (α + 1)(β + 1)?",
        "options": [
          "c - 1",
          "1 - c",
          "c",
          "1 + c"
        ],
        "correctIndex": 1,
        "hint": "Expand the polynomial into standard form ax² + bx + k first, then find α + β and αβ using Vieta's formulas.",
        "explanation": "Expanding gives f(x) = x² - px - (p + c). Hence α + β = p and αβ = -(p + c). Therefore (α + 1)(β + 1) = αβ + (α + β) + 1 = -(p + c) + p + 1 = 1 - c.",
        "chapter": "Polynomials",
        "topic": "Zeroes and Coefficients Relations",
        "studyTip": "Always rewrite polynomials into standard ax² + bx + c form before extracting α + β and αβ."
      },
      {
        "id": 2,
        "question": "If the system of equations 2x + 3y = 7 and (a + b)x + (2a - b)y = 21 has infinitely many solutions, which relation holds true?",
        "options": [
          "a = 5b",
          "b = 5a",
          "a + 5b = 0",
          "5a + b = 0"
        ],
        "correctIndex": 0,
        "hint": "Apply the condition a₁ / a₂ = b₁ / b₂ = c₁ / c₂ and cross-multiply the ratios.",
        "explanation": "For infinitely many solutions: 2 / (a + b) = 3 / (2a - b) = 7 / 21 = 1 / 3. This gives a + b = 6 and 2a - b = 9. Adding both gives 3a = 15 => a = 5, so b = 1, meaning a = 5b.",
        "chapter": "Pair of Linear Equations",
        "topic": "Infinitely Many Solutions Condition",
        "studyTip": "Remember coincident lines require a₁/a₂ = b₁/b₂ = c₁/c₂."
      },
      {
        "id": 3,
        "question": "If the roots of the equation (b - c)x² + (c - a)x + (a - b) = 0 are equal, then which of the following is true?",
        "options": [
          "2a = b + c",
          "2c = a + b",
          "2b = a + c",
          "b² = ac"
        ],
        "correctIndex": 2,
        "hint": "Observe that x = 1 satisfies the equation; since roots are equal, both roots must be 1, so their product equals 1.",
        "explanation": "Sum of coefficients (b - c) + (c - a) + (a - b) = 0, so x = 1 is a root. Since roots are equal, both roots are 1. Product of roots = (a - b) / (b - c) = 1 => a - b = b - c => 2b = a + c.",
        "chapter": "Quadratic Equations",
        "topic": "Equal Roots & Coefficient Sum",
        "studyTip": "Check if coefficients sum to 0 (making x = 1 a root) before using the discriminant D = b² - 4ac."
      },
      {
        "id": 4,
        "question": "If the p-th term of an AP is 1 / q and the q-th term is 1 / p, what is the sum of its first pq terms?",
        "options": [
          "(1 / 2)(pq - 1)",
          "(1 / 2)(pq + 1)",
          "pq + 1",
          "(1 / 2)pq"
        ],
        "correctIndex": 1,
        "hint": "Solve the two linear equations for the first term a and common difference d; both evaluate to 1 / (pq).",
        "explanation": "a + (p - 1)d = 1/q and a + (q - 1)d = 1/p. Subtracting gives (p - q)d = (p - q)/(pq) => d = 1/(pq), and substituting back gives a = 1/(pq). Thus S_{pq} = (pq/2)[2/(pq) + (pq - 1)/(pq)] = (1/2)(pq + 1).",
        "chapter": "Arithmetic Progressions",
        "topic": "nth Term and Sum of pq Terms",
        "studyTip": "Subtract the p-th and q-th term equations to isolate common difference d quickly."
      },
      {
        "id": 5,
        "question": "In △ABC, DE || BC intersecting AB at D and AC at E. If AD = x, DB = x - 2, AE = x + 2, and EC = x - 1, find the value of x.",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "correctIndex": 1,
        "hint": "Apply the Basic Proportionality Theorem (Thales' Theorem): AD / DB = AE / EC.",
        "explanation": "By BPT, x / (x - 2) = (x + 2) / (x - 1). Cross-multiplying: x(x - 1) = (x - 2)(x + 2) => x² - x = x² - 4 => x = 4.",
        "chapter": "Triangles",
        "topic": "Basic Proportionality Theorem",
        "studyTip": "Set up AD/DB = AE/EC whenever a line is parallel to one side of a triangle."
      },
      {
        "id": 6,
        "question": "The vertices of a triangle are (a, b - c), (b, c - a), and (c, a - b). What are the coordinates of its centroid?",
        "options": [
          "(0, 0)",
          "((a + b + c) / 3, 0)",
          "(0, (a + b + c) / 3)",
          "(a + b + c, 0)"
        ],
        "correctIndex": 1,
        "hint": "Use the centroid formula ((x₁ + x₂ + x₃) / 3, (y₁ + y₂ + y₃) / 3) and simplify the y-coordinates.",
        "explanation": "Centroid G = ((a + b + c) / 3, ((b - c) + (c - a) + (a - b)) / 3) = ((a + b + c) / 3, 0).",
        "chapter": "Coordinate Geometry",
        "topic": "Centroid of a Triangle",
        "studyTip": "Centroid coordinates are the arithmetic means of the three x-coordinates and three y-coordinates."
      },
      {
        "id": 7,
        "question": "If sin θ + cos θ = √3, then what is the value of tan θ + cot θ?",
        "options": [
          "1",
          "2",
          "√3",
          "1 / √3"
        ],
        "correctIndex": 0,
        "hint": "Square both sides of sin θ + cos θ = √3 to find sin θ cos θ, then convert tan θ + cot θ into sine and cosine.",
        "explanation": "Squaring sin θ + cos θ = √3 gives sin²θ + cos²θ + 2 sin θ cos θ = 3 => 1 + 2 sin θ cos θ = 3 => sin θ cos θ = 1. Now tan θ + cot θ = (sin²θ + cos²θ) / (sin θ cos θ) = 1 / 1 = 1.",
        "chapter": "Introduction to Trigonometry",
        "topic": "Trigonometric Identities",
        "studyTip": "Convert tan θ + cot θ into 1 / (sin θ cos θ) and obtain sin θ cos θ by squaring sin θ + cos θ."
      },
      {
        "id": 8,
        "question": "If x = a sec θ + b tan θ and y = a tan θ + b sec θ, then x² - y² is equal to:",
        "options": [
          "a² + b²",
          "a² - b²",
          "b² - a²",
          "1"
        ],
        "correctIndex": 1,
        "hint": "Expand x² - y² and group terms with a² and b², applying the identity sec²θ - tan²θ = 1.",
        "explanation": "x² - y² = (a²sec²θ + b²tan²θ + 2ab sec θ tan θ) - (a²tan²θ + b²sec²θ + 2ab sec θ tan θ) = a²(sec²θ - tan²θ) - b²(sec²θ - tan²θ) = a² - b².",
        "chapter": "Introduction to Trigonometry",
        "topic": "Secant and Tangent Elimination",
        "studyTip": "Notice the 2ab sec θ tan θ cross-terms cancel cleanly when subtracting y² from x²."
      },
      {
        "id": 9,
        "question": "From the top of a tower h meters high, the angles of depression of two objects on the same side of the tower on the ground are α and β (α greater than β). The distance between the two objects is:",
        "options": [
          "h(tan α - tan β)",
          "h(cot β - cot α)",
          "h(cot α - cot β)",
          "h(tan β - tan α)"
        ],
        "correctIndex": 1,
        "hint": "Draw two right triangles sharing the vertical height h and express the horizontal distances from the base using cot θ.",
        "explanation": "Distance of nearer object from tower base = h cot α; distance of farther object = h cot β. Since α > β, cot β > cot α, so distance between objects = h(cot β - cot α).",
        "chapter": "Applications of Trigonometry",
        "topic": "Angles of Depression & Distance",
        "studyTip": "A smaller angle of depression corresponds to a farther object on the horizontal ground."
      },
      {
        "id": 10,
        "question": "Two tangents TP and TQ are drawn to a circle with center O from an external point T. If ∠PTQ = 2θ, what is ∠OPQ?",
        "options": [
          "θ",
          "2θ",
          "90° - θ",
          "90° - 2θ"
        ],
        "correctIndex": 0,
        "hint": "△TPQ is isosceles with TP = TQ, and the radius OP is perpendicular to tangent TP at the point of contact.",
        "explanation": "Since TP = TQ, ∠TPQ = ∠TQP = (180° - 2θ) / 2 = 90° - θ. Since radius OP ⊥ tangent TP, ∠OPT = 90°. Hence ∠OPQ = ∠OPT - ∠TPQ = 90° - (90° - θ) = θ.",
        "chapter": "Circles",
        "topic": "Tangents and Angle Properties",
        "studyTip": "Remember tangent-chord/chord-radius relation: ∠PTQ = 2 ∠OPQ."
      },
      {
        "id": 11,
        "question": "A chord of a circle of radius 10 cm subtends a right angle at the center. What is the area of the major segment? (Use π = 3.14)",
        "options": [
          "28.5 cm²",
          "235.5 cm²",
          "285.5 cm²",
          "314 cm²"
        ],
        "correctIndex": 2,
        "hint": "Calculate the area of the minor segment (area of quadrant minus area of right triangle) and subtract it from the total circle area.",
        "explanation": "Total circle area = πr² = 3.14 × 100 = 314 cm². Minor sector (90°) = 314 / 4 = 78.5 cm². Triangle area = (1/2) × 10 × 10 = 50 cm². Minor segment = 78.5 - 50 = 28.5 cm². Major segment = 314 - 28.5 = 285.5 cm².",
        "chapter": "Areas Related to Circles",
        "topic": "Area of Major and Minor Segments",
        "studyTip": "Major segment area = Total circle area - Minor segment area."
      },
      {
        "id": 12,
        "question": "A solid metallic sphere of radius 10.5 cm is melted and recast into a number of smaller cones, each of radius 3.5 cm and height 3 cm. How many cones are formed?",
        "options": [
          "105",
          "126",
          "144",
          "168"
        ],
        "correctIndex": 1,
        "hint": "Equate the volume of the sphere ((4 / 3)πR³) to n times the volume of one cone ((1 / 3)πr²h).",
        "explanation": "n = ((4/3)πR³) / ((1/3)πr²h) = (4 × 10.5 × 10.5 × 10.5) / (3.5 × 3.5 × 3) = 4 × 3 × 3 × 3.5 = 126 cones.",
        "chapter": "Surface Areas and Volumes",
        "topic": "Conservation of Volume in Recasting",
        "studyTip": "Cancel π and common factors like 10.5 / 3.5 = 3 before multiplying large decimals."
      },
      {
        "id": 13,
        "question": "If the difference between the mode and median of a data set is 24, what is the difference between the median and mean?",
        "options": [
          "8",
          "12",
          "24",
          "36"
        ],
        "correctIndex": 1,
        "hint": "Use the empirical relationship: Mode = 3 Median - 2 Mean.",
        "explanation": "From Mode = 3 Median - 2 Mean, subtracting Median from both sides gives Mode - Median = 2(Median - Mean). Given Mode - Median = 24, so Median - Mean = 24 / 2 = 12.",
        "chapter": "Statistics",
        "topic": "Empirical Mean-Median-Mode Relation",
        "studyTip": "Rewrite Mode = 3 Median - 2 Mean as (Mode - Median) = 2(Median - Mean) for fast calculation."
      },
      {
        "id": 14,
        "question": "Two dice are thrown simultaneously. What is the probability that the product of the numbers appearing on the top of the dice is a prime number?",
        "options": [
          "1 / 6",
          "1 / 9",
          "5 / 36",
          "7 / 36"
        ],
        "correctIndex": 0,
        "hint": "A product of two positive integers is prime only if one number is 1 and the other is a prime number (2, 3, or 5).",
        "explanation": "Favorable pairs with prime product: (1, 2), (1, 3), (1, 5), (2, 1), (3, 1), (5, 1) — that is 6 outcomes out of 36. Probability = 6 / 36 = 1 / 6.",
        "chapter": "Probability",
        "topic": "Two Dice Outcomes",
        "studyTip": "Note that 1 is neither prime nor composite, so 1 × 1 = 1 does not count as prime."
      },
      {
        "id": 15,
        "question": "The HCF and LCM of two numbers are 33 and 264 respectively. When the first number is completely divided by 2, the quotient is 33. What is the other number?",
        "options": [
          "66",
          "130",
          "132",
          "196"
        ],
        "correctIndex": 2,
        "hint": "Find the first number from the division statement, then apply HCF × LCM = Product of two numbers.",
        "explanation": "First number = 2 × 33 = 66. Using HCF × LCM = a × b => 33 × 264 = 66 × b => b = (33 × 264) / 66 = 132.",
        "chapter": "Real Numbers",
        "topic": "HCF and LCM Product Property",
        "studyTip": "Remember the identity HCF(a, b) × LCM(a, b) = a × b holds for any two positive integers."
      },
      {
        "id": 16,
        "question": "If α and β are zeroes of 2x² - 5x + 7, find a quadratic polynomial whose zeroes are 2α + 3β and 3α + 2β.",
        "options": [
          "x² - (25 / 2)x + 41",
          "2x² - 25x + 82",
          "2x² + 25x + 82",
          "x² - 25x + 41"
        ],
        "correctIndex": 1,
        "hint": "Find the sum of the new zeroes 5(α + β) and the product 6(α + β)² + αβ.",
        "explanation": "α + β = 5/2 and αβ = 7/2. Sum S = (2α + 3β) + (3α + 2β) = 5(α + β) = 25/2. Product P = (2α + 3β)(3α + 2β) = 6(α + β)² + αβ = 6(25/4) + 7/2 = 41. Choosing k = 2 to clear fractions gives 2(x² - (25/2)x + 41) = 2x² - 25x + 82.",
        "chapter": "Polynomials",
        "topic": "Forming Polynomial from Transformed Zeroes",
        "studyTip": "Write the polynomial as k[x² - Sx + P] and clear fractions with the denominator k."
      },
      {
        "id": 17,
        "question": "In a right-angled triangle ABC right-angled at B, D and E are points on AB and BC respectively. Which relation is always true?",
        "options": [
          "AE² + CD² = AC² + DE²",
          "AE² + CD² = 2(AC² + DE²)",
          "AE² - CD² = AC² - DE²",
          "AE² + DE² = AC² + CD²"
        ],
        "correctIndex": 0,
        "hint": "Apply the Pythagoras theorem to four right triangles: △ABE, △DBC, △ABC, and △DBE.",
        "explanation": "AE² = AB² + BE² and CD² = BD² + BC². Adding: AE² + CD² = (AB² + BC²) + (BD² + BE²) = AC² + DE².",
        "chapter": "Triangles",
        "topic": "Pythagoras Theorem Applications",
        "studyTip": "Regroup squares of perpendicular legs to match AC² = AB² + BC² and DE² = BD² + BE²."
      },
      {
        "id": 18,
        "question": "If the point P(k - 1, 2) is equidistant from the points A(3, k) and B(k, 5), find the values of k.",
        "options": [
          "1, 5",
          "-1, 5",
          "1, -5",
          "2, 3"
        ],
        "correctIndex": 0,
        "hint": "Set PA² = PB² using the distance formula and solve the resulting quadratic equation in k.",
        "explanation": "PA² = (k - 1 - 3)² + (2 - k)² = (k - 4)² + (2 - k)² = 2k² - 12k + 20. PB² = (k - 1 - k)² + (2 - 5)² = 1 + 9 = 10. Equating: 2k² - 12k + 20 = 10 => k² - 6k + 5 = 0 => k = 1, 5.",
        "chapter": "Coordinate Geometry",
        "topic": "Equidistant Point & Distance Formula",
        "studyTip": "Square both distances (PA² = PB²) immediately to avoid working with square roots."
      },
      {
        "id": 19,
        "question": "If sec θ + tan θ = p, then what is the value of sin θ in terms of p?",
        "options": [
          "(p² + 1) / (p² - 1)",
          "(p² - 1) / (p² + 1)",
          "2p / (p² + 1)",
          "(p² - 1) / (2p)"
        ],
        "correctIndex": 1,
        "hint": "Use sec²θ - tan²θ = 1 to find sec θ - tan θ = 1 / p, then solve for sec θ and tan θ.",
        "explanation": "sec θ + tan θ = p and sec θ - tan θ = 1/p. Adding gives 2 sec θ = (p² + 1)/p; subtracting gives 2 tan θ = (p² - 1)/p. Dividing: sin θ = tan θ / sec θ = (p² - 1) / (p² + 1).",
        "chapter": "Introduction to Trigonometry",
        "topic": "Secant and Tangent Reciprocal Pair",
        "studyTip": "Always pair sec θ + tan θ = p with sec θ - tan θ = 1/p."
      },
      {
        "id": 20,
        "question": "A circle touches all four sides of a quadrilateral ABCD. If AB = 6 cm, BC = 7 cm, and CD = 4 cm, find AD.",
        "options": [
          "3 cm",
          "4 cm",
          "5 cm",
          "7 cm"
        ],
        "correctIndex": 0,
        "hint": "For a tangential quadrilateral, the sums of opposite sides are equal: AB + CD = BC + AD.",
        "explanation": "Using opposite side sum property of a quadrilateral circumscribing a circle: AB + CD = BC + AD => 6 + 4 = 7 + AD => AD = 10 - 7 = 3 cm.",
        "chapter": "Circles",
        "topic": "Tangential Quadrilateral Property",
        "studyTip": "When a circle touches all four sides of ABCD, AB + CD always equals BC + AD."
      },
      {
        "id": 21,
        "question": "The ratio of the volumes of two spheres is 64 : 27. What is the ratio of their surface areas?",
        "options": [
          "4 : 3",
          "9 : 16",
          "16 : 9",
          "64 : 27"
        ],
        "correctIndex": 2,
        "hint": "Find the cube root of the volume ratio to get the ratio of radii, then square that ratio for the surface areas.",
        "explanation": "(r₁ / r₂)³ = 64 / 27 => r₁ / r₂ = 4 / 3. Ratio of surface areas = (r₁ / r₂)² = (4 / 3)² = 16 : 9.",
        "chapter": "Surface Areas and Volumes",
        "topic": "Ratio of Sphere Volumes & Surface Areas",
        "studyTip": "Volume scales as r³ while surface area scales as r²."
      },
      {
        "id": 22,
        "question": "If the sum of n terms of an AP is 3n² + 5n and its m-th term is 164, find the value of m.",
        "options": [
          "25",
          "26",
          "27",
          "28"
        ],
        "correctIndex": 2,
        "hint": "Use a_n = S_n - S_{n-1} to find the general term of the AP, then equate a_m = 164.",
        "explanation": "a_n = S_n - S_{n-1} = (3n² + 5n) - [3(n - 1)² + 5(n - 1)] = 6n + 2. Setting 6m + 2 = 164 => 6m = 162 => m = 27.",
        "chapter": "Arithmetic Progressions",
        "topic": "Deriving nth Term from S_n",
        "studyTip": "Use a_n = S_n - S_{n-1} when given a quadratic formula for S_n."
      },
      {
        "id": 23,
        "question": "A bag contains 15 white and some black balls. If the probability of drawing a black ball is thrice that of a white ball, find the number of black balls in the bag.",
        "options": [
          "30",
          "45",
          "60",
          "75"
        ],
        "correctIndex": 1,
        "hint": "Let the number of black balls be x; set x / (15 + x) = 3 × (15 / (15 + x)).",
        "explanation": "Since total balls = 15 + x is the same denominator on both sides, P(Black) = 3 P(White) => x = 3 × 15 = 45 black balls.",
        "chapter": "Probability",
        "topic": "Complementary & Proportional Probabilities",
        "studyTip": "When two events share the same sample space, the ratio of their probabilities equals the ratio of their counts."
      },
      {
        "id": 24,
        "question": "For what value of k does the quadratic equation 9x² + 3kx + 4 = 0 have real and equal roots?",
        "options": [
          "±3",
          "±4",
          "±5",
          "±6"
        ],
        "correctIndex": 1,
        "hint": "Set the discriminant D = b² - 4ac = 0.",
        "explanation": "For equal roots, D = (3k)² - 4(9)(4) = 0 => 9k² = 144 => k² = 16 => k = ±4.",
        "chapter": "Quadratic Equations",
        "topic": "Discriminant & Equal Roots",
        "studyTip": "Remember taking a square root gives both positive and negative solutions (±4)."
      },
      {
        "id": 25,
        "question": "If the mean of the distribution (xᵢ: 2, 4, 6, 10, p + 5 with frequencies fᵢ: 3, 2, 3, 1, 2) is 6, find the value of p.",
        "options": [
          "4",
          "6",
          "7",
          "8"
        ],
        "correctIndex": 2,
        "hint": "Use x̄ = Σ(fᵢ xᵢ) / Σfᵢ = 6 and solve the linear equation for p.",
        "explanation": "Σfᵢ = 3 + 2 + 3 + 1 + 2 = 11. Σ(fᵢ xᵢ) = 2(3) + 4(2) + 6(3) + 10(1) + 2(p + 5) = 6 + 8 + 18 + 10 + 2p + 10 = 52 + 2p. Equating (52 + 2p) / 11 = 6 => 52 + 2p = 66 => 2p = 14 => p = 7.",
        "chapter": "Statistics",
        "topic": "Mean of Ungrouped Frequency Table",
        "studyTip": "Include the unknown variable term carefully inside Σ(fᵢ xᵢ) before cross-multiplying by Σfᵢ."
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
        "question": "During a prolonged drought, a plant closes its stomata to prevent water loss. Which immediate metabolic consequence occurs inside the leaf mesophyll cells?",
        "options": [
          "Rapid increase in ATP synthesis via photophosphorylation",
          "Drop in internal CO₂ concentration halting the dark reaction",
          "Sudden spike in transpiration pull from the xylem vessels",
          "Acceleration of starch synthesis in the guard cells"
        ],
        "correctIndex": 1,
        "hint": "Stomatal closure blocks gas exchange, cutting off the raw material required for the light-independent phase of photosynthesis.",
        "explanation": "Closing stomata prevents CO₂ diffusion into the leaf. Without CO₂, the light-independent (dark) reaction cannot fix carbon into carbohydrates.",
        "chapter": "Life Processes",
        "topic": "Stomatal Closure & Photosynthesis",
        "studyTip": "Link stomatal gas exchange directly to CO₂ availability for the dark reaction of photosynthesis."
      },
      {
        "id": 2,
        "question": "If the pancreatic duct of a mammal is experimentally ligated (blocked), which of the following physiological effects will occur immediately?",
        "options": [
          "Insulin secretion into the blood stops, causing diabetes mellitus",
          "Digestion of carbohydrates, proteins, and fats in the small intestine is severely impaired",
          "Bile production in the liver ceases completely",
          "Pepsinogen fails to convert into active pepsin in the stomach"
        ],
        "correctIndex": 1,
        "hint": "Distinguish between the exocrine function (digestive enzymes via duct) and endocrine function (hormones directly into blood) of the pancreas.",
        "explanation": "Pancreatic juice (containing amylase, trypsin, and lipase) reaches the duodenum via the pancreatic duct, whereas insulin and glucagon are secreted directly into the bloodstream.",
        "chapter": "Life Processes",
        "topic": "Exocrine vs Endocrine Pancreas",
        "studyTip": "Remember ducts carry exocrine digestive enzymes, while endocrine hormones enter blood directly."
      },
      {
        "id": 3,
        "question": "In an experiment, a germinating seed respiring anaerobically is placed in a closed tube containing potassium hydroxide (KOH) pellets connected to a manometer. What happens to the water level in the manometer arm?",
        "options": [
          "It rises significantly toward the tube",
          "It falls away from the tube",
          "It remains completely unchanged",
          "It fluctuates rhythmically"
        ],
        "correctIndex": 2,
        "hint": "KOH absorbs CO₂; consider whether anaerobic respiration in seeds consumes any O₂ gas to create a vacuum.",
        "explanation": "Anaerobic respiration does not consume O₂, and any CO₂ evolved is completely absorbed by KOH pellets, resulting in zero net pressure or volume change.",
        "chapter": "Life Processes",
        "topic": "Respiration Gas Exchange Experiment",
        "studyTip": "KOH only creates a partial vacuum when O₂ is simultaneously consumed (aerobic respiration)."
      },
      {
        "id": 4,
        "question": "Which event during the cardiac cycle directly prevents the backflow of blood into the left atrium when the left ventricle contracts forcefully?",
        "options": [
          "Closure of the semilunar valves",
          "Closure of the bicuspid (mitral) valve",
          "Opening of the tricuspid valve",
          "Contraction of the sinoatrial node"
        ],
        "correctIndex": 1,
        "hint": "Identify the specific atrioventricular valve located on the oxygenated (left) side of the human heart.",
        "explanation": "The bicuspid (mitral) valve guards the opening between the left atrium and left ventricle, snapping shut during ventricular systole to prevent backflow.",
        "chapter": "Life Processes",
        "topic": "Human Heart Valves & Cardiac Cycle",
        "studyTip": "Left side = Bicuspid (mitral) valve; Right side = Tricuspid valve."
      },
      {
        "id": 5,
        "question": "In the human nephron, if the diameter of the efferent arteriole is artificially widened to become larger than the afferent arteriole, what happens to urine formation?",
        "options": [
          "Glomerular filtration rate increases drastically",
          "Ultrafiltration stops due to lack of hydrostatic pressure",
          "Tubular reabsorption of glucose in the PCT ceases",
          "Selective secretion of potassium ions doubles"
        ],
        "correctIndex": 1,
        "hint": "Ultrafiltration depends on high blood pressure built up inside the glomerulus because the exit vessel is narrower than the entry vessel.",
        "explanation": "Normally the efferent arteriole is narrower than the afferent arteriole to generate high hydrostatic pressure in the glomerulus. Widening it removes this pressure gradient, halting ultrafiltration.",
        "chapter": "Life Processes",
        "topic": "Ultrafiltration in Nephron",
        "studyTip": "Afferent (wider) -> Glomerulus -> Efferent (narrower) creates filtration pressure."
      },
      {
        "id": 6,
        "question": "A patient suffers a localized lesion in the cerebellum following a head injury. Which symptom will be most prominent?",
        "options": [
          "Loss of memory and logical reasoning",
          "Inability to regulate heart rate and breathing",
          "Loss of posture, balance, and precision in voluntary movements",
          "Loss of visual and auditory reflexes"
        ],
        "correctIndex": 2,
        "hint": "Separate the functions of the hindbrain components: medulla handles involuntary vitals, while the cerebellum coordinates motor control.",
        "explanation": "The cerebellum maintains body posture, equilibrium, and coordination of smooth voluntary actions (like walking in a straight line or picking up a pencil).",
        "chapter": "Control and Coordination",
        "topic": "Human Brain Regions & Cerebellum",
        "studyTip": "Cerebrum = thinking/memory; Cerebellum = balance/posture; Medulla = involuntary breathing/heart rate."
      },
      {
        "id": 7,
        "question": "When a growing plant tip is illuminated unilaterally from the right side, auxin accumulates on the shaded left side. How does this cause the shoot to bend toward the light?",
        "options": [
          "Auxin inhibits cell division on the left side",
          "Auxin stimulates faster cell elongation on the shaded left side",
          "Auxin destroys chlorophyll on the illuminated right side",
          "Auxin increases turgor pressure equally on both sides"
        ],
        "correctIndex": 1,
        "hint": "Differential growth in phototropism occurs because the shaded side grows longer than the lit side.",
        "explanation": "Auxin concentration rises on the shaded side, stimulating those cells to elongate faster than cells on the lit side, curving the shoot tip toward light.",
        "chapter": "Control and Coordination",
        "topic": "Auxin and Phototropism",
        "studyTip": "Auxin promotes cell elongation in shoots on the shaded side."
      },
      {
        "id": 8,
        "question": "Which endocrine gland pair works antagonistically to maintain blood calcium homeostasis, and which hormone lowers blood calcium levels?",
        "options": [
          "Thyroid and Parathyroid; Calcitonin",
          "Pancreas and Adrenal; Glucagon",
          "Pituitary and Thyroid; Thyroxine",
          "Parathyroid and Adrenal; Parathormone"
        ],
        "correctIndex": 0,
        "hint": "While parathormone increases blood calcium by bone resorption, a hormone secreted by the thyroid gland does the exact opposite.",
        "explanation": "Thyroid-secreted calcitonin lowers blood calcium by promoting calcium deposition in bones, opposing parathyroid hormone (parathormone).",
        "chapter": "Control and Coordination",
        "topic": "Endocrine Glands & Calcium Homeostasis",
        "studyTip": "Pair antagonistic hormones: Insulin/Glucagon (glucose) and Calcitonin/Parathormone (calcium)."
      },
      {
        "id": 9,
        "question": "A farmer treats a genetically dwarf pea plant (tt) with gibberellins, causing it to grow as tall as a purebred tall plant (TT). If this treated plant is self-pollinated, what will be the phenotype of the F1 progeny?",
        "options": [
          "100% tall plants",
          "75% tall and 25% dwarf plants",
          "100% dwarf plants",
          "50% tall and 50% dwarf plants"
        ],
        "correctIndex": 2,
        "hint": "Phytohormones alter the physical appearance (phenotype) of an organism, not its underlying DNA sequence (genotype).",
        "explanation": "Gibberellin only induces temporary stem elongation without changing the plant's tt genotype. Selfing tt × tt produces 100% tt (dwarf) offspring.",
        "chapter": "Heredity and Evolution",
        "topic": "Acquired Traits vs Inherited Genotype",
        "studyTip": "Hormonal or environmental modifications do not alter germ cell DNA and are not inherited."
      },
      {
        "id": 10,
        "question": "In a flowering plant, the chromosome number in a root tip cell is 24. What will be the chromosome numbers in the synergid cell, zygote, and primary endosperm nucleus (PEN) respectively?",
        "options": [
          "12, 24, 36",
          "24, 24, 36",
          "12, 12, 24",
          "12, 24, 24"
        ],
        "correctIndex": 0,
        "hint": "Root cells are diploid (2n); synergids are haploid (n), zygotes are diploid (2n), and angiosperm endosperm is triploid (3n) due to triple fusion.",
        "explanation": "With 2n = 24, n = 12. Synergid is haploid (n = 12), zygote is diploid (2n = 24), and primary endosperm nucleus (formed by triple fusion) is triploid (3n = 36).",
        "chapter": "How do Organisms Reproduce?",
        "topic": "Ploidy in Double Fertilization",
        "studyTip": "Remember ploidy levels in angiosperms: gamete/synergid = n, zygote/root = 2n, PEN = 3n."
      },
      {
        "id": 11,
        "question": "Which contraceptive method prevents pregnancy by altering the hormonal balance to inhibit ovulation, rather than creating a physical barrier or inducing local inflammation?",
        "options": [
          "Copper-T (IUCD)",
          "Diaphragm",
          "Combined oral contraceptive pills",
          "Tubectomy"
        ],
        "correctIndex": 2,
        "hint": "Copper-T releases copper ions that suppress sperm motility; look for the synthetic estrogen-progesterone preparation.",
        "explanation": "Oral contraceptive pills change the body's hormonal balance so eggs are not released from the ovary (preventing ovulation).",
        "chapter": "How do Organisms Reproduce?",
        "topic": "Methods of Contraception",
        "studyTip": "Differentiate barrier (condom/diaphragm), chemical/hormonal (pills), IUCD (Copper-T), and surgical (vasectomy/tubectomy)."
      },
      {
        "id": 12,
        "question": "A man with blood group A (whose father had blood group O) marries a woman with blood group B (whose mother had blood group O). What is the probability that their first child will have blood group O?",
        "options": [
          "0%",
          "25%",
          "50%",
          "75%"
        ],
        "correctIndex": 1,
        "hint": "Both parents must be heterozygous (I^A i and I^B i) because each inherited a recessive i allele from a type O parent.",
        "explanation": "Crossing I^A i × I^B i yields four equally likely genotypes: I^A I^B (AB), I^A i (A), I^B i (B), and ii (O). Thus probability of blood group O is 1/4 = 25%.",
        "chapter": "Heredity and Evolution",
        "topic": "ABO Blood Group Inheritance",
        "studyTip": "When a blood group A or B parent has a group O parent, their genotype is guaranteed to be heterozygous (I^A i or I^B i)."
      },
      {
        "id": 13,
        "question": "In Mendel's dihybrid cross between round yellow (RRYY) and wrinkled green (rryy) pea plants, how many plants out of 320 F2 progeny are expected to show recombinant phenotypes (round green or wrinkled yellow)?",
        "options": [
          "60",
          "120",
          "180",
          "200"
        ],
        "correctIndex": 1,
        "hint": "In a 9 : 3 : 3 : 1 phenotypic ratio, the two middle groups (3 + 3 = 6 out of 16) represent the non-parental recombinant combinations.",
        "explanation": "Recombinants account for (3 + 3) / 16 = 6 / 16 of the F2 progeny. Out of 320 plants: (6 / 16) × 320 = 120 plants.",
        "chapter": "Heredity and Evolution",
        "topic": "Dihybrid Cross Ratios",
        "studyTip": "In a 9:3:3:1 F2 cross, 9/16 and 1/16 are parental phenotypes while 6/16 are recombinants."
      },
      {
        "id": 14,
        "question": "Which biological phenomenon best explains why the human appendix and the wings of an ostrich are classified together in evolutionary biology?",
        "options": [
          "Both are analogous organs showing convergent evolution",
          "Both are vestigial organs indicating descent from ancestors where they were functional",
          "Both are homologous organs adapted for identical functions",
          "Both arose due to sudden somatic mutations"
        ],
        "correctIndex": 1,
        "hint": "These structures are reduced, non-functional remnants of organs that performed vital roles in ancestral species.",
        "explanation": "Vestigial organs are degenerated remnants of structures that were functional in ancestral organisms, providing evidence of common evolutionary descent.",
        "chapter": "Heredity and Evolution",
        "topic": "Evidences of Evolution (Vestigial Organs)",
        "studyTip": "Homologous = same origin/different function; Analogous = different origin/same function; Vestigial = reduced ancestral remnants."
      },
      {
        "id": 15,
        "question": "In a terrestrial food chain consisting of Grass → Grasshopper → Frog → Snake → Hawk, if 20,000 J of solar energy falls on the grass, approximately how much energy will be available to the snake?",
        "options": [
          "200 J",
          "20 J",
          "0.2 J",
          "0.02 J"
        ],
        "correctIndex": 2,
        "hint": "Plants capture only 1% of incident solar energy as chemical energy, and each subsequent trophic level transfers only 10% of that energy.",
        "explanation": "Grass captures 1% of 20,000 J = 200 J. Grasshopper gets 10% = 20 J. Frog gets 10% = 2 J. Snake gets 10% = 0.2 J.",
        "chapter": "Our Environment",
        "topic": "1% Solar Capture & 10% Energy Law",
        "studyTip": "Always apply 1% for sunlight-to-plant capture first, then apply the 10% rule between consumer trophic levels."
      },
      {
        "id": 16,
        "question": "Why does biological magnification of non-biodegradable pesticides like DDT reach maximum toxicity in tertiary consumers rather than primary producers?",
        "options": [
          "Tertiary consumers have faster metabolic rates that synthesize DDT",
          "DDT is fat-soluble, cannot be excreted, and accumulates across successive trophic levels",
          "Producers actively pump DDT out of their roots into herbivores",
          "Decomposers convert DDT into more toxic forms only at the top of the food chain"
        ],
        "correctIndex": 1,
        "hint": "Persistent organic pollutants are neither metabolized nor excreted, so the total burden from many prey organisms concentrates in a single predator.",
        "explanation": "Non-biodegradable chemicals enter the food chain through soil/water, resist breakdown or excretion, and build up in progressively higher concentrations at each higher trophic level.",
        "chapter": "Our Environment",
        "topic": "Biological Magnification",
        "studyTip": "Non-biodegradable substances persist and concentrate upward along the food chain."
      },
      {
        "id": 17,
        "question": "Stratospheric ozone depletion is primarily driven by chlorofluorocarbons (CFCs). Which specific atom released from CFCs by UV radiation catalyzes the breakdown of ozone (O₃) into molecular oxygen (O₂)?",
        "options": [
          "Fluorine atom",
          "Carbon atom",
          "Chlorine free radical",
          "Hydrogen ion"
        ],
        "correctIndex": 2,
        "hint": "UV rays break the weaker carbon-chlorine bond in CFCs, releasing a reactive radical that destroys thousands of O₃ molecules.",
        "explanation": "High-energy UV radiation splits CFCs to release active chlorine free radicals (Cl•), which catalytically convert ozone (O₃) into O₂.",
        "chapter": "Our Environment",
        "topic": "Ozone Layer Depletion Mechanism",
        "studyTip": "Chlorine radicals released by UV from CFCs act as catalysts destroying ozone."
      },
      {
        "id": 18,
        "question": "During vigorous sprinting, muscle cells switch partially to anaerobic respiration. What is the exact biochemical pathway and end-product formed in human skeletal muscles?",
        "options": [
          "Pyruvate → Ethanol + CO₂ + Energy (in mitochondria)",
          "Pyruvate → Lactic acid + Energy (in cytoplasm)",
          "Glucose → Lactic acid + CO₂ + Energy (in cytoplasm)",
          "Pyruvate → Acetic acid + Energy (in mitochondria)"
        ],
        "correctIndex": 1,
        "hint": "Unlike yeast fermentation, muscle fatigue involves a 3-carbon organic acid produced without releasing carbon dioxide.",
        "explanation": "In lack of oxygen in human muscle cells, 3-carbon pyruvate is converted into 3-carbon lactic acid and energy in the cytoplasm (no CO₂ is produced).",
        "chapter": "Life Processes",
        "topic": "Breakdown of Glucose Pathways",
        "studyTip": "Distinguish yeast anaerobic respiration (ethanol + CO₂) from muscle anaerobic respiration (lactic acid only)."
      },
      {
        "id": 19,
        "question": "Which feature of the human small intestine maximizes the surface area for nutrient absorption while simultaneously ensuring rapid transport into the bloodstream?",
        "options": [
          "Thick muscular walls lined with keratinized epithelium",
          "Villi supplied with a rich network of blood capillaries and a central lacteal",
          "Presence of goblet cells secreting hydrochloric acid",
          "Ciliated columnar epithelium beating toward the colon"
        ],
        "correctIndex": 1,
        "hint": "Finger-like projections house both blood vessels (for sugars/amino acids) and lymph vessels (for fatty acids/glycerol).",
        "explanation": "Millions of finger-like villi greatly expand surface area and contain dense blood capillaries plus lacteals to transport absorbed nutrients rapidly.",
        "chapter": "Life Processes",
        "topic": "Absorption in Small Intestine",
        "studyTip": "Villi = surface area + blood capillaries (sugars/amino acids) + lacteals (fats)."
      },
      {
        "id": 20,
        "question": "In plants, translocation of sucrose through the phloem requires energy in the form of ATP. How does loading sucrose into sieve tubes drive mass flow?",
        "options": [
          "It decreases osmotic pressure, forcing water out of the phloem",
          "It increases osmotic pressure, causing water from adjacent xylem to enter by osmosis",
          "It creates negative tension that pulls sucrose upward by adhesion",
          "It stimulates root pressure exclusively during nighttime"
        ],
        "correctIndex": 1,
        "hint": "High solute concentration in the sieve tube draws water in from the xylem, creating a high turgor pressure gradient toward sink tissues.",
        "explanation": "Active loading of sucrose using ATP increases osmotic pressure in phloem sieve tubes, drawing water from nearby xylem vessels by osmosis and pushing sap toward lower-pressure sink organs.",
        "chapter": "Life Processes",
        "topic": "Phloem Translocation Mechanism",
        "studyTip": "Sucrose loading raises osmotic pressure -> water enters from xylem -> turgor pressure drives flow."
      },
      {
        "id": 21,
        "question": "Which sequence accurately traces the pathway of a reflex arc when a person accidentally touches a hot iron?",
        "options": [
          "Receptor → Motor neuron → Brain → Sensory neuron → Effector",
          "Receptor → Sensory neuron → Relay neuron (Spinal cord) → Motor neuron → Effector",
          "Effector → Sensory neuron → Spinal cord → Motor neuron → Receptor",
          "Receptor → Relay neuron → Sensory neuron → Motor neuron → Effector"
        ],
        "correctIndex": 1,
        "hint": "Afferent neurons carry impulses from skin receptors to the central nervous system, while efferent neurons carry commands to muscles.",
        "explanation": "Pain/heat receptors detect the stimulus -> sensory neuron relays impulse to spinal cord relay neuron -> motor neuron signals effector muscle to pull back.",
        "chapter": "Control and Coordination",
        "topic": "Reflex Arc Pathway",
        "studyTip": "Trace the order: Receptor -> Sensory -> Spinal Cord (Relay) -> Motor -> Effector."
      },
      {
        "id": 22,
        "question": "A seed is planted upside down in the soil. After germination, the radicle bends downward while the plumule curves upward. Which two tropic responses are simultaneously demonstrated here?",
        "options": [
          "Positive phototropism of root and negative phototropism of shoot",
          "Positive geotropism of root and negative geotropism of shoot",
          "Positive hydrotropism of shoot and negative geotropism of root",
          "Positive chemotropism of root and thigmotropism of shoot"
        ],
        "correctIndex": 1,
        "hint": "In complete darkness underground, gravity is the primary directional stimulus governing root and shoot orientation.",
        "explanation": "The radicle (root) grows toward gravity (positive geotropism), while the plumule (shoot) grows away from gravity (negative geotropism).",
        "chapter": "Control and Coordination",
        "topic": "Geotropism in Plant Growth",
        "studyTip": "Roots are positively geotropic; shoots are negatively geotropic."
      },
      {
        "id": 23,
        "question": "Which statement correctly distinguishes binary fission in Leishmania from binary fission in Amoeba?",
        "options": [
          "Leishmania divides along any plane, whereas Amoeba divides only longitudinally",
          "Leishmania undergoes longitudinal binary fission due to its whip-like flagellum, whereas Amoeba divides in any plane",
          "Leishmania forms a cyst during division, whereas Amoeba undergoes multiple fission exclusively",
          "Leishmania divides by budding, whereas Amoeba divides by fragmentation"
        ],
        "correctIndex": 1,
        "hint": "Leishmania (the causative agent of kala-azar) has a specific body organization with a flagellum at one end, restricting its plane of division.",
        "explanation": "Because Leishmania has a whip-like structure at one end, binary fission occurs in a definite longitudinal plane, unlike irregular Amoeba which splits in any plane.",
        "chapter": "How do Organisms Reproduce?",
        "topic": "Modes of Binary Fission",
        "studyTip": "Amoeba = any plane; Leishmania = definite longitudinal orientation."
      },
      {
        "id": 24,
        "question": "In human females, if the ovum is not fertilized by a sperm within 24 hours of ovulation, what happens to the thick, spongy lining of the uterus?",
        "options": [
          "It persists permanently to nourish the next ovum",
          "It is reabsorbed completely into the ovarian wall",
          "It breaks down and is expelled through the vagina as blood and mucus",
          "It transforms into the placenta"
        ],
        "correctIndex": 2,
        "hint": "Falling progesterone levels cause the endometrium to shed during menstruation.",
        "explanation": "Without fertilization, the thick uterine lining prepared to nourish an embryo is no longer needed, so it slowly breaks down and exits through the vagina as blood and mucus.",
        "chapter": "How do Organisms Reproduce?",
        "topic": "Menstruation & Unfertilized Ovum",
        "studyTip": "Understand the two fates of the uterine lining: implantation if fertilized vs shedding (menstruation) if unfertilized."
      },
      {
        "id": 25,
        "question": "In humans, why is the statistical probability of a child being male or female always 50% regardless of how many previous children a couple has had?",
        "options": [
          "The mother produces 50% X-bearing ova and 50% Y-bearing ova",
          "The father produces equal numbers of X-bearing and Y-bearing sperms, and fertilization is random",
          "Environmental temperature in the uterus determines sex at the time of implantation",
          "Female embryos have a higher survival rate than male embryos"
        ],
        "correctIndex": 1,
        "hint": "Human females are homogametic (XX), while males are heterogametic (XY), making paternal gamete fusion an independent random event each time.",
        "explanation": "All ova carry an X chromosome, while 50% of sperms carry X and 50% carry Y. Each fertilization is an independent 50/50 random event.",
        "chapter": "Heredity and Evolution",
        "topic": "Sex Determination in Humans",
        "studyTip": "Father's sperm (X or Y) determines child sex with an independent 50% probability every pregnancy."
      }
    ]
  }
];

const TESTS_BY_DAY = {
  "1": [
    {
      "id": "math",
      "title": "Mathematics",
      "questionCount": 25,
      "questions": [
        {
          "id": 1,
          "question": "If α and β are the zeroes of the quadratic polynomial f(x) = x² - p(x + 1) - c, then what is the value of (α + 1)(β + 1)?",
          "options": [
            "c - 1",
            "1 - c",
            "c",
            "1 + c"
          ],
          "correctIndex": 1,
          "hint": "Expand the polynomial into standard form ax² + bx + k first, then find α + β and αβ using Vieta's formulas.",
          "explanation": "Expanding gives f(x) = x² - px - (p + c). Hence α + β = p and αβ = -(p + c). Therefore (α + 1)(β + 1) = αβ + (α + β) + 1 = -(p + c) + p + 1 = 1 - c.",
          "chapter": "Polynomials",
          "topic": "Zeroes and Coefficients Relations",
          "studyTip": "Always rewrite polynomials into standard ax² + bx + c form before extracting α + β and αβ."
        },
        {
          "id": 2,
          "question": "If the system of equations 2x + 3y = 7 and (a + b)x + (2a - b)y = 21 has infinitely many solutions, which relation holds true?",
          "options": [
            "a = 5b",
            "b = 5a",
            "a + 5b = 0",
            "5a + b = 0"
          ],
          "correctIndex": 0,
          "hint": "Apply the condition a₁ / a₂ = b₁ / b₂ = c₁ / c₂ and cross-multiply the ratios.",
          "explanation": "For infinitely many solutions: 2 / (a + b) = 3 / (2a - b) = 7 / 21 = 1 / 3. This gives a + b = 6 and 2a - b = 9. Adding both gives 3a = 15 => a = 5, so b = 1, meaning a = 5b.",
          "chapter": "Pair of Linear Equations",
          "topic": "Infinitely Many Solutions Condition",
          "studyTip": "Remember coincident lines require a₁/a₂ = b₁/b₂ = c₁/c₂."
        },
        {
          "id": 3,
          "question": "If the roots of the equation (b - c)x² + (c - a)x + (a - b) = 0 are equal, then which of the following is true?",
          "options": [
            "2a = b + c",
            "2c = a + b",
            "2b = a + c",
            "b² = ac"
          ],
          "correctIndex": 2,
          "hint": "Observe that x = 1 satisfies the equation; since roots are equal, both roots must be 1, so their product equals 1.",
          "explanation": "Sum of coefficients (b - c) + (c - a) + (a - b) = 0, so x = 1 is a root. Since roots are equal, both roots are 1. Product of roots = (a - b) / (b - c) = 1 => a - b = b - c => 2b = a + c.",
          "chapter": "Quadratic Equations",
          "topic": "Equal Roots & Coefficient Sum",
          "studyTip": "Check if coefficients sum to 0 (making x = 1 a root) before using the discriminant D = b² - 4ac."
        },
        {
          "id": 4,
          "question": "If the p-th term of an AP is 1 / q and the q-th term is 1 / p, what is the sum of its first pq terms?",
          "options": [
            "(1 / 2)(pq - 1)",
            "(1 / 2)(pq + 1)",
            "pq + 1",
            "(1 / 2)pq"
          ],
          "correctIndex": 1,
          "hint": "Solve the two linear equations for the first term a and common difference d; both evaluate to 1 / (pq).",
          "explanation": "a + (p - 1)d = 1/q and a + (q - 1)d = 1/p. Subtracting gives (p - q)d = (p - q)/(pq) => d = 1/(pq), and substituting back gives a = 1/(pq). Thus S_{pq} = (pq/2)[2/(pq) + (pq - 1)/(pq)] = (1/2)(pq + 1).",
          "chapter": "Arithmetic Progressions",
          "topic": "nth Term and Sum of pq Terms",
          "studyTip": "Subtract the p-th and q-th term equations to isolate common difference d quickly."
        },
        {
          "id": 5,
          "question": "In △ABC, DE || BC intersecting AB at D and AC at E. If AD = x, DB = x - 2, AE = x + 2, and EC = x - 1, find the value of x.",
          "options": [
            "3",
            "4",
            "5",
            "6"
          ],
          "correctIndex": 1,
          "hint": "Apply the Basic Proportionality Theorem (Thales' Theorem): AD / DB = AE / EC.",
          "explanation": "By BPT, x / (x - 2) = (x + 2) / (x - 1). Cross-multiplying: x(x - 1) = (x - 2)(x + 2) => x² - x = x² - 4 => x = 4.",
          "chapter": "Triangles",
          "topic": "Basic Proportionality Theorem",
          "studyTip": "Set up AD/DB = AE/EC whenever a line is parallel to one side of a triangle."
        },
        {
          "id": 6,
          "question": "The vertices of a triangle are (a, b - c), (b, c - a), and (c, a - b). What are the coordinates of its centroid?",
          "options": [
            "(0, 0)",
            "((a + b + c) / 3, 0)",
            "(0, (a + b + c) / 3)",
            "(a + b + c, 0)"
          ],
          "correctIndex": 1,
          "hint": "Use the centroid formula ((x₁ + x₂ + x₃) / 3, (y₁ + y₂ + y₃) / 3) and simplify the y-coordinates.",
          "explanation": "Centroid G = ((a + b + c) / 3, ((b - c) + (c - a) + (a - b)) / 3) = ((a + b + c) / 3, 0).",
          "chapter": "Coordinate Geometry",
          "topic": "Centroid of a Triangle",
          "studyTip": "Centroid coordinates are the arithmetic means of the three x-coordinates and three y-coordinates."
        },
        {
          "id": 7,
          "question": "If sin θ + cos θ = √3, then what is the value of tan θ + cot θ?",
          "options": [
            "1",
            "2",
            "√3",
            "1 / √3"
          ],
          "correctIndex": 0,
          "hint": "Square both sides of sin θ + cos θ = √3 to find sin θ cos θ, then convert tan θ + cot θ into sine and cosine.",
          "explanation": "Squaring sin θ + cos θ = √3 gives sin²θ + cos²θ + 2 sin θ cos θ = 3 => 1 + 2 sin θ cos θ = 3 => sin θ cos θ = 1. Now tan θ + cot θ = (sin²θ + cos²θ) / (sin θ cos θ) = 1 / 1 = 1.",
          "chapter": "Introduction to Trigonometry",
          "topic": "Trigonometric Identities",
          "studyTip": "Convert tan θ + cot θ into 1 / (sin θ cos θ) and obtain sin θ cos θ by squaring sin θ + cos θ."
        },
        {
          "id": 8,
          "question": "If x = a sec θ + b tan θ and y = a tan θ + b sec θ, then x² - y² is equal to:",
          "options": [
            "a² + b²",
            "a² - b²",
            "b² - a²",
            "1"
          ],
          "correctIndex": 1,
          "hint": "Expand x² - y² and group terms with a² and b², applying the identity sec²θ - tan²θ = 1.",
          "explanation": "x² - y² = (a²sec²θ + b²tan²θ + 2ab sec θ tan θ) - (a²tan²θ + b²sec²θ + 2ab sec θ tan θ) = a²(sec²θ - tan²θ) - b²(sec²θ - tan²θ) = a² - b².",
          "chapter": "Introduction to Trigonometry",
          "topic": "Secant and Tangent Elimination",
          "studyTip": "Notice the 2ab sec θ tan θ cross-terms cancel cleanly when subtracting y² from x²."
        },
        {
          "id": 9,
          "question": "From the top of a tower h meters high, the angles of depression of two objects on the same side of the tower on the ground are α and β (α greater than β). The distance between the two objects is:",
          "options": [
            "h(tan α - tan β)",
            "h(cot β - cot α)",
            "h(cot α - cot β)",
            "h(tan β - tan α)"
          ],
          "correctIndex": 1,
          "hint": "Draw two right triangles sharing the vertical height h and express the horizontal distances from the base using cot θ.",
          "explanation": "Distance of nearer object from tower base = h cot α; distance of farther object = h cot β. Since α > β, cot β > cot α, so distance between objects = h(cot β - cot α).",
          "chapter": "Applications of Trigonometry",
          "topic": "Angles of Depression & Distance",
          "studyTip": "A smaller angle of depression corresponds to a farther object on the horizontal ground."
        },
        {
          "id": 10,
          "question": "Two tangents TP and TQ are drawn to a circle with center O from an external point T. If ∠PTQ = 2θ, what is ∠OPQ?",
          "options": [
            "θ",
            "2θ",
            "90° - θ",
            "90° - 2θ"
          ],
          "correctIndex": 0,
          "hint": "△TPQ is isosceles with TP = TQ, and the radius OP is perpendicular to tangent TP at the point of contact.",
          "explanation": "Since TP = TQ, ∠TPQ = ∠TQP = (180° - 2θ) / 2 = 90° - θ. Since radius OP ⊥ tangent TP, ∠OPT = 90°. Hence ∠OPQ = ∠OPT - ∠TPQ = 90° - (90° - θ) = θ.",
          "chapter": "Circles",
          "topic": "Tangents and Angle Properties",
          "studyTip": "Remember tangent-chord/chord-radius relation: ∠PTQ = 2 ∠OPQ."
        },
        {
          "id": 11,
          "question": "A chord of a circle of radius 10 cm subtends a right angle at the center. What is the area of the major segment? (Use π = 3.14)",
          "options": [
            "28.5 cm²",
            "235.5 cm²",
            "285.5 cm²",
            "314 cm²"
          ],
          "correctIndex": 2,
          "hint": "Calculate the area of the minor segment (area of quadrant minus area of right triangle) and subtract it from the total circle area.",
          "explanation": "Total circle area = πr² = 3.14 × 100 = 314 cm². Minor sector (90°) = 314 / 4 = 78.5 cm². Triangle area = (1/2) × 10 × 10 = 50 cm². Minor segment = 78.5 - 50 = 28.5 cm². Major segment = 314 - 28.5 = 285.5 cm².",
          "chapter": "Areas Related to Circles",
          "topic": "Area of Major and Minor Segments",
          "studyTip": "Major segment area = Total circle area - Minor segment area."
        },
        {
          "id": 12,
          "question": "A solid metallic sphere of radius 10.5 cm is melted and recast into a number of smaller cones, each of radius 3.5 cm and height 3 cm. How many cones are formed?",
          "options": [
            "105",
            "126",
            "144",
            "168"
          ],
          "correctIndex": 1,
          "hint": "Equate the volume of the sphere ((4 / 3)πR³) to n times the volume of one cone ((1 / 3)πr²h).",
          "explanation": "n = ((4/3)πR³) / ((1/3)πr²h) = (4 × 10.5 × 10.5 × 10.5) / (3.5 × 3.5 × 3) = 4 × 3 × 3 × 3.5 = 126 cones.",
          "chapter": "Surface Areas and Volumes",
          "topic": "Conservation of Volume in Recasting",
          "studyTip": "Cancel π and common factors like 10.5 / 3.5 = 3 before multiplying large decimals."
        },
        {
          "id": 13,
          "question": "If the difference between the mode and median of a data set is 24, what is the difference between the median and mean?",
          "options": [
            "8",
            "12",
            "24",
            "36"
          ],
          "correctIndex": 1,
          "hint": "Use the empirical relationship: Mode = 3 Median - 2 Mean.",
          "explanation": "From Mode = 3 Median - 2 Mean, subtracting Median from both sides gives Mode - Median = 2(Median - Mean). Given Mode - Median = 24, so Median - Mean = 24 / 2 = 12.",
          "chapter": "Statistics",
          "topic": "Empirical Mean-Median-Mode Relation",
          "studyTip": "Rewrite Mode = 3 Median - 2 Mean as (Mode - Median) = 2(Median - Mean) for fast calculation."
        },
        {
          "id": 14,
          "question": "Two dice are thrown simultaneously. What is the probability that the product of the numbers appearing on the top of the dice is a prime number?",
          "options": [
            "1 / 6",
            "1 / 9",
            "5 / 36",
            "7 / 36"
          ],
          "correctIndex": 0,
          "hint": "A product of two positive integers is prime only if one number is 1 and the other is a prime number (2, 3, or 5).",
          "explanation": "Favorable pairs with prime product: (1, 2), (1, 3), (1, 5), (2, 1), (3, 1), (5, 1) — that is 6 outcomes out of 36. Probability = 6 / 36 = 1 / 6.",
          "chapter": "Probability",
          "topic": "Two Dice Outcomes",
          "studyTip": "Note that 1 is neither prime nor composite, so 1 × 1 = 1 does not count as prime."
        },
        {
          "id": 15,
          "question": "The HCF and LCM of two numbers are 33 and 264 respectively. When the first number is completely divided by 2, the quotient is 33. What is the other number?",
          "options": [
            "66",
            "130",
            "132",
            "196"
          ],
          "correctIndex": 2,
          "hint": "Find the first number from the division statement, then apply HCF × LCM = Product of two numbers.",
          "explanation": "First number = 2 × 33 = 66. Using HCF × LCM = a × b => 33 × 264 = 66 × b => b = (33 × 264) / 66 = 132.",
          "chapter": "Real Numbers",
          "topic": "HCF and LCM Product Property",
          "studyTip": "Remember the identity HCF(a, b) × LCM(a, b) = a × b holds for any two positive integers."
        },
        {
          "id": 16,
          "question": "If α and β are zeroes of 2x² - 5x + 7, find a quadratic polynomial whose zeroes are 2α + 3β and 3α + 2β.",
          "options": [
            "x² - (25 / 2)x + 41",
            "2x² - 25x + 82",
            "2x² + 25x + 82",
            "x² - 25x + 41"
          ],
          "correctIndex": 1,
          "hint": "Find the sum of the new zeroes 5(α + β) and the product 6(α + β)² + αβ.",
          "explanation": "α + β = 5/2 and αβ = 7/2. Sum S = (2α + 3β) + (3α + 2β) = 5(α + β) = 25/2. Product P = (2α + 3β)(3α + 2β) = 6(α + β)² + αβ = 6(25/4) + 7/2 = 41. Choosing k = 2 to clear fractions gives 2(x² - (25/2)x + 41) = 2x² - 25x + 82.",
          "chapter": "Polynomials",
          "topic": "Forming Polynomial from Transformed Zeroes",
          "studyTip": "Write the polynomial as k[x² - Sx + P] and clear fractions with the denominator k."
        },
        {
          "id": 17,
          "question": "In a right-angled triangle ABC right-angled at B, D and E are points on AB and BC respectively. Which relation is always true?",
          "options": [
            "AE² + CD² = AC² + DE²",
            "AE² + CD² = 2(AC² + DE²)",
            "AE² - CD² = AC² - DE²",
            "AE² + DE² = AC² + CD²"
          ],
          "correctIndex": 0,
          "hint": "Apply the Pythagoras theorem to four right triangles: △ABE, △DBC, △ABC, and △DBE.",
          "explanation": "AE² = AB² + BE² and CD² = BD² + BC². Adding: AE² + CD² = (AB² + BC²) + (BD² + BE²) = AC² + DE².",
          "chapter": "Triangles",
          "topic": "Pythagoras Theorem Applications",
          "studyTip": "Regroup squares of perpendicular legs to match AC² = AB² + BC² and DE² = BD² + BE²."
        },
        {
          "id": 18,
          "question": "If the point P(k - 1, 2) is equidistant from the points A(3, k) and B(k, 5), find the values of k.",
          "options": [
            "1, 5",
            "-1, 5",
            "1, -5",
            "2, 3"
          ],
          "correctIndex": 0,
          "hint": "Set PA² = PB² using the distance formula and solve the resulting quadratic equation in k.",
          "explanation": "PA² = (k - 1 - 3)² + (2 - k)² = (k - 4)² + (2 - k)² = 2k² - 12k + 20. PB² = (k - 1 - k)² + (2 - 5)² = 1 + 9 = 10. Equating: 2k² - 12k + 20 = 10 => k² - 6k + 5 = 0 => k = 1, 5.",
          "chapter": "Coordinate Geometry",
          "topic": "Equidistant Point & Distance Formula",
          "studyTip": "Square both distances (PA² = PB²) immediately to avoid working with square roots."
        },
        {
          "id": 19,
          "question": "If sec θ + tan θ = p, then what is the value of sin θ in terms of p?",
          "options": [
            "(p² + 1) / (p² - 1)",
            "(p² - 1) / (p² + 1)",
            "2p / (p² + 1)",
            "(p² - 1) / (2p)"
          ],
          "correctIndex": 1,
          "hint": "Use sec²θ - tan²θ = 1 to find sec θ - tan θ = 1 / p, then solve for sec θ and tan θ.",
          "explanation": "sec θ + tan θ = p and sec θ - tan θ = 1/p. Adding gives 2 sec θ = (p² + 1)/p; subtracting gives 2 tan θ = (p² - 1)/p. Dividing: sin θ = tan θ / sec θ = (p² - 1) / (p² + 1).",
          "chapter": "Introduction to Trigonometry",
          "topic": "Secant and Tangent Reciprocal Pair",
          "studyTip": "Always pair sec θ + tan θ = p with sec θ - tan θ = 1/p."
        },
        {
          "id": 20,
          "question": "A circle touches all four sides of a quadrilateral ABCD. If AB = 6 cm, BC = 7 cm, and CD = 4 cm, find AD.",
          "options": [
            "3 cm",
            "4 cm",
            "5 cm",
            "7 cm"
          ],
          "correctIndex": 0,
          "hint": "For a tangential quadrilateral, the sums of opposite sides are equal: AB + CD = BC + AD.",
          "explanation": "Using opposite side sum property of a quadrilateral circumscribing a circle: AB + CD = BC + AD => 6 + 4 = 7 + AD => AD = 10 - 7 = 3 cm.",
          "chapter": "Circles",
          "topic": "Tangential Quadrilateral Property",
          "studyTip": "When a circle touches all four sides of ABCD, AB + CD always equals BC + AD."
        },
        {
          "id": 21,
          "question": "The ratio of the volumes of two spheres is 64 : 27. What is the ratio of their surface areas?",
          "options": [
            "4 : 3",
            "9 : 16",
            "16 : 9",
            "64 : 27"
          ],
          "correctIndex": 2,
          "hint": "Find the cube root of the volume ratio to get the ratio of radii, then square that ratio for the surface areas.",
          "explanation": "(r₁ / r₂)³ = 64 / 27 => r₁ / r₂ = 4 / 3. Ratio of surface areas = (r₁ / r₂)² = (4 / 3)² = 16 : 9.",
          "chapter": "Surface Areas and Volumes",
          "topic": "Ratio of Sphere Volumes & Surface Areas",
          "studyTip": "Volume scales as r³ while surface area scales as r²."
        },
        {
          "id": 22,
          "question": "If the sum of n terms of an AP is 3n² + 5n and its m-th term is 164, find the value of m.",
          "options": [
            "25",
            "26",
            "27",
            "28"
          ],
          "correctIndex": 2,
          "hint": "Use a_n = S_n - S_{n-1} to find the general term of the AP, then equate a_m = 164.",
          "explanation": "a_n = S_n - S_{n-1} = (3n² + 5n) - [3(n - 1)² + 5(n - 1)] = 6n + 2. Setting 6m + 2 = 164 => 6m = 162 => m = 27.",
          "chapter": "Arithmetic Progressions",
          "topic": "Deriving nth Term from S_n",
          "studyTip": "Use a_n = S_n - S_{n-1} when given a quadratic formula for S_n."
        },
        {
          "id": 23,
          "question": "A bag contains 15 white and some black balls. If the probability of drawing a black ball is thrice that of a white ball, find the number of black balls in the bag.",
          "options": [
            "30",
            "45",
            "60",
            "75"
          ],
          "correctIndex": 1,
          "hint": "Let the number of black balls be x; set x / (15 + x) = 3 × (15 / (15 + x)).",
          "explanation": "Since total balls = 15 + x is the same denominator on both sides, P(Black) = 3 P(White) => x = 3 × 15 = 45 black balls.",
          "chapter": "Probability",
          "topic": "Complementary & Proportional Probabilities",
          "studyTip": "When two events share the same sample space, the ratio of their probabilities equals the ratio of their counts."
        },
        {
          "id": 24,
          "question": "For what value of k does the quadratic equation 9x² + 3kx + 4 = 0 have real and equal roots?",
          "options": [
            "±3",
            "±4",
            "±5",
            "±6"
          ],
          "correctIndex": 1,
          "hint": "Set the discriminant D = b² - 4ac = 0.",
          "explanation": "For equal roots, D = (3k)² - 4(9)(4) = 0 => 9k² = 144 => k² = 16 => k = ±4.",
          "chapter": "Quadratic Equations",
          "topic": "Discriminant & Equal Roots",
          "studyTip": "Remember taking a square root gives both positive and negative solutions (±4)."
        },
        {
          "id": 25,
          "question": "If the mean of the distribution (xᵢ: 2, 4, 6, 10, p + 5 with frequencies fᵢ: 3, 2, 3, 1, 2) is 6, find the value of p.",
          "options": [
            "4",
            "6",
            "7",
            "8"
          ],
          "correctIndex": 2,
          "hint": "Use x̄ = Σ(fᵢ xᵢ) / Σfᵢ = 6 and solve the linear equation for p.",
          "explanation": "Σfᵢ = 3 + 2 + 3 + 1 + 2 = 11. Σ(fᵢ xᵢ) = 2(3) + 4(2) + 6(3) + 10(1) + 2(p + 5) = 6 + 8 + 18 + 10 + 2p + 10 = 52 + 2p. Equating (52 + 2p) / 11 = 6 => 52 + 2p = 66 => 2p = 14 => p = 7.",
          "chapter": "Statistics",
          "topic": "Mean of Ungrouped Frequency Table",
          "studyTip": "Include the unknown variable term carefully inside Σ(fᵢ xᵢ) before cross-multiplying by Σfᵢ."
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
          "question": "During a prolonged drought, a plant closes its stomata to prevent water loss. Which immediate metabolic consequence occurs inside the leaf mesophyll cells?",
          "options": [
            "Rapid increase in ATP synthesis via photophosphorylation",
            "Drop in internal CO₂ concentration halting the dark reaction",
            "Sudden spike in transpiration pull from the xylem vessels",
            "Acceleration of starch synthesis in the guard cells"
          ],
          "correctIndex": 1,
          "hint": "Stomatal closure blocks gas exchange, cutting off the raw material required for the light-independent phase of photosynthesis.",
          "explanation": "Closing stomata prevents CO₂ diffusion into the leaf. Without CO₂, the light-independent (dark) reaction cannot fix carbon into carbohydrates.",
          "chapter": "Life Processes",
          "topic": "Stomatal Closure & Photosynthesis",
          "studyTip": "Link stomatal gas exchange directly to CO₂ availability for the dark reaction of photosynthesis."
        },
        {
          "id": 2,
          "question": "If the pancreatic duct of a mammal is experimentally ligated (blocked), which of the following physiological effects will occur immediately?",
          "options": [
            "Insulin secretion into the blood stops, causing diabetes mellitus",
            "Digestion of carbohydrates, proteins, and fats in the small intestine is severely impaired",
            "Bile production in the liver ceases completely",
            "Pepsinogen fails to convert into active pepsin in the stomach"
          ],
          "correctIndex": 1,
          "hint": "Distinguish between the exocrine function (digestive enzymes via duct) and endocrine function (hormones directly into blood) of the pancreas.",
          "explanation": "Pancreatic juice (containing amylase, trypsin, and lipase) reaches the duodenum via the pancreatic duct, whereas insulin and glucagon are secreted directly into the bloodstream.",
          "chapter": "Life Processes",
          "topic": "Exocrine vs Endocrine Pancreas",
          "studyTip": "Remember ducts carry exocrine digestive enzymes, while endocrine hormones enter blood directly."
        },
        {
          "id": 3,
          "question": "In an experiment, a germinating seed respiring anaerobically is placed in a closed tube containing potassium hydroxide (KOH) pellets connected to a manometer. What happens to the water level in the manometer arm?",
          "options": [
            "It rises significantly toward the tube",
            "It falls away from the tube",
            "It remains completely unchanged",
            "It fluctuates rhythmically"
          ],
          "correctIndex": 2,
          "hint": "KOH absorbs CO₂; consider whether anaerobic respiration in seeds consumes any O₂ gas to create a vacuum.",
          "explanation": "Anaerobic respiration does not consume O₂, and any CO₂ evolved is completely absorbed by KOH pellets, resulting in zero net pressure or volume change.",
          "chapter": "Life Processes",
          "topic": "Respiration Gas Exchange Experiment",
          "studyTip": "KOH only creates a partial vacuum when O₂ is simultaneously consumed (aerobic respiration)."
        },
        {
          "id": 4,
          "question": "Which event during the cardiac cycle directly prevents the backflow of blood into the left atrium when the left ventricle contracts forcefully?",
          "options": [
            "Closure of the semilunar valves",
            "Closure of the bicuspid (mitral) valve",
            "Opening of the tricuspid valve",
            "Contraction of the sinoatrial node"
          ],
          "correctIndex": 1,
          "hint": "Identify the specific atrioventricular valve located on the oxygenated (left) side of the human heart.",
          "explanation": "The bicuspid (mitral) valve guards the opening between the left atrium and left ventricle, snapping shut during ventricular systole to prevent backflow.",
          "chapter": "Life Processes",
          "topic": "Human Heart Valves & Cardiac Cycle",
          "studyTip": "Left side = Bicuspid (mitral) valve; Right side = Tricuspid valve."
        },
        {
          "id": 5,
          "question": "In the human nephron, if the diameter of the efferent arteriole is artificially widened to become larger than the afferent arteriole, what happens to urine formation?",
          "options": [
            "Glomerular filtration rate increases drastically",
            "Ultrafiltration stops due to lack of hydrostatic pressure",
            "Tubular reabsorption of glucose in the PCT ceases",
            "Selective secretion of potassium ions doubles"
          ],
          "correctIndex": 1,
          "hint": "Ultrafiltration depends on high blood pressure built up inside the glomerulus because the exit vessel is narrower than the entry vessel.",
          "explanation": "Normally the efferent arteriole is narrower than the afferent arteriole to generate high hydrostatic pressure in the glomerulus. Widening it removes this pressure gradient, halting ultrafiltration.",
          "chapter": "Life Processes",
          "topic": "Ultrafiltration in Nephron",
          "studyTip": "Afferent (wider) -> Glomerulus -> Efferent (narrower) creates filtration pressure."
        },
        {
          "id": 6,
          "question": "A patient suffers a localized lesion in the cerebellum following a head injury. Which symptom will be most prominent?",
          "options": [
            "Loss of memory and logical reasoning",
            "Inability to regulate heart rate and breathing",
            "Loss of posture, balance, and precision in voluntary movements",
            "Loss of visual and auditory reflexes"
          ],
          "correctIndex": 2,
          "hint": "Separate the functions of the hindbrain components: medulla handles involuntary vitals, while the cerebellum coordinates motor control.",
          "explanation": "The cerebellum maintains body posture, equilibrium, and coordination of smooth voluntary actions (like walking in a straight line or picking up a pencil).",
          "chapter": "Control and Coordination",
          "topic": "Human Brain Regions & Cerebellum",
          "studyTip": "Cerebrum = thinking/memory; Cerebellum = balance/posture; Medulla = involuntary breathing/heart rate."
        },
        {
          "id": 7,
          "question": "When a growing plant tip is illuminated unilaterally from the right side, auxin accumulates on the shaded left side. How does this cause the shoot to bend toward the light?",
          "options": [
            "Auxin inhibits cell division on the left side",
            "Auxin stimulates faster cell elongation on the shaded left side",
            "Auxin destroys chlorophyll on the illuminated right side",
            "Auxin increases turgor pressure equally on both sides"
          ],
          "correctIndex": 1,
          "hint": "Differential growth in phototropism occurs because the shaded side grows longer than the lit side.",
          "explanation": "Auxin concentration rises on the shaded side, stimulating those cells to elongate faster than cells on the lit side, curving the shoot tip toward light.",
          "chapter": "Control and Coordination",
          "topic": "Auxin and Phototropism",
          "studyTip": "Auxin promotes cell elongation in shoots on the shaded side."
        },
        {
          "id": 8,
          "question": "Which endocrine gland pair works antagonistically to maintain blood calcium homeostasis, and which hormone lowers blood calcium levels?",
          "options": [
            "Thyroid and Parathyroid; Calcitonin",
            "Pancreas and Adrenal; Glucagon",
            "Pituitary and Thyroid; Thyroxine",
            "Parathyroid and Adrenal; Parathormone"
          ],
          "correctIndex": 0,
          "hint": "While parathormone increases blood calcium by bone resorption, a hormone secreted by the thyroid gland does the exact opposite.",
          "explanation": "Thyroid-secreted calcitonin lowers blood calcium by promoting calcium deposition in bones, opposing parathyroid hormone (parathormone).",
          "chapter": "Control and Coordination",
          "topic": "Endocrine Glands & Calcium Homeostasis",
          "studyTip": "Pair antagonistic hormones: Insulin/Glucagon (glucose) and Calcitonin/Parathormone (calcium)."
        },
        {
          "id": 9,
          "question": "A farmer treats a genetically dwarf pea plant (tt) with gibberellins, causing it to grow as tall as a purebred tall plant (TT). If this treated plant is self-pollinated, what will be the phenotype of the F1 progeny?",
          "options": [
            "100% tall plants",
            "75% tall and 25% dwarf plants",
            "100% dwarf plants",
            "50% tall and 50% dwarf plants"
          ],
          "correctIndex": 2,
          "hint": "Phytohormones alter the physical appearance (phenotype) of an organism, not its underlying DNA sequence (genotype).",
          "explanation": "Gibberellin only induces temporary stem elongation without changing the plant's tt genotype. Selfing tt × tt produces 100% tt (dwarf) offspring.",
          "chapter": "Heredity and Evolution",
          "topic": "Acquired Traits vs Inherited Genotype",
          "studyTip": "Hormonal or environmental modifications do not alter germ cell DNA and are not inherited."
        },
        {
          "id": 10,
          "question": "In a flowering plant, the chromosome number in a root tip cell is 24. What will be the chromosome numbers in the synergid cell, zygote, and primary endosperm nucleus (PEN) respectively?",
          "options": [
            "12, 24, 36",
            "24, 24, 36",
            "12, 12, 24",
            "12, 24, 24"
          ],
          "correctIndex": 0,
          "hint": "Root cells are diploid (2n); synergids are haploid (n), zygotes are diploid (2n), and angiosperm endosperm is triploid (3n) due to triple fusion.",
          "explanation": "With 2n = 24, n = 12. Synergid is haploid (n = 12), zygote is diploid (2n = 24), and primary endosperm nucleus (formed by triple fusion) is triploid (3n = 36).",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Ploidy in Double Fertilization",
          "studyTip": "Remember ploidy levels in angiosperms: gamete/synergid = n, zygote/root = 2n, PEN = 3n."
        },
        {
          "id": 11,
          "question": "Which contraceptive method prevents pregnancy by altering the hormonal balance to inhibit ovulation, rather than creating a physical barrier or inducing local inflammation?",
          "options": [
            "Copper-T (IUCD)",
            "Diaphragm",
            "Combined oral contraceptive pills",
            "Tubectomy"
          ],
          "correctIndex": 2,
          "hint": "Copper-T releases copper ions that suppress sperm motility; look for the synthetic estrogen-progesterone preparation.",
          "explanation": "Oral contraceptive pills change the body's hormonal balance so eggs are not released from the ovary (preventing ovulation).",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Methods of Contraception",
          "studyTip": "Differentiate barrier (condom/diaphragm), chemical/hormonal (pills), IUCD (Copper-T), and surgical (vasectomy/tubectomy)."
        },
        {
          "id": 12,
          "question": "A man with blood group A (whose father had blood group O) marries a woman with blood group B (whose mother had blood group O). What is the probability that their first child will have blood group O?",
          "options": [
            "0%",
            "25%",
            "50%",
            "75%"
          ],
          "correctIndex": 1,
          "hint": "Both parents must be heterozygous (I^A i and I^B i) because each inherited a recessive i allele from a type O parent.",
          "explanation": "Crossing I^A i × I^B i yields four equally likely genotypes: I^A I^B (AB), I^A i (A), I^B i (B), and ii (O). Thus probability of blood group O is 1/4 = 25%.",
          "chapter": "Heredity and Evolution",
          "topic": "ABO Blood Group Inheritance",
          "studyTip": "When a blood group A or B parent has a group O parent, their genotype is guaranteed to be heterozygous (I^A i or I^B i)."
        },
        {
          "id": 13,
          "question": "In Mendel's dihybrid cross between round yellow (RRYY) and wrinkled green (rryy) pea plants, how many plants out of 320 F2 progeny are expected to show recombinant phenotypes (round green or wrinkled yellow)?",
          "options": [
            "60",
            "120",
            "180",
            "200"
          ],
          "correctIndex": 1,
          "hint": "In a 9 : 3 : 3 : 1 phenotypic ratio, the two middle groups (3 + 3 = 6 out of 16) represent the non-parental recombinant combinations.",
          "explanation": "Recombinants account for (3 + 3) / 16 = 6 / 16 of the F2 progeny. Out of 320 plants: (6 / 16) × 320 = 120 plants.",
          "chapter": "Heredity and Evolution",
          "topic": "Dihybrid Cross Ratios",
          "studyTip": "In a 9:3:3:1 F2 cross, 9/16 and 1/16 are parental phenotypes while 6/16 are recombinants."
        },
        {
          "id": 14,
          "question": "Which biological phenomenon best explains why the human appendix and the wings of an ostrich are classified together in evolutionary biology?",
          "options": [
            "Both are analogous organs showing convergent evolution",
            "Both are vestigial organs indicating descent from ancestors where they were functional",
            "Both are homologous organs adapted for identical functions",
            "Both arose due to sudden somatic mutations"
          ],
          "correctIndex": 1,
          "hint": "These structures are reduced, non-functional remnants of organs that performed vital roles in ancestral species.",
          "explanation": "Vestigial organs are degenerated remnants of structures that were functional in ancestral organisms, providing evidence of common evolutionary descent.",
          "chapter": "Heredity and Evolution",
          "topic": "Evidences of Evolution (Vestigial Organs)",
          "studyTip": "Homologous = same origin/different function; Analogous = different origin/same function; Vestigial = reduced ancestral remnants."
        },
        {
          "id": 15,
          "question": "In a terrestrial food chain consisting of Grass → Grasshopper → Frog → Snake → Hawk, if 20,000 J of solar energy falls on the grass, approximately how much energy will be available to the snake?",
          "options": [
            "200 J",
            "20 J",
            "0.2 J",
            "0.02 J"
          ],
          "correctIndex": 2,
          "hint": "Plants capture only 1% of incident solar energy as chemical energy, and each subsequent trophic level transfers only 10% of that energy.",
          "explanation": "Grass captures 1% of 20,000 J = 200 J. Grasshopper gets 10% = 20 J. Frog gets 10% = 2 J. Snake gets 10% = 0.2 J.",
          "chapter": "Our Environment",
          "topic": "1% Solar Capture & 10% Energy Law",
          "studyTip": "Always apply 1% for sunlight-to-plant capture first, then apply the 10% rule between consumer trophic levels."
        },
        {
          "id": 16,
          "question": "Why does biological magnification of non-biodegradable pesticides like DDT reach maximum toxicity in tertiary consumers rather than primary producers?",
          "options": [
            "Tertiary consumers have faster metabolic rates that synthesize DDT",
            "DDT is fat-soluble, cannot be excreted, and accumulates across successive trophic levels",
            "Producers actively pump DDT out of their roots into herbivores",
            "Decomposers convert DDT into more toxic forms only at the top of the food chain"
          ],
          "correctIndex": 1,
          "hint": "Persistent organic pollutants are neither metabolized nor excreted, so the total burden from many prey organisms concentrates in a single predator.",
          "explanation": "Non-biodegradable chemicals enter the food chain through soil/water, resist breakdown or excretion, and build up in progressively higher concentrations at each higher trophic level.",
          "chapter": "Our Environment",
          "topic": "Biological Magnification",
          "studyTip": "Non-biodegradable substances persist and concentrate upward along the food chain."
        },
        {
          "id": 17,
          "question": "Stratospheric ozone depletion is primarily driven by chlorofluorocarbons (CFCs). Which specific atom released from CFCs by UV radiation catalyzes the breakdown of ozone (O₃) into molecular oxygen (O₂)?",
          "options": [
            "Fluorine atom",
            "Carbon atom",
            "Chlorine free radical",
            "Hydrogen ion"
          ],
          "correctIndex": 2,
          "hint": "UV rays break the weaker carbon-chlorine bond in CFCs, releasing a reactive radical that destroys thousands of O₃ molecules.",
          "explanation": "High-energy UV radiation splits CFCs to release active chlorine free radicals (Cl•), which catalytically convert ozone (O₃) into O₂.",
          "chapter": "Our Environment",
          "topic": "Ozone Layer Depletion Mechanism",
          "studyTip": "Chlorine radicals released by UV from CFCs act as catalysts destroying ozone."
        },
        {
          "id": 18,
          "question": "During vigorous sprinting, muscle cells switch partially to anaerobic respiration. What is the exact biochemical pathway and end-product formed in human skeletal muscles?",
          "options": [
            "Pyruvate → Ethanol + CO₂ + Energy (in mitochondria)",
            "Pyruvate → Lactic acid + Energy (in cytoplasm)",
            "Glucose → Lactic acid + CO₂ + Energy (in cytoplasm)",
            "Pyruvate → Acetic acid + Energy (in mitochondria)"
          ],
          "correctIndex": 1,
          "hint": "Unlike yeast fermentation, muscle fatigue involves a 3-carbon organic acid produced without releasing carbon dioxide.",
          "explanation": "In lack of oxygen in human muscle cells, 3-carbon pyruvate is converted into 3-carbon lactic acid and energy in the cytoplasm (no CO₂ is produced).",
          "chapter": "Life Processes",
          "topic": "Breakdown of Glucose Pathways",
          "studyTip": "Distinguish yeast anaerobic respiration (ethanol + CO₂) from muscle anaerobic respiration (lactic acid only)."
        },
        {
          "id": 19,
          "question": "Which feature of the human small intestine maximizes the surface area for nutrient absorption while simultaneously ensuring rapid transport into the bloodstream?",
          "options": [
            "Thick muscular walls lined with keratinized epithelium",
            "Villi supplied with a rich network of blood capillaries and a central lacteal",
            "Presence of goblet cells secreting hydrochloric acid",
            "Ciliated columnar epithelium beating toward the colon"
          ],
          "correctIndex": 1,
          "hint": "Finger-like projections house both blood vessels (for sugars/amino acids) and lymph vessels (for fatty acids/glycerol).",
          "explanation": "Millions of finger-like villi greatly expand surface area and contain dense blood capillaries plus lacteals to transport absorbed nutrients rapidly.",
          "chapter": "Life Processes",
          "topic": "Absorption in Small Intestine",
          "studyTip": "Villi = surface area + blood capillaries (sugars/amino acids) + lacteals (fats)."
        },
        {
          "id": 20,
          "question": "In plants, translocation of sucrose through the phloem requires energy in the form of ATP. How does loading sucrose into sieve tubes drive mass flow?",
          "options": [
            "It decreases osmotic pressure, forcing water out of the phloem",
            "It increases osmotic pressure, causing water from adjacent xylem to enter by osmosis",
            "It creates negative tension that pulls sucrose upward by adhesion",
            "It stimulates root pressure exclusively during nighttime"
          ],
          "correctIndex": 1,
          "hint": "High solute concentration in the sieve tube draws water in from the xylem, creating a high turgor pressure gradient toward sink tissues.",
          "explanation": "Active loading of sucrose using ATP increases osmotic pressure in phloem sieve tubes, drawing water from nearby xylem vessels by osmosis and pushing sap toward lower-pressure sink organs.",
          "chapter": "Life Processes",
          "topic": "Phloem Translocation Mechanism",
          "studyTip": "Sucrose loading raises osmotic pressure -> water enters from xylem -> turgor pressure drives flow."
        },
        {
          "id": 21,
          "question": "Which sequence accurately traces the pathway of a reflex arc when a person accidentally touches a hot iron?",
          "options": [
            "Receptor → Motor neuron → Brain → Sensory neuron → Effector",
            "Receptor → Sensory neuron → Relay neuron (Spinal cord) → Motor neuron → Effector",
            "Effector → Sensory neuron → Spinal cord → Motor neuron → Receptor",
            "Receptor → Relay neuron → Sensory neuron → Motor neuron → Effector"
          ],
          "correctIndex": 1,
          "hint": "Afferent neurons carry impulses from skin receptors to the central nervous system, while efferent neurons carry commands to muscles.",
          "explanation": "Pain/heat receptors detect the stimulus -> sensory neuron relays impulse to spinal cord relay neuron -> motor neuron signals effector muscle to pull back.",
          "chapter": "Control and Coordination",
          "topic": "Reflex Arc Pathway",
          "studyTip": "Trace the order: Receptor -> Sensory -> Spinal Cord (Relay) -> Motor -> Effector."
        },
        {
          "id": 22,
          "question": "A seed is planted upside down in the soil. After germination, the radicle bends downward while the plumule curves upward. Which two tropic responses are simultaneously demonstrated here?",
          "options": [
            "Positive phototropism of root and negative phototropism of shoot",
            "Positive geotropism of root and negative geotropism of shoot",
            "Positive hydrotropism of shoot and negative geotropism of root",
            "Positive chemotropism of root and thigmotropism of shoot"
          ],
          "correctIndex": 1,
          "hint": "In complete darkness underground, gravity is the primary directional stimulus governing root and shoot orientation.",
          "explanation": "The radicle (root) grows toward gravity (positive geotropism), while the plumule (shoot) grows away from gravity (negative geotropism).",
          "chapter": "Control and Coordination",
          "topic": "Geotropism in Plant Growth",
          "studyTip": "Roots are positively geotropic; shoots are negatively geotropic."
        },
        {
          "id": 23,
          "question": "Which statement correctly distinguishes binary fission in Leishmania from binary fission in Amoeba?",
          "options": [
            "Leishmania divides along any plane, whereas Amoeba divides only longitudinally",
            "Leishmania undergoes longitudinal binary fission due to its whip-like flagellum, whereas Amoeba divides in any plane",
            "Leishmania forms a cyst during division, whereas Amoeba undergoes multiple fission exclusively",
            "Leishmania divides by budding, whereas Amoeba divides by fragmentation"
          ],
          "correctIndex": 1,
          "hint": "Leishmania (the causative agent of kala-azar) has a specific body organization with a flagellum at one end, restricting its plane of division.",
          "explanation": "Because Leishmania has a whip-like structure at one end, binary fission occurs in a definite longitudinal plane, unlike irregular Amoeba which splits in any plane.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Modes of Binary Fission",
          "studyTip": "Amoeba = any plane; Leishmania = definite longitudinal orientation."
        },
        {
          "id": 24,
          "question": "In human females, if the ovum is not fertilized by a sperm within 24 hours of ovulation, what happens to the thick, spongy lining of the uterus?",
          "options": [
            "It persists permanently to nourish the next ovum",
            "It is reabsorbed completely into the ovarian wall",
            "It breaks down and is expelled through the vagina as blood and mucus",
            "It transforms into the placenta"
          ],
          "correctIndex": 2,
          "hint": "Falling progesterone levels cause the endometrium to shed during menstruation.",
          "explanation": "Without fertilization, the thick uterine lining prepared to nourish an embryo is no longer needed, so it slowly breaks down and exits through the vagina as blood and mucus.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Menstruation & Unfertilized Ovum",
          "studyTip": "Understand the two fates of the uterine lining: implantation if fertilized vs shedding (menstruation) if unfertilized."
        },
        {
          "id": 25,
          "question": "In humans, why is the statistical probability of a child being male or female always 50% regardless of how many previous children a couple has had?",
          "options": [
            "The mother produces 50% X-bearing ova and 50% Y-bearing ova",
            "The father produces equal numbers of X-bearing and Y-bearing sperms, and fertilization is random",
            "Environmental temperature in the uterus determines sex at the time of implantation",
            "Female embryos have a higher survival rate than male embryos"
          ],
          "correctIndex": 1,
          "hint": "Human females are homogametic (XX), while males are heterogametic (XY), making paternal gamete fusion an independent random event each time.",
          "explanation": "All ova carry an X chromosome, while 50% of sperms carry X and 50% carry Y. Each fertilization is an independent 50/50 random event.",
          "chapter": "Heredity and Evolution",
          "topic": "Sex Determination in Humans",
          "studyTip": "Father's sperm (X or Y) determines child sex with an independent 50% probability every pregnancy."
        }
      ]
    }
  ],
  "2": [
    {
      "id": "math",
      "title": "Mathematics",
      "questionCount": 25,
      "questions": [
        {
          "id": 1,
          "question": "If two positive integers p and q are written as p = a³b² and q = ab³, where a and b are prime numbers, what is LCM(p, q)?",
          "options": [
            "ab²",
            "a³b³",
            "a⁴b⁵",
            "a³b²"
          ],
          "correctIndex": 1,
          "hint": "LCM takes the highest power of each prime factor present in the numbers.",
          "explanation": "Comparing prime powers in p = a³b² and q = ab³, the highest power of a is a³ and the highest power of b is b³. Thus, LCM(p, q) = a³b³.",
          "chapter": "Real Numbers",
          "topic": "Prime Factorization & LCM",
          "studyTip": "For LCM pick the highest exponent of each prime factor; for HCF pick the lowest exponent."
        },
        {
          "id": 2,
          "question": "The HCF and LCM of two numbers are 12 and 360 respectively. If one of the numbers is 60, what is the other number?",
          "options": [
            "72",
            "48",
            "84",
            "96"
          ],
          "correctIndex": 0,
          "hint": "Use the identity: HCF × LCM = Product of the two numbers.",
          "explanation": "Let the other number be x. Then 12 × 360 = 60 × x, which gives x = (12 × 360) / 60 = 12 × 6 = 72.",
          "chapter": "Real Numbers",
          "topic": "HCF × LCM Product Identity",
          "studyTip": "Apply HCF(a, b) × LCM(a, b) = a × b directly to solve for a missing number."
        },
        {
          "id": 3,
          "question": "If α and β are the zeroes of the quadratic polynomial f(x) = 2x² - 5x + 3, what is the value of (1/α) + (1/β)?",
          "options": [
            "5/2",
            "3/5",
            "5/3",
            "-5/3"
          ],
          "correctIndex": 2,
          "hint": "Simplify (1/α) + (1/β) into (α + β) / (αβ) and substitute sum and product of zeroes.",
          "explanation": "For 2x² - 5x + 3, sum of zeroes α + β = -(-5)/2 = 5/2, and product αβ = 3/2. Therefore, (1/α) + (1/β) = (α + β)/(αβ) = (5/2) / (3/2) = 5/3.",
          "chapter": "Polynomials",
          "topic": "Reciprocal Sum of Zeroes",
          "studyTip": "Rewrite (1/α) + (1/β) as (α + β)/(αβ) = (-b/a)/(c/a) = -b/c."
        },
        {
          "id": 4,
          "question": "A quadratic polynomial whose zeroes are -3 and 4 is:",
          "options": [
            "x² - x - 12",
            "x² + x + 12",
            "x² - x + 12",
            "2x² + 2x - 24"
          ],
          "correctIndex": 0,
          "hint": "A quadratic polynomial with zeroes α and β is given by k[x² - (α + β)x + αβ].",
          "explanation": "Sum of zeroes = -3 + 4 = 1. Product of zeroes = (-3)(4) = -12. Substituting into x² - (sum)x + (product) gives x² - x - 12.",
          "chapter": "Polynomials",
          "topic": "Constructing Quadratic Polynomials",
          "studyTip": "Remember the negative sign on the sum of zeroes in x² - (α + β)x + αβ."
        },
        {
          "id": 5,
          "question": "For what value of k will the pair of linear equations 3x + y = 1 and (2k - 1)x + (k - 1)y = 2k + 1 have no solution?",
          "options": [
            "k = 1",
            "k = 2",
            "k = -2",
            "k = 3"
          ],
          "correctIndex": 1,
          "hint": "For no solution (parallel lines), a₁/a₂ = b₁/b₂ ≠ c₁/c₂.",
          "explanation": "Set 3/(2k - 1) = 1/(k - 1). Cross-multiplying gives 3(k - 1) = 2k - 1 → 3k - 3 = 2k - 1 → k = 2. For k = 2, 1/(k - 1) = 1 while c₁/c₂ = 1/5, confirming no solution.",
          "chapter": "Pair of Linear Equations",
          "topic": "Parallel Lines & No Solution",
          "studyTip": "Always check that c₁/c₂ is unequal after solving a₁/a₂ = b₁/b₂."
        },
        {
          "id": 6,
          "question": "The sum of the digits of a two-digit number is 9. If 27 is added to the number, its digits get reversed. What is the number?",
          "options": [
            "63",
            "54",
            "36",
            "27"
          ],
          "correctIndex": 2,
          "hint": "Represent the original number as 10x + y and the reversed number as 10y + x.",
          "explanation": "Given x + y = 9 and (10x + y) + 27 = 10y + x. Simplifying gives 9y - 9x = 27 → y - x = 3. Adding x + y = 9 gives 2y = 12 → y = 6 and x = 3. The number is 36.",
          "chapter": "Pair of Linear Equations",
          "topic": "Two-Digit Number Word Problems",
          "studyTip": "Express a two-digit number with tens digit x and units digit y as 10x + y."
        },
        {
          "id": 7,
          "question": "If the quadratic equation kx² - 2√5 x + 4 = 0 has two real and equal roots, what is the value of k?",
          "options": [
            "5/4",
            "4/5",
            "5/2",
            "2/5"
          ],
          "correctIndex": 0,
          "hint": "For real and equal roots, the discriminant D = b² - 4ac equals 0.",
          "explanation": "Here a = k, b = -2√5, c = 4. Setting b² - 4ac = 0 gives (-2√5)² - 4(k)(4) = 0 → 20 - 16k = 0 → k = 20/16 = 5/4.",
          "chapter": "Quadratic Equations",
          "topic": "Discriminant & Equal Roots",
          "studyTip": "Square (-2√5)² carefully as 4 × 5 = 20 when computing b² - 4ac."
        },
        {
          "id": 8,
          "question": "Which of the following equations has 2 as a root?",
          "options": [
            "x² - 4x + 5 = 0",
            "x² + 3x - 12 = 0",
            "2x² - 7x + 6 = 0",
            "3x² - 6x - 2 = 0"
          ],
          "correctIndex": 2,
          "hint": "Substitute x = 2 into each equation and check which one evaluates to 0.",
          "explanation": "Substituting x = 2 in 2x² - 7x + 6 gives 2(2)² - 7(2) + 6 = 8 - 14 + 6 = 0. Thus, 2 is a root.",
          "chapter": "Quadratic Equations",
          "topic": "Roots Verification",
          "studyTip": "A number r is a root of f(x) = 0 if substituting x = r makes the expression equal 0."
        },
        {
          "id": 9,
          "question": "Which term of the Arithmetic Progression (AP) 21, 18, 15, ... is -81?",
          "options": [
            "33rd term",
            "34th term",
            "35th term",
            "36th term"
          ],
          "correctIndex": 2,
          "hint": "Use aₙ = a + (n - 1)d with a = 21, d = -3, and aₙ = -81.",
          "explanation": "-81 = 21 + (n - 1)(-3) → -102 = -3(n - 1) → n - 1 = 34 → n = 35.",
          "chapter": "Arithmetic Progressions",
          "topic": "General nth Term of an AP",
          "studyTip": "Keep track of negative common difference d when the AP is decreasing."
        },
        {
          "id": 10,
          "question": "The sum of the first n terms of an AP is given by Sₙ = 3n² + 5n. What is its common difference?",
          "options": [
            "3",
            "5",
            "6",
            "8"
          ],
          "correctIndex": 2,
          "hint": "Find S₁ (which equals a₁) and S₂ (which equals a₁ + a₂), then calculate d = a₂ - a₁.",
          "explanation": "S₁ = 3(1)² + 5(1) = 8 = a₁. S₂ = 3(2)² + 5(2) = 22 = a₁ + a₂, so a₂ = 22 - 8 = 14. Common difference d = 14 - 8 = 6.",
          "chapter": "Arithmetic Progressions",
          "topic": "Common Difference from Sₙ",
          "studyTip": "Compute a₁ = S₁ and a₂ = S₂ - S₁, or remember d is twice the coefficient of n² in Sₙ."
        },
        {
          "id": 11,
          "question": "In triangle ABC, DE is parallel to BC, intersecting AB at D and AC at E. If AD = 3 cm, DB = 6 cm, and AE = 4.5 cm, what is the length of AC?",
          "options": [
            "9 cm",
            "13.5 cm",
            "12 cm",
            "10.5 cm"
          ],
          "correctIndex": 1,
          "hint": "Apply the Basic Proportionality Theorem (AD/DB = AE/EC) and remember AC = AE + EC.",
          "explanation": "By BPT, 3/6 = 4.5/EC → 1/2 = 4.5/EC → EC = 9 cm. Therefore, AC = AE + EC = 4.5 + 9 = 13.5 cm.",
          "chapter": "Triangles",
          "topic": "Basic Proportionality Theorem",
          "studyTip": "Check whether the question asks for EC or the total side AC = AE + EC."
        },
        {
          "id": 12,
          "question": "Triangles ABC and DEF are similar with AB/DE = 2/3. If the perimeter of triangle ABC is 24 cm, what is the perimeter of triangle DEF?",
          "options": [
            "16 cm",
            "32 cm",
            "36 cm",
            "54 cm"
          ],
          "correctIndex": 2,
          "hint": "The ratio of perimeters of two similar triangles equals the ratio of their corresponding sides.",
          "explanation": "Perimeter(ABC) / Perimeter(DEF) = AB / DE → 24 / Perimeter(DEF) = 2 / 3 → Perimeter(DEF) = (24 × 3) / 2 = 36 cm.",
          "chapter": "Triangles",
          "topic": "Perimeters of Similar Triangles",
          "studyTip": "Perimeters of similar triangles scale linearly with corresponding sides (not squared like areas)."
        },
        {
          "id": 13,
          "question": "What is the distance of the point P(-6, 8) from the origin?",
          "options": [
            "2",
            "10",
            "14",
            "√28"
          ],
          "correctIndex": 1,
          "hint": "Distance of point (x, y) from the origin (0, 0) is √(x² + y²).",
          "explanation": "Distance = √((-6)² + 8²) = √(36 + 64) = √100 = 10 units.",
          "chapter": "Coordinate Geometry",
          "topic": "Distance from Origin",
          "studyTip": "Recognize Pythagorean triples like (6, 8, 10) for instant distance calculation."
        },
        {
          "id": 14,
          "question": "In what ratio does the x-axis divide the line segment joining the points A(3, -6) and B(5, 3)?",
          "options": [
            "1 : 2",
            "2 : 1",
            "3 : 5",
            "2 : 3"
          ],
          "correctIndex": 1,
          "hint": "Any point on the x-axis has y-coordinate equal to 0. Use the section formula for the y-coordinate.",
          "explanation": "Let the ratio be k : 1. Setting y = 0 in the section formula: (3k + 1(-6)) / (k + 1) = 0 → 3k - 6 = 0 → k = 2. Hence, the ratio is 2 : 1.",
          "chapter": "Coordinate Geometry",
          "topic": "Section Formula & Axis Division",
          "studyTip": "On the x-axis y = 0; on the y-axis x = 0."
        },
        {
          "id": 15,
          "question": "If sin A = 3/5, where A is an acute angle, what is the value of tan A + sec A?",
          "options": [
            "2",
            "4/3",
            "5/4",
            "3/2"
          ],
          "correctIndex": 0,
          "hint": "Use a right triangle with opposite side = 3 and hypotenuse = 5 to find the adjacent side.",
          "explanation": "Adjacent side = √(5² - 3²) = √16 = 4. Thus, tan A = 3/4 and sec A = 5/4. Adding them gives 3/4 + 5/4 = 8/4 = 2.",
          "chapter": "Introduction to Trigonometry",
          "topic": "Trigonometric Ratios from Triangle",
          "studyTip": "Use Pythagoras theorem on a right triangle to find the missing side before writing ratios."
        },
        {
          "id": 16,
          "question": "What is the value of (sin 30° + tan 45° - cosec 60°) / (sec 30° + cos 60° + cot 45°)?",
          "options": [
            "1",
            "(43 - 24√3) / 11",
            "(3√3 - 4) / (3√3 + 4)",
            "0"
          ],
          "correctIndex": 2,
          "hint": "Substitute standard trigonometric values: sin 30° = cos 60° = 1/2, tan 45° = cot 45° = 1, and cosec 60° = sec 30° = 2/√3.",
          "explanation": "Numerator = 1/2 + 1 - 2/√3 = 3/2 - 2/√3 = (3√3 - 4)/(2√3). Denominator = 2/√3 + 1/2 + 1 = 3/2 + 2/√3 = (3√3 + 4)/(2√3). Dividing gives (3√3 - 4)/(3√3 + 4).",
          "chapter": "Introduction to Trigonometry",
          "topic": "Standard Angle Trigonometric Values",
          "studyTip": "Keep exact surd forms (like 2/√3) until the numerator and denominator share a common factor."
        },
        {
          "id": 17,
          "question": "Simplify: 9 sec²A - 9 tan²A.",
          "options": [
            "1",
            "9",
            "8",
            "0"
          ],
          "correctIndex": 1,
          "hint": "Factor out 9 and apply the identity 1 + tan²A = sec²A.",
          "explanation": "9 sec²A - 9 tan²A = 9(sec²A - tan²A) = 9(1) = 9.",
          "chapter": "Introduction to Trigonometry",
          "topic": "Fundamental Trigonometric Identities",
          "studyTip": "Remember sec²A - tan²A = 1 and cosec²A - cot²A = 1."
        },
        {
          "id": 18,
          "question": "A tower stands vertically on the ground. From a point on the ground 15 m away from the foot of the tower, the angle of elevation of the top of the tower is 60°. What is the height of the tower?",
          "options": [
            "15 m",
            "15√3 m",
            "5√3 m",
            "30 m"
          ],
          "correctIndex": 1,
          "hint": "Use tan 60° = Opposite / Adjacent = Height / Distance.",
          "explanation": "tan 60° = h / 15 → √3 = h / 15 → h = 15√3 m.",
          "chapter": "Applications of Trigonometry",
          "topic": "Heights and Distances (Angle of Elevation)",
          "studyTip": "Use tan θ when relating vertical height (opposite) to horizontal ground distance (adjacent)."
        },
        {
          "id": 19,
          "question": "From an external point P, two tangents PA and PB are drawn to a circle with center O. If angle APB = 70°, what is the measure of angle AOB?",
          "options": [
            "70°",
            "90°",
            "110°",
            "140°"
          ],
          "correctIndex": 2,
          "hint": "The angle between two tangents from an external point and the angle subtended by the line segment joining the points of contact at the center are supplementary.",
          "explanation": "In quadrilateral OAPB, angle OAP = angle OBP = 90°. Therefore, angle AOB + angle APB = 180° → angle AOB = 180° - 70° = 110°.",
          "chapter": "Circles",
          "topic": "Angle Between Tangents and Central Angle",
          "studyTip": "Angle between tangents and central angle are always supplementary (sum to 180°)."
        },
        {
          "id": 20,
          "question": "A tangent PQ at a point P of a circle of radius 5 cm meets a line through the center O at a point Q so that OQ = 13 cm. What is the length of PQ?",
          "options": [
            "8 cm",
            "12 cm",
            "√194 cm",
            "18 cm"
          ],
          "correctIndex": 1,
          "hint": "The tangent is perpendicular to the radius at the point of contact, forming a right triangle OPQ.",
          "explanation": "By Pythagoras' theorem in right triangle OPQ, OQ² = OP² + PQ² → 13² = 5² + PQ² → PQ² = 169 - 25 = 144 → PQ = 12 cm.",
          "chapter": "Circles",
          "topic": "Radius Perpendicular to Tangent",
          "studyTip": "Remember OQ is the hypotenuse because the right angle is at the point of contact P."
        },
        {
          "id": 21,
          "question": "What is the area of a sector of a circle with radius 6 cm if the angle of the sector is 60°? (Use π = 22/7)",
          "options": [
            "132/7 cm²",
            "66/7 cm²",
            "22/7 cm²",
            "264/7 cm²"
          ],
          "correctIndex": 0,
          "hint": "Area of sector = (θ / 360°) × πr².",
          "explanation": "Area = (60° / 360°) × (22/7) × 6² = (1/6) × (22/7) × 36 = (22 × 6)/7 = 132/7 cm².",
          "chapter": "Areas Related to Circles",
          "topic": "Area of a Sector",
          "studyTip": "Simplify θ / 360° first (60/360 = 1/6) before multiplying πr²."
        },
        {
          "id": 22,
          "question": "A solid cone of height 24 cm and base radius 6 cm is melted and recast into a solid sphere. What is the radius of the sphere?",
          "options": [
            "4 cm",
            "6 cm",
            "8 cm",
            "12 cm"
          ],
          "correctIndex": 1,
          "hint": "Equate the volume of the cone ((1/3)πr²h) to the volume of the sphere ((4/3)πR³).",
          "explanation": "(1/3)π(6)²(24) = (4/3)πR³ → 36 × 24 = 4R³ → R³ = 36 × 6 = 216 → R = 6 cm.",
          "chapter": "Surface Areas and Volumes",
          "topic": "Volume Conservation (Cone to Sphere)",
          "studyTip": "Cancel π/3 on both sides when equating cone and sphere volumes."
        },
        {
          "id": 23,
          "question": "A medicine capsule is in the shape of a cylinder with two hemispheres stuck to each of its ends. If the total length of the capsule is 14 mm and its diameter is 5 mm, what is its total surface area? (Use π = 22/7)",
          "options": [
            "110 mm²",
            "165 mm²",
            "220 mm²",
            "275 mm²"
          ],
          "correctIndex": 2,
          "hint": "Total surface area = CSA of cylinder + 2 × CSA of hemisphere, where cylinder height = total length - 2 × radius.",
          "explanation": "Radius r = 2.5 mm. Length of cylindrical part h = 14 - (2.5 + 2.5) = 9 mm. Total surface area = 2πrh + 2(2πr²) = 2πr(h + 2r) = 2 × (22/7) × 2.5 × (9 + 5) = (110/7) × 14 = 220 mm².",
          "chapter": "Surface Areas and Volumes",
          "topic": "Surface Area of Combined Solids",
          "studyTip": "Subtract both hemispherical radii from total capsule length to get the cylinder's height h."
        },
        {
          "id": 24,
          "question": "For a frequency distribution, if the Mean is 24 and the Median is 26, what is the Mode using the empirical relationship?",
          "options": [
            "28",
            "30",
            "25",
            "32"
          ],
          "correctIndex": 1,
          "hint": "Use the empirical formula: 3 Median = Mode + 2 Mean.",
          "explanation": "Mode = 3 Median - 2 Mean = 3(26) - 2(24) = 78 - 48 = 30.",
          "chapter": "Statistics",
          "topic": "Empirical Formula (Mode, Median, Mean)",
          "studyTip": "Memorize: Mode = 3 Median - 2 Mean."
        },
        {
          "id": 25,
          "question": "Two fair coins are tossed simultaneously. What is the probability of getting at least one head?",
          "options": [
            "1/4",
            "1/2",
            "3/4",
            "1"
          ],
          "correctIndex": 2,
          "hint": "List all 4 equally likely outcomes: HH, HT, TH, TT.",
          "explanation": "Out of 4 total outcomes (HH, HT, TH, TT), 3 outcomes (HH, HT, TH) have at least one head. Thus, P(at least one head) = 3/4.",
          "chapter": "Probability",
          "topic": "Coin Toss Sample Space",
          "studyTip": "'At least one head' includes both 1 head and 2 heads (or compute 1 - P(no heads))."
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
          "question": "An object is placed at a distance of 30 cm in front of a concave mirror of focal length 15 cm. Where will the image be formed and what is its nature?",
          "options": [
            "30 cm in front of the mirror; real, inverted, and same size",
            "30 cm behind the mirror; virtual, erect, and magnified",
            "15 cm in front of the mirror; real, inverted, and diminished",
            "At infinity; real and highly magnified"
          ],
          "correctIndex": 0,
          "hint": "Notice that u = -30 cm is equal to 2f (the center of curvature C).",
          "explanation": "Since f = -15 cm, center of curvature C = 2f = -30 cm. When an object is placed at C of a concave mirror, a real, inverted image of the exact same size is formed at C (30 cm in front of the mirror).",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Concave Mirror Image at C (2F)",
          "studyTip": "At u = -2f on a concave mirror, image forms at v = -2f with m = -1 (real, inverted, same size)."
        },
        {
          "id": 2,
          "question": "Which mirror is universally used as a rear-view (wing) mirror in vehicles, and why?",
          "options": [
            "Concave mirror, because it forms magnified images",
            "Convex mirror, because it always forms an erect, diminished image and provides a wider field of view",
            "Plane mirror, because it shows the exact distance of vehicles",
            "Concave mirror, because it converges parallel light rays"
          ],
          "correctIndex": 1,
          "hint": "Drivers need to see a large area of traffic behind them upright.",
          "explanation": "Convex mirrors curve outward, giving a much wider field of view than plane mirrors while always producing virtual, erect, and diminished images regardless of object distance.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Uses of Convex Mirrors",
          "studyTip": "Convex mirror = wide field of view + always virtual, erect, diminished image."
        },
        {
          "id": 3,
          "question": "The refractive index of diamond is 2.42. What does this statement mean?",
          "options": [
            "The speed of light in diamond is 2.42 times faster than in vacuum",
            "The speed of light in vacuum is 2.42 times the speed of light in diamond",
            "Light bends away from the normal when entering diamond from air",
            "The critical angle of diamond is 2.42°"
          ],
          "correctIndex": 1,
          "hint": "Absolute refractive index n = c / v, where c is speed of light in vacuum and v is speed in the medium.",
          "explanation": "Since n = c / v = 2.42, the speed of light in diamond (v = c / 2.42) is reduced by a factor of 2.42 compared to its speed in vacuum/air.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Absolute Refractive Index Meaning",
          "studyTip": "Interpret n = c/v as the ratio of speed of light in vacuum to speed of light in the medium."
        },
        {
          "id": 4,
          "question": "A doctor prescribes a corrective lens of power -2.5 D. What is the focal length and nature of this lens?",
          "options": [
            "+40 cm, convex lens",
            "-40 cm, concave lens",
            "-25 cm, concave lens",
            "+25 cm, convex lens"
          ],
          "correctIndex": 1,
          "hint": "Power P (in dioptres) = 1 / f (in meters), and negative power indicates a diverging lens.",
          "explanation": "f = 1 / P = 1 / (-2.5) = -0.4 m = -40 cm. A negative focal length indicates a concave (diverging) lens.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Power and Focal Length of Lens",
          "studyTip": "Always convert focal length f from meters to centimeters (× 100) when using P = 1/f."
        },
        {
          "id": 5,
          "question": "An object 5 cm high is placed 20 cm in front of a convex lens of focal length 10 cm. What is the magnification produced by the lens?",
          "options": [
            "+1",
            "-1",
            "-2",
            "+2"
          ],
          "correctIndex": 1,
          "hint": "Use the lens formula 1/f = 1/v - 1/u with u = -20 cm and f = +10 cm, then calculate m = v/u.",
          "explanation": "1/10 = 1/v - 1/(-20) → 1/v = 1/10 - 1/20 = 1/20 → v = +20 cm. Magnification m = v / u = 20 / (-20) = -1 (real, inverted, same size).",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Lens Formula & Magnification",
          "studyTip": "Watch sign convention: lens magnification is m = +v/u (whereas mirror magnification is m = -v/u)."
        },
        {
          "id": 6,
          "question": "A student sitting on the last bench can read the letters written on the blackboard clearly, but is unable to read the words printed in a book held at 25 cm. Which eye defect does the student have, and how is it corrected?",
          "options": [
            "Myopia; corrected using a concave lens",
            "Hypermetropia; corrected using a convex lens",
            "Presbyopia; corrected using a cylindrical lens",
            "Cataract; corrected using a prism"
          ],
          "correctIndex": 1,
          "hint": "Clear distant vision with blurred near vision is farsightedness.",
          "explanation": "In hypermetropia (farsightedness), light rays from a nearby object focus behind the retina. A converging (convex) lens provides the extra focusing power needed to form the image on the retina.",
          "chapter": "Human Eye and Colourful World",
          "topic": "Hypermetropia & Correction",
          "studyTip": "Myopia (cannot see far) -> Concave lens; Hypermetropia (cannot see near) -> Convex lens."
        },
        {
          "id": 7,
          "question": "Why does the clear sky appear blue to an observer on Earth?",
          "options": [
            "Blue light is absorbed most strongly by ozone",
            "Fine atmospheric particles scatter shorter-wavelength blue light much more strongly than red light",
            "Oceans reflect blue light onto the atmosphere",
            "Sun emits predominantly blue wavelengths"
          ],
          "correctIndex": 1,
          "hint": "Rayleigh scattering is inversely proportional to the fourth power of wavelength.",
          "explanation": "Air molecules and fine particles in the atmosphere are smaller than the wavelength of visible light and scatter shorter wavelengths (blue/violet) far more effectively than longer wavelengths (red).",
          "chapter": "Human Eye and Colourful World",
          "topic": "Scattering of Light (Blue Sky)",
          "studyTip": "Shorter wavelengths (blue) scatter most strongly off fine atmospheric molecules."
        },
        {
          "id": 8,
          "question": "When white light passes through a triangular glass prism, which color deviates the least and which deviates the most?",
          "options": [
            "Violet deviates least; Red deviates most",
            "Red deviates least; Violet deviates most",
            "Green deviates least; Yellow deviates most",
            "Blue deviates least; Orange deviates most"
          ],
          "correctIndex": 1,
          "hint": "Longer wavelengths travel faster in glass and bend less than shorter wavelengths.",
          "explanation": "Red light has the longest wavelength in the visible spectrum and experiences the lowest refractive index in glass, so it bends the least, while violet bends the most.",
          "chapter": "Human Eye and Colourful World",
          "topic": "Dispersion Through Glass Prism",
          "studyTip": "VIBGYOR order from most bent to least bent: Violet (most) -> Red (least)."
        },
        {
          "id": 9,
          "question": "Why do stars appear to twinkle at night while planets do not?",
          "options": [
            "Stars emit intermittent pulses of light, whereas planets shine steadily",
            "Stars act as point sources whose light undergoes continuous atmospheric refraction; planets act as extended sources averaging out the variations",
            "Planets are outside Earth's atmosphere",
            "Starlight is scattered completely before reaching Earth"
          ],
          "correctIndex": 1,
          "hint": "Compare the apparent angular size of distant stars versus much closer planets.",
          "explanation": "Because stars are extremely far away, they behave like point-sized sources of light, so fluctuating atmospheric refractive indices cause their apparent brightness to flicker. Planets are closer and act like a collection of many point sources whose total brightness averages to zero net variation.",
          "chapter": "Human Eye and Colourful World",
          "topic": "Atmospheric Refraction (Twinkling of Stars)",
          "studyTip": "Point source (stars) -> twinkling; extended source / collection of point sources (planets) -> no twinkling."
        },
        {
          "id": 10,
          "question": "How many electrons constitute 1 coulomb of electric charge? (Charge on one electron = 1.6 × 10⁻¹⁹ C)",
          "options": [
            "6.25 × 10¹⁸ electrons",
            "1.6 × 10¹⁹ electrons",
            "6.25 × 10¹⁹ electrons",
            "3.2 × 10¹⁸ electrons"
          ],
          "correctIndex": 0,
          "hint": "Use Q = n × e, so n = 1 / (1.6 × 10⁻¹⁹).",
          "explanation": "n = Q / e = 1 / (1.6 × 10⁻¹⁹) = 0.625 × 10¹⁹ = 6.25 × 10¹⁸ electrons.",
          "chapter": "Electricity",
          "topic": "Quantization of Electric Charge",
          "studyTip": "Remember 1 C = 6.25 × 10¹⁸ electrons (from n = Q/e)."
        },
        {
          "id": 11,
          "question": "How much work is done in moving a charge of 3 C across two points having a potential difference of 12 V?",
          "options": [
            "4 J",
            "15 J",
            "36 J",
            "0.25 J"
          ],
          "correctIndex": 2,
          "hint": "Potential difference V = Work done (W) / Charge (Q).",
          "explanation": "W = V × Q = 12 V × 3 C = 36 J.",
          "chapter": "Electricity",
          "topic": "Electric Potential Difference & Work",
          "studyTip": "Use W = V × Q; make sure Q is in coulombs and V is in volts to get joules."
        },
        {
          "id": 12,
          "question": "A cylindrical copper wire of length L and cross-sectional area A has resistance R. If the wire is stretched uniformly so that its length becomes 2L (with volume remaining constant), what will its new resistance be?",
          "options": [
            "R",
            "2R",
            "4R",
            "R/2"
          ],
          "correctIndex": 2,
          "hint": "When length doubles at constant volume, cross-sectional area becomes A/2. Use R = ρL/A.",
          "explanation": "Volume V = L × A = (2L) × A' → A' = A/2. New resistance R' = ρ(2L) / (A/2) = 4(ρL/A) = 4R.",
          "chapter": "Electricity",
          "topic": "Resistance & Stretching of Wire",
          "studyTip": "When a wire is stretched n times in length, area becomes A/n and resistance increases n² times."
        },
        {
          "id": 13,
          "question": "Three resistors of 2 Ω, 3 Ω, and 6 Ω are connected in parallel. What is their equivalent resistance?",
          "options": [
            "11 Ω",
            "1 Ω",
            "0.5 Ω",
            "2 Ω"
          ],
          "correctIndex": 1,
          "hint": "Use 1/Rₚ = 1/R₁ + 1/R₂ + 1/R₃.",
          "explanation": "1/Rₚ = 1/2 + 1/3 + 1/6 = (3 + 2 + 1)/6 = 6/6 = 1 → Rₚ = 1 Ω.",
          "chapter": "Electricity",
          "topic": "Resistors in Parallel",
          "studyTip": "Remember to take the reciprocal of 1/Rₚ at the end, and check Rₚ is smaller than the smallest resistor."
        },
        {
          "id": 14,
          "question": "An electric heater of resistance 10 Ω draws a current of 5 A for 2 minutes. How much heat energy is produced?",
          "options": [
            "500 J",
            "3,000 J",
            "30,000 J",
            "15,000 J"
          ],
          "correctIndex": 2,
          "hint": "Convert time into seconds (2 min = 120 s) and apply Joule's law H = I²Rt.",
          "explanation": "H = I²Rt = (5)² × 10 × 120 = 25 × 10 × 120 = 30,000 J (or 30 kJ).",
          "chapter": "Electricity",
          "topic": "Joule's Law of Heating",
          "studyTip": "Always convert minutes into seconds (t × 60) before substituting into H = I²Rt."
        },
        {
          "id": 15,
          "question": "An electric bulb is rated 220 V and 100 W. When it is operated on 110 V, what will be the power consumed?",
          "options": [
            "100 W",
            "75 W",
            "50 W",
            "25 W"
          ],
          "correctIndex": 3,
          "hint": "First find the bulb's fixed resistance using R = V² / P, then calculate P' = V'² / R.",
          "explanation": "Resistance of bulb R = 220² / 100 = 484 Ω. At 110 V, power consumed P' = 110² / 484 = 12,100 / 484 = 25 W.",
          "chapter": "Electricity",
          "topic": "Electric Power & Voltage Rating",
          "studyTip": "Since P ∝ V² for a fixed resistance, halving the voltage reduces power to 1/4th."
        },
        {
          "id": 16,
          "question": "How many joules are equivalent to 1 kilowatt-hour (1 kWh), the commercial unit of electrical energy?",
          "options": [
            "3.6 × 10⁵ J",
            "3.6 × 10⁶ J",
            "3.6 × 10³ J",
            "3.6 × 10⁷ J"
          ],
          "correctIndex": 1,
          "hint": "Multiply 1000 watts by 3600 seconds.",
          "explanation": "1 kWh = 1000 W × 3600 s = 3,600,000 J = 3.6 × 10⁶ J.",
          "chapter": "Electricity",
          "topic": "Commercial Unit of Electrical Energy",
          "studyTip": "1 unit (1 kWh) = 1000 J/s × 3600 s = 3.6 × 10⁶ J."
        },
        {
          "id": 17,
          "question": "Why is tungsten used almost exclusively for the filament of incandescent electric lamps, while alloys like nichrome are used in heating elements?",
          "options": [
            "Tungsten has very low melting point; nichrome oxidizes quickly",
            "Tungsten has an extremely high melting point (3380 °C); nichrome has high resistivity and does not oxidize easily at high temperatures",
            "Both have zero electrical resistance",
            "Tungsten is a liquid at room temperature"
          ],
          "correctIndex": 1,
          "hint": "Filaments must glow white-hot without melting, whereas heating coils must resist burning in air.",
          "explanation": "Tungsten withstands temperatures around 2500–3000 °C without melting, while nichrome has higher resistivity than pure metals and resists oxidation when red-hot.",
          "chapter": "Electricity",
          "topic": "Practical Applications of Heating Effect",
          "studyTip": "Tungsten = high melting point (3380 °C); Alloys like nichrome = high resistivity + non-oxidizing."
        },
        {
          "id": 18,
          "question": "Why do two magnetic field lines never intersect each other?",
          "options": [
            "Magnetic fields cancel out completely at every point",
            "If they intersected, a compass needle at that point would point in two directions simultaneously, which is impossible",
            "Magnetic field lines always travel in straight parallel paths",
            "Magnetic poles attract each other"
          ],
          "correctIndex": 1,
          "hint": "The tangent at any point on a magnetic field line gives the unique direction of the net magnetic field.",
          "explanation": "At any given location in space, the resultant magnetic field has a single unique direction; an intersection would imply two different directions at the same point.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Properties of Magnetic Field Lines",
          "studyTip": "Non-intersection follows directly from the uniqueness of magnetic field direction at any point."
        },
        {
          "id": 19,
          "question": "A current-carrying straight wire is held vertically with current flowing upward. According to Maxwell's right-hand thumb rule, what is the direction of the magnetic field lines viewed from above?",
          "options": [
            "Clockwise",
            "Anticlockwise",
            "Vertically upward",
            "Vertically downward"
          ],
          "correctIndex": 1,
          "hint": "Point your right-hand thumb upward in the direction of current and observe the curl of your fingers.",
          "explanation": "With the right thumb pointing upward along the current, the fingers curl in an anticlockwise direction around the wire when viewed from above.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Right-Hand Thumb Rule",
          "studyTip": "Thumb = current direction; curled fingers = magnetic field circle direction."
        },
        {
          "id": 20,
          "question": "What is the pattern of magnetic field lines inside a long current-carrying solenoid?",
          "options": [
            "Concentric circles centered on the axis",
            "Parallel straight lines, indicating a uniform magnetic field at all points inside",
            "Radial lines pointing outward from the center",
            "Zero magnetic field inside"
          ],
          "correctIndex": 1,
          "hint": "A long solenoid acts like a bar magnet with uniform field strength in its core.",
          "explanation": "Inside a current-carrying solenoid, the magnetic field lines are parallel and equally spaced straight lines, showing that the magnetic field is uniform throughout the interior.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Magnetic Field of a Solenoid",
          "studyTip": "Inside a solenoid, parallel equidistant lines mean uniform magnetic field."
        },
        {
          "id": 21,
          "question": "An electron enters a uniform magnetic field at right angles to it: the magnetic field is directed from left to right, and the electron moves vertically downward. According to Fleming's left-hand rule, in which direction does the force act on the electron?",
          "options": [
            "To the left",
            "To the right",
            "Out of the page (toward the viewer)",
            "Into the page (away from the viewer)"
          ],
          "correctIndex": 3,
          "hint": "Remember that conventional current direction is opposite to the motion of negatively charged electrons (so current is vertically upward).",
          "explanation": "Point the forefinger (field) to the right and the middle finger (conventional current, opposite to downward electron motion) upward; the thumb (force) points into the page.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Fleming's Left-Hand Rule",
          "studyTip": "Always reverse the electron's velocity direction to get conventional current before applying Fleming's left-hand rule."
        },
        {
          "id": 22,
          "question": "In Indian domestic electric circuits, what are the standard insulation colors of the live, neutral, and earth wires respectively, and what is the potential difference between live and neutral wires?",
          "options": [
            "Red, Black, Green; 220 V",
            "Black, Red, Green; 110 V",
            "Green, Red, Black; 220 V",
            "Red, Green, Black; 440 V"
          ],
          "correctIndex": 0,
          "hint": "Live carries high potential, neutral completes the circuit at 0 V, and earth provides safety grounding.",
          "explanation": "Standard Indian domestic wiring uses red (or brown) for the live wire, black (or blue) for the neutral wire, and green (or yellow-green) for the earth wire, operating at 220 V AC (50 Hz).",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Domestic Electric Circuits & Color Coding",
          "studyTip": "Live = Red (220 V), Neutral = Black (0 V), Earth = Green."
        },
        {
          "id": 23,
          "question": "What is the primary safety function of the earth wire connected to the metallic body of appliances like electric irons and toasters?",
          "options": [
            "To reduce electricity consumption",
            "To provide a low-resistance conducting path so any leaked current flows to the ground, preventing severe electric shock",
            "To step down the voltage from 220 V to 110 V",
            "To stabilize alternating current frequency"
          ],
          "correctIndex": 1,
          "hint": "If the live wire accidentally touches the metallic casing, the user must not become the path to ground.",
          "explanation": "The earth wire keeps the appliance's metallic casing at earth potential (0 V) and triggers a surge of current that blows the fuse if a live fault occurs.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Earthing & Electrical Safety",
          "studyTip": "Earthing provides a low-resistance path to ground so metallic bodies never stay at 220 V."
        },
        {
          "id": 24,
          "question": "How is an electric fuse connected in a household circuit, and on which physical principle does it operate?",
          "options": [
            "In parallel with the live wire; magnetic effect of current",
            "In series with the live wire; Joule's heating effect of electric current",
            "In series with the neutral wire; chemical effect of current",
            "In parallel with the earth wire; electromagnetic induction"
          ],
          "correctIndex": 1,
          "hint": "To cut off power completely to an appliance during overloading or short-circuiting, it must break the incoming live path.",
          "explanation": "A fuse wire (low melting point alloy) is connected in series with the live wire; when current exceeds the safe limit, I²Rt heating melts the wire and breaks the circuit.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Electric Fuse & Circuit Protection",
          "studyTip": "Fuses are always placed in SERIES with the LIVE wire and melt by Joule's heating."
        },
        {
          "id": 25,
          "question": "Which of the following correctly describes the image formed by a concave lens for any finite position of a real object?",
          "options": [
            "Real, inverted, and diminished",
            "Virtual, erect, and diminished",
            "Virtual, erect, and magnified",
            "Real, erect, and same size"
          ],
          "correctIndex": 1,
          "hint": "Diverging lenses always refract rays outward so they appear to diverge from a point between the optical center and principal focus.",
          "explanation": "Regardless of where a real object is placed in front of a concave lens, the refracted rays always diverge, forming a virtual, erect, and diminished image on the same side as the object.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Image Formation by Concave Lens",
          "studyTip": "Both convex mirrors and concave lenses always produce virtual, erect, and diminished images of real objects."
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
          "question": "What are the stoichiometric coefficients x, y, and z in the balanced chemical equation: x Fe + y H₂O → Fe₃O₄ + z H₂?",
          "options": [
            "x = 3, y = 4, z = 4",
            "x = 3, y = 2, z = 2",
            "x = 2, y = 4, z = 4",
            "x = 3, y = 4, z = 2"
          ],
          "correctIndex": 0,
          "hint": "Balance iron (Fe) and oxygen (O) atoms first, then balance hydrogen (H).",
          "explanation": "To get 3 Fe and 4 O in Fe₃O₄, we need 3 Fe and 4 H₂O on the left, which produces 4 H₂ on the right: 3Fe + 4H₂O → Fe₃O₄ + 4H₂.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Balancing Chemical Equations",
          "studyTip": "Balance the compound with the largest number of atoms (Fe₃O₄) first."
        },
        {
          "id": 2,
          "question": "When lead nitrate powder is heated strongly in a dry boiling tube, brown fumes are emitted. These brown fumes consist of:",
          "options": [
            "Oxygen gas (O₂)",
            "Nitrogen dioxide gas (NO₂)",
            "Lead oxide vapor (PbO)",
            "Nitrous oxide gas (N₂O)"
          ],
          "correctIndex": 1,
          "hint": "Thermal decomposition of Pb(NO₃)₂ yields yellow PbO, O₂, and a reddish-brown acidic oxide gas.",
          "explanation": "2Pb(NO₃)₂(s) → 2PbO(s) + 4NO₂(g) + O₂(g). Nitrogen dioxide (NO₂) is responsible for the characteristic brown fumes.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Thermal Decomposition of Lead Nitrate",
          "studyTip": "Memorize products of heating Pb(NO₃)₂: yellow PbO residue, brown NO₂ fumes, and O₂ gas."
        },
        {
          "id": 3,
          "question": "In the reaction MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂, which substance acts as the oxidizing agent?",
          "options": [
            "HCl",
            "MnO₂",
            "MnCl₂",
            "Cl₂"
          ],
          "correctIndex": 1,
          "hint": "An oxidizing agent gets reduced itself (loses oxygen or gains electrons) while oxidizing another reactant.",
          "explanation": "MnO₂ loses oxygen to form MnCl₂ (reduction), while it oxidizes HCl to Cl₂ (removal of hydrogen). Hence, MnO₂ is the oxidizing agent.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Redox Reactions & Oxidizing Agents",
          "studyTip": "The substance that gets reduced is always the oxidizing agent."
        },
        {
          "id": 4,
          "question": "Which chemical reaction is used in black-and-white photography and involves photolytic decomposition?",
          "options": [
            "2AgBr(s) → 2Ag(s) + Br₂(g)",
            "CaCO₃(s) → CaO(s) + CO₂(g)",
            "2H₂O(l) → 2H₂(g) + O₂(g)",
            "Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s)"
          ],
          "correctIndex": 0,
          "hint": "Silver halides decompose upon exposure to sunlight.",
          "explanation": "Silver bromide (AgBr) decomposes into grey metallic silver and bromine gas in the presence of sunlight, forming the basis of black-and-white photography.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Photolytic Decomposition",
          "studyTip": "Both AgCl and AgBr undergo photolytic decomposition in sunlight used in black-and-white photography."
        },
        {
          "id": 5,
          "question": "A solution turns red litmus blue. Its pH is most likely to be:",
          "options": [
            "1",
            "4",
            "5",
            "10"
          ],
          "correctIndex": 3,
          "hint": "Solutions that turn red litmus blue are basic, having a pH greater than 7.",
          "explanation": "Basic solutions have pH values between 7 and 14. Among the options, only 10 represents a basic solution.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Litmus Indicator & pH Scale",
          "studyTip": "Red litmus -> Blue means Base (pH > 7); Blue litmus -> Red means Acid (pH < 7)."
        },
        {
          "id": 6,
          "question": "Tooth enamel starts corroding when the pH inside the mouth falls below:",
          "options": [
            "7.0",
            "6.5",
            "5.5",
            "8.0"
          ],
          "correctIndex": 2,
          "hint": "Bacteria produce acids by degrading leftover sugars after meals, lowering the mouth's pH.",
          "explanation": "Tooth enamel (calcium hydroxyapatite) is the hardest substance in the body, but it corrodes when mouth pH drops below 5.5.",
          "chapter": "Acids, Bases and Salts",
          "topic": "pH in Everyday Life (Tooth Decay)",
          "studyTip": "Remember the threshold pH 5.5 for tooth decay and pH 5.6 for acid rain."
        },
        {
          "id": 7,
          "question": "Which gas is evolved at the anode during the electrolysis of brine (aqueous sodium chloride) in the chlor-alkali process?",
          "options": [
            "Hydrogen (H₂)",
            "Chlorine (Cl₂)",
            "Oxygen (O₂)",
            "Nitrogen (N₂)"
          ],
          "correctIndex": 1,
          "hint": "Negatively charged chloride ions (Cl⁻) migrate toward the positively charged electrode (anode).",
          "explanation": "During brine electrolysis (2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂), chlorine gas is liberated at the anode, hydrogen gas at the cathode, and NaOH forms near the cathode.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Chlor-Alkali Process",
          "studyTip": "Anode (+) collects Cl₂; Cathode (-) collects H₂ and forms NaOH nearby."
        },
        {
          "id": 8,
          "question": "What is the chemical formula of Plaster of Paris, and why must it be stored in a moisture-proof container?",
          "options": [
            "CaSO₄·2H₂O; it evaporates easily",
            "CaSO₄·½H₂O; it absorbs moisture to form hard solid gypsum",
            "CaOCl₂; it releases chlorine on exposure to air",
            "Na₂CO₃·10H₂O; it loses water of crystallization"
          ],
          "correctIndex": 1,
          "hint": "Heating gypsum at 373 K removes three-fourths of its water of crystallization.",
          "explanation": "Plaster of Paris (calcium sulfate hemihydrate, CaSO₄·½H₂O) reacts with moisture to set into a hard mass of gypsum (CaSO₄·2H₂O), rendering it useless for molding.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Plaster of Paris & Gypsum",
          "studyTip": "CaSO₄·½H₂O + 1½H₂O -> CaSO₄·2H₂O (Gypsum)."
        },
        {
          "id": 9,
          "question": "Which of the following pairs of reactants will undergo a displacement reaction?",
          "options": [
            "NaCl solution and copper metal",
            "MgCl₂ solution and aluminium metal",
            "FeSO₄ solution and silver metal",
            "AgNO₃ solution and copper metal"
          ],
          "correctIndex": 3,
          "hint": "A more reactive metal displaces a less reactive metal from its salt solution.",
          "explanation": "Copper is placed above silver in the reactivity series, so copper displaces silver from silver nitrate: Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag.",
          "chapter": "Metals and Non-metals",
          "topic": "Reactivity Series & Displacement",
          "studyTip": "Check the reactivity series: K > Na > Ca > Mg > Al > Zn > Fe > Pb > H > Cu > Hg > Ag > Au."
        },
        {
          "id": 10,
          "question": "Which of the following metal oxides is amphoteric in nature (reacts with both acids and bases to produce salt and water)?",
          "options": [
            "Na₂O",
            "CaO",
            "Al₂O₃",
            "MgO"
          ],
          "correctIndex": 2,
          "hint": "Aluminium and zinc oxides show both acidic and basic behavior.",
          "explanation": "Aluminium oxide (Al₂O₃) reacts with HCl to form AlCl₃ + H₂O, and reacts with NaOH to form sodium aluminate (NaAlO₂) + H₂O.",
          "chapter": "Metals and Non-metals",
          "topic": "Amphoteric Oxides",
          "studyTip": "Memorize the two classic NCERT amphoteric oxides: Al₂O₃ and ZnO."
        },
        {
          "id": 11,
          "question": "Which non-metal is lustrous, and which metal exists as a liquid at room temperature?",
          "options": [
            "Sulfur; Sodium",
            "Iodine; Mercury",
            "Carbon; Iron",
            "Phosphorus; Gallium"
          ],
          "correctIndex": 1,
          "hint": "Both are classic exceptions to the general physical properties of non-metals and metals.",
          "explanation": "Iodine is a non-metal with a shiny metallic luster, while mercury is the only metal that is liquid at room temperature (25 °C).",
          "chapter": "Metals and Non-metals",
          "topic": "Physical Property Exceptions",
          "studyTip": "Key NCERT exceptions: Iodine (lustrous non-metal), Mercury (liquid metal), Bromine (liquid non-metal)."
        },
        {
          "id": 12,
          "question": "What happens during the roasting of a sulfide ore such as zinc blende (ZnS)?",
          "options": [
            "It is heated strongly in the absence of air to form zinc oxide",
            "It is heated strongly in excess air to convert it into zinc oxide and sulfur dioxide",
            "It is reduced directly using carbon monoxide",
            "It is dissolved in dilute sulfuric acid"
          ],
          "correctIndex": 1,
          "hint": "Roasting applies to sulfide ores in the presence of excess oxygen; calcination applies to carbonate ores in limited air.",
          "explanation": "2ZnS(s) + 3O₂(g) → 2ZnO(s) + 2SO₂(g). Converting sulfide ores to oxides makes subsequent reduction with carbon much easier.",
          "chapter": "Metals and Non-metals",
          "topic": "Extraction of Metals (Roasting)",
          "studyTip": "Roasting = Sulfide ore + Excess O₂; Calcination = Carbonate ore + Limited air."
        },
        {
          "id": 13,
          "question": "Which reaction is known as the thermite reaction and is used to join railway tracks or cracked machine parts?",
          "options": [
            "Fe₂O₃(s) + 2Al(s) → 2Fe(l) + Al₂O₃(s) + Heat",
            "ZnO(s) + C(s) → Zn(s) + CO(g)",
            "3MnO₂(s) + 4Al(s) → 3Mn(l) + 2Al₂O₃(s) + Heat",
            "Cu₂S + 2Cu₂O → 6Cu + SO₂"
          ],
          "correctIndex": 0,
          "hint": "Aluminium displaces iron from iron(III) oxide in a highly exothermic reaction producing molten iron.",
          "explanation": "The reduction of iron(III) oxide by aluminium powder releases so much heat that the displaced iron is obtained in the molten state, welding the tracks together.",
          "chapter": "Metals and Non-metals",
          "topic": "Thermite Reaction",
          "studyTip": "Thermite uses Fe₂O₃ + Al to generate molten iron for welding railway tracks."
        },
        {
          "id": 14,
          "question": "During the electrolytic refining of impure copper, where is the pure copper strip connected and what collects below the anode?",
          "options": [
            "Pure copper at anode; gangue at cathode",
            "Pure copper at cathode; anode mud below anode",
            "Impure copper at cathode; slag below cathode",
            "Pure copper at cathode; pure gold at anode"
          ],
          "correctIndex": 1,
          "hint": "Pure metal deposits at the negative electrode, while insoluble noble metal impurities settle under the positive electrode.",
          "explanation": "Impure copper is made the anode and a thin strip of pure copper is the cathode. Pure Cu²⁺ ions deposit on the cathode, while insoluble impurities (gold, silver) settle as anode mud.",
          "chapter": "Metals and Non-metals",
          "topic": "Electrolytic Refining of Copper",
          "studyTip": "Impure metal = Anode; Thin pure metal = Cathode; Insoluble impurities = Anode mud."
        },
        {
          "id": 15,
          "question": "How many covalent bonds are present in a molecule of ethane (C₂H₆)?",
          "options": [
            "6",
            "7",
            "8",
            "5"
          ],
          "correctIndex": 1,
          "hint": "Count one single bond between the two carbon atoms plus the bonds between carbon and hydrogen atoms.",
          "explanation": "Ethane (CH₃–CH₃) has 1 C–C single covalent bond and 6 C–H single covalent bonds, making a total of 7 covalent bonds.",
          "chapter": "Carbon and its Compounds",
          "topic": "Covalent Bonding in Hydrocarbons",
          "studyTip": "Draw the electron-dot/structural formula and count every C–C and C–H dash."
        },
        {
          "id": 16,
          "question": "Which of the following belongs to the homologous series of alkynes?",
          "options": [
            "C₃H₈",
            "C₃H₆",
            "C₃H₄",
            "C₄H₁₀"
          ],
          "correctIndex": 2,
          "hint": "The general formula for alkynes is CₙH₂ₙ₋₂.",
          "explanation": "Substituting n = 3 into CₙH₂ₙ₋₂ gives C₃H₄ (propyne), which contains a carbon-carbon triple bond.",
          "chapter": "Carbon and its Compounds",
          "topic": "Homologous Series Formulas",
          "studyTip": "Alkanes: CₙH₂ₙ₊₂; Alkenes: CₙH₂ₙ; Alkynes: CₙH₂ₙ₋₂."
        },
        {
          "id": 17,
          "question": "What is the IUPAC name of the compound CH₃–CH₂–CHO?",
          "options": [
            "Propanol",
            "Propanone",
            "Propanal",
            "Propanoic acid"
          ],
          "correctIndex": 2,
          "hint": "Count the 3 carbon atoms and identify the –CHO functional group (aldehyde).",
          "explanation": "A 3-carbon alkane is propane; replacing '-e' with the aldehyde suffix '-al' gives propanal.",
          "chapter": "Carbon and its Compounds",
          "topic": "IUPAC Nomenclature of Functional Groups",
          "studyTip": "Remember suffixes: -OH (-ol), -CHO (-al), >C=O (-one), -COOH (-oic acid)."
        },
        {
          "id": 18,
          "question": "Which reagent is used to oxidize ethanol (CH₃CH₂OH) to ethanoic acid (CH₃COOH) upon heating?",
          "options": [
            "Concentrated H₂SO₄",
            "Alkaline KMnO₄ or acidified K₂Cr₂O₇",
            "Nickel catalyst with H₂",
            "Aqueous NaOH"
          ],
          "correctIndex": 1,
          "hint": "Strong oxidizing agents add oxygen to alcohols to convert them into carboxylic acids.",
          "explanation": "Alkaline potassium permanganate or acidified potassium dichromate supplies oxygen to oxidize primary alcohols into carboxylic acids.",
          "chapter": "Carbon and its Compounds",
          "topic": "Oxidation of Alcohols",
          "studyTip": "Alkaline KMnO₄ / acidified K₂Cr₂O₇ oxidizes ethanol -> ethanoic acid; conc. H₂SO₄ dehydrates ethanol -> ethene."
        },
        {
          "id": 19,
          "question": "Vegetable oils are converted into solid saturated fats (vanaspati ghee) by passing hydrogen gas in the presence of a nickel or palladium catalyst. This reaction is an example of:",
          "options": [
            "Substitution reaction",
            "Addition reaction (hydrogenation)",
            "Esterification reaction",
            "Saponification reaction"
          ],
          "correctIndex": 1,
          "hint": "Unsaturated hydrocarbons add hydrogen across double/triple bonds to become saturated.",
          "explanation": "Hydrogenation is an addition reaction in which unsaturated carbon chains add H₂ across C=C double bonds in the presence of a Ni/Pd catalyst.",
          "chapter": "Carbon and its Compounds",
          "topic": "Addition Reaction (Hydrogenation)",
          "studyTip": "Addition reactions occur in unsaturated hydrocarbons using Ni/Pd catalysts."
        },
        {
          "id": 20,
          "question": "When ethanol reacts with ethanoic acid in the presence of a few drops of concentrated H₂SO₄, a sweet-smelling compound is formed. What is this reaction called?",
          "options": [
            "Saponification",
            "Esterification",
            "Neutralization",
            "Fermentation"
          ],
          "correctIndex": 1,
          "hint": "Concentrated sulfuric acid acts as a dehydrating agent to form an ester.",
          "explanation": "CH₃COOH + CH₃CH₂OH → CH₃COOCH₂CH₃ (ethyl ethanoate, an ester) + H₂O. Esters have fruity/sweet smells and are used in perfumes and flavorings.",
          "chapter": "Carbon and its Compounds",
          "topic": "Esterification Reaction",
          "studyTip": "Acid + Alcohol -> Ester + Water (Esterification); Ester + NaOH -> Soap + Alcohol (Saponification)."
        },
        {
          "id": 21,
          "question": "Why do soaps fail to form lather easily in hard water and instead form an insoluble curdy precipitate (scum)?",
          "options": [
            "Hard water is strongly acidic and destroys soap molecules",
            "Soap reacts with calcium (Ca²⁺) and magnesium (Mg²⁺) ions in hard water to form insoluble salts",
            "Soap molecules evaporate in hard water",
            "Hard water contains excess sodium chloride"
          ],
          "correctIndex": 1,
          "hint": "Temporary and permanent hardness are caused by dissolved divalent metal ions.",
          "explanation": "Sodium or potassium salts of long-chain fatty acids (soaps) react with Ca²⁺ and Mg²⁺ ions present in hard water to form insoluble calcium/magnesium precipitates (scum).",
          "chapter": "Carbon and its Compounds",
          "topic": "Soaps in Hard Water",
          "studyTip": "Ca²⁺ and Mg²⁺ ions cause hardness and react with soap to precipitate scum."
        },
        {
          "id": 22,
          "question": "In a soap micelle, how are the hydrophilic (ionic) and hydrophobic (hydrocarbon) ends oriented in water?",
          "options": [
            "Ionic ends point inward toward the oil droplet; hydrocarbon tails point outward into water",
            "Hydrocarbon tails point inward toward the oil droplet; ionic ends point outward into water",
            "Both ends dissolve inside the oil droplet",
            "Soap molecules form flat sheets on the water surface"
          ],
          "correctIndex": 1,
          "hint": "'Like dissolves like'—the nonpolar tail attaches to oily dirt while the polar head interacts with water.",
          "explanation": "The hydrophobic hydrocarbon tails dissolve in the oily dirt at the center, while the hydrophilic ionic heads face outward toward water, forming a spherical micelle emulsion.",
          "chapter": "Carbon and its Compounds",
          "topic": "Micelle Formation & Cleansing Action",
          "studyTip": "Hydrophobic (oil-loving) tails point IN toward dirt; Hydrophilic (water-loving) ionic heads point OUT."
        },
        {
          "id": 23,
          "question": "What happens when baking soda (NaHCO₃) is heated strongly during cooking?",
          "options": [
            "It forms NaOH and CO₂",
            "It decomposes into Na₂CO₃, H₂O, and CO₂",
            "It forms NaCl and H₂O",
            "It sublimes without decomposing"
          ],
          "correctIndex": 1,
          "hint": "The released carbon dioxide bubbles make cakes and bread soft and spongy.",
          "explanation": "2NaHCO₃(s) → Na₂CO₃(s) + H₂O(g) + CO₂(g). The escaping CO₂ gas creates air pockets that make baked goods rise.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Thermal Decomposition of Baking Soda",
          "studyTip": "Heating NaHCO₃ yields washing soda (Na₂CO₃) + H₂O + CO₂."
        },
        {
          "id": 24,
          "question": "Which gas is produced when dilute hydrochloric acid reacts with zinc granules, and how is it tested?",
          "options": [
            "CO₂; turns lime water milky",
            "H₂; burns with a 'pop' sound when a burning splinter is brought near",
            "O₂; relights a glowing splinter",
            "SO₂; smells like burning sulfur"
          ],
          "correctIndex": 1,
          "hint": "Active metals react with dilute acids to form a salt and hydrogen gas.",
          "explanation": "Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g). Hydrogen gas is colorless, odorless, and combusts rapidly with a characteristic 'pop' sound.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Reaction of Metals with Acids",
          "studyTip": "H₂ gas = 'pop' sound test; CO₂ gas = turns lime water milky."
        },
        {
          "id": 25,
          "question": "Which of the following is the correct structural isomer pair of butane (C₄H₁₀)?",
          "options": [
            "n-butane and cyclobutane",
            "n-butane and 2-methylpropane (isobutane)",
            "But-1-ene and but-2-ene",
            "Ethane and propane"
          ],
          "correctIndex": 1,
          "hint": "Structural isomers have the exact same molecular formula (C₄H₁₀) but different carbon-chain arrangements.",
          "explanation": "Both straight-chain n-butane (CH₃-CH₂-CH₂-CH₃) and branched 2-methylpropane (CH₃-CH(CH₃)-CH₃) have the molecular formula C₄H₁₀.",
          "chapter": "Carbon and its Compounds",
          "topic": "Structural Isomerism in Alkanes",
          "studyTip": "Verify that both isomers share the exact same molecular formula (C₄H₁₀)."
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
          "question": "Which enzyme present in human saliva initiates the chemical digestion of starch into simple sugars?",
          "options": [
            "Pepsin",
            "Salivary amylase",
            "Trypsin",
            "Lipase"
          ],
          "correctIndex": 1,
          "hint": "It is also known as ptyalin and acts in a slightly alkaline/neutral medium in the mouth.",
          "explanation": "Salivary glands secrete saliva containing salivary amylase, which breaks down complex starch molecules into maltose sugar in the buccal cavity.",
          "chapter": "Life Processes",
          "topic": "Human Digestive Enzymes",
          "studyTip": "Match enzymes to substrates: Salivary amylase -> starch; Pepsin/Trypsin -> proteins; Lipase -> emulsified fats."
        },
        {
          "id": 2,
          "question": "During vigorous physical exercise, muscle cells switch to anaerobic respiration due to lack of oxygen. What is the three-carbon end product formed in human muscle cells?",
          "options": [
            "Ethanol",
            "Pyruvate",
            "Lactic acid",
            "Acetic acid"
          ],
          "correctIndex": 2,
          "hint": "Accumulation of this substance causes muscle cramps.",
          "explanation": "In human muscle cells under oxygen-deficient conditions, pyruvate (3-carbon molecule) is converted into lactic acid (also a 3-carbon molecule) releasing small amounts of energy.",
          "chapter": "Life Processes",
          "topic": "Anaerobic Respiration in Muscles",
          "studyTip": "Remember lactic acid (3C) forms in muscles without CO₂, whereas ethanol (2C) + CO₂ forms in yeast."
        },
        {
          "id": 3,
          "question": "Which blood vessel carries oxygenated blood from the lungs to the left atrium of the human heart?",
          "options": [
            "Pulmonary artery",
            "Aorta",
            "Pulmonary vein",
            "Vena cava"
          ],
          "correctIndex": 2,
          "hint": "Veins normally carry deoxygenated blood, except for this pulmonary vessel.",
          "explanation": "The pulmonary veins collect oxygenated blood from the alveoli of the lungs and deliver it directly into the left atrium to begin systemic circulation.",
          "chapter": "Life Processes",
          "topic": "Double Circulation & Blood Vessels",
          "studyTip": "Veins carry blood TOWARD the heart; arteries carry blood AWAY from the heart."
        },
        {
          "id": 4,
          "question": "What is the primary driving force responsible for the upward movement of water through xylem in tall trees during the daytime?",
          "options": [
            "Root pressure",
            "Transpiration pull",
            "Active transport of sugars",
            "Osmotic diffusion in phloem"
          ],
          "correctIndex": 1,
          "hint": "Evaporation of water molecules from leaf stomata creates a suction force.",
          "explanation": "Loss of water vapor through stomata (transpiration) creates a negative pressure (suction pull) that draws water upward through continuous xylem columns from the roots.",
          "chapter": "Life Processes",
          "topic": "Transport of Water in Xylem",
          "studyTip": "Transpiration pull dominates daytime water ascent; root pressure dominates at night."
        },
        {
          "id": 5,
          "question": "Which part of the nephron is primarily responsible for the initial ultrafiltration of blood under high pressure?",
          "options": [
            "Loop of Henle",
            "Collecting duct",
            "Glomerulus and Bowman's capsule",
            "Proximal convoluted tubule"
          ],
          "correctIndex": 2,
          "hint": "It consists of a cluster of thin-walled blood capillaries enclosed in a cup-shaped structure.",
          "explanation": "Blood enters the glomerulus under high pressure through the afferent arteriole, forcing water, glucose, amino acids, salts, and urea into Bowman's capsule.",
          "chapter": "Life Processes",
          "topic": "Excretion & Nephron Filtration",
          "studyTip": "Glomerulus + Bowman's capsule handles filtration; tubule handles selective reabsorption."
        },
        {
          "id": 6,
          "question": "In a neuron, where is the electrical impulse converted into a chemical signal for onward transmission?",
          "options": [
            "Dendrite tip",
            "Cell body (cyton)",
            "Axon terminal (synapse)",
            "Myelin sheath"
          ],
          "correctIndex": 2,
          "hint": "Neurotransmitters are released across a microscopic gap between two neurons.",
          "explanation": "At the end of the axon, the electrical impulse triggers the release of chemical neurotransmitters that cross the synaptic cleft to start a similar impulse in the next neuron's dendrite.",
          "chapter": "Control and Coordination",
          "topic": "Synapse & Nerve Impulse Transmission",
          "studyTip": "Impulse flows: Dendrite -> Cell body -> Axon -> Axon terminal (chemical synapse) -> Next dendrite."
        },
        {
          "id": 7,
          "question": "Which part of the human brain maintains posture, balance, and precision of voluntary movements such as riding a bicycle?",
          "options": [
            "Cerebrum",
            "Medulla",
            "Cerebellum",
            "Pons"
          ],
          "correctIndex": 2,
          "hint": "It is located at the back of the hindbrain below the cerebrum.",
          "explanation": "The cerebellum coordinates muscular activity, equilibrium, and fine motor control of voluntary actions.",
          "chapter": "Control and Coordination",
          "topic": "Parts of Hindbrain (Cerebellum)",
          "studyTip": "Link riding a bicycle or walking in a straight line directly to the cerebellum."
        },
        {
          "id": 8,
          "question": "Which plant hormone promotes cell division and is found in high concentrations in rapidly dividing areas such as fruits and seeds?",
          "options": [
            "Auxin",
            "Gibberellin",
            "Cytokinin",
            "Abscisic acid"
          ],
          "correctIndex": 2,
          "hint": "Its name directly relates to cytokinesis (division of cytoplasm).",
          "explanation": "Cytokinins stimulate cell division (cytokinesis) and help delay leaf aging, whereas abscisic acid inhibits growth.",
          "chapter": "Control and Coordination",
          "topic": "Plant Hormones (Phytohormones)",
          "studyTip": "Auxin = elongation; Gibberellin = stem growth; Cytokinin = cell division; Abscisic acid = growth inhibitor."
        },
        {
          "id": 9,
          "question": "A person is diagnosed with a swollen neck (goitre) due to deficiency of iodine in their diet. Which hormone's synthesis is impaired?",
          "options": [
            "Insulin",
            "Thyroxine",
            "Adrenaline",
            "Growth hormone"
          ],
          "correctIndex": 1,
          "hint": "This hormone regulates carbohydrate, protein, and fat metabolism in the body.",
          "explanation": "Iodine is essential for the thyroid gland to synthesize thyroxine; iodine deficiency causes enlargement of the thyroid gland (goitre).",
          "chapter": "Control and Coordination",
          "topic": "Thyroid Gland & Iodine Deficiency",
          "studyTip": "Iodine -> Thyroxine (Thyroid); Insulin -> Blood sugar (Pancreas); Adrenaline -> Fight-or-flight (Adrenal)."
        },
        {
          "id": 10,
          "question": "Which organism divides by binary fission along a definite longitudinal orientation because of its whip-like flagellum?",
          "options": [
            "Amoeba",
            "Leishmania",
            "Plasmodium",
            "Spirogyra"
          ],
          "correctIndex": 1,
          "hint": "This protozoan causes kala-azar.",
          "explanation": "Unlike Amoeba (which can divide in any plane), Leishmania has a whip-like structure at one end, so binary fission occurs strictly in a definite longitudinal plane.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Binary Fission in Leishmania",
          "studyTip": "Remember Leishmania (kala-azar) divides longitudinally, Plasmodium by multiple fission, and Spirogyra by fragmentation."
        },
        {
          "id": 11,
          "question": "How does Bryophyllum naturally propagate vegetatively?",
          "options": [
            "Through underground stem tubers",
            "Through buds produced in the notches along leaf margins",
            "Through root cuttings",
            "Through sporangia on stalks"
          ],
          "correctIndex": 1,
          "hint": "When its leaves fall onto moist soil, new plantlets sprout from their edges.",
          "explanation": "Bryophyllum produces adventitious buds along the notches of its leaves; when the leaf touches moist soil, these buds develop into independent plants.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Vegetative Propagation (Bryophyllum)",
          "studyTip": "Bryophyllum propagates via leaf-margin buds."
        },
        {
          "id": 12,
          "question": "In a flowering plant, after fertilization, which part develops into the seed and which part develops into the fruit?",
          "options": [
            "Ovary becomes seed; ovule becomes fruit",
            "Ovule becomes seed; ovary becomes fruit",
            "Style becomes seed; stigma becomes fruit",
            "Anther becomes seed; petal becomes fruit"
          ],
          "correctIndex": 1,
          "hint": "The inner structure housing the egg cell hardens into the seed, while the outer chamber ripens around it.",
          "explanation": "Following double fertilization, the ovule develops a tough coat and converts into a seed, while the ovary grows rapidly and ripens into a fruit.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Post-Fertilization Changes in Plants",
          "studyTip": "Ovule -> Seed; Ovary -> Fruit."
        },
        {
          "id": 13,
          "question": "What is the primary role of the human placenta during pregnancy?",
          "options": [
            "Producing egg cells",
            "Transferring oxygen and nutrients from mother to embryo and removing fetal waste",
            "Preventing sperm entry into the uterus",
            "Secreting testosterone"
          ],
          "correctIndex": 1,
          "hint": "It is a disc-like tissue embedded in the uterine wall containing villi on the embryo's side.",
          "explanation": "The placenta provides a large surface area for glucose and oxygen to pass from maternal blood to the embryo, and metabolic wastes to pass back into the mother's blood.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Placenta Function in Human Reproduction",
          "studyTip": "Placenta mediates nutrient/oxygen supply and waste removal between mother and embryo."
        },
        {
          "id": 14,
          "question": "Which contraceptive method physically blocks sperm from entering the uterus AND provides protection against sexually transmitted diseases (STDs)?",
          "options": [
            "Oral contraceptive pills",
            "Copper-T (IUCD)",
            "Condom",
            "Tubectomy"
          ],
          "correctIndex": 2,
          "hint": "It is a mechanical barrier method used during intercourse.",
          "explanation": "Condoms act as a physical barrier preventing contact of body fluids, thereby preventing both pregnancy and transmission of STDs like HIV, syphilis, and gonorrhea.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Barrier Contraception & STD Protection",
          "studyTip": "Only barrier methods (condoms) simultaneously prevent pregnancy and protect against STDs."
        },
        {
          "id": 15,
          "question": "In Mendel's monohybrid cross between pure tall (TT) and pure dwarf (tt) pea plants, what is the phenotypic ratio in the F2 generation?",
          "options": [
            "1 : 2 : 1",
            "3 : 1",
            "9 : 3 : 3 : 1",
            "2 : 1"
          ],
          "correctIndex": 1,
          "hint": "Phenotype refers to observable physical height (tall vs dwarf), not genetic makeup.",
          "explanation": "Self-pollination of F1 heterozygous tall (Tt) plants produces TT, Tt, Tt, and tt in the F2 generation—3 tall plants to 1 dwarf plant (phenotypic ratio 3 : 1; genotypic ratio 1 : 2 : 1).",
          "chapter": "Heredity and Evolution",
          "topic": "Monohybrid Cross Ratios",
          "studyTip": "Do not mix up F2 phenotypic ratio (3:1) with genotypic ratio (1:2:1)."
        },
        {
          "id": 16,
          "question": "In Mendel's dihybrid cross (round yellow RRYY × wrinkled green rryy), what proportion of F2 offspring exhibit recombinant phenotypes (round green and wrinkled yellow)?",
          "options": [
            "9/16",
            "6/16",
            "1/16",
            "10/16"
          ],
          "correctIndex": 1,
          "hint": "Remember the F2 dihybrid phenotypic ratio is 9 : 3 : 3 : 1, where the middle two terms are the new combinations.",
          "explanation": "Out of 16 F2 combinations, 9 are round yellow, 3 are round green, 3 are wrinkled yellow, and 1 is wrinkled green. The recombinants total 3 + 3 = 6 out of 16.",
          "chapter": "Heredity and Evolution",
          "topic": "Dihybrid Cross Recombinants",
          "studyTip": "In 9:3:3:1, 9/16 and 1/16 are parental types while (3 + 3)/16 = 6/16 are recombinants."
        },
        {
          "id": 17,
          "question": "How is the biological sex of a human child determined at the time of fertilization?",
          "options": [
            "By the type of chromosome contributed by the mother's ovum",
            "By the type of chromosome (X or Y) contributed by the father's sperm",
            "By the temperature of the womb",
            "By maternal hormones during the first trimester"
          ],
          "correctIndex": 1,
          "hint": "Females are homogametic (XX), whereas males are heterogametic (XY).",
          "explanation": "All ova carry an X chromosome. If fertilized by an X-bearing sperm, the zygote becomes XX (female); if fertilized by a Y-bearing sperm, it becomes XY (male).",
          "chapter": "Heredity and Evolution",
          "topic": "Sex Determination in Humans",
          "studyTip": "Child sex is determined genetically by whether the fertilizing sperm carries X or Y."
        },
        {
          "id": 18,
          "question": "In a terrestrial food chain (Grass → Grasshopper → Frog → Snake), if 20,000 J of solar energy falls on the grass, approximately how much energy is available to the frog?",
          "options": [
            "2,000 J",
            "200 J",
            "2 J",
            "0.2 J"
          ],
          "correctIndex": 2,
          "hint": "Green plants capture only 1% of incident sunlight, and only 10% of energy transfers to each next trophic level.",
          "explanation": "Grass captures 1% of 20,000 J = 200 J. Grasshopper gets 10% of 200 J = 20 J. Frog gets 10% of 20 J = 2 J.",
          "chapter": "Our Environment",
          "topic": "Energy Flow & 10% Law",
          "studyTip": "Apply 1% from sunlight to producer first, then 10% at each subsequent trophic step."
        },
        {
          "id": 19,
          "question": "Why are food chains generally limited to only 3 or 4 trophic levels?",
          "options": [
            "Decomposers cannot break down organisms beyond the fourth level",
            "Loss of energy at each step is so great that very little usable energy remains after four trophic levels",
            "Top carnivores reproduce too slowly",
            "Primary producers cannot support more than three species"
          ],
          "correctIndex": 1,
          "hint": "Apply the 10% law of energy transfer.",
          "explanation": "Around 90% of energy at each trophic level is lost as heat and used in life processes, leaving insufficient energy to sustain a viable population beyond 3–4 levels.",
          "chapter": "Our Environment",
          "topic": "Trophic Levels & Energy Loss",
          "studyTip": "Because 90% of energy is lost at each step, food chains rarely exceed 3–4 levels."
        },
        {
          "id": 20,
          "question": "The progressive accumulation of non-biodegradable pesticides like DDT at highest concentrations in top-level consumers (including humans) is called:",
          "options": [
            "Eutrophication",
            "Biological magnification",
            "Biodegradation",
            "Ecological succession"
          ],
          "correctIndex": 1,
          "hint": "Because these chemicals cannot be metabolized or excreted, their concentration increases up the food chain.",
          "explanation": "Biological magnification (biomagnification) occurs when persistent toxic chemicals enter the food chain and become increasingly concentrated at each successive trophic level.",
          "chapter": "Our Environment",
          "topic": "Biological Magnification",
          "studyTip": "Top-level consumers accumulate the highest toxin concentration via biomagnification."
        },
        {
          "id": 21,
          "question": "Which synthetic chemicals were primarily responsible for the depletion of the stratospheric ozone layer?",
          "options": [
            "Carbon dioxide (CO₂)",
            "Chlorofluorocarbons (CFCs)",
            "Sulfur dioxide (SO₂)",
            "Methane (CH₄)"
          ],
          "correctIndex": 1,
          "hint": "These compounds were widely used in refrigerators, air conditioners, and aerosol sprays.",
          "explanation": "CFCs release chlorine radicals in the stratosphere under UV radiation, which catalytically break down ozone (O₃) molecules into oxygen (O₂).",
          "chapter": "Our Environment",
          "topic": "Ozone Layer Depletion (CFCs)",
          "studyTip": "Link ozone depletion to CFCs (and the 1987 Montreal Protocol freeze)."
        },
        {
          "id": 22,
          "question": "In the human heart, why do ventricles have thicker muscular walls than atria?",
          "options": [
            "Ventricles receive blood directly from veins at low pressure",
            "Ventricles have to pump blood into various organs and lungs under high pressure",
            "Ventricles store oxygenated blood for longer durations",
            "Ventricles contain more valves than atria"
          ],
          "correctIndex": 1,
          "hint": "Compare receiving blood from a short distance versus propelling blood throughout the entire body.",
          "explanation": "Atria only push blood into the adjacent ventricles, whereas ventricles must generate high pressure to pump blood to the lungs (right ventricle) and the entire body (left ventricle).",
          "chapter": "Life Processes",
          "topic": "Heart Chamber Structure",
          "studyTip": "Thicker muscular walls in ventricles handle high-pressure pumping to lungs and body."
        },
        {
          "id": 23,
          "question": "Which of the following movements in plants is a non-directional growth-independent movement triggered by changes in water turgor pressure?",
          "options": [
            "Bending of a shoot tip toward sunlight",
            "Downward growth of roots toward gravity",
            "Folding of Mimosa pudica (touch-me-not) leaves upon touch",
            "Growth of a pollen tube toward the ovule"
          ],
          "correctIndex": 2,
          "hint": "Unlike tropic movements, nastic movements do not depend on the direction of the stimulus.",
          "explanation": "Mimosa pudica leaflets fold rapidly by changing the amount of water in specialized pulvinus cells, resulting in swelling or shrinking without any growth.",
          "chapter": "Control and Coordination",
          "topic": "Nastic vs Tropic Plant Movements",
          "studyTip": "Tropic = directional & growth-dependent; Nastic (Mimosa) = non-directional & turgor-driven."
        },
        {
          "id": 24,
          "question": "What is the function of bile juice secreted by the liver during human digestion?",
          "options": [
            "Digesting proteins into amino acids",
            "Making acidic food alkaline and emulsifying large fat globules",
            "Converting maltose into glucose",
            "Absorbing digested nutrients into blood"
          ],
          "correctIndex": 1,
          "hint": "Bile contains no digestive enzymes, yet it is vital for pancreatic enzymes and fat digestion.",
          "explanation": "Bile neutralizes acidic chyme from the stomach (allowing pancreatic enzymes to act) and breaks large fat globules into tiny droplets (emulsification) to increase lipase efficiency.",
          "chapter": "Life Processes",
          "topic": "Role of Bile Juice in Digestion",
          "studyTip": "Bile has two roles: alkaline medium for pancreatic enzymes + emulsification of fats."
        },
        {
          "id": 25,
          "question": "Which of the following groups contains only biodegradable items?",
          "options": [
            "Grass, flowers, and leather",
            "Grass, wood, and plastic",
            "Fruit peels, cake, and PVC pipe",
            "Cake, wood, and glass"
          ],
          "correctIndex": 0,
          "hint": "Biodegradable substances are organic materials broken down naturally by microbial enzymes.",
          "explanation": "Grass, flowers, and natural leather are all organic materials derived from living organisms and can be decomposed by bacteria and fungi, unlike plastic, PVC, and glass.",
          "chapter": "Our Environment",
          "topic": "Biodegradable vs Non-Biodegradable Waste",
          "studyTip": "Watch out for synthetic plastics, PVC, and glass mixed into answer lists."
        }
      ]
    }
  ]
};
