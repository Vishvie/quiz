// Standard 4 Subject Question Bank - Day 1 to Day 8 (25 Questions each)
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
  ],
  "3": [
    {
      "id": "math",
      "title": "Mathematics",
      "questionCount": 25,
      "questions": [
        {
          "id": 1,
          "question": "What is the largest positive integer that will divide 445, 572, and 699 leaving remainders 4, 5, and 6 respectively?",
          "options": [
            "49",
            "63",
            "81",
            "126"
          ],
          "correctIndex": 1,
          "hint": "Subtract the respective remainders from each number first, then find the HCF of the resulting numbers.",
          "explanation": "Subtracting the remainders gives 445 - 4 = 441, 572 - 5 = 567, and 699 - 6 = 693. Factorizing each: 441 = 3² × 7², 567 = 3⁴ × 7, and 693 = 3² × 7 × 11. Taking the lowest powers of common primes gives HCF = 3² × 7 = 63.",
          "chapter": "Real Numbers",
          "topic": "Euclid's Lemma & Remainder HCF",
          "studyTip": "Subtract each remainder from its dividend first, then find the HCF of the adjusted numbers."
        },
        {
          "id": 2,
          "question": "Three positive integers are expressed in prime-factorized form as a = 2³ × 3ˣ, b = 2 × 3 × 5, and c = 3ⁿ × 5, where x and n are whole numbers. If LCM(a, b, c) = 2³ × 3² × 5, how many ordered pairs (x, n) are possible?",
          "options": [
            "3",
            "4",
            "5",
            "6"
          ],
          "correctIndex": 2,
          "hint": "The exponent of 3 in the LCM is max(x, 1, n), which must equal 2. Count all valid combinations of x and n.",
          "explanation": "For max(x, 1, n) = 2, at least one of x or n must be 2, and neither can exceed 2. If x = 2, n can be 0, 1, or 2 (3 pairs: (2,0), (2,1), (2,2)). If n = 2 and x ≠ 2, x can be 0 or 1 (2 pairs: (0,2), (1,2)). Thus, there are 3 + 2 = 5 ordered pairs.",
          "chapter": "Real Numbers",
          "topic": "LCM Exponent Counting",
          "studyTip": "In LCM of prime-factorized numbers, each prime exponent equals the maximum exponent among the given numbers."
        },
        {
          "id": 3,
          "question": "If α and β are the zeroes of the quadratic polynomial f(x) = x² - p(x + 1) - c, what is the value of (α + 1)(β + 1)?",
          "options": [
            "1 + c",
            "1 - c",
            "c - 1",
            "p - c + 1"
          ],
          "correctIndex": 1,
          "hint": "Rewrite f(x) in standard form x² - px - (p + c) to extract α + β and αβ, then expand (α + 1)(β + 1).",
          "explanation": "Expanding f(x) gives x² - px - (p + c), so α + β = p and αβ = -(p + c). Now, (α + 1)(β + 1) = αβ + (α + β) + 1 = -p - c + p + 1 = 1 - c.",
          "chapter": "Polynomials",
          "topic": "Zeroes & Symmetric Expressions",
          "studyTip": "Expand f(x) = x² - px - (p + c) cleanly before extracting α + β and αβ."
        },
        {
          "id": 4,
          "question": "If one zero of the quadratic polynomial (k² + 4)x² + 13x + 4k is the reciprocal of the other, what is the value of k?",
          "options": [
            "1",
            "-2",
            "2",
            "4"
          ],
          "correctIndex": 2,
          "hint": "If one zero is α, the other is 1/α, making their product equal to 1.",
          "explanation": "Product of zeroes = (4k) / (k² + 4) = 1. Cross-multiplying gives k² + 4 = 4k → k² - 4k + 4 = 0 → (k - 2)² = 0 → k = 2.",
          "chapter": "Polynomials",
          "topic": "Reciprocal Zeroes Condition",
          "studyTip": "When one zero is the reciprocal of the other, their product c/a equals 1."
        },
        {
          "id": 5,
          "question": "What is the area of the triangle bounded by the lines x + y = 6, 2x - y = 0, and the x-axis?",
          "options": [
            "8 sq. units",
            "12 sq. units",
            "16 sq. units",
            "24 sq. units"
          ],
          "correctIndex": 1,
          "hint": "Find the three vertices of the triangle: the intersection of the two lines, and each line's x-intercept (where y = 0).",
          "explanation": "Solving x + y = 6 and y = 2x gives 3x = 6 → x = 2, y = 4, so the apex is (2, 4). Setting y = 0 gives x-intercepts at (6, 0) and (0, 0). The base along the x-axis is 6 units and height is 4 units, so Area = ½ × 6 × 4 = 12 sq. units.",
          "chapter": "Pair of Linear Equations",
          "topic": "Area Bounded by Lines",
          "studyTip": "Find the intersection point for height and the two x-intercepts (y = 0) for the base."
        },
        {
          "id": 6,
          "question": "If 49x + 51y = 499 and 51x + 49y = 501, what is the value of x² - y²?",
          "options": [
            "1",
            "5",
            "10",
            "20"
          ],
          "correctIndex": 2,
          "hint": "Add the two equations to find x + y, and subtract the first equation from the second to find x - y.",
          "explanation": "Adding both equations gives 100(x + y) = 1000 → x + y = 10. Subtracting the first from the second gives 2(x - y) = 2 → x - y = 1. Using x² - y² = (x + y)(x - y) = 10 × 1 = 10.",
          "chapter": "Pair of Linear Equations",
          "topic": "Symmetric Linear Systems",
          "studyTip": "When x and y coefficients swap, add and subtract the equations first to find x + y and x - y."
        },
        {
          "id": 7,
          "question": "If the roots of the quadratic equation (b - c)x² + (c - a)x + (a - b) = 0 are real and equal, which of the following relations is true?",
          "options": [
            "2a = b + c",
            "2b = a + c",
            "2c = a + b",
            "b² = ac"
          ],
          "correctIndex": 1,
          "hint": "Notice that substituting x = 1 satisfies the equation immediately, meaning 1 is a repeated root.",
          "explanation": "For x = 1, (b - c) + (c - a) + (a - b) = 0, so x = 1 is a root. Since both roots are equal, both roots equal 1, and their product is 1 × 1 = 1. Thus, (a - b)/(b - c) = 1 → a - b = b - c → 2b = a + c.",
          "chapter": "Quadratic Equations",
          "topic": "Equal Roots & Cyclic Coefficients",
          "studyTip": "Check if x = 1 makes cyclic coefficient sums cancel to 0; equal roots then force product of roots c/a = 1."
        },
        {
          "id": 8,
          "question": "How many real roots does the equation x² + 3|x| + 2 = 0 have?",
          "options": [
            "0",
            "1",
            "2",
            "4"
          ],
          "correctIndex": 0,
          "hint": "Substitute |x| = t, solve for t, and remember that |x| can never be negative.",
          "explanation": "Since x² = |x|², the equation becomes |x|² + 3|x| + 2 = 0 → (|x| + 1)(|x| + 2) = 0, yielding |x| = -1 or |x| = -2. Because absolute value is always non-negative, there are 0 real roots.",
          "chapter": "Quadratic Equations",
          "topic": "Absolute Value Equations",
          "studyTip": "Note |x| >= 0, so x² + 3|x| + 2 is always >= 2 and can never equal zero."
        },
        {
          "id": 9,
          "question": "In an Arithmetic Progression (AP), the p-th term is 1/q and the q-th term is 1/p (where p ≠ q). What is the sum of the first pq terms of this AP?",
          "options": [
            "(pq - 1) / 2",
            "(pq + 1) / 2",
            "pq + 1",
            "1 / (2pq)"
          ],
          "correctIndex": 1,
          "hint": "Solve a + (p - 1)d = 1/q and a + (q - 1)d = 1/p simultaneously to find both a and d in terms of pq.",
          "explanation": "Subtracting the two equations gives (p - q)d = (1/q) - (1/p) = (p - q)/(pq) → d = 1/(pq). Substituting d back gives a = 1/(pq). Then S_{pq} = (pq/2)[2/(pq) + (pq - 1)/(pq)] = (pq/2)[(pq + 1)/(pq)] = (pq + 1)/2.",
          "chapter": "Arithmetic Progressions",
          "topic": "Sum of pq Terms from Reciprocal Terms",
          "studyTip": "Solve a_p = 1/q and a_q = 1/p to obtain a = d = 1/(pq), then substitute into S_pq."
        },
        {
          "id": 10,
          "question": "The ratio of the sums of the first n terms of two APs is (7n + 1) : (4n + 27). What is the ratio of their 9th terms?",
          "options": [
            "24 : 19",
            "19 : 24",
            "15 : 11",
            "64 : 63"
          ],
          "correctIndex": 0,
          "hint": "The ratio of 9th terms is (a₁ + 8d₁) / (a₂ + 8d₂) = (2a₁ + 16d₁) / (2a₂ + 16d₂). Match n - 1 = 16.",
          "explanation": "Sₙ / S'ₙ = [2a₁ + (n - 1)d₁] / [2a₂ + (n - 1)d₂]. To obtain (a₁ + 8d₁)/(a₂ + 8d₂), set (n - 1)/2 = 8 → n = 17. Substituting n = 17 gives (7×17 + 1) / (4×17 + 27) = 120 / 95 = 24 / 19.",
          "chapter": "Arithmetic Progressions",
          "topic": "Ratio of Sums vs Ratio of Terms",
          "studyTip": "Match S_n / S'_n = [a + ((n-1)/2)d] / [A + ((n-1)/2)D] to the 9th term by setting (n - 1)/2 = 8, i.e., n = 17."
        },
        {
          "id": 11,
          "question": "In a trapezium ABCD with AB parallel to DC, the diagonals AC and BD intersect at O. If AB = 2 CD, what is the ratio of the area of ΔAOB to the area of ΔCOD?",
          "options": [
            "1 : 2",
            "2 : 1",
            "4 : 1",
            "1 : 4"
          ],
          "correctIndex": 2,
          "hint": "Prove ΔAOB ~ ΔCOD using alternate interior angles, then square the ratio of corresponding sides.",
          "explanation": "Since AB || DC, ∠OAB = ∠OCD and ∠OBA = ∠ODC, so ΔAOB ~ ΔCOD by AA similarity. The ratio of areas of similar triangles equals the square of the ratio of corresponding sides: (AB / CD)² = (2 / 1)² = 4 : 1.",
          "chapter": "Triangles",
          "topic": "Area Ratio of Similar Triangles",
          "studyTip": "Prove ΔAOB ~ ΔCOD by AA similarity, then square the ratio of corresponding sides AB : CD."
        },
        {
          "id": 12,
          "question": "In ΔABC, ∠B = 90° and BD is perpendicular to AC at D. If AD = 4 cm and CD = 9 cm, what is the area of ΔABC?",
          "options": [
            "26 cm²",
            "39 cm²",
            "52 cm²",
            "78 cm²"
          ],
          "correctIndex": 1,
          "hint": "Use similarity of ΔADB and ΔBDC to show BD² = AD × CD, then compute ½ × AC × BD.",
          "explanation": "In right ΔABC with BD ⊥ AC, ΔADB ~ ΔBDC, which gives AD/BD = BD/CD → BD² = 4 × 9 = 36 → BD = 6 cm. Hypotenuse AC = 4 + 9 = 13 cm. Area of ΔABC = ½ × 13 × 6 = 39 cm².",
          "chapter": "Triangles",
          "topic": "Altitude to Hypotenuse Theorem",
          "studyTip": "In a right triangle with BD ⊥ AC, similarity yields BD² = AD × CD; area is ½ × AC × BD."
        },
        {
          "id": 13,
          "question": "If A(-2, -1), B(a, 0), C(4, b), and D(1, 2) are the vertices of a parallelogram ABCD taken in order, what is the value of a + b?",
          "options": [
            "2",
            "3",
            "4",
            "5"
          ],
          "correctIndex": 2,
          "hint": "The diagonals AC and BD of a parallelogram bisect each other, so their midpoints have identical coordinates.",
          "explanation": "Equating midpoints of AC and BD: ((-2 + 4)/2, (-1 + b)/2) = ((a + 1)/2, (0 + 2)/2). Thus, 2 = a + 1 → a = 1, and -1 + b = 2 → b = 3. Therefore, a + b = 1 + 3 = 4.",
          "chapter": "Coordinate Geometry",
          "topic": "Parallelogram Diagonals Bisect",
          "studyTip": "Equate the midpoints of diagonals AC and BD directly instead of computing side lengths."
        },
        {
          "id": 14,
          "question": "Point P divides the line segment joining A(2, 1) and B(5, -8) such that AP / AB = 1 / 3. If P lies on the line 2x - y + k = 0, what is the value of k?",
          "options": [
            "-8",
            "8",
            "-4",
            "4"
          ],
          "correctIndex": 0,
          "hint": "AP / AB = 1 / 3 means P divides AB internally in the ratio AP : PB = 1 : 2.",
          "explanation": "Using the section formula with ratio 1 : 2, P = ((1×5 + 2×2)/3, (1×(-8) + 2×1)/3) = (9/3, -6/3) = (3, -2). Substituting (3, -2) into 2x - y + k = 0 gives 2(3) - (-2) + k = 0 → 8 + k = 0 → k = -8.",
          "chapter": "Coordinate Geometry",
          "topic": "Section Formula Ratio Conversion",
          "studyTip": "Convert AP/AB = 1/3 into AP : PB = 1 : 2 before applying the section formula."
        },
        {
          "id": 15,
          "question": "If sin θ + cos θ = √3, what is the value of tan θ + cot θ?",
          "options": [
            "1",
            "√3",
            "2",
            "3"
          ],
          "correctIndex": 0,
          "hint": "Square both sides of sin θ + cos θ = √3 to find sin θ · cos θ, and express tan θ + cot θ in terms of sin θ and cos θ.",
          "explanation": "Squaring gives sin²θ + cos²θ + 2 sin θ cos θ = 3 → 1 + 2 sin θ cos θ = 3 → sin θ cos θ = 1. Now, tan θ + cot θ = (sin θ / cos θ) + (cos θ / sin θ) = (sin²θ + cos²θ) / (sin θ cos θ) = 1 / 1 = 1.",
          "chapter": "Introduction to Trigonometry",
          "topic": "Trigonometric Identities from Sums",
          "studyTip": "Square sin θ + cos θ to find sin θ cos θ, then rewrite tan θ + cot θ as 1/(sin θ cos θ)."
        },
        {
          "id": 16,
          "question": "If sec θ + tan θ = p (where p ≠ 0), what is sin θ in terms of p?",
          "options": [
            "(p² + 1) / (p² - 1)",
            "(p² - 1) / (p² + 1)",
            "2p / (p² + 1)",
            "(p² - 1) / 2p"
          ],
          "correctIndex": 1,
          "hint": "Use sec²θ - tan²θ = 1 to deduce sec θ - tan θ = 1/p, then solve for sec θ and tan θ.",
          "explanation": "Since (sec θ + tan θ)(sec θ - tan θ) = 1, we have sec θ - tan θ = 1/p. Adding gives 2 sec θ = p + 1/p = (p² + 1)/p, and subtracting gives 2 tan θ = p - 1/p = (p² - 1)/p. Dividing the second by the first gives tan θ / sec θ = sin θ = (p² - 1)/(p² + 1).",
          "chapter": "Introduction to Trigonometry",
          "topic": "Reciprocal Identity with sec θ & tan θ",
          "studyTip": "Use sec² θ - tan² θ = 1 to pair sec θ + tan θ = p with sec θ - tan θ = 1/p."
        },
        {
          "id": 17,
          "question": "If 3 sin θ + 5 cos θ = 5, what is the value of |5 sin θ - 3 cos θ|?",
          "options": [
            "2",
            "3",
            "4",
            "5"
          ],
          "correctIndex": 1,
          "hint": "Square both expressions (3 sin θ + 5 cos θ) and (5 sin θ - 3 cos θ) and add them together.",
          "explanation": "(3 sin θ + 5 cos θ)² + (5 sin θ - 3 cos θ)² = (9 + 25)sin²θ + (25 + 9)cos²θ = 34(sin²θ + cos²θ) = 34. Substituting 3 sin θ + 5 cos θ = 5 gives 25 + (5 sin θ - 3 cos θ)² = 34 → (5 sin θ - 3 cos θ)² = 9 → |5 sin θ - 3 cos θ| = 3.",
          "chapter": "Introduction to Trigonometry",
          "topic": "Complementary Linear Trig Expressions",
          "studyTip": "Square both (a sin θ + b cos θ) and (b sin θ - a cos θ) and add; their sum is always a² + b²."
        },
        {
          "id": 18,
          "question": "From the top of a building h meters high, the angles of depression of the top and bottom of a vertical lamp post are α and β respectively (where α is less than β). What is the height of the lamp post?",
          "options": [
            "h(tan β - tan α) / tan β",
            "h(tan α - tan β) / tan α",
            "h(tan β + tan α) / tan β",
            "h tan α / tan β"
          ],
          "correctIndex": 0,
          "hint": "Let d be the horizontal distance between the building and the lamp post, and H be the lamp post's height. Express d from the bottom depression angle β first.",
          "explanation": "From the bottom of the lamp post, tan β = h / d → d = h / tan β. From the top of the lamp post, tan α = (h - H) / d → h - H = d tan α = h tan α / tan β. Rearranging gives H = h(1 - tan α / tan β) = h(tan β - tan α) / tan β.",
          "chapter": "Applications of Trigonometry",
          "topic": "Building & Lamp Post Depression Angles",
          "studyTip": "Subtract the horizontal-to-lamp-post drop from total height h: d tan α subtracted from h = d tan β."
        },
        {
          "id": 19,
          "question": "The angle of elevation of a stationary cloud from a point h meters above a calm lake is α, and the angle of depression of its reflection in the lake is β. What is the height of the cloud above the lake surface?",
          "options": [
            "h(tan β - tan α) / (tan β + tan α)",
            "h(tan β + tan α) / (tan β - tan α)",
            "2h tan α / (tan β - tan α)",
            "h(tan α + tan β) / tan β"
          ],
          "correctIndex": 1,
          "hint": "If the cloud is H meters above the lake, its reflection appears H meters below the lake—making its vertical distance below the observer equal to H + h.",
          "explanation": "Let x be the horizontal distance to the cloud. Then tan α = (H - h)/x and tan β = (H + h)/x. Dividing the two equations gives tan β / tan α = (H + h)/(H - h). Cross-multiplying: H(tan β - tan α) = h(tan β + tan α) → H = h(tan β + tan α)/(tan β - tan α).",
          "chapter": "Applications of Trigonometry",
          "topic": "Cloud & Lake Reflection Geometry",
          "studyTip": "If cloud is at height H above lake, observer is at h above lake: distance above observer is H - h and reflection depth below observer is H + h."
        },
        {
          "id": 20,
          "question": "A circle is inscribed in a right-angled triangle ABC, right-angled at B, with AB = 8 cm and BC = 6 cm. What is the radius of the inscribed circle?",
          "options": [
            "1 cm",
            "2 cm",
            "2.5 cm",
            "3 cm"
          ],
          "correctIndex": 1,
          "hint": "Find hypotenuse AC using Pythagoras' theorem, then use Area of ΔABC = s × r (or r = (AB + BC - AC)/2).",
          "explanation": "Hypotenuse AC = √(8² + 6²) = 10 cm. Area of ΔABC = ½ × 8 × 6 = 24 cm², and semi-perimeter s = (8 + 6 + 10)/2 = 12 cm. Using Area = s × r gives 24 = 12 × r → r = 2 cm.",
          "chapter": "Circles",
          "topic": "Inradius of a Right Triangle",
          "studyTip": "For a right triangle with legs a, b and hypotenuse c, the inradius equals (a + b - c)/2."
        },
        {
          "id": 21,
          "question": "Two concentric circles have radii 10 cm and 6 cm. A chord AB of the larger circle touches the smaller circle at M. If the tangents to the larger circle at A and B intersect at P, what is the length of PA?",
          "options": [
            "12 cm",
            "40/3 cm",
            "16 cm",
            "50/3 cm"
          ],
          "correctIndex": 1,
          "hint": "Find AM in right ΔOAM first, then use AA similarity between ΔOAM and ΔOAP.",
          "explanation": "Since OM ⊥ AB, AM = √(OA² - OM²) = √(10² - 6²) = 8 cm. Because OP bisects ∠AOB and OA ⊥ PA, right triangles ΔOAM and ΔOAP are similar (sharing ∠AOP). Thus, PA / OA = AM / OM → PA / 10 = 8 / 6 → PA = 80 / 6 = 40/3 cm.",
          "chapter": "Circles",
          "topic": "Concentric Circles & External Tangents",
          "studyTip": "Join radius OA ⊥ PA and OM ⊥ AB; ΔOAM ~ ΔOPA lets you find PA without trigonometry."
        },
        {
          "id": 22,
          "question": "Three horses are tethered with 7 m long ropes at the three vertices of a triangular field whose sides measure 20 m, 34 m, and 42 m. What is the area of the field that cannot be grazed by the horses? (Use π = 22/7)",
          "options": [
            "182 m²",
            "259 m²",
            "336 m²",
            "413 m²"
          ],
          "correctIndex": 1,
          "hint": "Compute the total triangle area using Heron's formula, and recognize that the three corner sectors together form one semicircle of radius 7 m.",
          "explanation": "Semi-perimeter s = (20 + 34 + 42)/2 = 48 m. Triangle area = √[48 × 28 × 14 × 6] = √(16 × 36 × 196) = 4 × 6 × 14 = 336 m². Since the sum of interior angles of a triangle is 180°, the three sectors combine into a semicircle of area ½ × (22/7) × 7² = 77 m². Ungrazed area = 336 - 77 = 259 m².",
          "chapter": "Areas Related to Circles",
          "topic": "Three Grazing Sectors & Heron's Area",
          "studyTip": "Three sectors at triangle vertices always sum to 180° (a semicircle of radius r), independent of individual angles."
        },
        {
          "id": 23,
          "question": "A hollow right circular cone of base radius R and height H is cut by a plane parallel to its base at a distance H/2 from the vertex. What is the ratio of the curved surface area of the upper small cone to that of the remaining lower part?",
          "options": [
            "1 : 1",
            "1 : 2",
            "1 : 3",
            "1 : 4"
          ],
          "correctIndex": 2,
          "hint": "By similar triangles, the upper cone has radius R/2 and slant height L/2. Subtract its curved surface area from the original cone's CSA.",
          "explanation": "Let the whole cone have slant height L and CSA = πRL. The upper cone has radius R/2 and slant height L/2, giving CSA_upper = π(R/2)(L/2) = ¼ πRL. The lower part has CSA_lower = πRL - ¼ πRL = ¾ πRL. Hence, the ratio is (¼) : (¾) = 1 : 3.",
          "chapter": "Surface Areas and Volumes",
          "topic": "Frustum vs Upper Cone Curved Surface Area",
          "studyTip": "Similar cones at height H/2 have scale factor 1/2, so CSA scales by (1/2)² = 1/4, leaving 3/4 for the frustum."
        },
        {
          "id": 24,
          "question": "In a statistical dataset, if every observation is first increased by 5 and then multiplied by 2, how do the new Mean (M') and new Median (Md') relate to the original Mean (M) and original Median (Md)?",
          "options": [
            "M' = 2M + 5 and Md' = 2Md + 5",
            "M' = 2M + 10 and Md' = 2Md + 10",
            "M' = 2M + 10 and Md' = Md + 5",
            "M' = M + 10 and Md' = Md + 10"
          ],
          "correctIndex": 1,
          "hint": "Apply the linear transformation y = 2(x + 5) directly to both positional and arithmetic averages.",
          "explanation": "Both Mean and Median are directly affected by shift of origin (+5) and change of scale (×2) in the exact order applied: new value = 2(old value + 5) = 2(old value) + 10.",
          "chapter": "Statistics",
          "topic": "Linear Scaling of Mean and Median",
          "studyTip": "Both Mean and Median are linear measures of central tendency: transforming x -> ax + b transforms them to a·stat + b."
        },
        {
          "id": 25,
          "question": "Two fair six-sided dice are thrown simultaneously. What is the probability that the product of the two numbers appearing on their top faces is a prime number?",
          "options": [
            "1 / 12",
            "1 / 9",
            "1 / 6",
            "5 / 36"
          ],
          "correctIndex": 2,
          "hint": "A prime number has exactly two distinct positive factors: 1 and itself. Remember that 1 is neither prime nor composite.",
          "explanation": "For a × b to be prime, one die must show 1 and the other must show a prime number (2, 3, or 5). The 6 favorable outcomes are (1,2), (1,3), (1,5), (2,1), (3,1), and (5,1) out of 36 total outcomes, giving probability 6/36 = 1/6.",
          "chapter": "Probability",
          "topic": "Prime Product on Two Dice",
          "studyTip": "A product ab is prime only when one die shows 1 and the other shows a prime number (2, 3, or 5)."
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
          "question": "A concave mirror produces a real image three times the size of an object placed at a distance of 10 cm in front of it. Where is the image located and what is the focal length of the mirror?",
          "options": [
            "30 cm in front of mirror; f = -7.5 cm",
            "30 cm behind mirror; f = +15 cm",
            "30 cm in front of mirror; f = -15 cm",
            "10 cm in front of mirror; f = -5 cm"
          ],
          "correctIndex": 0,
          "hint": "For a real image formed by a mirror, magnification m is negative (-3), and m = -v / u.",
          "explanation": "With u = -10 cm and m = -3, -3 = -v / (-10) → v = -30 cm (30 cm in front of the mirror). Using 1/f = 1/v + 1/u = -1/30 - 1/10 = -4/30 → f = -7.5 cm.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Concave Mirror Real Magnification",
          "studyTip": "For a real image m is negative (m = -v/u), so m = -3 immediately fixes v = 3u = -30 cm."
        },
        {
          "id": 2,
          "question": "A convex rear-view mirror on a bus has a radius of curvature of 3.0 m. If a car is located 5.0 m behind the mirror, what is the image position and lateral magnification?",
          "options": [
            "+1.15 m behind mirror; m = +0.23",
            "-1.15 m in front of mirror; m = -0.23",
            "+2.14 m behind mirror; m = +0.43",
            "+1.50 m behind mirror; m = +0.30"
          ],
          "correctIndex": 0,
          "hint": "For a convex mirror, f = +R/2 = +1.5 m and u = -5.0 m. Apply 1/f = 1/v + 1/u.",
          "explanation": "1/v = 1/1.5 - 1/(-5.0) = 2/3 + 1/5 = 13/15 → v = +15/13 m ≈ +1.15 m. Magnification m = -v/u = -(15/13)/(-5) = +3/13 ≈ +0.23.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Convex Mirror Focal Length & Magnification",
          "studyTip": "Remember f = R/2 is positive for convex mirrors and object distance u is negative; check v > 0 and 0 < m < 1."
        },
        {
          "id": 3,
          "question": "The absolute refractive index of glass is 3/2 and that of water is 4/3. If the speed of light in glass is 2 × 10⁸ m/s, what is the speed of light in water?",
          "options": [
            "1.50 × 10⁸ m/s",
            "2.25 × 10⁸ m/s",
            "2.67 × 10⁸ m/s",
            "3.00 × 10⁸ m/s"
          ],
          "correctIndex": 1,
          "hint": "First determine the speed of light in vacuum c = n_glass × v_glass, then divide c by n_water.",
          "explanation": "c = (3/2) × 2 × 10⁸ = 3 × 10⁸ m/s. Therefore, speed in water v_water = c / n_water = (3 × 10⁸) / (4/3) = 2.25 × 10⁸ m/s.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Absolute Refractive Index & Speed",
          "studyTip": "Use n = c/v consistently: find c = n_glass × v_glass first, then divide c by n_water."
        },
        {
          "id": 4,
          "question": "A ray of light enters a parallel-sided rectangular glass slab (n = 1.5) from air at an angle of incidence of 45°. What is the angle of emergence into air on the opposite face, and how does the lateral displacement change if the slab thickness is doubled?",
          "options": [
            "30°; lateral displacement halves",
            "45°; lateral displacement doubles",
            "45°; lateral displacement remains unchanged",
            "60°; lateral displacement quadruples"
          ],
          "correctIndex": 1,
          "hint": "Because the two refracting faces of a rectangular slab are parallel, refraction at the second face reverses the bending at the first face.",
          "explanation": "By Snell's law at both parallel interfaces, the emergent ray exits parallel to the incident ray (angle of emergence = 45°), while lateral shift is directly proportional to slab thickness (doubling thickness doubles lateral shift).",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Parallel Slab Emergence & Lateral Shift",
          "studyTip": "Parallel opposite faces make angle of emergence equal to angle of incidence; lateral displacement scales linearly with thickness."
        },
        {
          "id": 5,
          "question": "A convex lens of focal length 25 cm is placed in direct contact with a concave lens of focal length 20 cm. What is the net optical power and focal length of the lens combination?",
          "options": [
            "+9 D; +11.1 cm",
            "-1 D; -100 cm",
            "+1 D; +100 cm",
            "-9 D; -11.1 cm"
          ],
          "correctIndex": 1,
          "hint": "Convert focal lengths to meters (+0.25 m and -0.20 m), calculate individual powers P = 1/f, and add them algebraically.",
          "explanation": "P₁ = 1 / (+0.25 m) = +4 D and P₂ = 1 / (-0.20 m) = -5 D. Net power P = P₁ + P₂ = +4 - 5 = -1 D, corresponding to focal length f = 1 / (-1) = -1 m = -100 cm.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Power of Lenses in Contact",
          "studyTip": "Convert focal lengths to meters with proper signs (+ for convex, - for concave) before summing P = P₁ + P₂."
        },
        {
          "id": 6,
          "question": "The lower half of a converging convex lens is completely covered with opaque black paper. If a luminous object is placed at 2F in front of the lens, what happens to the image formed on a screen at 2F on the other side?",
          "options": [
            "Only the upper half of the object is visible on the screen",
            "Only the lower half of the object is visible on the screen",
            "A complete, inverted image of the exact same size is formed, though its brightness is reduced to half",
            "No image forms because the optical center is blocked"
          ],
          "correctIndex": 2,
          "hint": "Rays from every point on the object still pass through the uncovered upper half of the lens to converge at the same image plane.",
          "explanation": "Every point on the object sends light rays through the entire lens aperture; blocking half the lens reduces the light intensity (brightness) by half without cutting off any part of the image.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Partial Lens Occlusion",
          "studyTip": "Every unblocked part of a convex lens forms the complete image at the same position, just with reduced brightness."
        },
        {
          "id": 7,
          "question": "A convex lens of focal length 15 cm forms a virtual, erect image that is twice the size of the object. At what distance from the lens is the object placed?",
          "options": [
            "7.5 cm",
            "15 cm",
            "22.5 cm",
            "30 cm"
          ],
          "correctIndex": 0,
          "hint": "For a virtual image formed by a lens, m = +2 = v / u, so v = 2u. Substitute into 1/f = 1/v - 1/u.",
          "explanation": "With f = +15 cm and v = 2u, 1/15 = 1/(2u) - 1/u = -1/(2u) → 2u = -15 → u = -7.5 cm (7.5 cm in front of the lens).",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Convex Lens Virtual Image Case",
          "studyTip": "A convex lens forms a virtual magnified image only when the object lies between F and O, with positive m = +v/u."
        },
        {
          "id": 8,
          "question": "When a beam of monochromatic green light travels from air into water, which wave property remains completely invariant?",
          "options": [
            "Speed of propagation",
            "Wavelength",
            "Frequency",
            "Angle with the normal"
          ],
          "correctIndex": 2,
          "hint": "The number of wave crests passing a boundary per second cannot change across media.",
          "explanation": "When light enters a denser medium, its speed and wavelength both decrease by the factor n, whereas its frequency depends solely on the source and remains unchanged.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Refraction Wave Invariance",
          "studyTip": "Frequency depends only on the light source and stays constant across media; speed and wavelength change proportionally."
        },
        {
          "id": 9,
          "question": "A myopic student cannot see objects clearly beyond 80 cm from their eye. What is the nature and power of the corrective lens needed to restore normal distant vision?",
          "options": [
            "Convex lens of power +1.25 D",
            "Concave lens of power -1.25 D",
            "Concave lens of power -0.80 D",
            "Convex lens of power +0.80 D"
          ],
          "correctIndex": 1,
          "hint": "The corrective lens must form a virtual image of an object at infinity (u = -∞) at the eye's far point (v = -80 cm = -0.8 m).",
          "explanation": "1/f = 1/(-0.8) - 1/(-∞) = -1/0.8 → f = -0.8 m. Power P = 1 / (-0.8) = -1.25 D (concave lens).",
          "chapter": "Human Eye and Colourful World",
          "topic": "Myopia Correction Power",
          "studyTip": "To correct myopia, set the concave lens focal length equal to the negative of the person's far point in meters."
        },
        {
          "id": 10,
          "question": "The near point of a hypermetropic eye is 1.0 m (100 cm). What is the power of the corrective lens required to enable the person to read a book held at the normal near point of 25 cm?",
          "options": [
            "+3.0 D",
            "-3.0 D",
            "+4.0 D",
            "+1.0 D"
          ],
          "correctIndex": 0,
          "hint": "Set u = -25 cm (-0.25 m) and v = -100 cm (-1.0 m) in the lens formula.",
          "explanation": "P = 1/f = 1/(-1.0 m) - 1/(-0.25 m) = -1.0 + 4.0 = +3.0 D (convex lens).",
          "chapter": "Human Eye and Colourful World",
          "topic": "Hypermetropia Correction Power",
          "studyTip": "For hypermetropia, the lens forms a virtual image of an object at u = -25 cm at the person's near point v = -100 cm."
        },
        {
          "id": 11,
          "question": "A monochromatic light ray passes through an equilateral glass prism (prism angle A = 60°). If the angle of incidence is 45° and the angle of emergence is 35°, what is the angle of deviation (D)?",
          "options": [
            "10°",
            "20°",
            "30°",
            "80°"
          ],
          "correctIndex": 1,
          "hint": "Apply the prism angle relation i + e = A + D.",
          "explanation": "Using i + e = A + D gives 45° + 35° = 60° + D → 80° = 60° + D → D = 20°.",
          "chapter": "Human Eye and Colourful World",
          "topic": "Prism Angle of Deviation Formula",
          "studyTip": "Apply i + e = A + D directly to solve for angle of deviation D."
        },
        {
          "id": 12,
          "question": "Due to atmospheric refraction, by approximately how much total duration is the apparent length of a day increased between sunrise and sunset, and where does the Sun appear just before actual sunrise?",
          "options": [
            "2 minutes; slightly below the horizon",
            "4 minutes; slightly above the horizon",
            "8 minutes; directly overhead",
            "4 minutes; slightly below the horizon"
          ],
          "correctIndex": 1,
          "hint": "Actual sunrise is advanced by ~2 minutes and actual sunset is delayed by ~2 minutes.",
          "explanation": "Atmospheric refraction bends sunlight downward, making the Sun appear slightly above the horizon ~2 minutes before actual sunrise and ~2 minutes after actual sunset (total +4 minutes).",
          "chapter": "Human Eye and Colourful World",
          "topic": "Atmospheric Refraction & Day Length",
          "studyTip": "Atmospheric refraction advances apparent sunrise by ~2 min and delays sunset by ~2 min, adding ~4 min total."
        },
        {
          "id": 13,
          "question": "Why does the sky appear dark instead of blue to an astronaut aboard a spacecraft orbiting above Earth's atmosphere?",
          "options": [
            "Solar UV radiation absorbs all visible blue wavelengths in space",
            "There is no atmosphere containing air molecules and fine particles to scatter sunlight",
            "Spacecraft windows filter out Rayleigh scattering",
            "Sunlight travels too fast in vacuum to be perceived as blue"
          ],
          "correctIndex": 1,
          "hint": "Blue sky color depends entirely on scattering of shorter wavelengths by atmospheric particles.",
          "explanation": "Without atmospheric molecules or suspended particles in outer space, sunlight is not scattered toward the astronaut's eyes, making the sky appear dark.",
          "chapter": "Human Eye and Colourful World",
          "topic": "Scattering in Space",
          "studyTip": "Blue sky color requires atmospheric particles to scatter short wavelengths; in vacuum space there is no scattering."
        },
        {
          "id": 14,
          "question": "A uniform metallic wire of total resistance R is cut into 5 equal segments, and all 5 segments are connected side-by-side in parallel. What is the equivalent resistance of this parallel arrangement?",
          "options": [
            "R / 5",
            "R / 10",
            "R / 25",
            "5R"
          ],
          "correctIndex": 2,
          "hint": "Cutting the wire into 5 equal parts gives each segment a resistance of R/5; connecting n identical resistors r in parallel yields r/n.",
          "explanation": "Each piece has resistance r = R/5. Connecting 5 identical pieces of resistance R/5 in parallel gives R_eq = (R/5) / 5 = R / 25.",
          "chapter": "Electricity",
          "topic": "Cut Wire Segments in Parallel",
          "studyTip": "Cutting into n equal parts gives R/n each; connecting those n parts in parallel divides again by n, giving R/n²."
        },
        {
          "id": 15,
          "question": "Two resistors of 4 Ω and 12 Ω are connected in parallel, and this parallel combination is connected in series with a 3 Ω resistor across a 12 V battery of negligible internal resistance. What is the current flowing specifically through the 4 Ω resistor?",
          "options": [
            "0.5 A",
            "1.0 A",
            "1.5 A",
            "2.0 A"
          ],
          "correctIndex": 2,
          "hint": "Find the equivalent resistance of the parallel pair first, compute total circuit current, find the potential drop across the parallel branch, and apply I = V/R to the 4 Ω branch.",
          "explanation": "R_parallel = (4 × 12)/(4 + 12) = 3 Ω. Total resistance R_total = 3 Ω + 3 Ω = 6 Ω, so total current I = 12 V / 6 Ω = 2 A. Voltage across the parallel branch = 2 A × 3 Ω = 6 V. Current through the 4 Ω resistor = 6 V / 4 Ω = 1.5 A.",
          "chapter": "Electricity",
          "topic": "Series-Parallel Current Division",
          "studyTip": "Find total R_eq first for main current I, then split I inversely with branch resistances across the parallel pair."
        },
        {
          "id": 16,
          "question": "Two incandescent bulbs rated (220 V, 40 W) and (220 V, 100 W) are connected in **series** across a 220 V mains supply. Which bulb glows brighter and why?",
          "options": [
            "The 100 W bulb, because it always draws higher current",
            "The 40 W bulb, because it has higher electrical resistance and dissipates more power (P = I²R) for the same series current",
            "Both glow with equal brightness because the supply voltage is 220 V",
            "Neither bulb glows in series"
          ],
          "correctIndex": 1,
          "hint": "Calculate each bulb's resistance via R = V² / P, then compare P = I²R when the same current I flows through both in series.",
          "explanation": "R(40 W) = 220²/40 = 1210 Ω and R(100 W) = 220²/100 = 484 Ω. In a series connection, current I is identical through both bulbs, so P = I²R is greater for the 40 W bulb.",
          "chapter": "Electricity",
          "topic": "Bulbs in Series Brightness",
          "studyTip": "Calculate each bulb's filament resistance R = V²/P first; in series, power P = I²R makes the higher-resistance (lower-wattage) bulb brighter."
        },
        {
          "id": 17,
          "question": "What is the ratio of the maximum possible resistance to the minimum possible resistance obtainable by combining four resistors each of resistance 2 Ω?",
          "options": [
            "4 : 1",
            "8 : 1",
            "16 : 1",
            "32 : 1"
          ],
          "correctIndex": 2,
          "hint": "Maximum resistance occurs in pure series; minimum resistance occurs in pure parallel.",
          "explanation": "R_max (4 in series) = 4 × 2 Ω = 8 Ω. R_min (4 in parallel) = 2 Ω / 4 = 0.5 Ω. Ratio R_max : R_min = 8 / 0.5 = 16 : 1.",
          "chapter": "Electricity",
          "topic": "Max vs Min Resistance Ratio",
          "studyTip": "Connecting n equal resistors gives R_max = nR (series) and R_min = R/n (parallel), so R_max / R_min = n²."
        },
        {
          "id": 18,
          "question": "A tapered copper conductor of non-uniform cross-section has circular radius r at end A and radius 2r at end B, carrying a steady direct current I. How do the current and resistance per unit length compare at ends A and B?",
          "options": [
            "Current at A is 4I; resistance per unit length at A and B are equal",
            "Current is I at both ends; resistance per unit length at A is 4 times that at B",
            "Current is I at both ends; resistance per unit length at A is 2 times that at B",
            "Current at B is 4I; resistance per unit length at B is 4 times that at A"
          ],
          "correctIndex": 1,
          "hint": "Steady current is conserved along a series conductor, while resistance per unit length ρ / (πr²) varies inversely with radius squared.",
          "explanation": "Charge conservation dictates that the same steady current I passes every cross-section, while R/L = ρ / (πr²) is inversely proportional to r², making R/L at radius r four times larger than at radius 2r.",
          "chapter": "Electricity",
          "topic": "Non-Uniform Cross Section & Resistance",
          "studyTip": "Steady current I is conserved everywhere along a single wire, whereas R/L = ρ/A scales inversely with r²."
        },
        {
          "id": 19,
          "question": "A household operates two 60 W bulbs for 5 hours daily, one 1000 W electric iron for 1 hour daily, and one 1500 W water heater for 30 minutes daily throughout the 30 days of November. At ₹6 per unit (kWh), what is the monthly electricity bill?",
          "options": [
            "₹360",
            "₹423",
            "₹486",
            "₹540"
          ],
          "correctIndex": 1,
          "hint": "Sum the daily watt-hours, convert to kWh by dividing by 1000, multiply by 30 days, and multiply by ₹6.",
          "explanation": "Daily energy = (2 × 60 × 5) + (1000 × 1) + (1500 × 0.5) = 600 + 1000 + 750 = 2350 Wh = 2.35 kWh. Over 30 days: 2.35 × 30 = 70.5 kWh. Total cost = 70.5 × ₹6 = ₹423.",
          "chapter": "Electricity",
          "topic": "Monthly Household Electricity Bill",
          "studyTip": "Sum daily kWh across all appliances first, multiply by days in the month, then multiply by tariff per kWh."
        },
        {
          "id": 20,
          "question": "A cylindrical nichrome wire has electrical resistivity ρ. If the wire is melted and recast into a cylinder of half the original length and double the original diameter, what is its new resistivity at the same temperature?",
          "options": [
            "ρ / 8",
            "ρ / 4",
            "ρ",
            "4ρ"
          ],
          "correctIndex": 2,
          "hint": "Distinguish between electrical resistance R (which depends on geometry) and resistivity ρ (an intensive material property).",
          "explanation": "Resistivity ρ is an intrinsic property of the material that depends only on its nature and temperature, remaining completely unchanged regardless of changes in length or diameter.",
          "chapter": "Electricity",
          "topic": "Resistivity Invariance Under Recasting",
          "studyTip": "Resistance R depends on geometry, whereas resistivity ρ depends strictly on material and temperature."
        },
        {
          "id": 21,
          "question": "Looking end-on at one circular face of a current-carrying solenoid, the electric current appears to circulate in the clockwise direction. Which magnetic pole is formed at that face, and what happens to the internal magnetic field when a soft iron core is inserted?",
          "options": [
            "North pole; magnetic field weakens",
            "South pole; magnetic field becomes dramatically stronger",
            "North pole; magnetic field drops to zero",
            "South pole; magnetic field reverses direction"
          ],
          "correctIndex": 1,
          "hint": "Use the clock-face rule (clockwise = South, anticlockwise = North) and recall how electromagnets are built.",
          "explanation": "Clockwise current when viewed end-on creates a South magnetic pole, and inserting a soft iron core strongly magnetizes the core, multiplying the solenoid's magnetic field strength.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Solenoid Clock Face Rule & Soft Iron Core",
          "studyTip": "Clockwise current indicates a South pole, counterclockwise indicates North; soft iron strongly amplifies magnetic flux."
        },
        {
          "id": 22,
          "question": "A horizontal overhead power line carries a steady current I from East to West. What is the direction of the magnetic field at a point P directly below the wire, and how does the magnetic field magnitude change if both the current I and the vertical distance r below the wire are doubled?",
          "options": [
            "Toward North; magnitude doubles",
            "Toward South; magnitude remains unchanged",
            "Toward South; magnitude halves",
            "Vertically upward; magnitude quadruples"
          ],
          "correctIndex": 1,
          "hint": "Apply Maxwell's right-hand thumb rule with thumb pointing West, and note that B is proportional to I / r.",
          "explanation": "Pointing the right thumb West curls the fingers beneath the wire toward South. Since magnetic field strength B ∝ I / r, doubling both I and r keeps the ratio I/r—and thus B—unchanged.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Right-Hand Thumb Rule & B ∝ I/r",
          "studyTip": "Point thumb along current (East to West); fingers curl South below the wire. Doubling both I and r keeps I/r unchanged."
        },
        {
          "id": 23,
          "question": "A positively charged alpha particle is projected horizontally toward North inside a uniform magnetic field. Under which orientation of the magnetic field will the alpha particle experience **zero** magnetic deflecting force?",
          "options": [
            "Vertically upward",
            "Vertically downward",
            "Directed toward East",
            "Directed toward South"
          ],
          "correctIndex": 3,
          "hint": "A charged particle moving parallel or anti-parallel to magnetic field lines experiences no magnetic force.",
          "explanation": "Magnetic force on a moving charge vanishes when its velocity vector is parallel or anti-parallel to the magnetic field lines (North or South for a Northward-moving particle).",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Zero Magnetic Lorentz Force Condition",
          "studyTip": "Magnetic force on a moving charge vanishes when velocity is parallel or anti-parallel to the magnetic field."
        },
        {
          "id": 24,
          "question": "Which statement accurately distinguishes **short-circuiting** from **overloading** in a domestic 220 V AC circuit?",
          "options": [
            "Short-circuiting happens when too many bulbs are switched on; overloading happens when the earth wire breaks",
            "Short-circuiting occurs when the live wire directly contacts the neutral wire so resistance drops nearly to zero and current spikes abruptly; overloading occurs when too many high-power appliances draw current beyond the circuit's safe rating",
            "Short-circuiting decreases circuit current; overloading decreases supply voltage to zero",
            "Both occur exclusively in direct-current battery circuits"
          ],
          "correctIndex": 1,
          "hint": "Contrast a direct live-to-neutral fault against excessive simultaneous appliance load on a single circuit.",
          "explanation": "Damaged insulation allowing live and neutral wires to touch causes a near-zero-resistance short circuit, whereas running too many appliances simultaneously on one socket/line causes overloading.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Short-Circuiting vs Overloading",
          "studyTip": "Short-circuiting happens when live and neutral touch directly; overloading happens when too many high-power loads draw excess total current."
        },
        {
          "id": 25,
          "question": "In India, domestic alternating current (AC) has a standard frequency of 50 Hz. How many times does the alternating current reverse its direction of flow in 1 second, and after what time interval does each reversal take place?",
          "options": [
            "50 times per second; every 0.02 s",
            "100 times per second; every 0.01 s",
            "25 times per second; every 0.04 s",
            "200 times per second; every 0.005 s"
          ],
          "correctIndex": 1,
          "hint": "One complete AC cycle consists of a positive half-cycle and a negative half-cycle, meaning two direction reversals per cycle.",
          "explanation": "At 50 Hz (50 complete cycles per second), AC reverses direction twice per cycle—totaling 50 × 2 = 100 reversals per second, occurring once every 1/100 s = 0.01 s.\n</USER_REQUEST>\n<ADDITIONAL_METADATA>\nThe current local time is: 2026-12-03T07:54:16+05:30.\n\nThe user's current state is as follows:\nActive Document: c:\\Users\\vishv\\OneDrive\\Desktop\\Web\\admin.html (LANGUAGE_UNSPECIFIED)\nCursor is on line: 17\n</ADDITIONAL_METADATA>",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "AC Frequency & Direction Reversals",
          "studyTip": "Each full 50 Hz cycle reverses current direction twice (100 reversals/sec), every half-period T/2 = 0.01 s."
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
          "question": "Anhydrous copper(II) nitrate [Cu(NO₃)₂] decomposes strongly upon heating to yield black copper(II) oxide (CuO), reddish-brown nitrogen dioxide (NO₂), and oxygen gas (O₂). In the balanced chemical equation with smallest whole-number coefficients, what is the molar ratio of NO₂ to O₂ evolved?",
          "options": [
            "1 : 1",
            "2 : 1",
            "4 : 1",
            "4 : 3"
          ],
          "correctIndex": 2,
          "hint": "Balance copper and nitrogen atoms first: 2Cu(NO₃)₂ → 2CuO + 4NO₂ + ? O₂, then count oxygen atoms.",
          "explanation": "In 2Cu(NO₃)₂ → 2CuO + 4NO₂ + O₂, the left side has 12 oxygen atoms and the right side has 2 + 8 + 2 = 12 oxygen atoms. Thus, 4 moles of NO₂ are produced for every 1 mole of O₂ (ratio 4 : 1).",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Balancing Nitrate Decomposition",
          "studyTip": "Balance Cu(NO₃)₂ decomposition carefully: 2 Cu(NO₃)₂ → 2 CuO + 4 NO₂ + O₂ gives a 4 : 1 molar ratio."
        },
        {
          "id": 2,
          "question": "A shiny brown metallic element 'X' turns black on heating in air due to the formation of compound 'Y'. When hydrogen gas is passed over heated 'Y', the brown coating of 'X' reappears. Identify 'X', 'Y', and the role of 'Y' in the second reaction:",
          "options": [
            "X = Iron, Y = Fe₂O₃; Y is oxidized",
            "X = Copper, Y = CuO; Y is reduced (acts as oxidizing agent)",
            "X = Silver, Y = Ag₂S; Y is reduced",
            "X = Lead, Y = PbO; Y is oxidized"
          ],
          "correctIndex": 1,
          "hint": "Heating copper in oxygen forms black copper(II) oxide, which loses oxygen when heated with H₂.",
          "explanation": "2Cu + O₂ → 2CuO (black). Passing H₂ over heated CuO gives CuO + H₂ → Cu + H₂O, where CuO loses oxygen (is reduced) back to brown copper metal.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Copper Oxidation & Hydrogen Reduction",
          "studyTip": "Cu (brown) oxidizes in air to black CuO; H₂ reduces CuO back to Cu, making CuO the oxidizing agent."
        },
        {
          "id": 3,
          "question": "When aqueous barium chloride (BaCl₂) is added to aqueous aluminium sulfate [Al₂(SO₄)₃], an immediate white precipitate forms. Which balanced equation accurately represents this reaction?",
          "options": [
            "BaCl₂(aq) + Al₂(SO₄)₃(aq) → BaSO₄(s) + AlCl₃(aq)",
            "3BaCl₂(aq) + Al₂(SO₄)₃(aq) → 3BaSO₄(s) + 2AlCl₃(aq)",
            "2BaCl₂(aq) + 3Al₂(SO₄)₃(aq) → 2BaSO₄(s) + 6AlCl₃(aq)",
            "3BaCl₂(aq) + 2Al₂(SO₄)₃(aq) → 3BaSO₄(s) + 4AlCl₃(aq)"
          ],
          "correctIndex": 1,
          "hint": "Balance the three sulfate (SO₄²⁻) groups from Al₂(SO₄)₃ using 3 formula units of BaCl₂.",
          "explanation": "One mole of Al₂(SO₄)₃ supplies 3 moles of SO₄²⁻ ions, requiring 3 moles of Ba²⁺ from 3BaCl₂ to precipitate 3BaSO₄(s) and leave 2AlCl₃(aq) in solution.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Double Displacement Stoichiometry",
          "studyTip": "Match ion charges (Ba²⁺, Cl⁻, Al³⁺, SO₄²⁻) to write formulas first, then balance BaCl₂ and Al₂(SO₄)₃ coefficients."
        },
        {
          "id": 4,
          "question": "Consider the following processes:\n(i) Dilution of concentrated sulfuric acid\n(ii) Thermal decomposition of ferrous sulfate crystals\n(iii) Photosynthesis in green leaves\n(iv) Cellular respiration in mitochondria\nWhich option contains **only endothermic** processes?",
          "options": [
            "(i) and (iv)",
            "(ii) and (iii)",
            "(i), (ii), and (iii)",
            "(ii), (iii), and (iv)"
          ],
          "correctIndex": 1,
          "hint": "Dilution of strong acids and cellular respiration release heat/energy, whereas decomposition and photosynthesis absorb energy.",
          "explanation": "Thermal decomposition of FeSO₄ requires continuous heat input and photosynthesis absorbs solar energy (both endothermic), whereas acid dilution and respiration are exothermic.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Endothermic vs Exothermic Processes",
          "studyTip": "Acid dilution and cellular respiration release heat (exothermic); thermal decomposition and photosynthesis absorb energy (endothermic)."
        },
        {
          "id": 5,
          "question": "When pale green crystals of ferrous sulfate heptahydrate (FeSO₄·7H₂O) are heated strongly in a dry boiling tube, what sequence of observations occurs?",
          "options": [
            "Green → Blue → Black residue with sweet-smelling gas",
            "Green → Dirty white → Reddish-brown solid (Fe₂O₃) with pungent SO₂ and SO₃ gases",
            "Green → Yellow → Silvery liquid with brown NO₂ fumes",
            "Green → White → Sublimes completely without residue"
          ],
          "correctIndex": 1,
          "hint": "Water of crystallization leaves first, followed by thermal decomposition into ferric oxide and two sulfur oxide gases.",
          "explanation": "Heating FeSO₄·7H₂O first drives off water to form white anhydrous FeSO₄, which then decomposes: 2FeSO₄(s) → Fe₂O₃(s) + SO₂(g) + SO₃(g), leaving a reddish-brown residue and emitting gases smelling of burning sulfur.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Ferrous Sulfate Thermal Decomposition",
          "studyTip": "Track both stages: loss of 7H₂O turns green crystals white, followed by Fe₂O₃ (brown) + SO₂ + SO₃ gases."
        },
        {
          "id": 6,
          "question": "Why is zinc coating (galvanization) preferred over tin coating for protecting iron articles even when the protective layer gets scratched?",
          "options": [
            "Tin reacts violently with atmospheric nitrogen",
            "Zinc is more reactive than iron and undergoes preferential sacrificial oxidation, whereas tin is less reactive than iron and accelerates iron rusting once scratched",
            "Zinc forms an impermeable layer of iron carbide",
            "Tin melts at room temperature in humid air"
          ],
          "correctIndex": 1,
          "hint": "Compare the positions of zinc, iron, and tin in the metal reactivity series.",
          "explanation": "Because zinc lies above iron in the reactivity series, it corrodes sacrificially to protect exposed iron; tin lies below iron, so exposed iron corrodes faster in the presence of moisture.",
          "chapter": "Metals and Non-metals",
          "topic": "Sacrificial Galvanization vs Tin Coating",
          "studyTip": "More reactive Zn protects exposed Fe even when scratched; less reactive Sn accelerates Fe rusting once breached."
        },
        {
          "id": 7,
          "question": "Equal volumes of 0.1 M HCl and 0.1 M CH₃COOH are tested with pH paper and magnesium ribbon. Why does 0.1 M HCl show a significantly lower pH and faster hydrogen evolution despite having the exact same molar concentration?",
          "options": [
            "HCl contains more hydrogen atoms per molecule than CH₃COOH",
            "HCl ionizes almost completely in water to yield a higher H₃O⁺ concentration, whereas CH₃COOH ionizes only partially",
            "CH₃COOH is a basic oxide in aqueous solution",
            "Magnesium does not react with carboxylic acids"
          ],
          "correctIndex": 1,
          "hint": "Distinguish between acid concentration (molarity) and acid strength (degree of ionization in water).",
          "explanation": "Strong acids like HCl dissociate completely into H⁺(aq) and Cl⁻(aq), creating a high [H₃O⁺] concentration, while weak acids like acetic acid remain mostly unionized.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Strong vs Weak Acid Ionization",
          "studyTip": "Same molarity does not mean equal [H⁺]; strong acid HCl ionizes completely while weak acid CH₃COOH ionizes partially."
        },
        {
          "id": 8,
          "question": "Aqueous Solution X has a pH of 3, and aqueous Solution Y has a pH of 6. By what factor is the hydrogen ion concentration [H⁺] in Solution X greater than that in Solution Y?",
          "options": [
            "2 times",
            "3 times",
            "100 times",
            "1,000 times"
          ],
          "correctIndex": 3,
          "hint": "The pH scale is logarithmic to base 10: a decrease of 1 pH unit corresponds to a 10-fold increase in [H⁺].",
          "explanation": "Since pH = -log₁₀[H⁺], a difference of 6 - 3 = 3 pH units means [H⁺] in Solution X is 10³ = 1,000 times higher than in Solution Y.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Logarithmic pH Scale Factor",
          "studyTip": "Each unit decrease in pH multiplies [H⁺] by 10, so ΔpH = 3 corresponds to a 10³ = 1000-fold increase."
        },
        {
          "id": 9,
          "question": "An aqueous solution of a white crystalline salt 'S' turns red litmus blue and reacts with dilute HCl with brisk effervescence to release a colorless gas that turns lime water milky. Identify 'S' and its parent acid and base:",
          "options": [
            "Ammonium chloride (NH₄Cl); HCl and NH₄OH",
            "Sodium carbonate (Na₂CO₃); H₂CO₃ (weak acid) and NaOH (strong base)",
            "Calcium sulfate (CaSO₄); H₂SO₄ and Ca(OH)₂",
            "Sodium chloride (NaCl); HCl and NaOH"
          ],
          "correctIndex": 1,
          "hint": "A basic salt comes from a strong base and a weak acid, and carbonates/bicarbonates evolve CO₂ with acids.",
          "explanation": "Na₂CO₃ is formed from strong base NaOH and weak carbonic acid H₂CO₃, making its aqueous solution alkaline (turns red litmus blue) and releasing CO₂ gas upon reaction with HCl.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Basic Carbonate Salt Hydrolysis",
          "studyTip": "A salt turning red litmus blue comes from a strong base and weak acid; CO₂ fizz with HCl identifies carbonate."
        },
        {
          "id": 10,
          "question": "When bleaching powder (CaOCl₂) is left open in moist air, it gradually loses its characteristic chlorine smell and becomes ineffective because:",
          "options": [
            "It absorbs nitrogen to form calcium nitride",
            "Atmospheric carbon dioxide reacts with CaOCl₂ to form calcium carbonate and release chlorine gas",
            "Oxygen reduces CaOCl₂ into calcium hydride",
            "It sublimes directly into vapor"
          ],
          "correctIndex": 1,
          "hint": "Write the reaction between CaOCl₂ and atmospheric CO₂.",
          "explanation": "CaOCl₂ + CO₂ → CaCO₃ + Cl₂↑. Atmospheric CO₂ displaces chlorine gas slowly over time, leaving behind inert calcium carbonate.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Reaction of Bleaching Powder with Air",
          "studyTip": "Atmospheric CO₂ and moisture gradually convert CaOCl₂ into CaCO₃ while releasing free Cl₂ gas."
        },
        {
          "id": 11,
          "question": "Blue crystals of copper(II) sulfate pentahydrate (CuSO₄·5H₂O) turn into a white powder upon strong heating. If a few drops of 100% pure, water-free ethanol are added to this white powder, what color change is observed?",
          "options": [
            "It turns deep blue immediately",
            "It remains white because restoring the blue color requires water molecules to rebuild the hydrated crystal lattice",
            "It turns bright green",
            "It turns brick red"
          ],
          "correctIndex": 1,
          "hint": "The blue color of hydrated copper sulfate arises specifically from the 5 molecules of water of crystallization.",
          "explanation": "Anhydrous CuSO₄ is white and regains its blue color only when hydrated with water (CuSO₄ + 5H₂O → CuSO₄·5H₂O); anhydrous ethanol supplies no water molecules.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Water of Crystallization vs Anhydrous Ethanol",
          "studyTip": "Anhydrous white CuSO₄ turns blue only in the presence of water; water-free ethanol causes no hydration color change."
        },
        {
          "id": 12,
          "question": "Why is a mild edible acid such as tartaric acid mixed with baking soda (NaHCO₃) to formulate baking powder?",
          "options": [
            "To prevent CO₂ from escaping during baking",
            "To neutralize the bitter-tasting, alkaline sodium carbonate (Na₂CO₃) produced when baking soda is heated",
            "To lower the melting point of flour",
            "To oxidize sugar into ethanol"
          ],
          "correctIndex": 1,
          "hint": "Heating pure NaHCO₃ leaves behind washing soda (Na₂CO₃), which tastes soapy and bitter.",
          "explanation": "On heating, 2NaHCO₃ → Na₂CO₃ + H₂O + CO₂. Tartaric acid reacts with the basic Na₂CO₃ to form neutral, pleasant-tasting sodium tartrate while helping release CO₂.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Role of Tartaric Acid in Baking Powder",
          "studyTip": "Tartaric acid neutralizes bitter alkaline Na₂CO₃ formed when baking soda decomposes upon heating."
        },
        {
          "id": 13,
          "question": "Gold and platinum resist dissolution in concentrated hydrochloric acid or concentrated nitric acid individually, yet dissolve completely in freshly prepared aqua regia. What is the exact volumetric composition of aqua regia?",
          "options": [
            "1 part conc. HCl : 3 parts conc. HNO₃",
            "3 parts conc. HCl : 1 part conc. HNO₃",
            "2 parts conc. H₂SO₄ : 1 part conc. HNO₃",
            "1 part conc. HCl : 1 part conc. H₂SO₄"
          ],
          "correctIndex": 1,
          "hint": "Concentrated hydrochloric acid is present in three times the volume of concentrated nitric acid.",
          "explanation": "Aqua regia is a freshly prepared fuming corrosive mixture of concentrated hydrochloric acid and concentrated nitric acid in a 3 : 1 ratio by volume.",
          "chapter": "Metals and Non-metals",
          "topic": "Aqua Regia Volumetric Ratio",
          "studyTip": "Aqua regia is strictly 3 parts conc. HCl to 1 part conc. HNO₃ by volume."
        },
        {
          "id": 14,
          "question": "Solid sodium chloride (NaCl) does not conduct electricity, whereas molten NaCl and aqueous NaCl conduct electricity readily. Which explanation accounts for this behavior?",
          "options": [
            "Covalent bonds in solid NaCl break into free electrons upon melting",
            "In the solid state, Na⁺ and Cl⁻ ions are locked in a rigid crystal lattice by strong electrostatic attraction and become mobile only when melted or dissolved in water",
            "Solid NaCl contains neutral sodium and chlorine atoms that ionize only above 1000 K",
            "Water reacts chemically with NaCl to produce metallic sodium"
          ],
          "correctIndex": 1,
          "hint": "Electrical conduction in ionic compounds requires the physical movement of charged ions.",
          "explanation": "Ionic solids contain oppositely charged ions held tightly in fixed positions; melting or dissolving overcomes electrostatic lattice forces so ions can migrate toward electrodes.",
          "chapter": "Metals and Non-metals",
          "topic": "Ionic Conductivity States",
          "studyTip": "Ionic solids lock ions in a rigid lattice; melting or dissolving frees Na⁺ and Cl⁻ ions to carry charge."
        },
        {
          "id": 15,
          "question": "Four metals P, Q, R, and S are tested with aqueous salt solutions:\n\n* P displaces Q and R, but cannot displace S.\n* Q displaces R, but cannot displace P or S.\n* R cannot displace any of the other metals.\nArrange P, Q, R, and S in **decreasing order** of chemical reactivity:",
          "options": [
            "P, S, Q, R",
            "S, P, Q, R",
            "S, Q, P, R",
            "R, Q, P, S"
          ],
          "correctIndex": 1,
          "hint": "A more reactive metal displaces a less reactive metal from its aqueous salt solution.",
          "explanation": "S is not displaced by P or Q (most reactive); P displaces Q and R; Q displaces R; R displaces none (least reactive). Thus, decreasing reactivity is S, P, Q, R.",
          "chapter": "Metals and Non-metals",
          "topic": "Displacement Reactivity Series Order",
          "studyTip": "A metal displaces only less reactive metals from their salts; combine pairwise displacement results carefully."
        },
        {
          "id": 16,
          "question": "Most metals do not evolve hydrogen gas when treated with nitric acid (HNO₃) because HNO₃ is a strong oxidizing agent. Which pair of metals reacts with **very dilute** HNO₃ to evolve H₂ gas?",
          "options": [
            "Copper and Silver",
            "Magnesium and Manganese",
            "Zinc and Iron",
            "Aluminium and Lead"
          ],
          "correctIndex": 1,
          "hint": "Remember the two specific metallic exceptions from NCERT Chapter 3: Mg and Mn.",
          "explanation": "Magnesium (Mg) and Manganese (Mn) react with very dilute nitric acid to liberate hydrogen gas, whereas other metals have their evolved H₂ oxidized to water by HNO₃.",
          "chapter": "Metals and Non-metals",
          "topic": "Metals Evolving H₂ with Very Dilute HNO₃",
          "studyTip": "Only Mg and Mn react with very dilute (~1%) HNO₃ to liberate hydrogen gas instead of nitrogen oxides."
        },
        {
          "id": 17,
          "question": "Why is sodium metal extracted industrially by the electrolysis of molten sodium chloride rather than by heating sodium oxide with carbon?",
          "options": [
            "Carbon reacts explosively with sodium chloride",
            "Sodium has a higher affinity for oxygen than carbon does, so carbon cannot reduce sodium oxide",
            "Sodium oxide is a gas at room temperature",
            "Electrolysis of aqueous NaCl yields pure sodium metal at the cathode"
          ],
          "correctIndex": 1,
          "hint": "Highly reactive metals at the top of the reactivity series bind oxygen far too tightly for carbon reduction.",
          "explanation": "Metals high in the reactivity series (K, Na, Ca, Mg, Al) have greater affinity for oxygen than carbon, requiring electrolytic reduction of their molten chlorides or oxides.",
          "chapter": "Metals and Non-metals",
          "topic": "Electrolytic Reduction of Reactive Metals",
          "studyTip": "Metals high in the activity series (Na, K, Ca, Mg, Al) bind oxygen too strongly for carbon reduction and require electrolysis."
        },
        {
          "id": 18,
          "question": "During the extraction of copper from copper glance (Cu₂S), the ore is first partially roasted in air and then heated further in the absence of air. Which pair of equations represents this self-reduction process?",
          "options": [
            "2Cu₂S + 3O₂ → 2Cu₂O + 2SO₂; followed by 2Cu₂O + Cu₂S → 6Cu + SO₂",
            "Cu₂S + 2O₂ → 2CuO + SO₂; followed by CuO + C → Cu + CO",
            "Cu₂S + H₂ → 2Cu + H₂S; followed by 2Cu + O₂ → 2CuO",
            "2Cu₂S + 3O₂ → 4Cu + 2SO₃; followed by Cu + SO₃ → CuSO₃"
          ],
          "correctIndex": 0,
          "hint": "Copper(I) oxide formed during partial roasting reduces the remaining copper(I) sulfide to metallic copper.",
          "explanation": "Partial roasting converts part of Cu₂S into Cu₂O, which then reacts with unconverted Cu₂S upon further heating to yield blister copper and sulfur dioxide gas.",
          "chapter": "Metals and Non-metals",
          "topic": "Copper Glance Auto-Reduction",
          "studyTip": "Partial roasting converts some Cu₂S to Cu₂O, which then reduces remaining Cu₂S to blister Cu without carbon."
        },
        {
          "id": 19,
          "question": "How many shared electron pairs (covalent bonds) and how many unshared valence electron pairs (lone pairs) are present in a single molecule of carbon dioxide (CO₂)?",
          "options": [
            "2 shared pairs and 4 lone pairs",
            "4 shared pairs and 4 lone pairs",
            "4 shared pairs and 2 lone pairs",
            "3 shared pairs and 4 lone pairs"
          ],
          "correctIndex": 1,
          "hint": "Draw the electron dot structure O=C=O and count all bonding pairs plus the non-bonding pairs on both oxygen atoms.",
          "explanation": "Carbon forms two double covalent bonds with the two oxygen atoms (4 shared pairs total), and each oxygen atom retains 2 non-bonding valence electron pairs (4 lone pairs total).",
          "chapter": "Carbon and its Compounds",
          "topic": "Lewis Dot Structure of CO₂",
          "studyTip": "Count shared bonding pairs (two double bonds = 4) and remaining non-bonding lone pairs on both O atoms (2 + 2 = 4)."
        },
        {
          "id": 20,
          "question": "What is the exact difference between the total number of covalent bonds in one molecule of cyclohexane (C₆H₁₂) and one molecule of benzene (C₆H₆)?",
          "options": [
            "2",
            "3",
            "6",
            "9"
          ],
          "correctIndex": 1,
          "hint": "Count all C–C single, C=C double, and C–H single bonds in each ring structure separately, then subtract.",
          "explanation": "Cyclohexane (C₆H₁₂) has 6 C–C single bonds + 12 C–H single bonds = 18 covalent bonds. Benzene (C₆H₆) has 3 C–C single bonds + 3 C=C double bonds (9 C-to-C bonds) + 6 C–H single bonds = 15 covalent bonds. The difference is 18 - 15 = 3.",
          "chapter": "Carbon and its Compounds",
          "topic": "Covalent Bonds in Cyclohexane vs Benzene",
          "studyTip": "Draw both C₆ rings explicitly: cyclohexane has 6 C–C + 12 C–H = 18 single bonds; benzene has 3 C–C + 3 C=C + 6 C–H = 15 covalent bonds (or 12 bonds counting double bond pairs vs 18 single bonds; subtract 18 - 15 = 3)."
        },
        {
          "id": 21,
          "question": "Two successive members of a homologous series differ in molecular formula by a –CH₂– unit. What is the difference in their molecular masses, and which pair represents consecutive members of the same homologous series?",
          "options": [
            "12 u; CH₄ and C₂H₄",
            "14 u; CH₃OH and C₂H₅OH",
            "16 u; C₂H₆ and C₃H₈",
            "14 u; HCOOH and CH₃CHO"
          ],
          "correctIndex": 1,
          "hint": "Atomic mass of C = 12 u and H = 1 u, so –CH₂– has mass 12 + 2(1) = 14 u.",
          "explanation": "A –CH₂– unit has a molecular mass of 14 u, and methanol (CH₃OH) and ethanol (C₂H₅OH) are consecutive members of the alcohol homologous series.",
          "chapter": "Carbon and its Compounds",
          "topic": "Homologous Series Mass Increment",
          "studyTip": "Every –CH₂– increment adds 12 + 2(1) = 14 u, and consecutive members must share the same functional group."
        },
        {
          "id": 22,
          "question": "Ethanol is heated at 443 K with excess concentrated sulfuric acid to produce gas 'G'. When gas 'G' is bubbled through reddish-brown bromine water, the solution turns colorless because:",
          "options": [
            "Concentrated H₂SO₄ oxidizes bromine into colorless bromide ions",
            "Gas 'G' is ethene (C₂H₄), which undergoes an addition reaction with bromine across its double bond to form colorless 1,2-dibromoethane",
            "Gas 'G' is ethane (C₂H₆), which substitutes bromine in the dark",
            "Gas 'G' is CO₂, which precipitates bromine"
          ],
          "correctIndex": 1,
          "hint": "Excess hot concentrated H₂SO₄ dehydrates ethanol into an unsaturated alkene.",
          "explanation": "Dehydration of ethanol gives ethene (CH₂=CH₂), an unsaturated hydrocarbon that decolorizes bromine water via an addition reaction.",
          "chapter": "Carbon and its Compounds",
          "topic": "Dehydration of Ethanol & Unsaturation Test",
          "studyTip": "Excess conc. H₂SO₄ at 443 K dehydrates ethanol to ethene (CH₂=CH₂), whose double bond decolorizes bromine water."
        },
        {
          "id": 23,
          "question": "When ethyl ethanoate (CH₃COOC₂H₅) is heated with aqueous sodium hydroxide (NaOH), it converts into ethanol and sodium ethanoate. What is this chemical reaction called?",
          "options": [
            "Esterification",
            "Saponification",
            "Hydrogenation",
            "Fermentation"
          ],
          "correctIndex": 1,
          "hint": "Alkaline hydrolysis of esters forms the basis of soap manufacturing.",
          "explanation": "Alkaline hydrolysis of an ester with NaOH yields an alcohol and the sodium salt of a carboxylic acid—known as saponification because it is used to make soaps from fats/oils.",
          "chapter": "Carbon and its Compounds",
          "topic": "Saponification of Esters",
          "studyTip": "Alkaline hydrolysis of esters with NaOH yields alcohol and sodium carboxylate salt and is called saponification."
        },
        {
          "id": 24,
          "question": "Why do synthetic detergents clean fabrics effectively in hard water without forming curdy scum, unlike traditional soaps?",
          "options": [
            "Detergents precipitate calcium and magnesium ions as soluble gases",
            "The charged sulfonate/sulfate heads of detergents do not form insoluble precipitates with Ca²⁺ and Mg²⁺ ions in hard water",
            "Detergents convert hard water into distilled water",
            "Detergents lack hydrophobic hydrocarbon tails"
          ],
          "correctIndex": 1,
          "hint": "Compare the solubility of calcium/magnesium salts of carboxylic acids (soaps) versus sulfonic acids (detergents).",
          "explanation": "Synthetic detergents are sodium salts of sulfonic acids or ammonium salts whose ionic ends remain soluble even in the presence of Ca²⁺ and Mg²⁺ ions in hard water.",
          "chapter": "Carbon and its Compounds",
          "topic": "Hard Water Action of Detergents vs Soaps",
          "studyTip": "Ca²⁺/Mg²⁺ form insoluble curdy scum with carboxylate soaps, whereas sulfonate/sulfate detergent salts stay soluble."
        },
        {
          "id": 25,
          "question": "How many distinct structural (chain) isomers exist for pentane (C₅H₁₂) and hexane (C₆H₁₄) respectively?",
          "options": [
            "2 and 4",
            "3 and 5",
            "3 and 4",
            "4 and 6"
          ],
          "correctIndex": 1,
          "hint": "Pentane has n-pentane, isopentane, and neopentane; count the straight and branched carbon skeletons for 6 carbons.",
          "explanation": "Pentane (C₅H₁₂) has 3 structural isomers (n-pentane, 2-methylbutane, 2,2-dimethylpropane), and hexane (C₆H₁₄) has 5 structural isomers (n-hexane, 2-methylpentane, 3-methylpentane, 2,2-dimethylbutane, 2,3-dimethylbutane).",
          "chapter": "Carbon and its Compounds",
          "topic": "Alkane Structural Chain Isomers",
          "studyTip": "Draw distinct carbon skeletons systematically: C₅H₁₂ has 3 isomers (n-, iso-, neo-pentane) and C₆H₁₄ has 5 isomers."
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
          "question": "In the starch test on a variegated leaf (having green and non-green patches), the leaf is boiled in alcohol inside a water bath before adding iodine solution. Why is a water bath mandatory, and what color do the non-green patches turn upon adding iodine?",
          "options": [
            "To prevent evaporation of iodine; blue-black",
            "Because alcohol is highly flammable and dissolves chlorophyll; yellowish-brown",
            "To soften cell walls without rupturing vacuoles; violet",
            "Because boiling water alone dissolves chlorophyll; colorless"
          ],
          "correctIndex": 1,
          "hint": "Ethanol has a low boiling point and catches fire easily over a direct flame; non-green patches lack chlorophyll.",
          "explanation": "Alcohol decolorizes the leaf by extracting chlorophyll so iodine color changes are visible, and a water bath prevents the volatile alcohol from igniting. Non-green areas cannot photosynthesize starch, so they retain the yellowish-brown color of iodine.",
          "chapter": "Life Processes",
          "topic": "Variegated Leaf Starch Test",
          "studyTip": "Ethanol is flammable and must be heated in a water bath; non-green patches lack chlorophyll/starch so iodine remains yellowish-brown."
        },
        {
          "id": 2,
          "question": "Which statement accurately explains why aquatic vertebrates such as fishes exhibit a significantly higher breathing rate than terrestrial vertebrates?",
          "options": [
            "Water has higher viscosity, slowing diffusion across gill filaments",
            "The concentration of dissolved oxygen in water is far lower than the concentration of oxygen in air",
            "Fishes possess single-chambered hearts that pump oxygenated blood directly to tissues",
            "Gill capillaries lack hemoglobin to bind dissolved oxygen"
          ],
          "correctIndex": 1,
          "hint": "Compare the availability of O₂ per unit volume in water versus atmospheric air.",
          "explanation": "Because water holds a much smaller amount of dissolved O₂ compared to air, aquatic organisms must pass large volumes of water rapidly across their gills to meet metabolic oxygen demands.",
          "chapter": "Life Processes",
          "topic": "Aquatic vs Terrestrial Breathing Rate",
          "studyTip": "Dissolved O₂ concentration in water is vastly lower than O₂ concentration in air, forcing faster water pumping over gills."
        },
        {
          "id": 3,
          "question": "What anatomical feature prevents the human trachea from collapsing during expiration when internal air pressure falls, and what ensures continuous gas exchange in the lungs between breaths?",
          "options": [
            "Smooth muscle sphincters; tidal volume",
            "C-shaped cartilaginous rings; residual volume of air",
            "Pleural fluid pressure; vital capacity",
            "Alveolar surfactant; dead-space air"
          ],
          "correctIndex": 1,
          "hint": "Think of the structural rings supporting the windpipe and the air that can never be forcefully exhaled.",
          "explanation": "Incomplete C-shaped rings of cartilage keep the tracheal airway open even at low air pressure, while the residual volume of air remaining in alveoli provides sufficient time for O₂ absorption and CO₂ release between breathing cycles.",
          "chapter": "Life Processes",
          "topic": "Tracheal Cartilage & Residual Volume",
          "studyTip": "C-shaped cartilage rings keep the windpipe open, while residual lung volume keeps O₂/CO₂ exchange continuous between breaths."
        },
        {
          "id": 4,
          "question": "Identify the strictly accurate sequence of blood flow in human double circulation starting from the vena cava:",
          "options": [
            "Vena cava → Left atrium → Left ventricle → Pulmonary artery → Lungs → Pulmonary vein → Right atrium → Right ventricle → Aorta",
            "Vena cava → Right atrium → Right ventricle → Pulmonary vein → Lungs → Pulmonary artery → Left atrium → Left ventricle → Aorta",
            "Vena cava → Right atrium → Right ventricle → Pulmonary artery → Lungs → Pulmonary vein → Left atrium → Left ventricle → Aorta",
            "Vena cava → Right ventricle → Right atrium → Pulmonary artery → Lungs → Pulmonary vein → Left ventricle → Left atrium → Aorta"
          ],
          "correctIndex": 2,
          "hint": "Deoxygenated blood enters the right side of the heart and is pumped to the lungs via an artery; oxygenated blood returns to the left side via a vein.",
          "explanation": "Deoxygenated blood from the body enters the right atrium via the vena cava, moves to the right ventricle, is pumped through the pulmonary artery to the lungs for oxygenation, returns via the pulmonary vein to the left atrium, enters the left ventricle, and exits via the aorta.",
          "chapter": "Life Processes",
          "topic": "Human Double Circulation Sequence",
          "studyTip": "Trace from vena cava: Right Atrium → Right Ventricle → Pulmonary Artery → Lungs → Pulmonary Vein → Left Atrium → Left Ventricle → Aorta."
        },
        {
          "id": 5,
          "question": "If a nephrotoxic drug selectively halts tubular reabsorption in the nephron while leaving glomerular ultrafiltration intact, what immediate change occurs in urine output?",
          "options": [
            "Complete cessation of urine formation (anuria)",
            "Production of a large volume of dilute urine containing glucose and amino acids",
            "Production of highly concentrated urine rich in urea only",
            "Leakage of red blood cells and large plasma proteins into the filtrate"
          ],
          "correctIndex": 1,
          "hint": "Bowman's capsule filters water, glucose, amino acids, salts, and urea non-selectively; tubules normally reclaim useful solutes and ~99% of water.",
          "explanation": "Without selective tubular reabsorption along the renal tubule, filtered water, glucose, amino acids, and essential ions are not reclaimed into peritubular capillaries and are excreted directly in large volumes of dilute urine.",
          "chapter": "Life Processes",
          "topic": "Nephron Filtration vs Tubular Reabsorption",
          "studyTip": "About 99% of glomerular filtrate (~180 L/day) is normally reabsorbed; blocking reabsorption triggers massive watery urine loss."
        },
        {
          "id": 6,
          "question": "Unlike water ascent in xylem, translocation of sucrose through phloem sieve tubes requires metabolic energy (ATP) because:",
          "options": [
            "Sucrose molecules are too large to pass through sieve plates without active pumping",
            "Active loading of sucrose into phloem increases osmotic pressure, drawing water from xylem to generate a pressure gradient toward sinks",
            "Phloem transport occurs exclusively downward against osmotic gradients",
            "Companion cells actively pump water out of sieve tubes at the source"
          ],
          "correctIndex": 1,
          "hint": "Connect ATP-driven sucrose loading at the source leaf with water influx from adjacent xylem.",
          "explanation": "Energy from ATP transfers sucrose into phloem tissue, raising its osmotic pressure so water enters from adjacent xylem; the resulting high hydrostatic pressure drives sap flow toward regions of lower pressure (sinks).",
          "chapter": "Life Processes",
          "topic": "Active Phloem Translocation",
          "studyTip": "Sucrose loading raises osmotic pressure inside phloem sieve tubes, drawing water from xylem via ATP-driven active transport."
        },
        {
          "id": 7,
          "question": "If a medication completely inhibits hydrochloric acid (HCl) secretion by gastric glands in the stomach, which digestive process is directly impaired?",
          "options": [
            "Emulsification of dietary triglycerides",
            "Conversion of inactive pepsinogen into active pepsin for initial protein digestion",
            "Breakdown of starch into maltose",
            "Absorption of amino acids across gastric villi"
          ],
          "correctIndex": 1,
          "hint": "Gastric protein-digesting enzymes require a strongly acidic environment to become catalytically active.",
          "explanation": "HCl creates an acidic medium in the stomach required to activate pepsinogen into pepsin; without HCl, pepsin remains inactive and protein digestion in the stomach stops.",
          "chapter": "Life Processes",
          "topic": "Gastric HCl & Pepsin Activation",
          "studyTip": "Gastric HCl provides the acidic pH needed to activate pepsinogen into pepsin for protein digestion."
        },
        {
          "id": 8,
          "question": "When a person accidentally touches a hot object, the hand pulls away slightly before the person consciously perceives pain. Which neuroanatomical arrangement explains this delay?",
          "options": [
            "Sensory neurons conduct impulses faster than motor neurons",
            "The spinal reflex arc routes signals directly from sensory to motor neurons in the spinal cord, whereas ascending tracts take longer to reach the cerebral cortex",
            "Neurotransmitters are bypassed at spinal synapses during emergencies",
            "The cerebellum processes pain impulses before relaying them to the spinal cord"
          ],
          "correctIndex": 1,
          "hint": "Compare the short loop through the spinal cord gray matter with the longer ascending pathway to the brain.",
          "explanation": "Reflex arcs form in the spinal cord so effector muscles respond immediately, while separate ascending nerve fibers carry sensory information up to the thinking regions of the brain, resulting in slightly delayed conscious awareness.",
          "chapter": "Control and Coordination",
          "topic": "Spinal Reflex Arc vs Brain Perception",
          "studyTip": "Motor signals loop rapidly through the spinal cord before ascending sensory impulses reach the cerebral cortex."
        },
        {
          "id": 9,
          "question": "When a potted plant is illuminated exclusively from one side, its shoot tip bends toward the light source because:",
          "options": [
            "Light destroys auxin on the illuminated side, causing cells there to divide faster",
            "Auxin diffuses toward the shaded side, stimulating greater cell elongation on the shaded side than on the illuminated side",
            "Gibberellins accumulate on the illuminated side and inhibit stem growth",
            "Turgor pressure drops in cells on the shaded side"
          ],
          "correctIndex": 1,
          "hint": "Auxin promotes cell elongation and accumulates away from direct light.",
          "explanation": "When growing plants detect unilateral light, auxin synthesized at the shoot tip diffuses toward the shady side, causing cells there to elongate more rapidly and bending the shoot toward the light.",
          "chapter": "Control and Coordination",
          "topic": "Auxin-Mediated Phototropism",
          "studyTip": "Auxin diffuses to the shaded side of the shoot tip, causing faster cell elongation there and bending toward light."
        },
        {
          "id": 10,
          "question": "After a high-carbohydrate meal, blood glucose rises and triggers insulin secretion. Once blood glucose returns to baseline, insulin secretion declines sharply. This regulatory loop exemplifies:",
          "options": [
            "Positive feedback mediated by the pituitary gland",
            "Negative feedback regulation by pancreatic endocrine cells",
            "Reflex arc control via the medulla oblongata",
            "Tropic hormone cascade from the thyroid gland"
          ],
          "correctIndex": 1,
          "hint": "The physiological response (lowering blood glucose) switches off the stimulus that initiated hormone release.",
          "explanation": "Pancreatic cells detect elevated blood sugar and secrete insulin; as blood glucose falls back to normal levels, the stimulus diminishes and insulin secretion is inhibited—a classic negative feedback mechanism.",
          "chapter": "Control and Coordination",
          "topic": "Negative Feedback Hormonal Regulation",
          "studyTip": "A physiological response that counteracts and turns down its own trigger exemplifies negative feedback."
        },
        {
          "id": 11,
          "question": "A germinating pea seed is placed horizontally in moist sawdust held inside a wire-mesh sieve suspended above a beaker. Initially, the radicle grows downward through the mesh into the air, but soon curves upward back into the moist sawdust. This demonstrates that:",
          "options": [
            "Positive geotropism is stronger than hydrotropism in roots",
            "Positive hydrotropism is a stronger directional stimulus than positive geotropism in roots",
            "Negative phototropism overrides hydrotropism in roots",
            "Auxin inhibits root growth only in dry air"
          ],
          "correctIndex": 1,
          "hint": "Compare the pull of gravity against the attraction toward moisture in the sawdust above the mesh.",
          "explanation": "Although gravity initially directs the radicle downward through the sieve, the moisture gradient in the sawdust exerts a stronger hydrotropic pull, causing the root tip to curve upward back toward water.",
          "chapter": "Control and Coordination",
          "topic": "Hydrotropism vs Geotropism in Roots",
          "studyTip": "For plant roots, positive hydrotropism toward moisture is stronger than positive geotropism."
        },
        {
          "id": 12,
          "question": "A patient retains intact memory, speech, voluntary limb coordination, and balance while walking, but suffers life-threatening failure of blood pressure regulation, salivation, and vomiting reflexes. Which brain structure is damaged?",
          "options": [
            "Cerebrum",
            "Cerebellum",
            "Medulla oblongata",
            "Olfactory lobe"
          ],
          "correctIndex": 2,
          "hint": "Involuntary autonomic centers controlling heart rate, blood pressure, salivation, and vomiting reside in the lowermost hindbrain.",
          "explanation": "Voluntary thought resides in the cerebrum and posture/balance in the cerebellum, whereas involuntary vital centers (blood pressure, salivation, vomiting) are controlled by the medulla in the hindbrain.",
          "chapter": "Control and Coordination",
          "topic": "Medulla Oblongata Functions",
          "studyTip": "Involuntary vital centers (blood pressure, salivation, vomiting) reside in the hindbrain medulla oblongata."
        },
        {
          "id": 13,
          "question": "Why are minor biochemical variations during DNA replication essential for the long-term survival of a species, even though exact copying is needed to maintain body design?",
          "options": [
            "Variations prevent the formation of additional cellular apparatus during cell division",
            "Variations create genetic diversity so some individuals in a population can survive drastic environmental or niche changes",
            "Variations accelerate binary fission in multicellular organisms",
            "Variations eliminate the need for sexual reproduction"
          ],
          "correctIndex": 1,
          "hint": "Consider what happens to a genetically uniform population if water temperature or climate suddenly shifts.",
          "explanation": "If an ecological niche changes abruptly, a population of identical clones could be wiped out completely, whereas built-in DNA variations ensure some variants possess traits suited to survive and propagate the species.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Role of DNA Copying Variations",
          "studyTip": "Minor DNA variations create raw diversity that enables some individuals to survive sudden environmental shifts."
        },
        {
          "id": 14,
          "question": "Which statement accurately distinguishes regeneration in *Planaria* from fragmentation in *Spirogyra*?",
          "options": [
            "*Planaria* reproduces solely by spores, whereas *Spirogyra* uses budding",
            "Regeneration in *Planaria* requires specialized cells that proliferate and differentiate into organized tissues, whereas *Spirogyra* simply breaks into multicellular pieces upon maturation",
            "*Spirogyra* can regenerate only from its holdfast cell, whereas any cell of *Planaria* forms a filament",
            "Regeneration occurs only in unicellular organisms, whereas fragmentation occurs only in vertebrates"
          ],
          "correctIndex": 1,
          "hint": "One relies on specialized stem-like cells undergoing organized differentiation; the other is simple mechanical breaking of a mature filament.",
          "explanation": "*Planaria* relies on specialized cells that multiply and undergo developmental differentiation to rebuild missing body parts, whereas *Spirogyra* breaks into smaller pieces upon reaching maturity, each growing into a new individual.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Regeneration vs Fragmentation",
          "studyTip": "Planaria regeneration relies on specialized stem-like cells after injury, whereas Spirogyra splits naturally into filaments at maturity."
        },
        {
          "id": 15,
          "question": "In an artificial hybridization experiment, a plant breeder removes the anthers from a bisexual flower bud before they mature and covers the flower with a bag. Later, pollen from another plant is dusted onto the stigma, resulting in seed formation. Which sequence correctly describes the post-pollination events?",
          "options": [
            "Pollen tube grows through style → male germ cell fuses with female egg cell in ovule → zygote forms → ovule develops into seed",
            "Ovule migrates up the style → fuses with pollen grain on stigma → ovary becomes seed",
            "Male germ cell fuses with sepal → embryo forms → anther develops into fruit",
            "Pollen grain divides by binary fission inside the stigma → ovary becomes seed"
          ],
          "correctIndex": 0,
          "hint": "Trace the male germ cell's path from the stigma down to the female gamete inside the ovule.",
          "explanation": "After landing on a compatible stigma, a pollen tube grows down the style to reach the ovule, delivering the male germ cell to fuse with the egg cell (fertilization) to form a zygote, after which the ovule becomes a seed and the ovary becomes a fruit.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Double-Check Post-Pollination Flower Sequence",
          "studyTip": "Follow events chronologically: pollen tube growth → fertilization → zygote → embryo/ovule-to-seed → ovary-to-fruit."
        },
        {
          "id": 16,
          "question": "Following a surgical vasectomy (cutting and tying both vasa deferentia) in a human male, what is the composition of the ejaculated fluid?",
          "options": [
            "Pure spermatozoa without any glandular secretions",
            "Secretions from the seminal vesicles and prostate gland completely lacking spermatozoa",
            "Urine mixed with testosterone",
            "Complete absence of any fluid discharge"
          ],
          "correctIndex": 1,
          "hint": "Seminal vesicles and the prostate gland empty their fluids into the urethra downstream of the vas deferens ligation.",
          "explanation": "Blocking the vas deferens prevents sperm produced in the testes from entering the urethra, while the prostate and seminal vesicles still contribute their nutritive and lubricating fluids.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Vasectomy Composition of Semen",
          "studyTip": "Cutting the vasa deferentia blocks sperm transport from testes, while prostate and seminal vesicles still secrete fluid."
        },
        {
          "id": 17,
          "question": "Why does the thick, spongy, blood-vessel-rich inner lining of the human uterus (endometrium) break down and shed during menstruation?",
          "options": [
            "High levels of testosterone cause uterine muscle spasms",
            "Because the released egg is not fertilized, the prepared uterine lining is no longer needed to nourish an embryo and disintegrates",
            "Ovulation physically ruptures the uterine wall",
            "Sperm enzymes digest the uterine lining if implantation fails"
          ],
          "correctIndex": 1,
          "hint": "Every month the uterus prepares for a potential pregnancy; if fertilization does not occur, that preparation is discarded.",
          "explanation": "The uterus builds a thick, vascularized lining each cycle to support a fertilized egg; if fertilization does not take place, the lining slowly breaks down and exits through the vagina as blood and mucus.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Menstrual Cycle & Endometrial Breakdown",
          "studyTip": "If fertilization fails, declining hormone support causes the thick vascular uterine lining to shed as menstrual flow."
        },
        {
          "id": 18,
          "question": "How does the contraceptive mechanism of an intrauterine device such as Copper-T differ fundamentally from that of oral contraceptive pills?",
          "options": [
            "Copper-T alters systemic hormone levels to block ovulation, whereas oral pills act as a physical sheath",
            "Copper-T is placed inside the uterus to prevent implantation of the fertilized egg, whereas oral pills change hormonal balance so eggs are not released from the ovary",
            "Copper-T permanently blocks the fallopian tubes, whereas oral pills destroy sperm in the testes",
            "Both work exclusively by killing sperm in the vagina"
          ],
          "correctIndex": 1,
          "hint": "Distinguish between preventing implantation inside the uterine cavity versus hormonally suppressing ovulation.",
          "explanation": "Oral pills modify hormonal balance to inhibit ovulation, whereas Copper-T is inserted into the uterus where it prevents implantation of an embryo (and impairs sperm motility).",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Copper-T vs Oral Contraceptive Pills",
          "studyTip": "Copper-T suppresses sperm motility/implantation locally in the uterus, whereas hormonal pills inhibit ovulation."
        },
        {
          "id": 19,
          "question": "Two pea plants with round seeds are crossed, yielding 76 round-seeded and 24 wrinkled-seeded offspring. What are the genotypes of the parent plants, and what fraction of the **round-seeded** offspring are expected to be homozygous?",
          "options": [
            "RR × Rr; 1/2",
            "Rr × Rr; 1/3",
            "Rr × Rr; 1/4",
            "Rr × rr; 1/3"
          ],
          "correctIndex": 1,
          "hint": "Notice the 3 : 1 phenotypic ratio (76 : 24), and carefully read the denominator asked: fraction of the *round-seeded* progeny, not total progeny.",
          "explanation": "A 3 : 1 phenotypic ratio arises from crossing two heterozygotes (Rr × Rr), giving genotypes 1 RR : 2 Rr : 1 rr. Out of the 3 round-seeded genotypes (1 RR + 2 Rr), 1 out of 3 (1/3) is homozygous dominant (RR).",
          "chapter": "Heredity and Evolution",
          "topic": "Monohybrid 3:1 Ratio & Genotypic Fractions",
          "studyTip": "A ~3:1 phenotypic ratio points to Rr × Rr; among the 3 round offspring (1 RR : 2 Rr), 1/3 are homozygous RR."
        },
        {
          "id": 20,
          "question": "In Mendel's dihybrid cross between pure tall pea plants bearing purple flowers (TTPP) and pure dwarf pea plants bearing white flowers (ttpp), 320 F₂ plants are raised. Assuming independent assortment, how many F₂ plants are expected to be **dwarf with purple flowers**?",
          "options": [
            "20",
            "60",
            "180",
            "240"
          ],
          "correctIndex": 1,
          "hint": "Recall the F₂ dihybrid phenotypic ratio 9 : 3 : 3 : 1, where each recombinant phenotype represents 3/16 of the total F₂ population.",
          "explanation": "In the F₂ generation, 9/16 are tall purple, 3/16 are tall white, 3/16 are dwarf purple, and 1/16 are dwarf white. For 320 plants, dwarf purple plants = (3/16) × 320 = 60.",
          "chapter": "Heredity and Evolution",
          "topic": "Dihybrid Cross Recombinant Fraction",
          "studyTip": "In a 9:3:3:1 dihybrid F₂ ratio, each single-recessive recombinant phenotype makes up 3/16 of total offspring."
        },
        {
          "id": 21,
          "question": "If mice have their tails surgically removed for 20 consecutive generations, the 21st generation is still born with full-length tails because:",
          "options": [
            "Tail length is controlled by dominant alleles in somatic skin cells",
            "Surgical removal alters only non-reproductive somatic tissues and causes no change in the DNA of germ cells",
            "Environmental factors immediately regenerate missing alleles during embryonic development",
            "Recessive genes for long tails mutate back every generation"
          ],
          "correctIndex": 1,
          "hint": "Only genetic changes occurring within reproductive germ cells (gametes) can be passed to offspring.",
          "explanation": "Acquired physical modifications to somatic tissues do not alter the DNA sequences within germ cells, so they cannot be inherited by subsequent generations.",
          "chapter": "Heredity and Evolution",
          "topic": "Acquired vs Inherited Traits",
          "studyTip": "Somatic changes like amputated tails do not alter germ-line DNA and therefore cannot be passed to offspring."
        },
        {
          "id": 22,
          "question": "Which statement correctly contrasts sex determination in humans with that in certain reptiles such as turtles or crocodiles?",
          "options": [
            "Humans rely on incubation temperature, whereas turtles rely on XY chromosomes",
            "In humans, sex is genetically determined at fertilization by paternal sex chromosomes (X or Y), whereas in several reptiles, egg incubation temperature determines sex",
            "Both humans and reptiles determine sex exclusively through maternal X chromosomes",
            "In humans, females are heterogametic (XY) and males are homogametic (XX)"
          ],
          "correctIndex": 1,
          "hint": "Compare chromosomal inheritance in mammals with environmental temperature cues in reptiles.",
          "explanation": "Human ova always carry an X chromosome, so fertilization by an X- or Y-bearing sperm determines female (XX) or male (XY) sex; conversely, in several reptiles, the temperature at which fertilized eggs are incubated determines offspring sex.",
          "chapter": "Heredity and Evolution",
          "topic": "Genetic vs Environmental Sex Determination",
          "studyTip": "Humans use chromosomal XY genetics, while incubation temperature determines sex in several turtles and crocodiles."
        },
        {
          "id": 23,
          "question": "In a four-step aquatic food chain (Phytoplankton → Zooplankton → Small Fish → Large Fish), a large fish obtains 0.5 kJ of energy. Assuming green phytoplankton capture 1% of incident sunlight and the 10% energy transfer law applies between trophic levels, how much solar energy originally fell on the phytoplankton?",
          "options": [
            "500 kJ",
            "5,000 kJ",
            "50,000 kJ",
            "500,000 kJ"
          ],
          "correctIndex": 2,
          "hint": "Work backward by multiplying by 10 for each trophic step down to phytoplankton, then multiply by 100 to account for the 1% solar capture efficiency.",
          "explanation": "Large fish = 0.5 kJ → Small fish = 5 kJ → Zooplankton = 50 kJ → Phytoplankton chemical energy = 500 kJ. Because phytoplankton capture 1% of incident sunlight, total incident solar energy = 500 kJ × 100 = 50,000 kJ.",
          "chapter": "Our Environment",
          "topic": "10% Trophic Transfer & 1% Solar Capture",
          "studyTip": "Work backward carefully: multiply by 10 for each trophic step back to producers, then multiply by 100 for the 1% solar efficiency."
        },
        {
          "id": 24,
          "question": "How is stratospheric ozone (O₃) naturally synthesized, and why does a small quantity of chlorofluorocarbons (CFCs) cause massive ozone depletion?",
          "options": [
            "Lightning converts CO₂ into O₃; CFCs absorb infrared radiation directly",
            "UV radiation splits O₂ into free oxygen atoms (O) that combine with O₂ to form O₃; UV breaks CFCs to release chlorine atoms that catalytically destroy thousands of O₃ molecules",
            "Volcanic eruptions release O₃; CFCs permanently bond with nitrogen gas",
            "Photosynthesis releases O₃; CFCs dissolve ozone in rainwater"
          ],
          "correctIndex": 1,
          "hint": "Free oxygen atoms react with molecular oxygen to make ozone, while chlorine radicals from CFCs act as reusable catalysts.",
          "explanation": "High-energy UV light splits O₂ molecules into reactive free oxygen atoms (O), which combine with intact O₂ to form O₃. In the stratosphere, UV breaks down CFCs to release chlorine atoms that repeatedly break O₃ into O₂ without being consumed.",
          "chapter": "Our Environment",
          "topic": "Stratospheric Ozone Formation & CFC Chain",
          "studyTip": "UV splits O₂ into O atoms that form O₃; CFC-derived Cl radicals act catalytically to destroy thousands of O₃ molecules."
        },
        {
          "id": 25,
          "question": "If all saprophytic bacteria and fungi were suddenly eliminated from a terrestrial forest ecosystem, what would be the most critical long-term ecological consequence?",
          "options": [
            "Herbivores would immediately switch to consuming dead wood",
            "Complex organic wastes and dead bodies would accumulate without breakdown, halting nutrient recycling in the soil and starving primary producers",
            "Atmospheric oxygen levels would double within a week",
            "Secondary carnivores would multiply uncontrollably"
          ],
          "correctIndex": 1,
          "hint": "Decomposers convert complex organic matter into simple inorganic nutrients replenishing the soil.",
          "explanation": "Decomposers break down dead organisms and excretory wastes into simple inorganic minerals; without them, garbage and carcasses would pile up and soil nutrient replenishment for plants would cease.",
          "chapter": "Our Environment",
          "topic": "Ecological Role of Decomposers",
          "studyTip": "Without saprophytic decomposers breaking down dead matter, mineral nutrients stay locked away and soil fertility collapses."
        }
      ]
    }
  ],
  "4": [
    {
      "id": "math",
      "title": "Mathematics",
      "questionCount": 25,
      "questions": [
        {
          "id": 1,
          "question": "What is the smallest positive integer which, when increased by 17, is exactly divisible by both 520 and 468?",
          "options": [
            "4663",
            "4680",
            "4697",
            "9343"
          ],
          "correctIndex": 0,
          "hint": "Find LCM(520, 468) first, then subtract 17 from the result.",
          "explanation": "Prime factorizing both numbers gives 520 = 2³ × 5 × 13 and 468 = 2² × 3² × 13. Taking the highest powers of all primes yields LCM(520, 468) = 2³ × 3² × 5 × 13 = 4680. Since increasing the required number by 17 gives 4680, the number is 4680 - 17 = 4663.",
          "chapter": "Real Numbers",
          "topic": "LCM with Fixed Offset",
          "studyTip": "Find LCM(520, 468) first, then subtract the increment 17 from that LCM."
        },
        {
          "id": 2,
          "question": "If p₁ and p₂ are two odd prime numbers such that p₁ is greater than p₂, then p₁² - p₂² is always divisible by which largest guaranteed integer?",
          "options": [
            "4",
            "8",
            "12",
            "16"
          ],
          "correctIndex": 1,
          "hint": "Write p₁ = 2a + 1 and p₂ = 2b + 1, then factorize p₁² - p₂² = (p₁ - p₂)(p₁ + p₂).",
          "explanation": "Let p₁ = 2a + 1 and p₂ = 2b + 1. Then p₁² - p₂² = (p₁ - p₂)(p₁ + p₂) = (2a - 2b)(2a + 2b + 2) = 4(a - b)(a + b + 1). Since (a - b) and (a + b + 1) have opposite parities (one is always even), their product is always a multiple of 2, making the entire expression divisible by 4 × 2 = 8 (for example, 11² - 3² = 112, which is divisible by 8 but not by 16).",
          "chapter": "Real Numbers",
          "topic": "Parity & Divisibility of Odd Squares",
          "studyTip": "Factor p₁² - p₂² = (p₁ - p₂)(p₁ + p₂); for any two odd integers, one factor is divisible by 4 and the other by 2."
        },
        {
          "id": 3,
          "question": "If α and β are the zeroes of the quadratic polynomial f(x) = x² - 6x + k such that 3α + 2β = 20, what is the value of k?",
          "options": [
            "-16",
            "-8",
            "8",
            "16"
          ],
          "correctIndex": 0,
          "hint": "Combine α + β = 6 with 3α + 2β = 20 to solve for α and β individually, then compute k = αβ.",
          "explanation": "From x² - 6x + k, the sum of zeroes is α + β = 6, so 2α + 2β = 12. Subtracting this from 3α + 2β = 20 gives α = 8, and hence β = 6 - 8 = -2. The product of zeroes is k = αβ = 8 × (-2) = -16.",
          "chapter": "Polynomials",
          "topic": "Solving Zeroes with Linear Relation",
          "studyTip": "Combine α + β = -b/a with the extra linear equation to solve α and β individually before computing k = αβ."
        },
        {
          "id": 4,
          "question": "If α and β are the zeroes of the quadratic polynomial 2x² - 7x + 3, what is the value of α³ + β³?",
          "options": [
            "189/8",
            "217/8",
            "343/8",
            "279/8"
          ],
          "correctIndex": 1,
          "hint": "Use the algebraic identity α³ + β³ = (α + β)³ - 3αβ(α + β).",
          "explanation": "Here α + β = 7/2 and αβ = 3/2. Substituting into the identity gives α³ + β³ = (7/2)³ - 3(3/2)(7/2) = 343/8 - 63/4 = (343 - 126)/8 = 217/8.",
          "chapter": "Polynomials",
          "topic": "Cubic Symmetric Sum α³ + β³",
          "studyTip": "Use α³ + β³ = (α + β)³ - 3αβ(α + β) cleanly using Vieta's sum and product."
        },
        {
          "id": 5,
          "question": "For what value(s) of k will the pair of linear equations kx + 3y = k - 3 and 12x + ky = k have infinitely many solutions?",
          "options": [
            "k = 6 only",
            "k = -6 only",
            "k = 6 or k = -6",
            "k = 3"
          ],
          "correctIndex": 0,
          "hint": "Set a₁/a₂ = b₁/b₂ = c₁/c₂ and verify both values obtained from the first equality against the constant ratio.",
          "explanation": "From k/12 = 3/k, we get k² = 36 → k = 6 or k = -6. Testing k = 6 gives 6/12 = 3/6 = (6 - 3)/6 = 1/2, which holds. Testing k = -6 gives 3/(-6) = -1/2, whereas (-6 - 3)/(-6) = 3/2 ≠ -1/2 (no solution). Thus, only k = 6 gives infinitely many solutions.",
          "chapter": "Pair of Linear Equations",
          "topic": "Infinite Solutions Consistency Check",
          "studyTip": "Always verify both roots from a₁/a₂ = b₁/b₂ against c₁/c₂ to reject spurious values giving no solution."
        },
        {
          "id": 6,
          "question": "A motorboat goes 30 km upstream and 44 km downstream in 10 hours. In 13 hours, it can go 40 km upstream and 55 km downstream. What is the speed of the stream?",
          "options": [
            "2 km/h",
            "3 km/h",
            "5 km/h",
            "8 km/h"
          ],
          "correctIndex": 1,
          "hint": "Let upstream speed be u and downstream speed be v, solve for 1/u and 1/v, and use stream speed = (v - u)/2.",
          "explanation": "Let 1/u = x and 1/v = y. Then 30x + 44y = 10 and 40x + 55y = 13. Multiplying the first equation by 4 and the second by 3 gives 120x + 176y = 40 and 120x + 165y = 39. Subtracting yields 11y = 1 → y = 1/11 → v = 11 km/h. Substituting back gives 30x + 4 = 10 → x = 1/5 → u = 5 km/h. Speed of the stream = (11 - 5)/2 = 3 km/h.",
          "chapter": "Pair of Linear Equations",
          "topic": "Upstream & Downstream Boat Systems",
          "studyTip": "Substitute x = 1/u and y = 1/v to convert reciprocal speed equations into linear form; stream speed is (v - u)/2."
        },
        {
          "id": 7,
          "question": "If the roots of the quadratic equation (a² + b²)x² - 2(ac + bd)x + (c² + d²) = 0 are real and equal, which of the following relations holds true?",
          "options": [
            "ab = cd",
            "ac = bd",
            "ad = bc",
            "a² + c² = b² + d²"
          ],
          "correctIndex": 2,
          "hint": "Set the discriminant D = B² - 4AC = 0 and simplify into a perfect square.",
          "explanation": "Setting D = 0: 4(ac + bd)² - 4(a² + b²)(c² + d²) = 0. Expanding and dividing by 4 gives a²c² + 2abcd + b²d² - a²c² - a²d² - b²c² - b²d² = 0 → -(a²d² - 2abcd + b²c²) = 0 → -(ad - bc)² = 0 → ad = bc.",
          "chapter": "Quadratic Equations",
          "topic": "Equal Roots Discriminant Identity",
          "studyTip": "Expand B² - 4AC = 0 cleanly and group terms into a negative perfect square -(ad - bc)² = 0."
        },
        {
          "id": 8,
          "question": "A peacock is perched on top of a vertical pillar 9 m high. From a point 27 m away from the foot of the pillar, a snake is slithering straight toward its hole at the base of the pillar. Seeing the snake, the peacock swoops down in a straight line to catch it. If both move at the exact same speed, at what distance from the hole is the snake caught?",
          "options": [
            "9 m",
            "12 m",
            "15 m",
            "18 m"
          ],
          "correctIndex": 1,
          "hint": "Let the capture point be x meters from the pillar's base; equate the snake's distance (27 - x) to the peacock's hypotenuse distance √(9² + x²).",
          "explanation": "Since speeds are equal, distances traveled are equal: √(9² + x²) = 27 - x. Squaring both sides gives 81 + x² = 729 - 54x + x² → 54x = 648 → x = 12 m.",
          "chapter": "Quadratic Equations",
          "topic": "Equal-Speed Right-Triangle Intercept",
          "studyTip": "Equate equal distances traveled in equal time: horizontal capture distance to base plus hypotenuse path."
        },
        {
          "id": 9,
          "question": "In an Arithmetic Progression (AP), the sum of the first p terms is equal to the sum of the first q terms, where p ≠ q. What is the sum of its first (p + q) terms?",
          "options": [
            "p + q",
            "pq",
            "0",
            "-(p + q)"
          ],
          "correctIndex": 2,
          "hint": "Equate Sₚ = S_q, simplify to find a relation between 2a and (p + q - 1)d, and substitute into S_p+q.",
          "explanation": "p/2[2a + (p - 1)d] = q/2[2a + (q - 1)d] → 2a(p - q) + d[p² - q² - (p - q)] = 0. Dividing by (p - q) ≠ 0 gives 2a + (p + q - 1)d = 0. Therefore, S_p+q = (p+q)/2[2a + (p + q - 1)d] = (p+q)/2(0) = 0.",
          "chapter": "Arithmetic Progressions",
          "topic": "Zero Sum Property when S_p = S_q",
          "studyTip": "Cancel the non-zero factor (p - q) after equating S_p = S_q to directly get 2a + (p + q - 1)d = 0."
        },
        {
          "id": 10,
          "question": "The sum of the 4th and 8th terms of an AP is 24, and the sum of its 6th and 10th terms is 44. What is the sum of the first 10 terms of this AP?",
          "options": [
            "75",
            "85",
            "95",
            "105"
          ],
          "correctIndex": 2,
          "hint": "Form two linear equations in a and d using aₙ = a + (n - 1)d, then apply S₁₀ = 5(2a + 9d).",
          "explanation": "a₄ + a₈ = (a + 3d) + (a + 7d) = 2a + 10d = 24, and a₆ + a₁₀ = 2a + 14d = 44. Subtracting gives 4d = 20 → d = 5, and 2a = 24 - 50 = -26 → a = -13. Then S₁₀ = 10/2[2(-13) + 9(5)] = 5[-26 + 45] = 5 × 19 = 95.",
          "chapter": "Arithmetic Progressions",
          "topic": "Two Term Sums & S_n Evaluation",
          "studyTip": "Write a_n = a + (n - 1)d for each pair, subtract to find d and a, then substitute into S₁₀."
        },
        {
          "id": 11,
          "question": "In Δ ABC, a line DE parallel to BC intersects AB at D and AC at E, dividing Δ ABC into two regions of equal area. What is the ratio BD : AB?",
          "options": [
            "1 : √2",
            "(√2 - 1) : √2",
            "1 : 2",
            "(√2 - 1) : 1"
          ],
          "correctIndex": 1,
          "hint": "Use Area(Δ ADE) / Area(Δ ABC) = (AD / AB)² = 1/2, then compute BD / AB = 1 - AD / AB.",
          "explanation": "Since DE ∥ BC, Δ ADE ~ Δ ABC. Thus, (AD / AB)² = Area(Δ ADE) / Area(Δ ABC) = 1/2 → AD / AB = 1/√2. Therefore, BD / AB = (AB - AD)/AB = 1 - 1/√2 = (√2 - 1)/√2.",
          "chapter": "Triangles",
          "topic": "Area Bisection by Parallel Segment",
          "studyTip": "Similar triangles scale area by the square of sides; set (AD/AB)² = 1/2 before finding BD : AB."
        },
        {
          "id": 12,
          "question": "In an equilateral triangle ABC, D is a point on side BC such that BD = 1/3BC. What is the ratio AD² : AB²?",
          "options": [
            "2 : 3",
            "5 : 7",
            "7 : 9",
            "8 : 9"
          ],
          "correctIndex": 2,
          "hint": "Draw altitude AE ⊥ BC so BE = BC/2, find DE = BE - BD, and apply Pythagoras' theorem in right Δ AED.",
          "explanation": "Let each side of equilateral Δ ABC be a. Draw AE ⊥ BC, so BE = a/2 and AE = √3/2a. Since BD = a/3, DE = a/2 - a/3 = a/6. In right Δ AED, AD² = AE² + DE² = 3/4a² + 1/36a² = 28/36a² = 7/9a². Hence, AD² : AB² = 7 : 9.",
          "chapter": "Triangles",
          "topic": "Equilateral Triangle Trisection & Pythagoras",
          "studyTip": "Drop the altitude AE ⊥ BC first to express DE = a/2 - a/3 = a/6 and compute AD² via Pythagoras' theorem."
        },
        {
          "id": 13,
          "question": "The base BC of an equilateral triangle ABC lies along the y-axis such that the origin (0, 0) is the midpoint of BC. If the coordinates of C are (0, -3) and vertex A lies to the left of the y-axis, what are the coordinates of A?",
          "options": [
            "(-3, 0)",
            "(-3√3, 0)",
            "(-6√3, 0)",
            "(0, -3√3)"
          ],
          "correctIndex": 1,
          "hint": "Find B using the midpoint formula, determine the side length BC, and calculate the altitude along the negative x-axis.",
          "explanation": "Since (0, 0) is the midpoint of BC and C = (0, -3), we have B = (0, 3), giving side length BC = 6 units. The altitude of an equilateral triangle of side 6 is √3/2 × 6 = 3√3 units. Because the x-axis is the perpendicular bisector of BC and A lies to the left of the y-axis, A = (-3√3, 0).",
          "chapter": "Coordinate Geometry",
          "topic": "Equilateral Triangle Coordinates on Axes",
          "studyTip": "Find the side length along the y-axis via midpoint symmetry, then place the third vertex on the perpendicular x-axis."
        },
        {
          "id": 14,
          "question": "What is the area of a rhombus whose vertices taken in order are (3, 0), (4, 5), (-1, 4), and (-2, -1)?",
          "options": [
            "12 sq. units",
            "24 sq. units",
            "36 sq. units",
            "48 sq. units"
          ],
          "correctIndex": 1,
          "hint": "Calculate the lengths of the two diagonals d₁ and d₂ using the distance formula, then use Area = 1/2 d₁ d₂.",
          "explanation": "Diagonal d₁ = √((3 - (-1))² + (0 - 4)²) = √(16 + 16) = 4√2 units, and diagonal d₂ = √((4 - (-2))² + (5 - (-1))²) = √(36 + 36) = 6√2 units. Area of the rhombus = 1/2 × 4√2 × 6√2 = 24 sq. units.",
          "chapter": "Coordinate Geometry",
          "topic": "Area of Rhombus via Diagonals",
          "studyTip": "Use the distance formula on opposite vertex pairs to get d₁ and d₂, then compute Area = ½ d₁ d₂."
        },
        {
          "id": 15,
          "question": "If sin θ + sin² θ = 1, what is the exact value of cos¹²θ + 3cos¹⁰θ + 3cos⁸θ + cos⁶θ - 1?",
          "options": [
            "-1",
            "0",
            "1",
            "2"
          ],
          "correctIndex": 1,
          "hint": "Rewrite the given equation as sin θ = cos² θ, and recognize cos¹²θ + 3cos¹⁰θ + 3cos⁸θ + cos⁶θ as (cos⁴θ + cos²θ)³.",
          "explanation": "From sin θ = 1 - sin² θ = cos² θ, squaring both sides yields sin² θ = cos⁴ θ. The polynomial expression equals (cos⁴θ + cos²θ)³ - 1 = (sin²θ + cos²θ)³ - 1 = 1³ - 1 = 0.",
          "chapter": "Introduction to Trigonometry",
          "topic": "Higher-Power Polynomial via sin θ = cos² θ",
          "studyTip": "Replace sin θ with cos² θ and recognize binomial cube coefficients (cos⁴ θ + cos² θ)³."
        },
        {
          "id": 16,
          "question": "If tan A = n tan B and sin A = m sin B, what is cos² A in terms of m and n?",
          "options": [
            "(m² + 1) / (n² + 1)",
            "(m² - 1) / (n² - 1)",
            "(n² - 1) / (m² - 1)",
            "(m² - n²) / (n² - 1)"
          ],
          "correctIndex": 1,
          "hint": "Express sin B and cos B in terms of sin A and cos A, then substitute into sin² B + cos² B = 1.",
          "explanation": "We have sin B = (sin A)/m and cos B = (sin B)/(tan B) = (sin A / m)/(tan A / n) = (n cos A)/m. Applying sin² B + cos² B = 1 gives (sin² A)/m² + (n² cos² A)/m² = 1 → (1 - cos² A) + n² cos² A = m² → cos² A(n² - 1) = m² - 1 → cos² A = (m² - 1)/(n² - 1).",
          "chapter": "Introduction to Trigonometry",
          "topic": "Eliminating Second Angle via Identity",
          "studyTip": "Express sin B and cos B in terms of angle A and eliminate B using sin² B + cos² B = 1."
        },
        {
          "id": 17,
          "question": "Evaluate: (sec² 54° - cot² 36°)/(cosec² 57° - tan² 33°) + 2sin² 38° sec² 52° - sin² 45°.",
          "options": [
            "3/2",
            "5/2",
            "7/2",
            "1/2"
          ],
          "correctIndex": 1,
          "hint": "Use complementary angle identities (cot 36° = tan 54°, tan 33° = cot 57°, and sec 52° = cosec 38°).",
          "explanation": "Simplifying term by term: sec² 54° - tan² 54° = 1; cosec² 57° - cot² 57° = 1; 2sin² 38° cosec² 38° = 2; and sin² 45° = 1/2. Combining gives 1/1 + 2 - 1/2 = 5/2.",
          "chapter": "Introduction to Trigonometry",
          "topic": "Complementary Angle Identities Evaluation",
          "studyTip": "Pair complementary angles (36°/54°, 33°/57°, 38°/52°) so Pythagorean identities collapse each term to 1."
        },
        {
          "id": 18,
          "question": "A vertical tower stands on a horizontal plane and is surmounted by a vertical flagstaff of height h. At a point on the plane, the angles of elevation of the bottom and top of the flagstaff are α and β respectively. What is the height of the tower?",
          "options": [
            "h tan α / (tan β - tan α)",
            "h tan β / (tan β - tan α)",
            "h tan α / (tan β + tan α)",
            "h (tan β - tan α) / tan α"
          ],
          "correctIndex": 0,
          "hint": "Let H be the height of the tower and x be the horizontal distance from the observation point to the tower base; eliminate x from the two right triangles.",
          "explanation": "From the two right triangles, tan α = H/x → x = H / tan α, and tan β = (H + h)/x. Substituting x gives tan β = ((H + h)tan α)/H → H tan β = H tan α + h tan α → H = (h tan α)/(tan β - tan α).",
          "chapter": "Applications of Trigonometry",
          "topic": "Flagstaff on Tower Elevation Angles",
          "studyTip": "Solve both right triangles for the shared horizontal base distance x and eliminate x."
        },
        {
          "id": 19,
          "question": "A spherical balloon of radius r subtends an angle α at the eye of an observer while the angle of elevation of its center is β. What is the height of the center of the balloon above the observer's eye level?",
          "options": [
            "r sin β cosec(α/2)",
            "r cos β cosec(α/2)",
            "r sin(α/2) cosec β",
            "2r sin β cosec α"
          ],
          "correctIndex": 0,
          "hint": "The line joining the observer's eye to the balloon's center bisects the subtended angle α into α/2 and forms a right triangle with the radius to the point of tangency.",
          "explanation": "Let O be the observer's eye and C be the balloon's center at distance d. In the right triangle formed by O, C, and a tangent point P, sin(α/2) = r/d → d = r cosec(α/2). The vertical height of C is h = d sin β = r sin β cosec(α/2).",
          "chapter": "Applications of Trigonometry",
          "topic": "Spherical Balloon Tangent & Elevation Geometry",
          "studyTip": "Notice the eye-to-center line bisects angle α into α/2; solve right ΔOCP for center distance d = r cosec(α/2)."
        },
        {
          "id": 20,
          "question": "In a right-angled triangle ABC right-angled at B, BC = 12 cm and AB = 5 cm. A circle with center O is inscribed in the triangle touching all three sides. What is the area of Δ AOC?",
          "options": [
            "10 cm²",
            "12 cm²",
            "13 cm²",
            "15 cm²"
          ],
          "correctIndex": 2,
          "hint": "Find hypotenuse AC and the inradius r, then note that r is the altitude from O to base AC.",
          "explanation": "Hypotenuse AC = √(5² + 12²) = 13 cm. Area of Δ ABC = 1/2 × 5 × 12 = 30 cm², and semi-perimeter s = (5 + 12 + 13)/2 = 15 cm. Inradius r = Area/s = 30/15 = 2 cm. Therefore, Area of Δ AOC = 1/2 × AC × r = 1/2 × 13 × 2 = 13 cm².",
          "chapter": "Circles",
          "topic": "Incircle Area & Sub-Triangle ΔAOC",
          "studyTip": "Compute inradius r = Area / s for the right triangle, then use r as the altitude to hypotenuse AC."
        },
        {
          "id": 21,
          "question": "A circle touches side BC of Δ ABC at P and touches sides AB and AC produced at Q and R respectively. If the perimeter of Δ ABC is 28 cm, what is the length of tangent segment AQ?",
          "options": [
            "7 cm",
            "14 cm",
            "21 cm",
            "28 cm"
          ],
          "correctIndex": 1,
          "hint": "Use equal tangents from external points: BQ = BP, CR = CP, and AQ = AR.",
          "explanation": "Perimeter of Δ ABC = AB + BC + AC = AB + (BP + PC) + AC = (AB + BQ) + (AC + CR) = AQ + AR. Since tangents from external point A are equal (AQ = AR), 2AQ = 28 cm → AQ = 14 cm.",
          "chapter": "Circles",
          "topic": "Escribed Circle Tangent & Perimeter",
          "studyTip": "Rewrite triangle perimeter AB + (BP + PC) + AC using equal external tangents BQ = BP and CR = CP to reach 2AQ."
        },
        {
          "id": 22,
          "question": "Four equal circles, each of radius a, touch one another pairwise so that their centers form a square of side 2a. What is the area of the shaded region enclosed between the four circles?",
          "options": [
            "(2 - π)a²",
            "(4 - π)a²",
            "(4 - 2π)a²",
            "(π - 2)a²"
          ],
          "correctIndex": 1,
          "hint": "Subtract the areas of four 90° circular quadrants (which sum to one full circle) from the area of the square joining their centers.",
          "explanation": "Area of the square of side 2a is (2a)² = 4a². The four corner sectors each have central angle 90° and radius a, combining to form one full circle of area π a². Thus, enclosed area = 4a² - π a² = (4 - π)a².",
          "chapter": "Areas Related to Circles",
          "topic": "Region Between Four Tangent Circles",
          "studyTip": "Four 90° corner sectors of radius a combine into exactly one circle of area πa² inside the 4a² square."
        },
        {
          "id": 23,
          "question": "A right circular cylinder and a right circular cone have equal base radii and equal heights. If their curved surface areas are in the ratio 8 : 5, what is the ratio of their base radius (r) to their height (h)?",
          "options": [
            "2 : 3",
            "3 : 4",
            "4 : 3",
            "4 : 5"
          ],
          "correctIndex": 1,
          "hint": "Set (2π r h) / (π r l) = 8 / 5, where slant height l = √(r² + h²).",
          "explanation": "(2π r h)/(π r l) = 8/5 → 2h/l = 8/5 → h/l = 4/5. Squaring both sides gives h²/(r² + h²) = 16/25 → 25h² = 16r² + 16h² → 9h² = 16r² → r/h = 3/4.",
          "chapter": "Surface Areas and Volumes",
          "topic": "Cylinder & Cone CSA Ratio",
          "studyTip": "Set 2πrh / πrl = 8/5, solve h/l = 4/5 using l² = r² + h² to extract r : h = 3 : 4."
        },
        {
          "id": 24,
          "question": "If the median of the following frequency distribution is 28.5 and the total frequency is 60, what are the values of the missing frequencies x and y?\nClass intervals: 0–10 (5), 10–20 (x), 20–30 (20), 30–40 (15), 40–50 (y), 50–60 (5).",
          "options": [
            "x = 7, y = 8",
            "x = 8, y = 7",
            "x = 6, y = 9",
            "x = 9, y = 6"
          ],
          "correctIndex": 1,
          "hint": "Since Median = 28.5 lies in the class 20–30, apply Median = l + ((N/2 - cf)/f)h with l = 20, N/2 = 30, cf = 5 + x, f = 20, h = 10.",
          "explanation": "Substituting into the median formula gives 28.5 = 20 + ((30 - (5 + x))/20) × 10 → 8.5 = (25 - x)/2 → 17 = 25 - x → x = 8. Using total frequency 5 + 8 + 20 + 15 + y + 5 = 60 → 53 + y = 60 → y = 7.",
          "chapter": "Statistics",
          "topic": "Median Formula Missing Frequencies",
          "studyTip": "Use total N = 60 for one equation and substitute the median class l, cf, f, h into the median formula for x."
        },
        {
          "id": 25,
          "question": "A jar contains 24 marbles, some green and the rest blue. If a marble is drawn at random from the jar, the probability that it is green is 2/3. If 4 green marbles are removed and 4 blue marbles are added to the jar, what is the new probability of drawing a blue marble?",
          "options": [
            "1/3",
            "5/12",
            "1/2",
            "7/12"
          ],
          "correctIndex": 2,
          "hint": "Calculate the initial counts of green and blue marbles out of 24 first, then update both counts after the swap.",
          "explanation": "Initially, green marbles = 2/3 × 24 = 16, and blue marbles = 24 - 16 = 8. After removing 4 green and adding 4 blue marbles, the jar still holds 24 marbles, with 8 + 4 = 12 blue marbles. Thus, P(blue) = 12 / 24 = 1/2.",
          "chapter": "Probability",
          "topic": "Updated Bag Composition Probability",
          "studyTip": "Compute initial counts first, adjust green and blue counts carefully after swapping, then divide favorable by total."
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
          "question": "An object is placed at a distance of 40 cm in front of a concave mirror of focal length 15 cm. If the object is shifted 20 cm closer toward the mirror, by what distance and in which direction does the image shift?",
          "options": [
            "36 cm toward the mirror",
            "36 cm away from the mirror",
            "24 cm away from the mirror",
            "60 cm toward the mirror"
          ],
          "correctIndex": 1,
          "hint": "Calculate the initial image position v₁ for u₁ = -40 cm, then calculate the new image position v₂ for u₂ = -20 cm using 1/f = 1/v + 1/u.",
          "explanation": "With f = -15 cm and u₁ = -40 cm: 1/v₁ = -1/15 - (-1/40) = (-8 + 3)/120 = -5/120 → v₁ = -24 cm. After moving 20 cm toward the mirror, u₂ = -20 cm: 1/v₂ = -1/15 - (-1/20) = (-4 + 3)/60 = -1/60 → v₂ = -60 cm. Thus, the image shifts 60 - 24 = 36 cm away from the mirror.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Image Shift in Concave Mirror",
          "studyTip": "Apply 1/f = 1/v + 1/u with proper New Cartesian signs before and after shifting the object, then subtract distances."
        },
        {
          "id": 2,
          "question": "A concave mirror of focal length f (where f is positive magnitude) forms a virtual, erect image of linear magnification m (with m greater than 1). What is the distance of the object from the pole of the mirror in terms of f and m?",
          "options": [
            "(m + 1)f / m",
            "(m - 1)f / m",
            "mf / (m - 1)",
            "mf / (m + 1)"
          ],
          "correctIndex": 1,
          "hint": "Set u = -x (x positive), focal length = -f, and virtual magnification m = -v/u = +v/x → v = +mx, then solve the mirror formula for x.",
          "explanation": "Substituting u = -x, v = +mx, and focal length -f into the mirror equation gives 1/(-f) = 1/mx + 1/(-x) = (1 - m)/mx → 1/f = (m - 1)/mx → x = ((m - 1)f)/m.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Virtual Magnification Object Distance Formula",
          "studyTip": "Set u = -x and v = +mx for an erect virtual concave-mirror image, then solve the mirror formula for x."
        },
        {
          "id": 3,
          "question": "A small coin rests at the bottom of a rectangular glass tank filled with water (refractive index n = 4/3) to an actual depth of 24 cm. When viewed nearly vertically from directly above the water surface, by what vertical distance does the coin appear to be raised?",
          "options": [
            "4 cm",
            "6 cm",
            "8 cm",
            "18 cm"
          ],
          "correctIndex": 1,
          "hint": "Apparent depth = Real depth / n, and Apparent shift = Real depth - Apparent depth.",
          "explanation": "Apparent depth = 24 / (4/3) = 18 cm. Therefore, the coin appears raised by 24 cm - 18 cm = 6 cm.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Apparent Depth & Vertical Shift",
          "studyTip": "Compute Apparent depth = Real depth / n, then subtract apparent depth from real depth for the upward shift."
        },
        {
          "id": 4,
          "question": "The refractive index of medium B with respect to medium A is 4/3, and the refractive index of medium C with respect to medium B is 3/2. What is the refractive index of medium A with respect to medium C (n_AC)?",
          "options": [
            "0.5",
            "1.5",
            "2.0",
            "8/9"
          ],
          "correctIndex": 0,
          "hint": "Multiply n_BA = nB/nA and n_CB = nC/nB to obtain n_CA = nC/nA, then take its reciprocal for n_AC = nA/nC.",
          "explanation": "n_CA = n_CB × n_BA = (3/2) × (4/3) = 2. Since n_AC = 1 / n_CA, we get n_AC = 1/2 = 0.5.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Chained Relative Refractive Indices",
          "studyTip": "Multiply relative indices n_CB × n_BA = n_CA carefully and take the reciprocal for n_AC."
        },
        {
          "id": 5,
          "question": "An illuminated object and a white screen are fixed 90 cm apart. A converging convex lens placed between them produces a sharp real image on the screen for two distinct lens positions separated by 30 cm. What is the focal length of this convex lens?",
          "options": [
            "15 cm",
            "20 cm",
            "25 cm",
            "30 cm"
          ],
          "correctIndex": 1,
          "hint": "By conjugate foci symmetry, the two object distances satisfy |u₁| + |u₂| = 90 cm and |u₂| - |u₁| = 30 cm.",
          "explanation": "Solving |u₁| + |u₂| = 90 and |u₂| - |u₁| = 30 gives |u₁| = 30 cm and v₁ = 60 cm. Using the lens formula: 1/f = 1/60 - 1/(-30) = 1/60 + 2/60 = 3/60 = 1/20 → f = 20 cm.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Displacement Method for Convex Lens Focal Length",
          "studyTip": "By conjugate foci symmetry, |u₁| + |u₂| = D and |u₂| - |u₁| = d give object/image distances directly."
        },
        {
          "id": 6,
          "question": "A biconvex glass lens of refractive index 1.5 and focal length +20 cm in air is completely submerged inside a tank containing a clear liquid of refractive index 1.5. What are the focal length and optical power of the lens inside this liquid?",
          "options": [
            "+20 cm and +5 D",
            "-20 cm and -5 D",
            "Infinity and 0 D",
            "0 cm and infinity"
          ],
          "correctIndex": 2,
          "hint": "Refraction occurs only when light crosses a boundary between media of different optical densities (different refractive indices).",
          "explanation": "Because the refractive indices of the glass lens and surrounding liquid are identical (1.5), parallel light rays pass through the lens without bending at either surface, meaning f = ∞ and optical power P = 1/f = 0 D.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Lens Submerged in Index-Matched Liquid",
          "studyTip": "When n_lens = n_medium, zero refraction occurs at both surfaces so focal length becomes ∞ and power becomes 0 D."
        },
        {
          "id": 7,
          "question": "An object 6 cm tall is placed 30 cm in front of a diverging concave lens of focal length 15 cm. What are the image distance and image height?",
          "options": [
            "-10 cm and +2 cm",
            "+10 cm and -2 cm",
            "-30 cm and +6 cm",
            "-15 cm and +3 cm"
          ],
          "correctIndex": 0,
          "hint": "Apply 1/f = 1/v - 1/u with f = -15 cm and u = -30 cm, then compute h' = h × (v/u).",
          "explanation": "1/v = 1/(-15) + 1/(-30) = -3/30 = -1/10 → v = -10 cm (virtual, on the same side as the object). Magnification m = v/u = (-10)/(-30) = +1/3, so image height h' = 6 × (1/3) = +2 cm.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Concave Lens Image Position & Height",
          "studyTip": "For a concave lens, f < 0 and u < 0 always yield negative v (virtual, same side) and positive m = +v/u < 1."
        },
        {
          "id": 8,
          "question": "An elderly person diagnosed with presbyopia wears bifocal spectacles whose upper segment has power -1.5 D and lower segment has power +2.0 D. What are the focal lengths and roles of the two segments?",
          "options": [
            "Upper: +66.7 cm (near vision); Lower: -50 cm (distant vision)",
            "Upper: -66.7 cm concave lens (distant vision); Lower: +50 cm convex lens (near vision)",
            "Upper: -1.5 cm concave lens; Lower: +2.0 cm convex lens",
            "Upper: +50 cm convex lens; Lower: -66.7 cm concave lens"
          ],
          "correctIndex": 1,
          "hint": "Use f (in cm) = 100 / P (in dioptres); looking straight ahead uses the upper segment for far objects, while looking down uses the lower segment for reading.",
          "explanation": "Upper segment f₁ = 100 / (-1.5) = -66.7 cm (concave lens for myopia/distant viewing); lower segment f₂ = 100 / (+2.0) = +50 cm (convex lens for hypermetropia/reading).",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Power & Focal Length of Bifocal Lenses",
          "studyTip": "Convert dioptres to cm via f = 100/P; upper negative lens corrects far vision (myopia) and lower positive lens corrects near reading."
        },
        {
          "id": 9,
          "question": "Assuming the distance between the human eye lens and the retina is 2.5 cm, what is the focal length of the eye lens when viewing a distant star (ciliary muscles completely relaxed) versus when reading a book held at the near point of 25 cm?",
          "options": [
            "2.5 cm for distant star; 2.27 cm for book at 25 cm",
            "25 cm for distant star; 2.5 cm for book at 25 cm",
            "2.27 cm for distant star; 2.5 cm for book at 25 cm",
            "2.5 cm for both objects"
          ],
          "correctIndex": 0,
          "hint": "For u = -∞ and v = +2.5 cm, f = 2.5 cm; for u = -25 cm and v = +2.5 cm, apply 1/f = 1/v - 1/u.",
          "explanation": "For a distant object, 1/f = 1/2.5 - 1/(-∞) → f = 2.5 cm. At the near point (u = -25 cm), 1/f = 1/2.5 - 1/(-25) = 10/25 + 1/25 = 11/25 → f = 25/11 ≈ 2.27 cm as ciliary muscles thicken the lens.",
          "chapter": "Human Eye and Colourful World",
          "topic": "Eye Lens Focal Length & Accommodation",
          "studyTip": "Fix image distance at retina v = +2.5 cm and calculate f for u = -∞ (relaxed) versus u = -25 cm (near point)."
        },
        {
          "id": 10,
          "question": "Why does the Sun appear reddish-orange near the horizon at sunrise and sunset, whereas it appears nearly white when overhead at noon?",
          "options": [
            "The Sun cools down during morning and evening hours",
            "Near the horizon, sunlight travels through a much thicker atmospheric layer that scatters away shorter blue wavelengths, leaving longer red wavelengths to reach the eye; at noon, the shorter vertical path scatters very little blue light",
            "Ocean water reflects red light onto clouds at sunset",
            "Atmospheric ozone emits red fluorescence at low angles"
          ],
          "correctIndex": 1,
          "hint": "Compare the atmospheric path length of sunlight near the horizon versus directly overhead.",
          "explanation": "Longer path length at sunrise/sunset removes most blue light via Rayleigh scattering so predominantly red light arrives; at noon, minimal scattering preserves the full white spectrum.",
          "chapter": "Human Eye and Colourful World",
          "topic": "Reddish Horizon Sun vs White Noon Sun",
          "studyTip": "Longer atmospheric path at sunrise/sunset scatters short blue light out of the direct beam; overhead noon path is minimal."
        },
        {
          "id": 11,
          "question": "Which exact sequence of optical processes occurs inside a suspended spherical raindrop to form a primary rainbow?",
          "options": [
            "Total internal reflection → Dispersion → Refraction",
            "Refraction and dispersion at the front surface → Internal reflection at the back surface → Refraction upon exiting toward the observer",
            "Diffraction → Polarization → Internal reflection",
            "Reflection off the outer surface of the raindrop only"
          ],
          "correctIndex": 1,
          "hint": "Sunlight enters the upper front face of a raindrop, bounces off its inner rear wall, and exits downward toward the viewer's eye.",
          "explanation": "Water droplets act like tiny prisms: sunlight refracts and disperses into constituent colors upon entering, reflects internally off the back wall, and refracts again as it exits.",
          "chapter": "Human Eye and Colourful World",
          "topic": "Primary Rainbow Dispersion Sequence",
          "studyTip": "Track light inside a raindrop: refraction + dispersion on entry → internal reflection at rear → refraction on exit."
        },
        {
          "id": 12,
          "question": "The V-I graphs for two metallic wires A and B of identical length and cross-sectional area at the same temperature are plotted with potential difference V on the y-axis and current I on the x-axis. Line A is inclined at 60° to the I-axis and line B at 30° to the I-axis. What is the ratio of their electrical resistivities ρA : ρB?",
          "options": [
            "1 : 3",
            "√3 : 1",
            "3 : 1",
            "1 : √3"
          ],
          "correctIndex": 2,
          "hint": "With V on the y-axis and I on the x-axis, the slope tan θ = V/I = R. Since L and A are identical, ρA / ρB = RA / RB.",
          "explanation": "ρA / ρB = RA / RB = tan 60° / tan 30° = √3 / (1/√3) = 3 : 1.",
          "chapter": "Electricity",
          "topic": "V-I Graph Slope & Resistivity Ratio",
          "studyTip": "Check which variable is on the y-axis! With V on y-axis and I on x-axis, slope tan θ = R ∝ ρ for equal L and A."
        },
        {
          "id": 13,
          "question": "Five resistors, each of resistance 10 Ω, are connected in a bridge network where two series pairs (10 Ω + 10 Ω and 10 Ω + 10 Ω) are connected in parallel across a battery, and the fifth 10 Ω resistor connects the midpoints of the two pairs. What is the equivalent resistance across the battery terminals?",
          "options": [
            "5 Ω",
            "10 Ω",
            "15 Ω",
            "25 Ω"
          ],
          "correctIndex": 1,
          "hint": "Because the four outer resistors are equal (10 Ω), both midpoints are at the exact same electric potential, so zero current passes through the central bridge resistor.",
          "explanation": "With zero potential difference across the central 10 Ω resistor, it carries no current and can be removed, leaving two 20 Ω branches in parallel: R_eq = (20 × 20)/(20 + 20) = 10 Ω.",
          "chapter": "Electricity",
          "topic": "Balanced Resistive Bridge Network",
          "studyTip": "Spot symmetry first: equal outer arms place both midpoints at equal potential, eliminating current in the central bridge resistor."
        },
        {
          "id": 14,
          "question": "Three identical incandescent bulbs B₁, B₂, and B₃ are connected to a constant-voltage battery such that B₂ and B₃ are in parallel with each other, and this parallel pair is in series with B₁. If bulb B₃ suddenly burns out (open circuit), what happens to the brightness of B₁ and B₂?",
          "options": [
            "Both B₁ and B₂ become dimmer",
            "Both B₁ and B₂ become brighter",
            "B₁ becomes dimmer, while B₂ becomes brighter",
            "B₁ becomes brighter, while B₂ becomes dimmer"
          ],
          "correctIndex": 2,
          "hint": "Removing parallel branch B₃ increases total circuit resistance (reducing total current through B₁), which decreases the voltage drop across B₁ and leaves more voltage across B₂.",
          "explanation": "Initially R_total = R + R/2 = 1.5R, giving V₁ = 2/3V and V₂ = 1/3V. After B₃ fuses, R_total = 2R, so V₁ drops to 0.5V (B₁ dims) while V₂ rises to 0.5V (B₂ brightens).",
          "chapter": "Electricity",
          "topic": "Series-Parallel Bulb Open-Circuit Redistribution",
          "studyTip": "Compute equivalent resistance before and after B₃ opens to see how total voltage splits between B₁ and remaining B₂."
        },
        {
          "id": 15,
          "question": "Two electric immersion coils A and B take t₁ = 10 minutes and t₂ = 15 minutes respectively to boil the same mass of water from the same initial temperature when operated individually across a 220 V supply. How long will they take to boil the same water if connected in series across 220 V?",
          "options": [
            "6 minutes",
            "12.5 minutes",
            "25 minutes",
            "30 minutes"
          ],
          "correctIndex": 2,
          "hint": "Since H = (V² / R)t is constant for boiling the same water at constant V, resistance is directly proportional to boiling time (R ∝ t).",
          "explanation": "Because RA ∝ t₁ and RB ∝ t₂, connecting the coils in series gives R_series = RA + RB, so t_series = t₁ + t₂ = 10 + 15 = 25 minutes.",
          "chapter": "Electricity",
          "topic": "Immersion Coils in Series Boiling Time",
          "studyTip": "At constant supply voltage, H = V²t/R means R ∝ t, so resistances add in series as t_series = t₁ + t₂."
        },
        {
          "id": 16,
          "question": "Using the exact same two immersion coils A (t₁ = 10 minutes) and B (t₂ = 15 minutes) from Q15, how long will they take to boil the same water when connected in parallel across the 220 V supply?",
          "options": [
            "5 minutes",
            "6 minutes",
            "12.5 minutes",
            "25 minutes"
          ],
          "correctIndex": 1,
          "hint": "In parallel, 1/R_parallel = 1/RA + 1/RB, and since R ∝ t, apply 1/t_parallel = 1/t₁ + 1/t₂.",
          "explanation": "1/t_parallel = 1/10 + 1/15 = (3 + 2)/30 = 5/30 = 1/6 → t_parallel = 6 minutes.",
          "chapter": "Electricity",
          "topic": "Immersion Coils in Parallel Boiling Time",
          "studyTip": "At constant voltage where R ∝ t, parallel conductance adds directly via 1/t_parallel = 1/t₁ + 1/t₂."
        },
        {
          "id": 17,
          "question": "A steady electric current of 0.5 A flows through a lamp filament for 10 minutes when connected across a 240 V mains supply. What are the total electric charge transferred and the electrical energy consumed?",
          "options": [
            "5 C and 1200 J",
            "300 C and 72,000 J",
            "300 C and 1,200 J",
            "50 C and 12,000 J"
          ],
          "correctIndex": 1,
          "hint": "Convert time to seconds (10 min = 600 s), find Q = I × t, then calculate E = V × Q.",
          "explanation": "Charge Q = 0.5 A × 600 s = 300 C. Electrical energy E = V × Q = 240 V × 300 C = 72,000 J (72 kJ).",
          "chapter": "Electricity",
          "topic": "Charge Transfer & Electrical Energy",
          "studyTip": "Convert minutes to seconds (t = 600 s) before computing Q = It and E = VQ = VIt."
        },
        {
          "id": 18,
          "question": "An electric water geyser rated 2.2 kW, 220 V is operated on a 220 V domestic circuit. What is its normal operating current, and which standard fuse rating should be connected in series with it?",
          "options": [
            "5 A; use a 5 A fuse",
            "10 A; use a 10 A fuse",
            "10 A; use a 15 A fuse",
            "22 A; use a 20 A fuse"
          ],
          "correctIndex": 2,
          "hint": "Calculate I = P / V (converting 2.2 kW = 2200 W), and choose a fuse rated slightly above the normal operating current so it doesn't blow during normal use.",
          "explanation": "Operating current I = 2200 W / 220 V = 10 A. A 10 A fuse would melt right at rated operation, so a 15 A power fuse is required.",
          "chapter": "Electricity",
          "topic": "Appliance Current & Safe Fuse Selection",
          "studyTip": "Calculate normal operating current I = P/V first, then select the next standard fuse rating above it (15 A for a 10 A load)."
        },
        {
          "id": 19,
          "question": "A magnetic compass needle is placed directly above a horizontal straight conductor carrying direct current from South to North. Toward which geographic direction will the North pole of the compass needle deflect?",
          "options": [
            "Toward East",
            "Toward West",
            "Vertically upward",
            "No deflection occurs"
          ],
          "correctIndex": 1,
          "hint": "Apply Maxwell's right-hand thumb rule with the thumb pointing North, and check the tangent direction of the circular field above the wire.",
          "explanation": "Pointing the right thumb North curls the fingers over the top of the wire toward the West (also remembered by the SNOW rule: South to North, Over the wire → West deflection).",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "SNOW Rule & Wire Compass Deflection",
          "studyTip": "South-to-North current Over a compass deflects the North pole toward West by the right-hand thumb rule."
        },
        {
          "id": 20,
          "question": "A circular coil of 50 turns carrying a steady current I generates a magnetic field B at its center. If the same length of wire is rewound into a smaller circular coil of 100 turns (having half the original radius) carrying the exact same current I, by what factor does the magnetic field at the center change?",
          "options": [
            "Increases by a factor of 2",
            "Increases by a factor of 4",
            "Remains unchanged",
            "Decreases by a factor of 2"
          ],
          "correctIndex": 1,
          "hint": "At the center of a circular coil, magnetic field strength B is directly proportional to the number of turns N and inversely proportional to the coil radius r (B ∝ N / r).",
          "explanation": "Doubling N multiplies B by 2, and halving r also multiplies B by 2, so B_new = 2/1/2 B = 4B (increases by a factor of 4).",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Rewound Circular Coil Magnetic Field B ∝ N/r",
          "studyTip": "Halving radius doubles turns for a fixed wire length; B scales with both N and 1/r, multiplying B by 2 × 2 = 4."
        },
        {
          "id": 21,
          "question": "A straight horizontal copper rod suspended freely by flexible wires lies perpendicular to a uniform horizontal magnetic field directed from North to South. When direct current is passed through the rod from East to West, in which direction does the rod experience a magnetic force?",
          "options": [
            "Vertically upward",
            "Vertically downward",
            "Toward North",
            "Toward South"
          ],
          "correctIndex": 0,
          "hint": "Apply Fleming's left-hand rule: forefinger points South (field), middle finger points West (current), and observe the thumb.",
          "explanation": "Pointing the left forefinger South and middle finger West directs the left thumb vertically upward, kicking the current-carrying rod upward.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Fleming's Left-Hand Rule on Current Rod",
          "studyTip": "Align forefinger along magnetic field (N → S) and middle finger along conventional current (E → W); thumb gives force upward."
        },
        {
          "id": 22,
          "question": "A proton, a neutron, and an electron enter a uniform magnetic field directed perpendicularly into the page, all moving horizontally to the right with equal speed. Which statement accurately describes their subsequent paths?",
          "options": [
            "All three particles curve upward together",
            "The neutron moves straight without deflection; the proton curves upward while the electron curves downward",
            "The proton moves straight; the neutron and electron curve upward",
            "The proton curves downward while the electron curves upward"
          ],
          "correctIndex": 1,
          "hint": "Magnetic force acts only on moving electric charges, and opposite charges experience forces in opposite directions.",
          "explanation": "Being electrically neutral, the neutron experiences zero magnetic force; by Fleming's left-hand rule, the positively charged proton is deflected upward while the negatively charged electron (opposite conventional current) is deflected downward.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Charged & Neutral Particles in Magnetic Field",
          "studyTip": "Neutral neutrons feel zero force; treat proton velocity as current direction and electron flow opposite to current in Fleming's left-hand rule."
        },
        {
          "id": 23,
          "question": "Why are all lights, fans, and power sockets in a domestic house wired in parallel across the live and neutral lines rather than in series?",
          "options": [
            "Parallel wiring reduces the supply voltage from 220 V to 110 V",
            "Each appliance receives the full rated 220 V supply, can be switched on or off independently without interrupting other appliances, and total circuit resistance decreases as appliances are added",
            "Series wiring consumes zero electrical energy",
            "Parallel wiring eliminates the need for an earth wire"
          ],
          "correctIndex": 1,
          "hint": "Think about voltage division, independent switching, and what happens when one bulb fuses in series versus parallel.",
          "explanation": "Parallel connection guarantees constant 220 V potential difference across every load and independent operation via individual switches.",
          "chapter": "Electricity",
          "topic": "Why Domestic Circuits Use Parallel Wiring",
          "studyTip": "Parallel wiring supplies full 220 V to every load, allows independent switching, and avoids breaking the entire circuit if one device fails."
        },
        {
          "id": 24,
          "question": "Which property fundamentally distinguishes the magnetic field produced by a current-carrying solenoid from that produced by a permanent bar magnet?",
          "options": [
            "A solenoid has only a North pole, whereas a bar magnet has both North and South poles",
            "The magnetic field strength and polarity of a solenoid can be varied or reversed by altering the magnitude or direction of the electric current, whereas a bar magnet has fixed strength and poles",
            "Magnetic field lines inside a solenoid are curved, whereas inside a bar magnet they are straight",
            "A solenoid cannot attract iron filings"
          ],
          "correctIndex": 1,
          "hint": "An electromagnet's field is controlled electrically by current magnitude and direction.",
          "explanation": "While both have identical external dipole field patterns, a solenoid is an electromagnet whose strength scales with current/turns and whose poles flip when current reverses.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Solenoid Electromagnet vs Bar Magnet",
          "studyTip": "Unlike a permanent bar magnet, an electromagnet's field strength and polarity can be controlled or reversed via current."
        },
        {
          "id": 25,
          "question": "An electric room heater rated 1000 W, 220 V is connected to a 220 V wall outlet using a long extension cord whose two wires have a combined resistance of 1.6 Ω. Approximately what actual heating power is dissipated inside the heater coil itself?",
          "options": [
            "1000 W",
            "968 W",
            "937 W",
            "880 W"
          ],
          "correctIndex": 2,
          "hint": "Find the heater's resistance via Rₕ = V² / P, add the 1.6 Ω cord resistance to find total circuit current I = 220 / R_total, and compute Pₕ = I² Rₕ.",
          "explanation": "Heater resistance Rₕ = 220² / 1000 = 48.4 Ω. Total series resistance R_total = 48.4 + 1.6 = 50 Ω, so circuit current I = 220 V / 50 Ω = 4.4 A. Power dissipated in the heater coil is Pₕ = I² Rₕ = (4.4)² × 48.4 = 19.36 × 48.4 ≈ 937 W.",
          "chapter": "Electricity",
          "topic": "Voltage Drop & Actual Heater Power with Cord Resistance",
          "studyTip": "Compute R_heater = V²/P first, add extension-cord series resistance for circuit current I, then find real coil power P = I²R_heater."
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
          "question": "When aqueous potassium iodide (KI) is mixed with aqueous lead(II) nitrate [Pb(NO₃)₂], an immediate bright yellow precipitate is formed. Identify the precipitate, the reaction category, and the ions remaining dissolved in the clear supernatant solution:",
          "options": [
            "KNO₃; combination reaction; Pb²⁺ and I⁻",
            "PbI₂; double displacement (precipitation) reaction; K⁺ and NO₃⁻",
            "PbO; thermal decomposition; K⁺ and I⁻",
            "KI₂; displacement reaction; Pb²⁺ and NO₃⁻"
          ],
          "correctIndex": 1,
          "hint": "Exchange the cations and anions: Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s)↓ + 2KNO₃(aq).",
          "explanation": "Lead(II) ions combine with iodide ions to precipitate insoluble yellow lead(II) iodide (PbI₂), while soluble potassium nitrate (KNO₃) remains dissociated as K⁺ and NO₃⁻ ions in solution.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Lead Nitrate & KI Precipitation",
          "studyTip": "Pb(NO₃)₂ + 2KI → PbI₂↓ (bright yellow) + 2KNO₃ is a classic double displacement precipitation reaction."
        },
        {
          "id": 2,
          "question": "White silver chloride (AgCl) turns grey when exposed to sunlight, and laboratory silver nitrate (AgNO₃) solutions are always stored in dark brown glass bottles. Which chemical principle explains both practices?",
          "options": [
            "Silver compounds react with atmospheric nitrogen in bright light",
            "Light energy triggers photolytic decomposition of silver salts into grey metallic silver, and brown bottles block light wavelengths",
            "Brown glass absorbs moisture from the air",
            "Silver chloride sublimes into white vapor in clear bottles"
          ],
          "correctIndex": 1,
          "hint": "Photochemical decomposition breaks silver halides/salts into elemental silver upon photon absorption.",
          "explanation": "Under sunlight, 2AgCl(s) → 2Ag(s) + Cl₂(g), depositing finely divided grey silver metal; dark amber/brown bottles filter out light to prevent premature decomposition of light-sensitive reagents.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Photolytic Decomposition of Silver Salts",
          "studyTip": "Sunlight decomposes white AgCl into grey metallic silver and Cl₂; amber bottles shield light-sensitive silver solutions."
        },
        {
          "id": 3,
          "question": "In the chemical reaction H₂S(g) + Cl₂(g) → 2HCl(g) + S(s), identify the substance oxidized and the oxidizing agent respectively:",
          "options": [
            "Cl₂ is oxidized; H₂S is the oxidizing agent",
            "H₂S is oxidized; Cl₂ is the oxidizing agent",
            "HCl is oxidized; S is the oxidizing agent",
            "S is oxidized; Cl₂ is the oxidizing agent"
          ],
          "correctIndex": 1,
          "hint": "Removal of hydrogen from a substance is oxidation, and the reactant that removes hydrogen is the oxidizing agent.",
          "explanation": "H₂S loses hydrogen to form elemental sulfur (S), so H₂S is oxidized; Cl₂ gains hydrogen to form HCl (reduced) and thus acts as the oxidizing agent.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Redox Identification via Hydrogen Transfer",
          "studyTip": "Loss of hydrogen is oxidation (H₂S → S); the species removing hydrogen and getting reduced (Cl₂ → HCl) is the oxidizing agent."
        },
        {
          "id": 4,
          "question": "Manufacturers flush bags of fried potato chips with dry nitrogen gas rather than air before heat-sealing them because:",
          "options": [
            "Nitrogen reacts with starch to make chips crispier",
            "Nitrogen is an unreactive antioxidant gas that excludes oxygen and prevents rancidity (aerial oxidation of fats and oils)",
            "Nitrogen lowers the boiling point of residual cooking oil",
            "Nitrogen neutralizes citric acid flavorings"
          ],
          "correctIndex": 1,
          "hint": "Fats and oils oxidize in air over time, developing unpleasant smells and tastes.",
          "explanation": "Displacing atmospheric oxygen with inert nitrogen gas prevents oxidation of unsaturated fats and oils, stopping rancidity during storage.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Preventing Rancidity with Nitrogen Flushing",
          "studyTip": "Flushing chip bags with unreactive nitrogen excludes oxygen and stops aerial oxidation (rancidity) of fats and oils."
        },
        {
          "id": 5,
          "question": "Quicklime (CaO) reacts vigorously with water to produce slaked lime [Ca(OH)₂]. When an aqueous suspension of slaked lime is applied to walls for whitewashing, why does a bright shiny white finish appear only after two to three days?",
          "options": [
            "Slaked lime slowly dehydrates back into quicklime",
            "Slaked lime reacts slowly with atmospheric carbon dioxide to form a thin shiny layer of insoluble calcium carbonate (CaCO₃)",
            "Slaked lime absorbs atmospheric oxygen to form calcium peroxide",
            "Sunlight melts calcium hydroxide crystals on the wall"
          ],
          "correctIndex": 1,
          "hint": "Write the reaction between aqueous Ca(OH)₂ and gaseous CO₂ in the air.",
          "explanation": "Ca(OH)₂(aq) + CO₂(g) → CaCO₃(s) + H₂O(l). Slow carbonation by atmospheric CO₂ builds a smooth, shiny white coating of calcium carbonate (the same chemical composition as marble).",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Whitewashing Carbonation Reaction",
          "studyTip": "Aqueous Ca(OH)₂ slowly absorbs atmospheric CO₂ over 2–3 days to build a smooth, shiny white CaCO₃ finish."
        },
        {
          "id": 6,
          "question": "Dry hydrogen chloride (HCl) gas passed over dry blue litmus paper causes no color change, whereas moist blue litmus paper turns red immediately. What fundamental property of acids does this demonstrate?",
          "options": [
            "Dry HCl gas is chemically basic",
            "Acids exhibit acidic behavior and produce hydronium ions (H₃O⁺) only in the presence of water",
            "Blue litmus dye is insoluble in HCl gas",
            "Chlorine gas bleaches dry litmus paper"
          ],
          "correctIndex": 1,
          "hint": "Separation of H⁺ ions from HCl molecules requires solvation by water molecules.",
          "explanation": "HCl is a covalent gas that ionizes into H₃O⁺ and Cl⁻ ions only when dissolved in water; without water, no hydrogen ions exist to turn litmus red.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Dry vs Moist HCl Gas & H₃O⁺ Ions",
          "studyTip": "Acids only ionize to release H⁺ / H₃O⁺ ions in aqueous moisture; completely dry HCl gas does not turn dry litmus red."
        },
        {
          "id": 7,
          "question": "When hydrogen chloride gas is generated in a laboratory on a very humid day, it is passed through a drying guard tube containing anhydrous calcium chloride (CaCl₂). Why is anhydrous CaCl₂ chosen for this step?",
          "options": [
            "It reacts with HCl to double the gas yield",
            "It acts as a neutral drying agent that absorbs water vapor without reacting with acidic HCl gas",
            "It cools the HCl gas into liquid hydrochloric acid",
            "It neutralizes excess sulfuric acid vapor"
          ],
          "correctIndex": 1,
          "hint": "A basic drying agent like quicklime (CaO) would react with acidic HCl gas, whereas a neutral salt desiccant removes only moisture.",
          "explanation": "Anhydrous CaCl₂ is hygroscopic and removes water moisture from the humid gas stream without chemically neutralizing or absorbing HCl.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Drying Acidic HCl Gas with Anhydrous CaCl₂",
          "studyTip": "Use a neutral hygroscopic desiccant like anhydrous CaCl₂ that removes water vapor without reacting with HCl."
        },
        {
          "id": 8,
          "question": "During the laboratory dilution of concentrated sulfuric acid (H₂SO₄), the acid must always be added slowly to water with constant stirring—never water to concentrated acid—because:",
          "options": [
            "Adding water to acid precipitates insoluble sulfur trioxide",
            "Dissolution of concentrated H₂SO₄ in water is intensely exothermic; adding water to acid generates sudden localized heat that can boil and splash acid out or crack the glass beaker",
            "Water floats on top of sulfuric acid without mixing",
            "Concentrated sulfuric acid decomposes into hydrogen gas when water is added"
          ],
          "correctIndex": 1,
          "hint": "Compare the heat capacity of a large volume of water absorbing small drops of acid versus a tiny splash of water hitting concentrated acid.",
          "explanation": "Adding acid slowly to a large volume of water allows water's high specific heat capacity to absorb and disperse the exothermic heat of hydration safely.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Safe Dilution of Concentrated Sulfuric Acid",
          "studyTip": "Always add acid slowly to water with stirring so water's large thermal mass dissipates the intensely exothermic heat safely."
        },
        {
          "id": 9,
          "question": "Arrange the following 0.1 M aqueous solutions in increasing order of pH (from lowest pH to highest pH):\nH₂SO₄, NaOH, NH₄Cl, NaCl, CH₃COONa.",
          "options": [
            "NaOH, CH₃COONa, NaCl, NH₄Cl, H₂SO₄",
            "H₂SO₄, NH₄Cl, NaCl, CH₃COONa, NaOH",
            "NH₄Cl, H₂SO₄, NaCl, NaOH, CH₃COONa",
            "H₂SO₄, NaCl, NH₄Cl, CH₃COONa, NaOH"
          ],
          "correctIndex": 1,
          "hint": "Classify each solute: strong acid, acidic salt (strong acid + weak base), neutral salt, basic salt (weak acid + strong base), and strong base.",
          "explanation": "H₂SO₄ is a strong diprotic acid (lowest pH); NH₄Cl is an acidic salt of HCl + NH₄OH (pH less than 7); NaCl is a neutral salt (pH = 7); CH₃COONa is a basic salt of CH₃COOH + NaOH (pH greater than 7); and NaOH is a strong base (highest pH).",
          "chapter": "Acids, Bases and Salts",
          "topic": "Comparing pH of Strong/Weak Salt Solutions",
          "studyTip": "Order from strong acid → acidic salt (strong acid + weak base) → neutral salt → basic salt → strong base."
        },
        {
          "id": 10,
          "question": "How does washing soda (Na₂CO₃ · 10H₂O) remove permanent hardness of water caused by dissolved calcium and magnesium sulfates or chlorides?",
          "options": [
            "By evaporating the dissolved salts",
            "Carbonate ions (CO₃²⁻) react with dissolved Ca²⁺ and Mg²⁺ ions to precipitate them as insoluble CaCO₃ and MgCO₃",
            "By oxidizing chloride ions into chlorine gas",
            "By lowering the pH of water below 3"
          ],
          "correctIndex": 1,
          "hint": "Insoluble carbonates precipitate out of solution, removing free Ca²⁺ and Mg²⁺ ions from water.",
          "explanation": "CaSO₄(aq) + Na₂CO₃(aq) → CaCO₃(s)↓ + Na₂SO₄(aq). Precipitating calcium and magnesium as insoluble carbonates softens the water so soap can lather freely.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Removing Permanent Hardness with Washing Soda",
          "studyTip": "Washing soda precipitates dissolved Ca²⁺ and Mg²⁺ ions out of hard water as insoluble CaCO₃ and MgCO₃."
        },
        {
          "id": 11,
          "question": "A home baker accidentally uses pure baking soda (NaHCO₃) instead of baking powder (which contains NaHCO₃ plus tartaric acid) to bake a cake. What noticeable defect will the finished cake have?",
          "options": [
            "It will remain completely flat because no gas is released",
            "It will taste distinctly bitter and soapy due to unneutralized alkaline sodium carbonate (Na₂CO₃) formed on heating",
            "It will turn bright blue from copper contamination",
            "It will taste overly sour due to excess carbonic acid"
          ],
          "correctIndex": 1,
          "hint": "Heating NaHCO₃ alone releases CO₂ (so it still rises), but leaves behind washing soda (Na₂CO₃).",
          "explanation": "On heating, 2NaHCO₃ → Na₂CO₃ + H₂O + CO₂. Without tartaric acid to neutralize the alkaline Na₂CO₃, the cake acquires a bitter, soapy taste.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Baking Soda Without Tartaric Acid",
          "studyTip": "Thermal decomposition of NaHCO₃ releases CO₂ for rising but leaves alkaline Na₂CO₃, making cake bitter unless neutralized."
        },
        {
          "id": 12,
          "question": "When a small piece of calcium metal is dropped into cold water, it begins to float on the surface after a few seconds without catching fire, whereas sodium metal darts rapidly on water and ignites. Why?",
          "options": [
            "Calcium has a lower density than water; sodium is denser than water",
            "Calcium reacts less violently so the heat evolved does not ignite H₂, and bubbles of H₂ gas stick to the calcium metal surface and buoy it upward",
            "Calcium forms an insoluble layer of sodium hydroxide",
            "Calcium reacts only with dissolved oxygen, not water"
          ],
          "correctIndex": 1,
          "hint": "Compare the heat released in the two reactions and consider the buoyancy of hydrogen gas bubbles adhering to the metal.",
          "explanation": "Calcium is denser than water (1.55 g/cm³), so it initially sinks, but evolved H₂ bubbles cling to its surface and lift it; meanwhile, the gentler heat of reaction is insufficient to ignite the hydrogen.",
          "chapter": "Metals and Non-metals",
          "topic": "Calcium Floating in Cold Water",
          "studyTip": "Calcium reacts calmly enough that H₂ doesn't ignite, and sticking H₂ bubbles lift the denser metal to float."
        },
        {
          "id": 13,
          "question": "Aluminium is placed much higher than iron in the metal reactivity series, yet aluminium window frames and utensils resist deep corrosion in moist air far better than iron objects. Why?",
          "options": [
            "Aluminium does not react with oxygen at temperatures below 500 °C",
            "Aluminium rapidly forms a thin, tough, non-porous surface film of aluminium oxide (Al₂O₃) that seals the underlying metal from further attack, whereas iron rust flakes off continuously",
            "Aluminium forms a protective layer of aluminium carbonate",
            "Moisture repels aluminium atoms electrically"
          ],
          "correctIndex": 1,
          "hint": "Contrast a self-sealing, adherent oxide barrier with porous, flaky rust (Fe₂O₃ · xH₂O).",
          "explanation": "The adherent Al₂O₃ passivation layer blocks oxygen and moisture from reaching deeper metal layers, whereas iron oxide flakes away, exposing fresh iron to progressive rusting.",
          "chapter": "Metals and Non-metals",
          "topic": "Self-Passivating Al₂O₃ Layer vs Iron Rust",
          "studyTip": "Aluminium forms a tough, non-porous Al₂O₃ barrier that halts deeper corrosion, whereas iron rust flakes away continuously."
        },
        {
          "id": 14,
          "question": "In the industrial process of anodizing, a clean aluminium object is protected by building a thicker oxide coating. Which electrode is the aluminium object connected to, and what electrolyte is used?",
          "options": [
            "Cathode; molten sodium chloride",
            "Anode; dilute sulfuric acid (H₂SO₄)",
            "Anode; aqueous copper(II) sulfate",
            "Cathode; concentrated sodium hydroxide"
          ],
          "correctIndex": 1,
          "hint": "Oxygen gas must be evolved at the surface of the aluminium article so it reacts with aluminium to form Al₂O₃.",
          "explanation": "During electrolysis of dilute H₂SO₄, oxygen gas is liberated at the positively charged aluminium anode, thickening its protective Al₂O₃ layer (which can also be dyed attractively).",
          "chapter": "Metals and Non-metals",
          "topic": "Anodizing Aluminium in Dilute H₂SO₄",
          "studyTip": "Make aluminium the anode during electrolysis of dilute H₂SO₄ so evolved oxygen builds a thicker protective oxide film."
        },
        {
          "id": 15,
          "question": "In metallurgy, zinc carbonate (ZnCO₃, calamine) is subjected to calcination, whereas zinc sulfide (ZnS, zinc blende) is subjected to roasting. Which pair of chemical equations accurately represents these two processes?",
          "options": [
            "Calcination: ZnCO₃ —[heat, limited air]→ ZnO + CO₂; Roasting: 2ZnS + 3O₂ —[heat]→ 2ZnO + 2SO₂",
            "Calcination: 2ZnS + 3O₂ → 2ZnO + 2SO₂; Roasting: ZnCO₃ → ZnO + CO₂",
            "Calcination: ZnCO₃ + C → Zn + 2CO; Roasting: ZnS + H₂ → Zn + H₂S",
            "Both involve heating the ore with coke in the absence of air"
          ],
          "correctIndex": 0,
          "hint": "Carbonate ores already contain oxygen and are heated in limited air (calcination); sulfide ores need external oxygen (roasting).",
          "explanation": "Both processes convert ores into metal oxides (ZnO) because reducing a metal oxide with carbon is thermodynamically much easier than reducing a sulfide or carbonate directly.",
          "chapter": "Metals and Non-metals",
          "topic": "Calcination vs Roasting of Zinc Ores",
          "studyTip": "Carbonates undergo calcination in limited air (ZnCO₃ → ZnO + CO₂); sulfides undergo roasting in excess air (2ZnS + 3O₂ → 2ZnO + 2SO₂)."
        },
        {
          "id": 16,
          "question": "During the formation of ionic magnesium chloride (MgCl₂) from magnesium (atomic number 12) and chlorine (atomic number 17), how many electrons are transferred per formula unit, and why does MgCl₂ have a very high melting point (987 K)?",
          "options": [
            "1 electron shared; weak van der Waals forces",
            "2 electrons transferred (1 from Mg to each of two Cl atoms); strong electrostatic forces of attraction between oppositely charged Mg²⁺ and Cl⁻ ions require large energy to break",
            "2 electrons transferred from Cl to Mg; covalent network bonding",
            "4 electrons transferred; metallic bonding"
          ],
          "correctIndex": 1,
          "hint": "Magnesium has electron configuration 2, 8, 2 and chlorine has 2, 8, 7.",
          "explanation": "One Mg atom donates its 2 valence electrons to two Cl atoms, forming Mg²⁺ and two Cl⁻ ions held in a crystal lattice by powerful inter-ionic electrostatic attraction.",
          "chapter": "Metals and Non-metals",
          "topic": "Electron Transfer & Lattice Strength in MgCl₂",
          "studyTip": "Mg (2,8,2) transfers 1 electron to each of 2 Cl atoms (2,8,7); strong electrostatic attraction explains its high melting point."
        },
        {
          "id": 17,
          "question": "Pure 24-carat gold is too soft for crafting durable jewelry, so it is alloyed with silver or copper to make 22-carat gold. What is the exact percentage of pure gold in 22-carat gold, and how does alloying typically affect a pure metal's electrical conductivity and melting point?",
          "options": [
            "88.0%; increases both electrical conductivity and melting point",
            "91.67%; generally lowers both electrical conductivity and melting point",
            "95.83%; leaves electrical conductivity and melting point unchanged",
            "75.0%; increases melting point and eliminates conductivity"
          ],
          "correctIndex": 1,
          "hint": "Calculate (22 / 24) × 100%, and recall how foreign atoms disrupt regular metallic lattices.",
          "explanation": "22-carat gold contains (22/24) × 100 = 91.67% pure gold and 8.33% alloy metal. Introducing different-sized atoms disrupts the uniform crystal lattice, lowering both melting point (e.g., solder) and electrical conductivity.",
          "chapter": "Metals and Non-metals",
          "topic": "Gold Carat Purity & Alloy Properties",
          "studyTip": "22-carat gold is 22/24 = 91.67% pure gold; foreign atoms disrupt uniform metal lattices, lowering conductivity and melting point."
        },
        {
          "id": 18,
          "question": "Why does carbon (atomic number 6) form vast numbers of covalent compounds by sharing electrons rather than forming ionic C⁴⁺ cations or C⁴⁻ anions?",
          "options": [
            "Carbon has zero electronegativity",
            "Forming C⁴⁻ makes it energetically unstable for 6 protons to hold 10 electrons, while removing 4 electrons to form C⁴⁺ requires an exceedingly large amount of energy",
            "Carbon atoms have completely filled valence shells",
            "Carbon nuclei repel shared electron pairs"
          ],
          "correctIndex": 1,
          "hint": "Evaluate the nuclear proton-to-electron balance for C⁴⁻ and the ionization energy cost for C⁴⁺.",
          "explanation": "Because neither gaining nor losing 4 electrons is energetically feasible, carbon achieves a stable noble-gas octet by sharing its 4 valence electrons with other atoms.",
          "chapter": "Carbon and its Compounds",
          "topic": "Why Carbon Forms Covalent Bonds Only",
          "studyTip": "Gaining 4 electrons to C⁴⁻ or losing 4 electrons to C⁴⁺ is energetically unfeasible, so carbon shares 4 valence electrons covalently."
        },
        {
          "id": 19,
          "question": "Diamond and graphite are both pure elemental allotropes of carbon, yet diamond is an electrical insulator and the hardest natural substance, while graphite is soft, slippery, and a good conductor of electricity. Which structural contrast explains this?",
          "options": [
            "Diamond has ionic bonds; graphite has metallic bonds",
            "In diamond, each carbon is bonded rigidly to 4 other carbons in a 3D tetrahedral network with no free electrons; in graphite, each carbon is bonded to 3 carbons in flat hexagonal layers leaving one delocalized valence electron per atom free to conduct electricity",
            "Diamond contains impurity atoms; graphite is 100% pure",
            "Graphite consists of spherical C₆₀ cages"
          ],
          "correctIndex": 1,
          "hint": "Count how many of carbon's 4 valence electrons are locked in covalent bonds in diamond (4) versus graphite (3).",
          "explanation": "Weak forces between graphite's hexagonal sheets allow layers to slide (making it slippery), while the fourth unbonded valence electron per carbon moves freely across the sheet to conduct current.",
          "chapter": "Carbon and its Compounds",
          "topic": "Diamond vs Graphite Structure & Conductivity",
          "studyTip": "Tetrahedral 4-bonded diamond locks all valence electrons (insulator), whereas layered 3-bonded graphite leaves 1 mobile electron per atom."
        },
        {
          "id": 20,
          "question": "Hydrocarbon 'X' (C₃H₆) burns in air with a yellow, sooty flame and decolorizes purple alkaline KMnO₄, whereas hydrocarbon 'Y' (C₃H₈) burns with a clean blue flame and leaves alkaline KMnO₄ unchanged. Identify 'X' and 'Y' and explain why 'X' produces soot:",
          "options": [
            "X = propane, Y = propene; propane has higher hydrogen percentage",
            "X = propene (unsaturated alkene), Y = propane (saturated alkane); unsaturated hydrocarbons have a higher carbon-to-hydrogen ratio leading to incomplete combustion and unburnt carbon particles",
            "X = propyne, Y = cyclopropane; propyne contains oxygen",
            "X = propene, Y = propane; propene does not react with oxygen"
          ],
          "correctIndex": 1,
          "hint": "Compare the general formulas CₙH_2n (alkene) and CₙH_2n+2 (alkane).",
          "explanation": "Propene (C₃H₆) contains a C=C double bond (unsaturation), oxidizes with alkaline KMnO₄, and burns with a yellow sooty flame due to incomplete combustion of its higher carbon fraction.",
          "chapter": "Carbon and its Compounds",
          "topic": "Unsaturated vs Saturated Combustion & KMnO₄",
          "studyTip": "Alkenes like propene (C₃H₆) have higher C/H ratio causing yellow sooty flames and decolorizing alkaline KMnO₄ via double bonds."
        },
        {
          "id": 21,
          "question": "Pure ethanoic acid (CH₃COOH) is called glacial acetic acid because it freezes at 290 K into ice-like crystals. Which chemical test cleanly distinguishes ethanoic acid from ethanol (CH₃CH₂OH) in a single step?",
          "options": [
            "Adding distilled water; only ethanoic acid dissolves",
            "Adding solid sodium hydrogen carbonate (NaHCO₃); ethanoic acid produces brisk effervescence of CO₂ gas, whereas ethanol shows no reaction",
            "Heating with concentrated H₂SO₄; only ethanol releases CO₂",
            "Adding sodium metal; only ethanoic acid evolves H₂ gas"
          ],
          "correctIndex": 1,
          "hint": "Both ethanol and ethanoic acid react with sodium metal to release H₂, so use a carbonate or bicarbonate test instead.",
          "explanation": "CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂↑. Ethanol is too weakly acidic to decompose bicarbonates.",
          "chapter": "Carbon and its Compounds",
          "topic": "Distinguishing Ethanoic Acid from Ethanol",
          "studyTip": "Use NaHCO₃: carboxylic acids evolve brisk CO₂ fizz immediately, whereas alcohols do not react with bicarbonates."
        },
        {
          "id": 22,
          "question": "Why do chemical industries add toxic compounds such as methanol and colored dyes to ethanol to produce denatured alcohol?",
          "options": [
            "To increase the calorific value of ethanol as rocket fuel",
            "To make industrial ethanol unfit and recognizable so it cannot be illegally consumed as an alcoholic beverage",
            "To convert ethanol into ethanoic acid spontaneously",
            "To prevent ethanol from evaporating at room temperature"
          ],
          "correctIndex": 1,
          "hint": "Industrial ethanol is supplied without beverage liquor taxes; poisoning and coloring prevent misuse.",
          "explanation": "Denaturing adds poisonous methanol (which oxidizes to methanal in the liver and damages the optic nerve) and a blue dye to deter human consumption of industrial spirit.",
          "chapter": "Carbon and its Compounds",
          "topic": "Purpose of Denatured Industrial Alcohol",
          "studyTip": "Toxic methanol and dyes are added to industrial ethanol specifically to prevent illegal human consumption as a beverage."
        },
        {
          "id": 23,
          "question": "How many distinct structural isomers exist for the haloalkane dibromoethane (C₂H₄Br₂), and what are their IUPAC names?",
          "options": [
            "1 isomer: dibromoethane",
            "2 isomers: 1,1-dibromoethane and 1,2-dibromoethane",
            "3 isomers: 1,1-dibromoethane, 1,2-dibromoethane, and 2,2-dibromoethane",
            "4 isomers"
          ],
          "correctIndex": 1,
          "hint": "Both bromine atoms can attach to the same carbon atom or one to each of the two carbon atoms.",
          "explanation": "Placing both Br atoms on carbon-1 gives CH₃-CHBr₂ (1,1-dibromoethane, identical to 2,2-dibromoethane by numbering symmetry), while placing one Br on each carbon gives BrCH₂-CH₂Br (1,2-dibromoethane).",
          "chapter": "Carbon and its Compounds",
          "topic": "Structural Isomers of Dibromoethane",
          "studyTip": "Only 1,1-dibromoethane and 1,2-dibromoethane are distinct; 2,2-dibromoethane is identical to 1,1-dibromoethane by numbering."
        },
        {
          "id": 24,
          "question": "Identify the homologous series/functional groups present in the following four organic compounds in exact order:\n(i) CH₃COCH₃\n(ii) CH₃CH₂COOH\n(iii) CH₃CHO\n(iv) CH₃CH₂Cl",
          "options": [
            "(i) Aldehyde, (ii) Ester, (iii) Ketone, (iv) Alcohol",
            "(i) Ketone, (ii) Carboxylic acid, (iii) Aldehyde, (iv) Haloalkane",
            "(i) Carboxylic acid, (ii) Ketone, (iii) Alcohol, (iv) Haloalkane",
            "(i) Ketone, (ii) Aldehyde, (iii) Carboxylic acid, (iv) Alkene"
          ],
          "correctIndex": 1,
          "hint": "Internal -CO- is a ketone, terminal -CHO is an aldehyde, and -COOH is a carboxylic acid.",
          "explanation": "CH₃COCH₃ is propanone (ketone), CH₃CH₂COOH is propanoic acid (carboxylic acid), CH₃CHO is ethanal (aldehyde), and CH₃CH₂Cl is chloroethane (haloalkane).",
          "chapter": "Carbon and its Compounds",
          "topic": "Identifying Organic Functional Groups",
          "studyTip": "Match -CO- (ketone), -COOH (carboxylic acid), terminal -CHO (aldehyde), and -Cl (haloalkane) carefully."
        },
        {
          "id": 25,
          "question": "Saturated hydrocarbons such as methane (CH₄) are chemically unreactive toward most reagents, yet react with chlorine gas in the presence of sunlight (CH₄ + Cl₂ —[sunlight]→ CH₃Cl + HCl). Why is this classified as a substitution reaction, and what is the role of sunlight?",
          "options": [
            "Two reactants combine into a single product; sunlight heats the gas",
            "One chlorine atom replaces one hydrogen atom of methane one by one; UV photons in sunlight split Cl₂ molecules into reactive chlorine atoms",
            "Methane loses two hydrogen atoms to form an alkyne; sunlight ionizes carbon",
            "Chlorine acts as a catalyst without being consumed"
          ],
          "correctIndex": 1,
          "hint": "Look at what replaces hydrogen on the methane carbon atom.",
          "explanation": "Sunlight provides UV energy to cleave the Cl-Cl bond into reactive chlorine atoms that sequentially substitute hydrogen atoms in methane.",
          "chapter": "Carbon and its Compounds",
          "topic": "Photochemical Substitution of Methane",
          "studyTip": "UV light splits Cl₂ molecules so chlorine atoms sequentially replace hydrogen atoms in unreactive saturated alkanes."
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
          "question": "How do desert plants (xerophytes) adapt their photosynthetic process to minimize water loss without halting carbon fixation?",
          "options": [
            "They keep stomata open continuously during the afternoon to maximize CO₂ uptake",
            "They take up CO₂ at night to form an intermediate organic acid, and close stomata during the day while using trapped solar energy to complete synthesis",
            "They absorb atmospheric CO₂ exclusively through root hairs",
            "They perform photosynthesis without chlorophyll using infrared radiation"
          ],
          "correctIndex": 1,
          "hint": "Separate the timing of stomatal gas exchange (night) from the light-dependent solar energy step (day).",
          "explanation": "To prevent lethal daytime transpiration in arid habitats, desert plants open stomata at night to fix CO₂ into an intermediate compound, which is then converted into carbohydrates during the day using energy absorbed by chlorophyll while stomata stay shut.",
          "chapter": "Life Processes",
          "topic": "Desert Plant Nighttime CO₂ Uptake",
          "studyTip": "Xerophytes open stomata at night to store CO₂ as an intermediate acid, closing stomata by day while light reactions complete sugar synthesis."
        },
        {
          "id": 2,
          "question": "What cellular mechanism causes the stomatal pore on a leaf epidermis to close when the plant experiences water scarcity?",
          "options": [
            "Guard cells absorb excess water, swell, and press shut",
            "Water flows out of guard cells, causing them to shrink and become flaccid so the pore closes",
            "Companion cells secrete waxy plugs into the stomatal aperture",
            "Chloroplasts inside guard cells rupture and block the opening"
          ],
          "correctIndex": 1,
          "hint": "Stomatal opening is driven by osmotic swelling (turgor) of guard cells; closing is the reverse.",
          "explanation": "When water exits the guard cells by osmosis, their turgor pressure drops and they shrink/straighten, closing the stomatal pore to conserve water.",
          "chapter": "Life Processes",
          "topic": "Osmotic Closure of Stomatal Guard Cells",
          "studyTip": "Loss of water makes guard cells flaccid so they shrink inward and seal the stomatal pore against further transpiration."
        },
        {
          "id": 3,
          "question": "Why is the small intestine significantly longer in herbivores (such as cows) than in carnivores (such as tigers)?",
          "options": [
            "Herbivores absorb proteins exclusively in the colon",
            "Plant cell walls are rich in cellulose, which is difficult to digest and requires a longer transit time and microbial action",
            "Carnivores lack villi in their small intestine",
            "Herbivores secrete no pancreatic enzymes"
          ],
          "correctIndex": 1,
          "hint": "Compare the chemical complexity of plant cellulose versus animal meat proteins.",
          "explanation": "Cellulose requires prolonged enzymatic and bacterial breakdown, necessitating a much longer small intestine in grass-eating herbivores, whereas meat is digested rapidly in a shorter intestine.",
          "chapter": "Life Processes",
          "topic": "Small Intestine Length in Herbivores",
          "studyTip": "Tough plant cellulose requires prolonged digestion time and microbial breakdown compared to easily digested meat proteins."
        },
        {
          "id": 4,
          "question": "Pyruvate (a 3-carbon molecule) formed in the cytoplasm during glucose breakdown follows three distinct metabolic pathways depending on organism and oxygen availability. Which set correctly matches each condition to its exact end products?",
          "options": [
            "Yeast (anaerobic): Lactic acid + Energy; Human muscle (low O₂): Ethanol + CO₂ + Energy",
            "Yeast (anaerobic): Ethanol + CO₂ + Energy; Human muscle (low O₂): Lactic acid + Energy; Mitochondria (aerobic): CO₂ + H₂O + High Energy",
            "Mitochondria (aerobic): Ethanol + H₂O + Energy; Yeast (anaerobic): CO₂ + H₂O",
            "Human muscle (low O₂): Pyruvate + O₂; Yeast: Acetic acid + H₂"
          ],
          "correctIndex": 1,
          "hint": "Fermentation in yeast releases gas that makes bread rise, whereas oxygen-starved muscle forms a 3-carbon acid without releasing CO₂.",
          "explanation": "In yeast fermentation, pyruvate converts to 2-carbon ethanol and CO₂; in oxygen-deficient human muscle cells, pyruvate converts to 3-carbon lactic acid; in aerobic mitochondria, pyruvate oxidizes completely into CO₂ and water with maximum ATP release.",
          "chapter": "Life Processes",
          "topic": "Three Pathways of Pyruvate Breakdown",
          "studyTip": "Match yeast anaerobic fermentation (ethanol + CO₂), tired muscle lactic acid (no CO₂), and aerobic mitochondria (CO₂ + H₂O)."
        },
        {
          "id": 5,
          "question": "Amphibians and most reptiles possess a three-chambered heart that permits partial mixing of oxygenated and deoxygenated blood, whereas birds and mammals require a four-chambered heart with complete separation. What physiological difference explains this?",
          "options": [
            "Amphibians respire solely through their skin and lack lungs",
            "Birds and mammals are warm-blooded animals with high energy needs to maintain constant body temperature, requiring maximum oxygen delivery efficiency",
            "Reptiles have higher metabolic rates than mammals",
            "Four-chambered hearts pump blood at lower pressure than three-chambered hearts"
          ],
          "correctIndex": 1,
          "hint": "Contrast endothermic (constant body temperature) animals with ectothermic (environment-dependent body temperature) animals.",
          "explanation": "Birds and mammals continuously expend metabolic energy to regulate constant body temperature, demanding an uninterrupted, unmixed supply of oxygen-rich blood, whereas cold-blooded amphibians and reptiles tolerate lower oxygen efficiency.",
          "chapter": "Life Processes",
          "topic": "Four-Chambered Heart in Birds & Mammals",
          "studyTip": "Warm-blooded birds and mammals need complete separation of oxygenated and deoxygenated blood to sustain high metabolic heat production."
        },
        {
          "id": 6,
          "question": "How does lymph (tissue fluid) differ in composition from blood plasma, and what specialized nutritional role does it perform in the small intestine?",
          "options": [
            "Lymph is red due to hemoglobin and carries oxygen from lungs",
            "Lymph is colorless, contains less protein than plasma, and absorbs digested and emulsified fats from the small intestine into the bloodstream",
            "Lymph has higher red blood cell count than whole blood and transports glucose to the liver",
            "Lymph is secreted by the pancreas to neutralize stomach acid"
          ],
          "correctIndex": 1,
          "hint": "Small pores in capillary walls allow plasma water and small solutes—but not RBCs or large proteins—to escape into intercellular spaces.",
          "explanation": "Lymph forms from fluid escaping blood capillaries into intercellular spaces; it lacks RBCs, has lower protein content than plasma, carries digested fats absorbed from intestinal villi, and drains excess tissue fluid back into large veins.",
          "chapter": "Life Processes",
          "topic": "Composition & Fat Transport Role of Lymph",
          "studyTip": "Colorless tissue fluid has less protein than plasma, lacks RBCs, and carries digested intestinal fats back into venous blood."
        },
        {
          "id": 7,
          "question": "How does the functioning of an artificial kidney (hemodialysis machine) differ fundamentally from a healthy human nephron?",
          "options": [
            "Hemodialysis filters out red blood cells along with urea",
            "In hemodialysis, nitrogenous wastes diffuse out into dialyzing fluid across semipermeable tubes, but there is no selective tubular reabsorption of filtrate",
            "Hemodialysis uses active ATP pumps to secrete glucose into the dialysate",
            "A healthy nephron relies solely on osmosis without blood pressure"
          ],
          "correctIndex": 1,
          "hint": "Compare the two-stage filtration-plus-reabsorption process of a biological nephron against simple diffusion in a dialyzer.",
          "explanation": "Dialyzing fluid has the same osmotic concentration as blood minus nitrogenous wastes so urea diffuses out passively, whereas a real nephron filters broadly at Bowman's capsule and then selectively reabsorbs water, glucose, and amino acids.",
          "chapter": "Life Processes",
          "topic": "Hemodialysis vs Biological Nephron",
          "studyTip": "Artificial kidneys remove urea by passive diffusion across membranes and cannot perform the selective tubular reabsorption of a nephron."
        },
        {
          "id": 8,
          "question": "Why do nerve impulses travel strictly in one direction across a chemical synapse (from the axon ending of one neuron to the dendrite of the next neuron) and never in reverse?",
          "options": [
            "Myelin sheaths block backward electrical flow inside dendrites",
            "Neurotransmitter chemicals are released exclusively from the axon terminals and bind to specific receptors located only on the next neuron's dendritic membrane",
            "Electrical sparks can only jump from positive to negative poles",
            "Cell bodies actively destroy incoming signals from dendrites"
          ],
          "correctIndex": 1,
          "hint": "Look at the asymmetric distribution of neurotransmitter vesicles versus receptor molecules across the synaptic cleft.",
          "explanation": "Because chemical messengers are packaged only in axon terminals and their matching receptors exist only on the postsynaptic dendrite, synaptic transmission is strictly unidirectional.",
          "chapter": "Control and Coordination",
          "topic": "Unidirectional Chemical Synapse Transmission",
          "studyTip": "Neurotransmitters exist only in axon terminals and receptors only on postsynaptic dendrites, forcing strictly one-way signaling."
        },
        {
          "id": 9,
          "question": "Which sequence accurately traces the pathway of a spinal reflex arc when a finger touches a sharp pin?",
          "options": [
            "Effector → Motor neuron → Spinal cord → Sensory neuron → Receptor",
            "Receptor in skin → Sensory neuron → Relay neuron in spinal cord → Motor neuron → Effector muscle in arm",
            "Receptor in skin → Cerebrum → Motor neuron → Sensory neuron → Effector",
            "Sensory neuron → Receptor → Medulla → Effector → Motor neuron"
          ],
          "correctIndex": 1,
          "hint": "Start at the sensory detector in the skin and end at the muscle that pulls the hand away.",
          "explanation": "Pain/touch receptors in the skin generate an impulse carried by a sensory neuron to the spinal cord, where a relay neuron passes it immediately to a motor neuron that stimulates the effector muscle to contract.",
          "chapter": "Control and Coordination",
          "topic": "Spinal Reflex Arc Pathway Sequence",
          "studyTip": "Trace stimulus flow: skin receptor → sensory neuron → spinal relay neuron → motor neuron → arm effector muscle."
        },
        {
          "id": 10,
          "question": "When a gardener regularly trims the apical shoot tips of tea bushes or garden hedges, the plants become much bushier with dense side branches. Which hormonal mechanism accounts for this?",
          "options": [
            "Trimming increases abscisic acid concentration in the roots",
            "Removing the shoot tip eliminates the source of apical auxin that inhibits lateral bud growth, allowing lateral buds to grow vigorously",
            "Cutting the stem triggers rapid ethylene production in leaves",
            "Pruning forces gibberellins downward into the soil"
          ],
          "correctIndex": 1,
          "hint": "Auxin synthesized at the growing shoot apex suppresses the outgrowth of axillary (side) buds below it.",
          "explanation": "Removing the apical meristem removes the source of apical dominance mediated by auxin, stimulating dormant lateral buds to sprout and form a dense hedge.",
          "chapter": "Control and Coordination",
          "topic": "Trimming Tips & Auxin Apical Dominance",
          "studyTip": "Cutting shoot tips removes apical auxin suppression, releasing lateral axillary buds to grow into bushy branches."
        },
        {
          "id": 11,
          "question": "During an acute stressful encounter, adrenaline is secreted directly into the bloodstream. How does adrenaline simultaneously increase oxygen supply to skeletal muscles and reduce blood flow to the digestive system?",
          "options": [
            "By paralysing the diaphragm and dilating intestinal arteries",
            "By accelerating heart rate and breathing rate while contracting smooth muscles around small arteries supplying the digestive tract and skin",
            "By converting muscle glycogen into cellulose",
            "By inhibiting thyroxine release from the adrenal cortex"
          ],
          "correctIndex": 1,
          "hint": "Constriction of arterioles in non-essential organs diverts blood volume toward active skeletal muscles.",
          "explanation": "Adrenaline speeds up heartbeat and rib/diaphragm contractions to boost oxygen intake, while constricting arterioles in the skin and gut to divert blood to skeletal muscles.",
          "chapter": "Control and Coordination",
          "topic": "Adrenaline Fight-or-Flight Blood Redistribution",
          "studyTip": "Adrenaline raises heart and breathing rates while constricting gut and skin arterioles to route blood to skeletal muscles."
        },
        {
          "id": 12,
          "question": "Why is the consumption of iodized salt strongly recommended for populations living in mountainous regions, and what hormonal disorder does it prevent?",
          "options": [
            "Mountain air lacks oxygen; prevents diabetes mellitus",
            "Mountain soils lack iodine needed by the thyroid gland to synthesize thyroxine; prevents endemic goitre",
            "High altitude destroys pituitary growth hormone; prevents gigantism",
            "Glacial water lacks calcium; prevents adrenal failure"
          ],
          "correctIndex": 1,
          "hint": "Thyroxine synthesis requires dietary iodine, which is often leached out of hilly soils.",
          "explanation": "Iodine is mandatory for the thyroid gland to produce thyroxine (which regulates carbohydrate, protein, and fat metabolism); iodine deficiency enlarges the thyroid gland into a swollen neck condition called goitre.",
          "chapter": "Control and Coordination",
          "topic": "Iodized Salt, Thyroxine & Goitre Prevention",
          "studyTip": "Dietary iodine is essential for thyroid thyroxine synthesis; hilly regions with iodine-poor soil need iodized salt to prevent goitre."
        },
        {
          "id": 13,
          "question": "Which statement accurately distinguishes multiple fission in the malarial parasite (Plasmodium) from binary fission in Amoeba?",
          "options": [
            "Plasmodium divides only in freshwater, whereas Amoeba divides only inside red blood cells",
            "Plasmodium divides its nucleus repeatedly inside a protective cyst to produce many daughter cells simultaneously, whereas Amoeba splits into two daughter cells",
            "Amoeba forms spores, whereas Plasmodium reproduces by vegetative propagation",
            "Multiple fission occurs exclusively in multicellular fungi"
          ],
          "correctIndex": 1,
          "hint": "Compare splitting into two cells versus dividing into dozens of daughter cells simultaneously inside a cyst.",
          "explanation": "During multiple fission in Plasmodium, the parent cell divides repeatedly within a cyst wall to form numerous daughter individuals at once, unlike binary fission in Amoeba which yields two cells.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Multiple Fission vs Binary Fission",
          "studyTip": "Plasmodium undergoes repeated nuclear divisions inside a protective cyst to release many daughters at once, unlike binary Amoeba."
        },
        {
          "id": 14,
          "question": "Why are the tiny spores produced inside the blob-like sporangia of Rhizopus (bread mold) covered by thick protective walls?",
          "options": [
            "To allow spores to photosynthesize while floating in air",
            "To protect the reproductive cells against desiccation and extreme temperatures until they land on a moist nutrient surface",
            "To attract pollinating insects",
            "To digest starch inside the sporangium before release"
          ],
          "correctIndex": 1,
          "hint": "Spores disperse passively through dry air before encountering a moist substrate like damp bread.",
          "explanation": "Thick walls shield delicate Rhizopus spores from drying out or heat damage during airborne dispersal until they contact a moist surface and germinate into new hyphae.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Adaptive Role of Thick Walls on Rhizopus Spores",
          "studyTip": "Sturdy walls protect airborne mold spores from drying and heat until they land on a moist food substrate."
        },
        {
          "id": 15,
          "question": "Why can a unisexual flower such as papaya or watermelon never undergo autogamy (self-pollination within the same flower), whereas a bisexual flower such as hibiscus or mustard can?",
          "options": [
            "Unisexual flowers lack petals and nectar",
            "Unisexual flowers possess either stamens or carpels—never both—so pollen must arrive from a separate flower",
            "Bisexual flowers have fused ovaries that block cross-pollen",
            "Unisexual flowers reproduce solely by fragmentation"
          ],
          "correctIndex": 1,
          "hint": "Check whether both male and female reproductive whorls exist inside the same flower.",
          "explanation": "Because unisexual flowers contain only stamens (male) or only carpels (female), self-pollination within a single flower is structurally impossible, enforcing cross-pollination.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Unisexual Flowers & Cross-Pollination",
          "studyTip": "Flowers with only stamens or only carpels cannot self-pollinate within one flower and must receive pollen from another flower."
        },
        {
          "id": 16,
          "question": "When a soaked Bengal gram (chana) seed is split open carefully, three distinct embryonic structures are visible. Which option correctly pairs each structure with its post-germination role?",
          "options": [
            "Cotyledon: forms future shoot; Plumule: stores food; Radicle: forms seed coat",
            "Cotyledon: stores reserve food; Plumule: develops into future shoot; Radicle: develops into future root",
            "Radicle: develops into future shoot; Plumule: develops into future root; Cotyledon: forms fruit",
            "Plumule: absorbs soil water; Radicle: performs photosynthesis; Cotyledon: becomes ovule"
          ],
          "correctIndex": 1,
          "hint": "Remember \"R for Radicle → Root\" and \"P for Plumule → Shoot\".",
          "explanation": "Dicot cotyledons nourish the germinating embryo until leaves emerge; the radicle grows downward into the root system, and the plumule grows upward into the stem and leaves.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Seed Embryo Parts: Cotyledon, Plumule, Radicle",
          "studyTip": "Remember R → Root (radicle), P → Shoot (plumule), and cotyledons as stored food reserves for the growing seedling."
        },
        {
          "id": 17,
          "question": "Why are the testes in human males situated outside the abdominal cavity within a muscular pouch called the scrotum?",
          "options": [
            "To protect the testes from digestive enzymes in the abdomen",
            "Because sperm formation (spermatogenesis) requires a temperature 2 to 2.5 °C lower than normal internal body temperature",
            "To allow direct diffusion of oxygen from outside air into sperm",
            "Because testosterone is inactivated at 37 °C"
          ],
          "correctIndex": 1,
          "hint": "Normal core body temperature is too warm for viable sperm development.",
          "explanation": "The scrotum keeps the testes slightly cooler than the 37 °C core body temperature, providing the optimal thermal environment required for healthy sperm production.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Scrotum Temperature Regulation for Sperm",
          "studyTip": "Spermatogenesis requires ~2–2.5 °C below core body temperature, achieved by housing the testes externally in the scrotum."
        },
        {
          "id": 18,
          "question": "In the human female reproductive system, where does fusion of sperm and ovum normally take place, and what is the immediate developmental milestone before pregnancy is established?",
          "options": [
            "In the vagina; zygote immediately forms a placenta",
            "In the oviduct (fallopian tube); zygote divides repeatedly to form an embryo that implants in the thickened uterine lining",
            "In the ovary; fertilized egg remains dormant for two months",
            "In the cervix; ovum divides by meiosis"
          ],
          "correctIndex": 1,
          "hint": "The egg is swept from the ovary into a narrow tube where it meets ascending sperm, then travels down to the womb.",
          "explanation": "Fertilization occurs in the oviduct; the resulting zygote undergoes mitotic cleavage into a multicellular embryo as it moves into the uterus and embeds in the spongy endometrium (implantation).",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Human Fertilization Site & Implantation",
          "studyTip": "Sperm fuses with the egg in the oviduct; the dividing embryo then travels to implant in the thickened uterine lining."
        },
        {
          "id": 19,
          "question": "Why was Mendel able to uncover the fundamental laws of inheritance using garden pea (Pisum sativum) plants where earlier investigators had failed?",
          "options": [
            "Garden peas have only one pair of chromosomes",
            "Garden peas exhibit distinct contrasting pairs of traits, naturally self-pollinate to yield pure lines, have a short generation time, and allow controlled cross-pollination",
            "Garden peas reproduce exclusively by asexual runners",
            "Garden peas lack recessive alleles"
          ],
          "correctIndex": 1,
          "hint": "Think about experimental tractability: discrete visible traits, controlled breeding, and large sample sizes.",
          "explanation": "Mendel selected clear binary traits (tall/dwarf, round/wrinkled), started with true-breeding lines, tracked large progeny counts across generations, and applied mathematical ratios.",
          "chapter": "Heredity and Evolution",
          "topic": "Why Mendel Succeeded with Garden Peas",
          "studyTip": "Discrete binary traits, self-pollinating true-breeding lines, rapid life cycles, and large sample counts revealed clean mathematical ratios."
        },
        {
          "id": 20,
          "question": "A pea plant with round yellow seeds of unknown genotype is test-crossed with a plant having wrinkled green seeds (rryy). The progeny consist of 50% round yellow seeds and 50% round green seeds, with zero wrinkled seeds. What is the exact genotype of the unknown parent?",
          "options": [
            "RrYy",
            "RRYy",
            "RrYY",
            "RRyy"
          ],
          "correctIndex": 1,
          "hint": "Analyze each trait independently: 100% round progeny means the parent has no r allele, while a 1 : 1 yellow-to-green split indicates heterozygosity for seed color.",
          "explanation": "Because all offspring show the dominant round phenotype when crossed with rr, the parent must be homozygous dominant RR. Because yellow and green offspring appear in a 1 : 1 ratio when crossed with yy, the parent must be heterozygous Yy. Combining gives RRYy.",
          "chapter": "Heredity and Evolution",
          "topic": "Dihybrid Test Cross Genotype Deduction",
          "studyTip": "Analyze each trait separately against rryy: 100% dominant phenotype → homozygous (RR); 1:1 split → heterozygous (Yy)."
        },
        {
          "id": 21,
          "question": "If both parents contribute an equal amount of genetic material to their offspring, why does the chromosome number per cell not double in every successive generation of sexually reproducing organisms?",
          "options": [
            "Half of the father's chromosomes are digested inside the zygote",
            "Specialized germ cells undergo meiosis (reduction division) to halve the diploid chromosome number into haploid gametes, which fuse during fertilization to restore the diploid count",
            "Somatic cells discard extra chromosomes during mitosis",
            "Only mitochondrial DNA is inherited from both parents"
          ],
          "correctIndex": 1,
          "hint": "Humans have 46 chromosomes in somatic cells, 23 in sperm/egg cells, and 46 again in the fertilized zygote.",
          "explanation": "Meiosis reduces the chromosome set from diploid (2n) to haploid (n) in gametes, so fusion of male and female gametes restores the exact species-specific diploid (2n) chromosome number.",
          "chapter": "Heredity and Evolution",
          "topic": "Meiosis & Chromosome Number Conservation",
          "studyTip": "Meiosis halves chromosomes (2n → n) in gametes so fertilization restores the constant diploid chromosome number (2n) each generation."
        },
        {
          "id": 22,
          "question": "How does a specific segment of DNA (a gene) on a chromosome physically determine a macroscopic trait such as plant tallness?",
          "options": [
            "DNA molecules directly stretch the plant stem mechanically",
            "The gene encodes an enzyme that catalyzes synthesis of a growth hormone (such as gibberellin); an efficient enzyme produces ample hormone for tallness, while a mutated gene yields less efficient enzyme and dwarfness",
            "Genes absorb sunlight directly to elongate internodes",
            "Chromosomes dissolve into cellulose inside cell walls"
          ],
          "correctIndex": 1,
          "hint": "Connect DNA sequence → protein/enzyme efficiency → plant hormone concentration → physical height.",
          "explanation": "Genes provide the blueprint for synthesizing functional proteins/enzymes; efficient hormone-synthesizing enzymes produce high hormone levels resulting in tall plants, whereas altered genes produce less efficient enzymes and shorter plants.",
          "chapter": "Heredity and Evolution",
          "topic": "Gene → Enzyme → Hormone → Trait Mechanism",
          "studyTip": "DNA genes code for enzyme efficiency; more efficient enzymes yield more growth hormone, producing the tall phenotype."
        },
        {
          "id": 23,
          "question": "Why is the flow of energy through an ecosystem strictly unidirectional, whereas the movement of mineral nutrients is cyclic?",
          "options": [
            "Autotrophs release energy back into the Sun at night",
            "Energy captured by producers cannot revert to solar energy, and energy transferred up trophic levels is progressively lost as heat, while decomposers recycle inorganic nutrients back to the soil",
            "Herbivores convert heat energy back into glucose",
            "Decomposers destroy all solar radiation entering the canopy"
          ],
          "correctIndex": 1,
          "hint": "Energy degrades as unusable heat at each step, whereas matter (carbon, nitrogen, minerals) is conserved and reused.",
          "explanation": "Captured solar energy flows progressively from producers to consumers and dissipates as metabolic heat at every level without returning to the Sun, whereas chemical elements are continuously broken down by decomposers and reabsorbed by plants.",
          "chapter": "Our Environment",
          "topic": "Unidirectional Energy vs Cyclic Matter Flow",
          "studyTip": "Captured solar energy dissipates irreversibly as heat up trophic levels, whereas decomposers continuously recycle mineral nutrients."
        },
        {
          "id": 24,
          "question": "Why is a natural ecosystem containing an interconnected food web far more stable and resilient than an artificial ecosystem with a single linear food chain?",
          "options": [
            "Food webs violate the 10% energy transfer law",
            "In a food web, consumers have multiple alternative prey species, preventing starvation and population collapse if one species declines temporarily",
            "Food webs eliminate the need for primary producers",
            "Linear food chains contain more trophic levels than food webs"
          ],
          "correctIndex": 1,
          "hint": "Consider what happens to a predator if its sole food source suffers a disease outbreak versus having multiple food options.",
          "explanation": "Cross-linked feeding relationships buffer populations against sudden fluctuations because predators can switch to alternative food sources when one species becomes scarce.",
          "chapter": "Our Environment",
          "topic": "Food Web Stability Over Linear Chains",
          "studyTip": "Multiple alternative prey paths prevent predator collapse if a single prey species declines in a food web."
        },
        {
          "id": 25,
          "question": "Over recent decades, Indian Railways shifted from disposable plastic cups to earthen kulhads (clay cups) and subsequently to disposable paper cups. What was the primary ecological flaw of mass-producing clay kulhads?",
          "options": [
            "Clay cups are non-biodegradable and toxic",
            "Making millions of kulhads daily stripped huge quantities of fertile topsoil from agricultural land",
            "Clay cups reacted with hot tea to release CFCs",
            "Kulhads could not be transported by train"
          ],
          "correctIndex": 1,
          "hint": "Baking clay cups requires digging up rich surface soil used for farming.",
          "explanation": "Although clay is biodegradable, manufacturing kulhads on a massive scale resulted in severe loss of fertile topsoil, leading to the adoption of biodegradable paper cups.",
          "chapter": "Our Environment",
          "topic": "Topsoil Depletion from Clay Kulhads",
          "studyTip": "Even though clay is biodegradable, baking billions of disposable kulhads stripped massive amounts of fertile agricultural topsoil."
        }
      ]
    }
  ],
  "5": [
    {
      "id": "math",
      "title": "Mathematics",
      "questionCount": 25,
      "questions": [
        {
          "id": 1,
          "question": "What is the smallest 4-digit positive integer which, when divided by 18, 24, and 32, leaves remainders 11, 17, and 25 respectively?",
          "options": [
            "1145",
            "1152",
            "1159",
            "1433"
          ],
          "correctIndex": 0,
          "hint": "Notice that the difference between each divisor and its remainder is constant (18 - 11 = 24 - 17 = 32 - 25 = 7). Find the smallest 4-digit multiple of LCM(18, 24, 32) and subtract 7.",
          "explanation": "Prime factorizing gives 18 = 2 × 3², 24 = 2³ × 3, and 32 = 2⁵, so LCM(18, 24, 32) = 2⁵ × 3² = 288. The smallest 4-digit multiple of 288 is 288 × 4 = 1152. Subtracting the common difference 7 gives 1152 - 7 = 1145.",
          "chapter": "Real Numbers",
          "topic": "LCM Multiple & Constant Remainder Deficit",
          "studyTip": "When divisor minus remainder is constant (7), find the smallest 4-digit multiple of LCM(18, 24, 32) and subtract 7."
        },
        {
          "id": 2,
          "question": "If n is any natural number, then 9²ⁿ - 4²ⁿ is always divisible by which of the following?",
          "options": [
            "5 only",
            "13 only",
            "Both 5 and 13",
            "17"
          ],
          "correctIndex": 2,
          "hint": "Rewrite 9²ⁿ - 4²ⁿ as 81ⁿ - 16ⁿ and apply the algebraic property that aⁿ - bⁿ is always divisible by (a - b) for all natural numbers n.",
          "explanation": "9²ⁿ - 4²ⁿ = 81ⁿ - 16ⁿ, which is always divisible by 81 - 16 = 65. Since 65 = 5 × 13, the expression is always divisible by both 5 and 13.",
          "chapter": "Real Numbers",
          "topic": "Divisibility of Difference of Even Powers",
          "studyTip": "Rewrite 9²ⁿ - 4²ⁿ as 81ⁿ - 16ⁿ; aⁿ - bⁿ is always divisible by (a - b) = 65 = 5 × 13 for every natural n."
        },
        {
          "id": 3,
          "question": "If α and β are the zeroes of the quadratic polynomial f(x) = ax² + bx + c (where a ≠ 0, c ≠ 0), what is the value of α²/β + β²/α?",
          "options": [
            "(b³ - 3abc)/(a² c)",
            "(3abc - b³)/(a² c)",
            "(b³ + 3abc)/(a² c)",
            "(3abc - b³)/ac²"
          ],
          "correctIndex": 1,
          "hint": "Combine into (α³ + β³)/αβ and use α³ + β³ = (α + β)³ - 3αβ(α + β).",
          "explanation": "Using α + β = -b/a and αβ = c/a, we get (α³ + β³)/αβ = (-b/a)³ - 3(c/a)(-b/a)/c/a = (-b³/a³ + 3bc/a²)/c/a = (3abc - b³)/(a² c).",
          "chapter": "Polynomials",
          "topic": "Cubic Zero Ratio α²/β + β²/α",
          "studyTip": "Combine over common denominator αβ first to obtain (α³ + β³)/(αβ), then apply Vieta's formulas."
        },
        {
          "id": 4,
          "question": "If the zeroes of the quadratic polynomial x² + px + q are double in value to the zeroes of 2x² - 5x - 3, what is the value of p + q?",
          "options": [
            "-11",
            "-1",
            "1",
            "11"
          ],
          "correctIndex": 0,
          "hint": "Find the sum and product of zeroes of 2x² - 5x - 3, then double the sum and quadruple the product to get -p and q.",
          "explanation": "For 2x² - 5x - 3, sum of zeroes α + β = 5/2 and product αβ = -3/2. For zeroes 2α and 2β, the new sum is 2(5/2) = 5 = -p → p = -5, and the new product is 4(-3/2) = -6 = q. Thus, p + q = -5 + (-6) = -11.",
          "chapter": "Polynomials",
          "topic": "Transforming Zeroes by Scaling",
          "studyTip": "Multiplying both zeroes by k scales their sum by k and their product by k² without solving the quadratic explicitly."
        },
        {
          "id": 5,
          "question": "A shopkeeper sells a saree at 8% profit and a sweater at 10% discount, thereby receiving a total sum of ₹1,008. If she had sold the saree at 10% profit and the sweater at 8% discount, she would have received ₹1,028. What is the cost price of the saree?",
          "options": [
            "₹400",
            "₹500",
            "₹600",
            "₹750"
          ],
          "correctIndex": 2,
          "hint": "Let the cost price of the saree be x and the list price of the sweater be y, giving 1.08x + 0.90y = 1008 and 1.10x + 0.92y = 1028.",
          "explanation": "Simplifying 108x + 90y = 100800 by dividing by 18 gives 6x + 5y = 5600, and simplifying 110x + 92y = 102800 by dividing by 2 gives 55x + 46y = 51400. Substituting y = (5600 - 6x)/5 into the second equation yields 275x + 257600 - 276x = 257000 → x = ₹600.",
          "chapter": "Pair of Linear Equations",
          "topic": "Profit & Discount Simultaneous Equations",
          "studyTip": "Translate percentage profit (1 + r/100) and discount (1 - d/100) cleanly into two linear equations and divide out common factors."
        },
        {
          "id": 6,
          "question": "Students of a class are made to stand in equal rows. If 3 students are extra in each row, there would be 1 row less. If 3 students are less in each row, there would be 2 rows more. How many students are there in the class?",
          "options": [
            "24",
            "30",
            "36",
            "48"
          ],
          "correctIndex": 2,
          "hint": "Let the number of students per row be x and the number of rows be y, so total students = xy, and set up (x + 3)(y - 1) = xy and (x - 3)(y + 2) = xy.",
          "explanation": "Expanding (x + 3)(y - 1) = xy gives -x + 3y = 3, and expanding (x - 3)(y + 2) = xy gives 2x - 3y = 6. Adding both equations yields x = 9, and substituting back gives y = 4. Total students = 9 × 4 = 36.",
          "chapter": "Pair of Linear Equations",
          "topic": "Row-Arrangement Area System",
          "studyTip": "Set total students N = xy; expanding (x + Δx)(y + Δy) = xy cancels the xy product term immediately into a linear equation."
        },
        {
          "id": 7,
          "question": "What is the sum of the two real roots of the equation √(x/(1 - x)) + √((1 - x)/x) = 13/6 (where x ≠ 0, 1)?",
          "options": [
            "13/6",
            "1",
            "5/13",
            "2"
          ],
          "correctIndex": 1,
          "hint": "Substitute t = √(x/(1 - x)) (t positive), solve t + 1/t = 13/6 for t, and solve for x from both values of t.",
          "explanation": "t + 1/t = 13/6 → 6t² - 13t + 6 = 0 → (3t - 2)(2t - 3) = 0 → t = 2/3 or t = 3/2. Squaring gives x/(1 - x) = 4/9 → x = 4/13, and x/(1 - x) = 9/4 → x = 9/13. The sum of the roots is 4/13 + 9/13 = 1.",
          "chapter": "Quadratic Equations",
          "topic": "Reciprocal Radical Equations",
          "studyTip": "Substitute t = √(x/(1 - x)) to convert reciprocal square roots into t + 1/t = 13/6, solve the quadratic in t, then square for x."
        },
        {
          "id": 8,
          "question": "Two water taps together can fill a tank in 9 3/8 hours. The tap of larger diameter takes 10 hours less than the smaller one to fill the tank separately. How many hours does the smaller tap alone take to fill the tank?",
          "options": [
            "15 hours",
            "20 hours",
            "25 hours",
            "30 hours"
          ],
          "correctIndex": 2,
          "hint": "Set 1/x + 1/(x - 10) = 8/75, where x is the time taken by the smaller tap alone (note x must be greater than 10).",
          "explanation": "(2x - 10)/(x(x - 10)) = 8/75 → 75(x - 5) = 4(x² - 10x) → 4x² - 115x + 375 = 0 → (4x - 15)(x - 25) = 0. Since x must exceed 10, x = 25 hours.",
          "chapter": "Quadratic Equations",
          "topic": "Pipe & Cistern Work-Rate Quadratic",
          "studyTip": "Sum individual hourly rates 1/x + 1/(x - 10) = 8/75 and verify the chosen root exceeds 10 so both fill times stay positive."
        },
        {
          "id": 9,
          "question": "If the m-th term of an Arithmetic Progression (AP) is n and the n-th term is m (where m ≠ n), what is its (m + n)-th term?",
          "options": [
            "m + n",
            "m - n",
            "0",
            "1"
          ],
          "correctIndex": 2,
          "hint": "Subtract a + (n - 1)d = m from a + (m - 1)d = n to find d, then express a in terms of m and n.",
          "explanation": "Subtracting the two equations gives (m - n)d = n - m → d = -1, so a = m + n - 1. Therefore, a_m+n = a + (m + n - 1)d = (m + n - 1) + (m + n - 1)(-1) = 0.",
          "chapter": "Arithmetic Progressions",
          "topic": "Zero Term Theorem when a_m = n, a_n = m",
          "studyTip": "Subtract a_m - a_n to get d = -1, giving a = m + n - 1, so the (m + n)-th term automatically vanishes."
        },
        {
          "id": 10,
          "question": "The houses of a row are numbered consecutively from 1 to 49. There is a value of x such that the sum of the numbers of the houses preceding the house numbered x is equal to the sum of the numbers of the houses following it. What is the value of x?",
          "options": [
            "25",
            "30",
            "35",
            "40"
          ],
          "correctIndex": 2,
          "hint": "Equate S_x-1 = S₄₉ - Sₓ using the sum of first k natural numbers formula Sₖ = (k(k + 1))/2.",
          "explanation": "((x - 1)x)/2 = (49 × 50)/2 - (x(x + 1))/2 → x² - x = 2450 - x² - x → 2x² = 2450 → x² = 1225 → x = 35.",
          "chapter": "Arithmetic Progressions",
          "topic": "House-Number Partition Sum",
          "studyTip": "Use natural-number prefix sum S_k = k(k + 1)/2 in S_{x-1} = S_{49} - S_x to collapse linearly to 2x² = 49 × 50."
        },
        {
          "id": 11,
          "question": "In Δ ABC, points D and E lie on sides AB and AC respectively such that DE ∥ BC. If AD = x, DB = x - 2, AE = x + 2, and EC = x - 1, what is the length of side AB?",
          "options": [
            "4 units",
            "5 units",
            "6 units",
            "8 units"
          ],
          "correctIndex": 2,
          "hint": "Apply the Basic Proportionality Theorem (AD / DB = AE / EC) to solve for x, then remember AB = AD + DB.",
          "explanation": "By BPT, x/(x - 2) = (x + 2)/(x - 1) → x² - x = x² - 4 → x = 4. Thus, AD = 4 and DB = 4 - 2 = 2, giving AB = 4 + 2 = 6 units.",
          "chapter": "Triangles",
          "topic": "Basic Proportionality Theorem (Thales)",
          "studyTip": "Solve AD/DB = AE/EC for x first, then remember to add AD + DB for the full segment AB."
        },
        {
          "id": 12,
          "question": "In a right-angled triangle ABC, right-angled at C, points P and Q lie on sides CA and CB respectively such that CP = 2/3CA and CQ = 2/3CB. What is the exact value of (AQ² + BP²)/AB²?",
          "options": [
            "5/9",
            "11/9",
            "13/9",
            "17/9"
          ],
          "correctIndex": 2,
          "hint": "Let CA = 3b and CB = 3a, apply Pythagoras' theorem to right triangles ACQ, BCP, and ACB, and take the ratio.",
          "explanation": "With CA = 3b and CB = 3a, AB² = 9(a² + b²). Also CQ = 2a and CP = 2b, so AQ² + BP² = (9b² + 4a²) + (9a² + 4b²) = 13(a² + b²) = 13/9AB².",
          "chapter": "Triangles",
          "topic": "Pythagorean Trisection Sum of Squares",
          "studyTip": "Assign sides CA = 3b and CB = 3a to clear fractions early, compute AQ² and BP², and factor (a² + b²)."
        },
        {
          "id": 13,
          "question": "What are the coordinates of the circumcenter of the triangle whose vertices are A(8, 6), B(8, -2), and C(2, -2)?",
          "options": [
            "(5, 2)",
            "(4, 2)",
            "(5, 3)",
            "(6, 2)"
          ],
          "correctIndex": 0,
          "hint": "Notice that AB is vertical and BC is horizontal, making Δ ABC right-angled at B; the circumcenter of a right triangle is the midpoint of its hypotenuse.",
          "explanation": "Since AB lies on x = 8 and BC lies on y = -2, ∠ B = 90°. The circumcenter of a right-angled triangle lies at the midpoint of hypotenuse AC: ((8 + 2)/2, (6 + (-2))/2) = (5, 2).",
          "chapter": "Coordinate Geometry",
          "topic": "Circumcenter of a Right Triangle",
          "studyTip": "Plot coordinates quickly to spot perpendicular axis-aligned legs; a right triangle's circumcenter is always its hypotenuse midpoint."
        },
        {
          "id": 14,
          "question": "The line segment joining A(-4, 15) and B(12, 3) is divided into four equal parts by points P, Q, and R in order from A to B. What is the distance of point R from the origin (0, 0)?",
          "options": [
            "8 units",
            "10 units",
            "12 units",
            "2√34 units"
          ],
          "correctIndex": 1,
          "hint": "Find midpoint Q of AB first, then find midpoint R of QB, and apply the distance formula from (0, 0).",
          "explanation": "Midpoint Q of AB is ((-4 + 12)/2, (15 + 3)/2) = (4, 9). Midpoint R of QB is ((4 + 12)/2, (9 + 3)/2) = (8, 6). Distance from origin = √(8² + 6²) = √100 = 10 units.",
          "chapter": "Coordinate Geometry",
          "topic": "Quadrisecting a Segment & Origin Distance",
          "studyTip": "Use iterated midpoints: Q = midpoint(AB), R = midpoint(QB), then compute distance √(x² + y²) from the origin."
        },
        {
          "id": 15,
          "question": "If cos θ + sin θ = √2 cos θ, what is the value of cos θ - sin θ?",
          "options": [
            "√2 cos θ",
            "√2 sin θ",
            "2 sin θ",
            "sin θ"
          ],
          "correctIndex": 1,
          "hint": "Rewrite as sin θ = (√2 - 1)cos θ and multiply both sides by (√2 + 1).",
          "explanation": "From sin θ = (√2 - 1)cos θ, multiplying both sides by (√2 + 1) gives (√2 + 1)sin θ = (2 - 1)cos θ → √2sin θ + sin θ = cos θ → cos θ - sin θ = √2sin θ.",
          "chapter": "Introduction to Trigonometry",
          "topic": "Rationalizing Conjugate Identities",
          "studyTip": "Express sin θ = (√2 - 1) cos θ and multiply both sides by the conjugate (√2 + 1) to isolate cos θ - sin θ."
        },
        {
          "id": 16,
          "question": "If cosec θ - sin θ = a³ and sec θ - cos θ = b³, what is the value of a² b² (a² + b²)?",
          "options": [
            "0",
            "1",
            "2",
            "3"
          ],
          "correctIndex": 1,
          "hint": "Express a³ = (cos² θ)/(sin θ) and b³ = (sin² θ)/(cos θ), take cube roots to find a and b, and simplify a² b² (a² + b²).",
          "explanation": "a = cos^(2/3)θ/sin^(1/3)θ and b = sin^(2/3)θ/cos^(1/3)θ. Then a² b² = sin^(2/3)θ cos^(2/3)θ and a² + b² = (cos²θ + sin²θ)/(sin^(2/3)θ cos^(2/3)θ) = 1/(sin^(2/3)θ cos^(2/3)θ). Multiplying gives 1.",
          "chapter": "Introduction to Trigonometry",
          "topic": "Symmetric Cubic-Root Identities",
          "studyTip": "Rewrite cosec θ - sin θ = cos²θ/sin θ and sec θ - cos θ = sin²θ/cos θ before substituting cube roots."
        },
        {
          "id": 17,
          "question": "What is the exact value of (tan 1° tan 2° tan 3° ⋯ tan 89°)/(sin² 10° + sin² 20° + sin² 30° + sin² 40° + sin² 50° + sin² 60° + sin² 70° + sin² 80° + sin² 90°)?",
          "options": [
            "1/4",
            "1/5",
            "2/9",
            "1"
          ],
          "correctIndex": 1,
          "hint": "Pair complementary angles using tan(90° - θ) = cot θ in the numerator and sin(90° - θ) = cos θ in the denominator.",
          "explanation": "In the numerator, (tan 1° tan 89°)⋯(tan 44° tan 46°)tan 45° = 1. In the denominator, four complementary pairs (sin² 10° + cos² 10°) + ⋯ + (sin² 40° + cos² 40°) + sin² 90° = 4 + 1 = 5. The fraction equals 1/5.",
          "chapter": "Introduction to Trigonometry",
          "topic": "Product & Sum Complementary Pairs",
          "studyTip": "Pair θ with (90° - θ): tan θ tan(90° - θ) = 1 in products, and sin²θ + sin²(90° - θ) = 1 in sums."
        },
        {
          "id": 18,
          "question": "A straight highway leads to the foot of a tower. A man standing at the top of the tower observes a car at an angle of depression of 30°, approaching the foot of the tower with a uniform speed. Six seconds later, the angle of depression of the car is found to be 60°. How much further time will the car take to reach the foot of the tower from this point?",
          "options": [
            "2 seconds",
            "3 seconds",
            "4 seconds",
            "6 seconds"
          ],
          "correctIndex": 1,
          "hint": "Express the car's horizontal distances from the tower at 30° (h√3) and at 60° (h/√3), and compare the distance covered in 6 seconds to the remaining distance.",
          "explanation": "Distance traveled in 6 seconds = h√3 - h/√3 = 2h/√3. Remaining distance = h/√3, which is exactly half the distance covered in 6 seconds. At uniform speed, it takes 6 / 2 = 3 seconds.",
          "chapter": "Applications of Trigonometry",
          "topic": "Uniform-Speed Car Depression Problem",
          "studyTip": "Notice horizontal distance shrinks from h√3 to h/√3 (a 2h/√3 drop over 6 s), leaving half that distance (3 s) to go."
        },
        {
          "id": 19,
          "question": "The angles of elevation of the top of a vertical tower from two points at distances a and b from the base of the tower and in the same straight line with it are complementary. What is the height of the tower?",
          "options": [
            "(a + b)/2",
            "√ab",
            "ab/(a + b)",
            "√(a² + b²)"
          ],
          "correctIndex": 1,
          "hint": "Write tan θ = h/a and tan(90° - θ) = h/b, then multiply the two equations together.",
          "explanation": "Since tan θ = h/a and cot θ = h/b, multiplying gives tan θ · cot θ = h²/ab → 1 = h²/ab → h = √ab.",
          "chapter": "Applications of Trigonometry",
          "topic": "Tower Height from Complementary Elevation Angles",
          "studyTip": "Multiply tan θ = h/a and cot θ = h/b so complementary trig functions cancel directly to h² = ab."
        },
        {
          "id": 20,
          "question": "A triangle ABC is drawn to circumscribe a circle of radius 4 cm such that the segments BD and DC into which BC is divided by the point of contact D are of lengths 8 cm and 6 cm respectively. What is the length of side AB?",
          "options": [
            "13 cm",
            "14 cm",
            "15 cm",
            "16 cm"
          ],
          "correctIndex": 2,
          "hint": "Let the remaining tangent segments from A be x, equate Heron's area √(s(s - a)(s - b)(s - c)) to s × r (with r = 4), and solve for x.",
          "explanation": "With s = x + 14, equating squared areas gives 48x(x + 14) = 16(x + 14)² → 3x = x + 14 → x = 7 cm. Therefore, AB = x + 8 = 7 + 8 = 15 cm.",
          "chapter": "Circles",
          "topic": "Incircle Area & Tangential Segment Equation",
          "studyTip": "Equate Area = s × r to Heron's formula √(s(s - a)(s - b)(s - c)) using external tangent variable x."
        },
        {
          "id": 21,
          "question": "Two tangents TP and TQ are drawn to a circle with center O and radius 5 cm from an external point T. If the chord of contact PQ has length 8 cm, what is the length of tangent TP?",
          "options": [
            "6 cm",
            "20/3 cm",
            "25/3 cm",
            "10 cm"
          ],
          "correctIndex": 1,
          "hint": "OT bisects chord PQ perpendicularly at R (PR = 4 cm); find OR in right Δ ORP, then use similarity Δ TRP ~ Δ PRO.",
          "explanation": "OR = √(5² - 4²) = 3 cm. By AA similarity, Δ TRP ~ Δ PRO → TP/PO = RP/RO → TP/5 = 4/3 → TP = 20/3 cm.",
          "chapter": "Circles",
          "topic": "External Tangents & Similar Right Triangles",
          "studyTip": "Find OM/OR in right ΔORP first, then apply AA similarity ΔTRP ~ ΔPRO instead of lengthy coordinate algebra."
        },
        {
          "id": 22,
          "question": "A circular brooch is made with silver wire in the form of a circle with diameter 35 mm, along with 5 diameters which divide the circle into 10 equal sectors. What are the total length of silver wire required and the area of each sector respectively? (Use π = 22/7)",
          "options": [
            "285 mm and 385/4 mm²",
            "285 mm and 385/2 mm²",
            "110 mm and 385/4 mm²",
            "285 mm and 77 mm²"
          ],
          "correctIndex": 0,
          "hint": "Add the circumference (π d) to 5d for total wire length, and divide total circle area by 10 for each sector's area.",
          "explanation": "Total wire = (22/7 × 35) + (5 × 35) = 110 + 175 = 285 mm. Area of each sector = 1/10 × 22/7 × (35/2)² = 385/4 mm².",
          "chapter": "Areas Related to Circles",
          "topic": "Sector Wire Length & Equal Sector Area",
          "studyTip": "Include both the circular rim (πd) AND all 5 full diameters (5d) when summing total wire required."
        },
        {
          "id": 23,
          "question": "A vessel in the form of an inverted cone of height 8 cm and top radius 5 cm is filled with water up to the brim. When spherical lead shots, each of radius 0.5 cm, are dropped into the vessel, one-fourth of the water flows out. How many lead shots were dropped in the vessel?",
          "options": [
            "50",
            "75",
            "100",
            "125"
          ],
          "correctIndex": 2,
          "hint": "Divide one-fourth of the cone's volume (1/4 × 1/3π R² H) by the volume of one spherical lead shot (4/3π r³).",
          "explanation": "Displaced water volume = 1/4 × 1/3π(5)²(8) = 50/3π cm³. Volume of one shot = 4/3π(0.5)³ = 1/6π cm³. Number of shots = 50π/3/π/6 = 100.",
          "chapter": "Surface Areas and Volumes",
          "topic": "Cone Overflow vs Spherical Shots Count",
          "studyTip": "Equate displaced water fraction (¼ V_cone) to N × V_sphere; factors of π and 1/3 cancel cleanly."
        },
        {
          "id": 24,
          "question": "The arithmetic mean of the following frequency distribution is 53, and the sum of all frequencies is 100. What are the missing frequencies f₁ and f₂?\nClass intervals: 0–20 (15), 20–40 (f₁), 40–60 (21), 60–80 (f₂), 80–100 (17).",
          "options": [
            "f₁ = 18, f₂ = 29",
            "f₁ = 29, f₂ = 18",
            "f₁ = 20, f₂ = 27",
            "f₁ = 22, f₂ = 25"
          ],
          "correctIndex": 0,
          "hint": "Set f₁ + f₂ = 47 and Σ fᵢ xᵢ = 53 × 100 = 5300 using class midpoints 10, 30, 50, 70, 90.",
          "explanation": "150 + 30f₁ + 1050 + 70f₂ + 1530 = 5300 → 3f₁ + 7f₂ = 257. Substituting f₁ = 47 - f₂ gives 141 + 4f₂ = 257 → f₂ = 29 and f₁ = 18.",
          "chapter": "Statistics",
          "topic": "Grouped Mean Missing Frequencies",
          "studyTip": "Use total N = 100 for f₁ + f₂ and class midpoints (10, 30, 50, 70, 90) in Σf_i x_i = Mean × N."
        },
        {
          "id": 25,
          "question": "What is the probability that a non-leap year selected at random will contain 53 Mondays AND 53 Tuesdays simultaneously?",
          "options": [
            "0",
            "1/7",
            "2/7",
            "1/365"
          ],
          "correctIndex": 0,
          "hint": "A non-leap year has 365 days, which equals 52 complete weeks plus only 1 extra day.",
          "explanation": "Since 365 days contain 52 full weeks and only 1 extra day, at most one day of the week can occur 53 times in a non-leap year. Having both 53 Mondays and 53 Tuesdays is an impossible event with probability 0.",
          "chapter": "Probability",
          "topic": "Impossible Event in a Non-Leap Year",
          "studyTip": "365 days = 52 weeks + 1 extra day, so at most one weekday can appear 53 times—never two simultaneously (probability 0)."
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
          "question": "A spherical mirror forms an erect image one-fifth the size of an object placed 20 cm in front of it. Identify the type of mirror and calculate its radius of curvature:",
          "options": [
            "Concave mirror; R = -10 cm",
            "Convex mirror; R = +10 cm",
            "Convex mirror; R = +5 cm",
            "Concave mirror; R = -20 cm"
          ],
          "correctIndex": 1,
          "hint": "An erect, diminished image is formed only by a convex mirror (m = +1/5 = -v/u). Solve for f using 1/f = 1/v + 1/u, then compute R = 2f.",
          "explanation": "With u = -20 cm and m = +1/5, v = +4 cm. Then 1/f = 1/4 - 1/20 = 4/20 = 1/5 → f = +5 cm, so radius of curvature R = 2f = +10 cm.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Convex Mirror Diminished Image & Radius",
          "studyTip": "An erect diminished image guarantees a convex mirror; solve f from 1/v + 1/u = 1/f and double it for R = 2f."
        },
        {
          "id": 2,
          "question": "A concave mirror has a focal length of 12 cm. What are the two distinct object distances from the pole at which an image twice the size of the object is formed?",
          "options": [
            "6 cm and 18 cm",
            "12 cm and 24 cm",
            "8 cm and 16 cm",
            "6 cm and 24 cm"
          ],
          "correctIndex": 0,
          "hint": "Solve the mirror formula separately for a real inverted image (m = -2 → v = 2u) and a virtual erect image (m = +2 → v = -2u) with f = -12 cm.",
          "explanation": "For m = -2 (v = 2u): 1/(-12) = 1/(2u) + 1/u = 3/(2u) → u = -18 cm. For m = +2 (v = -2u): 1/(-12) = -1/(2u) + 1/u = 1/(2u) → u = -6 cm.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Two Positions for Magnified Image in Concave Mirror",
          "studyTip": "Solve both m = -2 (real inverted, u outside F) and m = +2 (virtual erect, u inside F) when only image size ratio is specified."
        },
        {
          "id": 3,
          "question": "A ray of light traveling in air strikes the flat surface of a transparent glass block at an angle of incidence of 60° and is refracted inside the block at an angle of refraction of 30°. What are the refractive index of the glass and the speed of light inside it?",
          "options": [
            "n = 1.50; v = 2.00 × 10⁸ m/s",
            "n = √3 ≈ 1.73; v = √3 × 10⁸ ≈ 1.73 × 10⁸ m/s",
            "n = 2.00; v = 1.50 × 10⁸ m/s",
            "n = 1.41; v = 2.12 × 10⁸ m/s"
          ],
          "correctIndex": 1,
          "hint": "Apply Snell's law n = sin i / sin r, then compute v = c / n.",
          "explanation": "n = (sin 60°)/(sin 30°) = √3/2/1/2 = √3, and v = (3 × 10⁸)/√3 = √3 × 10⁸ m/s.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Snell's Law & Speed of Light in Glass",
          "studyTip": "Apply n = sin i / sin r first, then divide vacuum speed c = 3 × 10⁸ m/s by n."
        },
        {
          "id": 4,
          "question": "Given the absolute refractive indices: ice = 1.31, water = 1.33, kerosene = 1.44, and crown glass = 1.52. In which medium does light travel fastest, and across which two-medium boundary does light bend most sharply toward the normal?",
          "options": [
            "Fastest in crown glass; bends most from water to kerosene",
            "Fastest in ice; bends most when entering crown glass from ice",
            "Fastest in water; bends most when entering kerosene from water",
            "Fastest in ice; bends most when entering water from ice"
          ],
          "correctIndex": 1,
          "hint": "Speed of light v = c/n is highest in the lowest-n medium, and angular bending is greatest across the largest ratio of refractive indices.",
          "explanation": "Ice has the smallest refractive index (1.31), giving the highest light speed, while transitioning from ice (1.31) to crown glass (1.52) produces the largest relative refractive index (1.52/1.31).",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Optical Density & Maximum Refraction Bending",
          "studyTip": "Light travels fastest in the lowest-n medium and bends most across the pair with the largest refractive index ratio."
        },
        {
          "id": 5,
          "question": "A convex lens of focal length 20 cm produces a real image magnified 2 times. If the object is shifted 5 cm further away from the lens, what is the new magnification of the image?",
          "options": [
            "-1",
            "-4/3",
            "-3/4",
            "-2/3"
          ],
          "correctIndex": 1,
          "hint": "Use m₁ = -2 = v₁ / u₁ with f = +20 cm to find initial u₁ = -30 cm, then recompute v₂ and m₂ = v₂ / u₂ for u₂ = -35 cm.",
          "explanation": "Initially 1/20 = 1/(-2u₁) - 1/u₁ = -3/(2u₁) → u₁ = -30 cm. At u₂ = -35 cm, 1/v₂ = 1/20 - 1/35 = 3/140 → v₂ = +140/3 cm, giving m₂ = (140/3)/(-35) = -4/3.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Shifting Object in Convex Lens",
          "studyTip": "Use m = v/u and 1/f = 1/v - 1/u to locate initial u₁ = -30 cm, then recalculate v₂ and m₂ at u₂ = -35 cm."
        },
        {
          "id": 6,
          "question": "Three thin lenses of focal lengths +10 cm, -20 cm, and +25 cm are placed coaxially in direct contact. What are the net optical power and equivalent focal length of this lens combination?",
          "options": [
            "+9 D and +11.11 cm",
            "+1 D and +100 cm",
            "-9 D and -11.11 cm",
            "+19 D and +5.26 cm"
          ],
          "correctIndex": 0,
          "hint": "Convert each focal length to meters, sum P = P₁ + P₂ + P₃, and find f_eq = 100 / P cm.",
          "explanation": "P = 100/10 + 100/(-20) + 100/25 = +10 - 5 + 4 = +9 D, giving f_eq = 100/9 ≈ +11.11 cm.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Net Power of Three Coaxial Thin Lenses",
          "studyTip": "Convert each focal length to dioptres P = 100/f(cm) preserving signs (+ convex, - concave), then add powers algebraically."
        },
        {
          "id": 7,
          "question": "How does age-related presbyopia differ in physiological cause from congenital hypermetropia, even though both impair near reading vision?",
          "options": [
            "Presbyopia is caused by clouding of the cornea; hypermetropia is caused by optic nerve damage",
            "Presbyopia arises from gradual weakening of ciliary muscles and diminishing flexibility of the eye lens with aging, whereas hypermetropia results from too short an eyeball or excessive focal length of the eye lens",
            "Presbyopia affects only distant vision; hypermetropia affects only night vision",
            "Both are caused solely by vitamin A deficiency"
          ],
          "correctIndex": 1,
          "hint": "Distinguish age-related loss of lens accommodation flexibility from static anatomical eyeball/lens dimensions.",
          "explanation": "In presbyopia, aging reduces lens elasticity and ciliary muscle power so the eye cannot accommodate for near objects, whereas hypermetropia stems from eyeball/lens geometry.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Presbyopia vs Hypermetropia Causes",
          "studyTip": "Presbyopia stems from age-weakened ciliary muscles/stiff lens, whereas hypermetropia stems from short eyeball or weak cornea/lens."
        },
        {
          "id": 8,
          "question": "Isaac Newton placed two identical triangular glass prisms in an inverted arrangement (first prism upright, second prism upside down) in the path of a narrow beam of white sunlight. What emerged from the second prism, and what did this prove?",
          "options": [
            "Only red light emerged; proved that prisms absorb blue wavelengths",
            "A single beam of white light emerged; proved that sunlight consists of seven constituent colors that can be dispersed and recombined",
            "Fourteen distinct color bands emerged; proved double dispersion",
            "No light emerged due to total internal reflection"
          ],
          "correctIndex": 1,
          "hint": "The inverted second prism reverses the angular dispersion produced by the first prism.",
          "explanation": "Recombination of the dispersed spectrum back into white light demonstrated that white sunlight is a composite of seven colors.",
          "chapter": "Human Eye and Colourful World",
          "topic": "Newton's Double-Prism Spectrum Recombination",
          "studyTip": "An inverted second prism cancels the first prism's dispersion and recombines all seven colors back into white light."
        },
        {
          "id": 9,
          "question": "Why are danger traffic lights and railway signals universally colored red, and why does thin wood smoke appear bluish against a dark background?",
          "options": [
            "Red light travels faster in air; smoke absorbs red wavelengths",
            "Red light has the longest visible wavelength and is scattered least by fog or smoke, remaining visible over long distances; fine smoke particles scatter shorter blue wavelengths preferentially (Tyndall effect)",
            "Human eyes cannot detect green light in fog",
            "Red glass emits infrared laser beams"
          ],
          "correctIndex": 1,
          "hint": "Scattering intensity drops sharply as wavelength increases from blue to red.",
          "explanation": "Minimal scattering allows red signals to penetrate fog/smoke clearly, while fine colloidal smoke particles scatter blue light via the Tyndall effect.",
          "chapter": "Human Eye and Colourful World",
          "topic": "Long-Wavelength Penetration & Tyndall Scattering",
          "studyTip": "Long-wavelength red penetrates fog/smoke with minimal scattering, whereas fine colloidal smoke scatters short blue light."
        },
        {
          "id": 10,
          "question": "In a vacuum discharge tube, 2.5 × 10¹⁹ electrons strike the target screen per second while moving horizontally from East to West. What are the magnitude and direction of the conventional electric current?",
          "options": [
            "4.0 A from East to West",
            "4.0 A from West to East",
            "0.4 A from West to East",
            "1.6 A from East to West"
          ],
          "correctIndex": 1,
          "hint": "Compute I = (n × e)/t with e = 1.6 × 10⁻¹⁹ C, and remember conventional current is opposite to electron flow.",
          "explanation": "I = (2.5 × 10¹⁹ × 1.6 × 10⁻¹⁹)/(1 s) = 4.0 A, directed from West to East (opposite to the East-to-West motion of negatively charged electrons).",
          "chapter": "Electricity",
          "topic": "Electron Count to Conventional Current Direction",
          "studyTip": "Compute magnitude I = ne/t with e = 1.6 × 10⁻¹⁹ C, and reverse the direction of electron motion for conventional current."
        },
        {
          "id": 11,
          "question": "A uniform cylindrical copper wire is stretched uniformly so that its length increases by 10% (with total volume remaining constant). By what exact percentage does its electrical resistance increase?",
          "options": [
            "10%",
            "20%",
            "21%",
            "100%"
          ],
          "correctIndex": 2,
          "hint": "When L' = 1.1L at constant volume V = L · A, the new cross-sectional area becomes A' = A / 1.1.",
          "explanation": "R' = (ρ L')/A' = (ρ (1.1L))/(A / 1.1) = 1.21 ((ρ L)/A) = 1.21R, representing a (1.21 - 1) × 100% = 21% increase in resistance.",
          "chapter": "Electricity",
          "topic": "Resistance Scaling on Stretching Wire",
          "studyTip": "At constant volume, stretching length by k compresses area by k, so resistance scales by k² (1.1² = 1.21, a +21% jump)."
        },
        {
          "id": 12,
          "question": "A 6 Ω resistor and a 12 Ω resistor are connected in parallel, and this parallel combination is wired in series with a 2 Ω resistor across a 12 V battery. If an ideal voltmeter is connected across the 6 Ω resistor and an ideal ammeter is wired in series with the 12 Ω resistor, what are their readings?",
          "options": [
            "8 V and 0.67 A",
            "4 V and 1.33 A",
            "8 V and 1.33 A",
            "6 V and 0.50 A"
          ],
          "correctIndex": 0,
          "hint": "Find Rₚ = 4 Ω, total current I = 12 / (4 + 2) = 2 A, voltage across the parallel pair = 2 × 4 = 8 V, and divide 8 V by 12 Ω for branch current.",
          "explanation": "Both parallel resistors share the same 8 V potential drop (voltmeter reads 8 V), so the current through the 12 Ω branch is 8 V / 12 Ω = 2/3 A ≈ 0.67 A.",
          "chapter": "Electricity",
          "topic": "Series-Parallel Ammeter & Voltmeter Readings",
          "studyTip": "Simplify the parallel block first to find total I and parallel voltage V_p, then divide V_p by branch R for the branch ammeter."
        },
        {
          "id": 13,
          "question": "A battery of EMF 12 V and fixed internal resistance 3 Ω is connected to an external variable resistor R. What is the power dissipated in the external resistor R when R = 1 Ω, R = 3 Ω, and R = 9 Ω respectively?",
          "options": [
            "12 W, 9 W, 6 W",
            "9 W, 12 W, 9 W",
            "36 W, 12 W, 4 W",
            "9 W, 9 W, 9 W"
          ],
          "correctIndex": 1,
          "hint": "Calculate circuit current I = 12 / (R + 3) and external power P = I² R for each value of R.",
          "explanation": "For R = 1 Ω: I = 3 A → P = 9 W; for R = 3 Ω: I = 2 A → P = 12 W; for R = 9 Ω: I = 1 A → P = 9 W.",
          "chapter": "Electricity",
          "topic": "External Power Transfer with Internal Resistance",
          "studyTip": "Compute I = EMF / (R + r_int) and P = I²R for each R; maximum external power occurs when R equals internal resistance r_int."
        },
        {
          "id": 14,
          "question": "Two identical conducting wires, each of resistance R, are first connected in series and then in parallel across the same potential difference V for an equal time interval t. What is the ratio of total heat produced in the series combination to that in the parallel combination (H_series : H_parallel)?",
          "options": [
            "1 : 2",
            "2 : 1",
            "1 : 4",
            "4 : 1"
          ],
          "correctIndex": 2,
          "hint": "Since H = (V² / R_eq)t at constant V and t, heat produced is inversely proportional to equivalent resistance (Rₛ = 2R and Rₚ = R/2).",
          "explanation": "H_series / H_parallel = R_parallel / R_series = (R/2) / (2R) = 1 : 4.",
          "chapter": "Electricity",
          "topic": "Joule Heating Ratio: Series vs Parallel at Constant V",
          "studyTip": "With V and t fixed, H = V²t/R makes heat inversely proportional to R_eq, giving (R/2)/(2R) = 1 : 4."
        },
        {
          "id": 15,
          "question": "An electric kettle contains two heating coils A and B. Operated individually across 220 V, coil A draws 5 A while coil B draws 2.5 A. What total power is consumed when both coils are connected in series across 220 V?",
          "options": [
            "1650 W",
            "1100 W",
            "366.7 W",
            "550 W"
          ],
          "correctIndex": 2,
          "hint": "Find RA = 220/5 = 44 Ω and RB = 220/2.5 = 88 Ω, add them for series resistance, and compute P = V² / R_series.",
          "explanation": "R_series = 44 + 88 = 132 Ω, so P = 220² / 132 = 48400 / 132 = 1100 / 3 ≈ 366.7 W.",
          "chapter": "Electricity",
          "topic": "Kettle Coils Connected in Series",
          "studyTip": "Determine each coil's fixed resistance R = V/I at rated voltage first, add R_A + R_B, then compute V² / R_series."
        },
        {
          "id": 16,
          "question": "Why must an ideal ammeter have negligible internal resistance and be wired in series, whereas an ideal voltmeter must have extremely high internal resistance and be wired in parallel?",
          "options": [
            "High ammeter resistance blows the circuit fuse; low voltmeter resistance overheats the battery",
            "Negligible ammeter resistance avoids altering the circuit current being measured, while extremely high voltmeter resistance prevents drawing bypass current from the component whose voltage is being measured",
            "Ammeters measure charge whereas voltmeters measure power",
            "Both meters work on electromagnetic induction only when wired that way"
          ],
          "correctIndex": 1,
          "hint": "A measuring instrument must not disturb the current or voltage of the circuit it measures.",
          "explanation": "Low series resistance keeps total circuit current unchanged, and high parallel resistance ensures almost zero current is diverted through the voltmeter.",
          "chapter": "Electricity",
          "topic": "Ideal Ammeter & Voltmeter Connections",
          "studyTip": "An ideal ammeter (series, ~0 Ω) must not impede current; an ideal voltmeter (parallel, ~∞ Ω) must not siphon bypass current."
        },
        {
          "id": 17,
          "question": "An electric oven rated 2 kW is operated in a domestic 220 V circuit protected by a 5 A fuse. What outcome occurs when the oven is switched on?",
          "options": [
            "The oven operates safely at half power",
            "The oven draws 9.09 A, exceeding the 5 A circuit rating and causing overloading that immediately melts the fuse",
            "The supply voltage doubles to 440 V",
            "Only 5 A flows and the oven heats normally"
          ],
          "correctIndex": 1,
          "hint": "Calculate the oven's current demand via I = P / V = 2000 W / 220 V.",
          "explanation": "Current drawn I = 2000 / 220 ≈ 9.09 A, which exceeds the 5 A safe limit, melting the fuse wire to prevent fire hazards.",
          "chapter": "Electricity",
          "topic": "Overloading & Fuse Melt Check",
          "studyTip": "Compare load current I = P/V against the circuit fuse rating; if I > I_fuse, overloading melts the fuse immediately."
        },
        {
          "id": 18,
          "question": "Two coplanar concentric circular loops X (radius r) and Y (radius 2r) carry equal steady currents I in opposite directions (X clockwise, Y anticlockwise). What is the direction of the net magnetic field at their common center O?",
          "options": [
            "Perpendicularly out of the page toward the viewer",
            "Perpendicularly into the page away from the viewer",
            "Zero net magnetic field at the center",
            "Horizontally to the right"
          ],
          "correctIndex": 1,
          "hint": "Magnetic field at the center of a loop is inversely proportional to its radius (B ∝ I/R), so the smaller inner loop dominates.",
          "explanation": "Loop X (radius r) generates twice the magnetic field of loop Y (radius 2r). By the right-hand thumb rule, clockwise current in X directs the dominant magnetic field perpendicularly into the page.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Net Field of Opposite Concentric Current Loops",
          "studyTip": "Because B ∝ I/r, the smaller-radius loop dominates at the center; apply the right-hand thumb rule to that dominant loop."
        },
        {
          "id": 19,
          "question": "Why is soft iron preferred over hard steel as the core material inside an electromagnet?",
          "options": [
            "Soft iron is lighter than aluminium",
            "Soft iron magnetizes strongly when solenoid current flows and demagnetizes almost completely as soon as current is switched off, whereas steel retains permanent magnetism",
            "Steel is a non-magnetic insulator",
            "Soft iron prevents electric current from overheating the copper coil"
          ],
          "correctIndex": 1,
          "hint": "Electromagnets must be able to switch their magnetic attraction on and off rapidly.",
          "explanation": "Soft iron possesses high magnetic permeability and low retentivity, making it ideal for temporary electromagnets, unlike hard steel which forms permanent magnets.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Why Soft Iron Makes Better Electromagnet Cores",
          "studyTip": "Soft iron magnetizes intensely and loses magnetism immediately when current stops, whereas hard steel stays permanently magnetized."
        },
        {
          "id": 20,
          "question": "A straight conductor of length L carrying steady current I is placed in a uniform magnetic field B. Under which two orientations does the wire experience (i) maximum magnetic force and (ii) zero magnetic force?",
          "options": [
            "(i) Parallel (0°) to field; (ii) Perpendicular (90°) to field",
            "(i) Perpendicular (90°) to field; (ii) Parallel (0°) or anti-parallel (180°) to field",
            "(i) At 45° to field; (ii) Perpendicular (90°) to field",
            "Force is identical at all angles"
          ],
          "correctIndex": 1,
          "hint": "Magnetic force is maximum when current and field vectors are orthogonal and vanishes when they are collinear.",
          "explanation": "Experimentally, the deflecting force on a current-carrying wire is greatest at right angles to the magnetic field and drops to zero when aligned parallel or anti-parallel to the field.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Maximum vs Zero Magnetic Force on Conductor",
          "studyTip": "Force on a current-carrying wire peaks at 90° to the magnetic field and drops to zero when parallel or anti-parallel (0° / 180°)."
        },
        {
          "id": 21,
          "question": "Two long, parallel straight wires A and B placed side by side carry steady direct currents in the same direction. Using Maxwell's right-hand thumb rule and Fleming's left-hand rule, how do wires A and B interact?",
          "options": [
            "They repel each other",
            "They attract each other",
            "They exert zero magnetic force on each other",
            "They rotate perpendicularly to each other"
          ],
          "correctIndex": 1,
          "hint": "Find the direction of wire A's magnetic field at wire B using the right-hand thumb rule, then apply Fleming's left-hand rule to wire B.",
          "explanation": "Wire A's magnetic field at wire B points into the page; applying Fleming's left-hand rule to wire B's parallel current yields a force directed toward wire A, producing mutual attraction.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Force Between Parallel Like-Current Conductors",
          "studyTip": "Use right-hand rule from Wire A to locate B_A at Wire B, then Fleming's left-hand rule to verify mutual attraction."
        },
        {
          "id": 22,
          "question": "An electron enters a uniform magnetic field directed perpendicularly out of the page (toward the viewer) with initial velocity directed horizontally to the right. Because the magnetic force acts continuously perpendicular to the electron's velocity, what trajectory does the electron follow inside the field?",
          "options": [
            "A straight line downward",
            "An anticlockwise circular path curving upward",
            "A clockwise circular path curving downward",
            "A parabolic path to the left"
          ],
          "correctIndex": 1,
          "hint": "Conventional current points left (opposite to rightward electron motion), and field points out of the page—apply Fleming's left-hand rule.",
          "explanation": "Pointing the left forefinger out of the page and middle finger left (conventional current) directs the thumb upward, bending the electron upward into an anticlockwise circular trajectory.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Deflection Path of Electron in Uniform Magnetic Field",
          "studyTip": "Point middle finger opposite to the electron's velocity (for conventional current) in Fleming's left-hand rule to find initial curvature."
        },
        {
          "id": 23,
          "question": "Why must an on/off switch and safety fuse always be wired in series with the live wire rather than the neutral wire?",
          "options": [
            "Switches do not work on alternating current in the neutral wire",
            "If placed in the neutral wire, switching off an appliance stops current flow but leaves the appliance's internal circuitry connected to the 220 V live wire, creating a fatal electric shock hazard",
            "Placing a fuse in the neutral wire doubles electricity consumption",
            "Neutral wires have higher resistance than live wires"
          ],
          "correctIndex": 1,
          "hint": "Isolating an appliance safely requires disconnecting it from the high-potential live supply.",
          "explanation": "Wiring switches and fuses in the live line guarantees that opening the circuit completely isolates the appliance from the 220 V potential.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Live-Wire Placement of Switches & Fuses",
          "studyTip": "Opening a neutral switch stops current but leaves internal wiring live at 220 V; switches and fuses belong exclusively on the live wire."
        },
        {
          "id": 24,
          "question": "In Indian domestic wiring, two separate parallel circuits are commonly provided: a 15 A power rating circuit and a 5 A lighting rating circuit. Why is this separation necessary?",
          "options": [
            "Lighting appliances run on DC while power appliances run on AC",
            "Heavy appliances (geysers, heaters, irons) draw currents exceeding 5 A and require thicker wires on the 15 A circuit to prevent overheating, whereas low-power bulbs and fans operate safely on the 5 A circuit",
            "The 5 A circuit operates at 110 V while the 15 A circuit operates at 440 V",
            "To eliminate the need for an earth wire on lighting circuits"
          ],
          "correctIndex": 1,
          "hint": "Higher current loads require thicker conductors and higher-rated fuses to avoid Joule overheating.",
          "explanation": "Separating high-current power loads (15 A) from low-current lighting/fan loads (5 A) prevents overloading and matches wire thickness to current demand.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "15 A Power vs 5 A Lighting Domestic Circuits",
          "studyTip": "Separate 15 A circuits use thicker gauge wire for heavy heating loads so 5 A lighting circuits don't overheat or trip."
        },
        {
          "id": 25,
          "question": "Twelve identical metallic wires, each of resistance r = 12 Ω, are soldered together to form the edges of a regular cube. What is the equivalent resistance between two diagonally opposite corners (body diagonal) of the cube?",
          "options": [
            "6 Ω",
            "8 Ω",
            "10 Ω",
            "12 Ω"
          ],
          "correctIndex": 2,
          "hint": "By symmetry, current entering one corner splits equally into 3 edges (r/3), divides into 6 middle edges (r/6), and reconverges through 3 exit edges (r/3), giving R_eq = 5/6r.",
          "explanation": "Summing the three symmetric series stages gives R_eq = r/3 + r/6 + r/3 = 5/6r = 5/6 × 12 Ω = 10 Ω.",
          "chapter": "Electricity",
          "topic": "Symmetric Cube Diagonal Resistance Network",
          "studyTip": "Divide the body diagonal into 3 parallel entry edges (r/3), 6 middle edges (r/6), and 3 exit edges (r/3) to get 5r/6."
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
          "question": "Solid potassium chlorate (KClO₃) decomposes upon heating in the presence of manganese dioxide (MnO₂) catalyst into potassium chloride (KCl) and oxygen gas (O₂). In the balanced chemical equation with smallest whole-number coefficients, what is the sum of all reactant and product coefficients (excluding the catalyst)?",
          "options": [
            "5",
            "6",
            "7",
            "8"
          ],
          "correctIndex": 2,
          "hint": "Balance oxygen atoms first by placing 2 before KClO₃ and 3 before O₂.",
          "explanation": "The balanced equation is 2KClO₃(s) —[MnO₂]→ 2KCl(s) + 3O₂(g). Summing the stoichiometric coefficients gives 2 + 2 + 3 = 7.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Balancing Catalytic Chlorate Decomposition",
          "studyTip": "Balance O atoms first (LCM of 3 and 2 = 6), giving 2KClO₃ → 2KCl + 3O₂, and exclude catalysts from stoichiometric sums."
        },
        {
          "id": 2,
          "question": "During the electrolysis of water using inert electrodes, why is the volume of gas collected over the cathode exactly double the volume of gas collected over the anode, and why are a few drops of dilute H₂SO₄ added beforehand?",
          "options": [
            "2H₂O → 2H₂ + O₂ yields 2 volumes of H₂ at the cathode per 1 volume of O₂ at the anode; dilute H₂SO₄ increases electrical conductivity by providing free ions",
            "Oxygen dissolves completely in water while hydrogen does not; H₂SO₄ cools the water",
            "O₂ is liberated at the cathode and H₂ at the anode; H₂SO₄ acts as a catalyst",
            "Hydrogen gas expands twice as fast as oxygen gas at room temperature"
          ],
          "correctIndex": 0,
          "hint": "Look at the 2 : 1 molar ratio of H₂ to O₂ in water's formula (H₂O) and remember pure water is a poor conductor.",
          "explanation": "Electrolysis splits water into hydrogen (cathode) and oxygen (anode) in a 2 : 1 volume ratio, while dilute sulfuric acid supplies mobile ions so current flows smoothly.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Water Electrolysis Gas Volume Ratio & Electrolyte",
          "studyTip": "2H₂O → 2H₂ + O₂ gives a 2:1 cathode-to-anode volume ratio; dilute H₂SO₄ adds ions since pure water is poorly conductive."
        },
        {
          "id": 3,
          "question": "Silver ornaments turn black and copper vessels develop a green coating when exposed to damp air over time. What are the exact chemical formulas of the black tarnish on silver and the green patina on copper respectively?",
          "options": [
            "Ag₂O and CuO",
            "Ag₂S and CuCO₃ · Cu(OH)₂",
            "AgCl and CuSO₄",
            "AgNO₃ and Cu₂S"
          ],
          "correctIndex": 1,
          "hint": "Silver reacts with trace sulfur compounds (H₂S) in air, while copper reacts with moist CO₂ and O₂ to form basic copper carbonate.",
          "explanation": "Silver forms black silver sulfide (Ag₂S), and copper acquires a green coating of basic copper carbonate [CuCO₃ · Cu(OH)₂].",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Tarnish on Silver & Patina on Copper",
          "studyTip": "Remember black silver tarnish is Ag₂S (from trace H₂S) and green copper patina is basic copper carbonate CuCO₃·Cu(OH)₂."
        },
        {
          "id": 4,
          "question": "Every precipitation reaction is a double displacement reaction, yet not every double displacement reaction forms a precipitate. Which reaction is a double displacement reaction that produces NO solid precipitate?",
          "options": [
            "AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq)",
            "Na₂SO₄(aq) + BaCl₂(aq) → BaSO₄(s) + 2NaCl(aq)",
            "NaOH(aq) + HCl(aq) → NaCl(aq) + H₂O(l)",
            "Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s) + 2KNO₃(aq)"
          ],
          "correctIndex": 2,
          "hint": "Neutralization between a strong acid and a strong base exchanges ions to produce soluble salt and liquid water.",
          "explanation": "In acid-base neutralization, Na⁺ pairs with Cl⁻ (soluble) and H⁺ pairs with OH⁻ to form liquid water (H₂O), involving ion exchange without forming any insoluble precipitate.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Double Displacement Without Precipitation",
          "studyTip": "Strong acid + strong base neutralization exchanges ions cleanly into soluble salt + liquid H₂O with zero solid precipitate."
        },
        {
          "id": 5,
          "question": "Heating solid calcium carbonate (CaCO₃) evolves colorless gas 'X'. When gas 'X' is bubbled briefly through lime water, a white precipitate forms, which redissolves to give a clear solution when excess gas 'X' is passed. Identify gas 'X' and the soluble compound in the final clear solution:",
          "options": [
            "CO; Ca(OH)₂",
            "CO₂; Ca(HCO₃)₂",
            "SO₂; CaSO₃",
            "O₂; CaO"
          ],
          "correctIndex": 1,
          "hint": "Excess carbon dioxide converts insoluble calcium carbonate into soluble calcium hydrogen carbonate in water.",
          "explanation": "Ca(OH)₂(aq) + CO₂(g) → CaCO₃(s) + H₂O(l) causes initial milkiness, and CaCO₃(s) + H₂O(l) + CO₂(g) → Ca(HCO₃)₂(aq) clears the solution.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Lime Water Test & Excess CO₂ Clearing",
          "studyTip": "Brief CO₂ forms insoluble white CaCO₃; excess CO₂ converts it into soluble calcium hydrogen carbonate Ca(HCO₃)₂."
        },
        {
          "id": 6,
          "question": "Which group consists exclusively of olfactory indicators (substances whose characteristic odor changes in acidic versus basic media)?",
          "options": [
            "Litmus, turmeric, and phenolphthalein",
            "Vanilla essence, finely chopped onion, and clove oil",
            "Methyl orange, red cabbage juice, and petunia petals",
            "Hydrangea petals, geranium, and methyl red"
          ],
          "correctIndex": 1,
          "hint": "Olfactory indicators rely on the sense of smell rather than visual color changes.",
          "explanation": "Vanilla, onion, and clove oil retain their characteristic smells in acidic solutions but lose their odor when treated with strong bases like NaOH.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Olfactory Acid-Base Indicators",
          "studyTip": "Vanilla, chopped onion, and clove oil signal bases by losing their characteristic smell rather than changing visual color."
        },
        {
          "id": 7,
          "question": "When granulated zinc metal is warmed with aqueous sodium hydroxide (NaOH) solution, hydrogen gas is evolved along with a soluble sodium salt. What is the exact chemical formula of this salt?",
          "options": [
            "Zn(OH)₂",
            "Na₂ZnO₂",
            "NaZnO",
            "ZnNa₂O₃"
          ],
          "correctIndex": 1,
          "hint": "Write the balanced equation: Zn(s) + 2NaOH(aq) → Salt + H₂(g).",
          "explanation": "Zinc reacts with hot aqueous sodium hydroxide to form sodium zincate (Na₂ZnO₂) and hydrogen gas.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Reaction of Zinc with Hot Alkali",
          "studyTip": "Amphoteric zinc reacts with hot NaOH to form soluble sodium zincate (Na₂ZnO₂) plus H₂ gas."
        },
        {
          "id": 8,
          "question": "Gaseous non-metallic oxides such as carbon dioxide (CO₂) and sulfur dioxide (SO₂) react with aqueous bases like Ca(OH)₂ or NaOH to yield salt and water. What does this behavior establish?",
          "options": [
            "Non-metallic oxides are basic in nature",
            "Non-metallic oxides are acidic in nature",
            "Non-metallic oxides are neutral salts",
            "Non-metallic oxides are amphoteric metals"
          ],
          "correctIndex": 1,
          "hint": "Any substance that reacts with a base to produce salt and water behaves as an acid.",
          "explanation": "Because non-metallic oxides neutralize bases to form salt and water, they are classified as acidic oxides.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Acidic Nature of Non-Metallic Oxides",
          "studyTip": "Because non-metal oxides like CO₂ and SO₂ neutralize bases to produce salt + water, they behave as acidic oxides."
        },
        {
          "id": 9,
          "question": "Four beakers contain aqueous solutions of glucose (C₆H₁₂O₆), ethanol (C₂H₅OH), hydrochloric acid (HCl), and calcium hydroxide [Ca(OH)₂], each wired in series with a 6 V battery and an indicator bulb. In which beakers will the bulb glow?",
          "options": [
            "All four beakers",
            "Only the HCl and Ca(OH)₂ beakers",
            "Only the glucose and ethanol beakers",
            "Only the HCl beaker"
          ],
          "correctIndex": 1,
          "hint": "Electrical conduction in aqueous solution requires dissociation into free mobile ions.",
          "explanation": "HCl and Ca(OH)₂ ionize in water to supply mobile ions that carry electric current, whereas glucose and ethanol remain neutral covalent molecules.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Ionization & Conductivity of Aqueous Solutions",
          "studyTip": "Acids and soluble bases dissociate into free ions to light a bulb, while covalent organics like glucose and ethanol stay non-conducting."
        },
        {
          "id": 10,
          "question": "A honeybee sting injects acidic methanoic acid into the skin, whereas a wasp sting injects an alkaline venom. Which pair of mild household substances safely relieves a bee sting and a wasp sting respectively?",
          "options": [
            "Vinegar for bee sting; baking soda for wasp sting",
            "Baking soda (NaHCO₃) for bee sting; vinegar (dilute CH₃COOH) for wasp sting",
            "Concentrated NaOH for bee sting; concentrated HCl for wasp sting",
            "Common salt for both stings"
          ],
          "correctIndex": 1,
          "hint": "Neutralize an acidic sting with a mild base and an alkaline sting with a mild edible acid.",
          "explanation": "Mildly basic baking soda neutralizes methanoic acid from a bee sting, while mildly acidic vinegar neutralizes the alkaline venom of a wasp sting.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Neutralizing Acidic Bee & Alkaline Wasp Stings",
          "studyTip": "Relieve acidic bee stings with mild base (baking soda) and alkaline wasp stings with mild acid (vinegar)."
        },
        {
          "id": 11,
          "question": "Which common salt contains 10 molecules of water of crystallization per formula unit, and how is it obtained from sodium chloride?",
          "options": [
            "Gypsum (CaSO₄ · 2H₂O)",
            "Washing soda (Na₂CO₃ · 10H₂O); obtained by heating baking soda (NaHCO₃) to form sodium carbonate and recrystallizing from water",
            "Blue vitriol (CuSO₄ · 5H₂O)",
            "Baking soda (NaHCO₃ · 10H₂O)"
          ],
          "correctIndex": 1,
          "hint": "Recrystallization of anhydrous sodium carbonate (Na₂CO₃) yields washing soda decahydrate.",
          "explanation": "Sodium carbonate prepared from NaCl via NaHCO₃ recrystallizes with 10 water molecules to form washing soda (Na₂CO₃ · 10H₂O).",
          "chapter": "Acids, Bases and Salts",
          "topic": "Washing Soda Decahydrate Preparation",
          "studyTip": "Thermal decomposition of baking soda gives Na₂CO₃, which recrystallizes from water with 10 H₂O molecules as washing soda."
        },
        {
          "id": 12,
          "question": "Iron does not react with cold or hot liquid water, but red-hot iron reacts with steam to form a magnetic oxide and hydrogen gas. Which balanced chemical equation represents this reaction?",
          "options": [
            "Fe(s) + H₂O(g) → FeO(s) + H₂(g)",
            "2Fe(s) + 3H₂O(g) → Fe₂O₃(s) + 3H₂(g)",
            "3Fe(s) + 4H₂O(g) → Fe₃O₄(s) + 4H₂(g)",
            "2Fe(s) + 2H₂O(g) → 2FeOH(s) + H₂(g)"
          ],
          "correctIndex": 2,
          "hint": "Iron reacts with steam to produce ferrosoferric oxide (Fe₃O₄).",
          "explanation": "Passing steam over heated iron yields Fe₃O₄ and H₂ gas according to 3Fe + 4H₂O → Fe₃O₄ + 4H₂.",
          "chapter": "Metals and Non-metals",
          "topic": "Reaction of Red-Hot Iron with Steam",
          "studyTip": "Hot iron reacts only with steam (not cold/hot water) to produce magnetic oxide Fe₃O₄ and H₂ gas."
        },
        {
          "id": 13,
          "question": "Match each exceptional element with its anomalous physical property:\n(i) Gallium and Cesium\n(ii) Graphite\n(iii) Sodium and Potassium\n(iv) Diamond",
          "options": [
            "(i) Conduct electricity; (ii) Melt on palm; (iii) Hardest substance; (iv) Cut with a knife",
            "(i) Metals that melt on the palm of a hand; (ii) Non-metal that conducts electricity; (iii) Metals soft enough to cut with a knife; (iv) Non-metal with the highest known melting point and hardness",
            "(i) Liquid at 0°C; (ii) Magnetic non-metal; (iii) Highest density metals; (iv) Good electrical conductor",
            "(i) Brittle non-metals; (ii) Insulator; (iii) High melting point metals; (iv) Liquid allotrope"
          ],
          "correctIndex": 1,
          "hint": "Gallium and cesium have melting points just above room temperature (~302 K and ~301 K).",
          "explanation": "Gallium and cesium melt from body heat; graphite is a conductive carbon allotrope; alkali metals are soft and low-density; diamond is an ultra-hard carbon allotrope with a very high melting point.",
          "chapter": "Metals and Non-metals",
          "topic": "Exceptions to Physical Properties of Metals & Non-Metals",
          "studyTip": "Drill the NCERT exceptions: Ga/Cs low melting point, graphite conductive, Na/K knife-soft, diamond hardest high-melting non-metal."
        },
        {
          "id": 14,
          "question": "Element X has atomic number 19 and element Y has atomic number 8. What is the chemical formula of the compound formed between X and Y, and what are its characteristic properties?",
          "options": [
            "XY₂; covalent gas at room temperature",
            "X₂Y; ionic crystalline solid with a high melting point, soluble in water, and conductive in molten/aqueous states",
            "XY; insoluble metallic alloy",
            "X₂Y₃; covalent solid with low boiling point"
          ],
          "correctIndex": 1,
          "hint": "X (2,8,8,1) has valency 1 (cation X⁺) and Y (2,6) has valency 2 (anion Y²⁻).",
          "explanation": "Two atoms of X each transfer 1 electron to one atom of Y, forming ionic compound X₂Y (K₂O) with strong inter-ionic electrostatic attraction.",
          "chapter": "Metals and Non-metals",
          "topic": "Ionic Compound Formula from Atomic Numbers",
          "studyTip": "Find valence shells first: X (2,8,8,1 → X⁺) and Y (2,6 → Y²⁻) balance charges cleanly as X₂Y."
        },
        {
          "id": 15,
          "question": "Why are carbonate and sulfide ores of moderately reactive metals such as zinc, iron, and lead converted into metal oxides prior to reduction with carbon?",
          "options": [
            "Metal oxides are cheaper to transport than sulfide ores",
            "It is thermodynamically much easier to obtain a free metal by reducing its oxide with carbon than by reducing a metal sulfide or carbonate directly",
            "Carbon reacts explosively with carbonate ores",
            "Metal sulfides cannot be heated above 100°C"
          ],
          "correctIndex": 1,
          "hint": "Compare the ease of reducing ZnO with carbon versus reducing ZnS or ZnCO₃ directly.",
          "explanation": "Roasting (for sulfides) and calcination (for carbonates) yield metal oxides, which readily lose oxygen when heated with reducing agents like carbon.",
          "chapter": "Metals and Non-metals",
          "topic": "Converting Sulfide & Carbonate Ores to Oxides",
          "studyTip": "Roast sulfides and calcine carbonates into metal oxides because carbon reduction of oxides is far easier than reducing sulfides/carbonates directly."
        },
        {
          "id": 16,
          "question": "Aluminium cannot be extracted by heating alumina (Al₂O₃) with carbon because aluminium has a greater affinity for oxygen than carbon. Instead, it is extracted by electrolytic reduction of molten alumina. Where is pure molten aluminium collected, and what is liberated at the other electrode?",
          "options": [
            "Collected at the anode; hydrogen gas at the cathode",
            "Collected at the cathode; oxygen gas at the anode",
            "Collected at the cathode; chlorine gas at the anode",
            "Collected at both electrodes equally"
          ],
          "correctIndex": 1,
          "hint": "Positively charged Al³⁺ ions are attracted to the negatively charged electrode (cathode).",
          "explanation": "Al³⁺ ions gain electrons at the cathode to deposit pure molten aluminium, while O²⁻ ions lose electrons at the anode to form oxygen gas.",
          "chapter": "Metals and Non-metals",
          "topic": "Electrolytic Reduction of Molten Alumina",
          "studyTip": "Al³⁺ ions gain electrons at the cathode to form molten Al, while O²⁻ ions oxidize at the anode into O₂ gas."
        },
        {
          "id": 17,
          "question": "Which option accurately matches each standard industrial alloy with its exact constituent metals?",
          "options": [
            "Brass: Cu + Sn; Bronze: Cu + Zn; Solder: Pb + Fe",
            "Brass: Cu + Zn; Bronze: Cu + Sn; Solder: Pb + Sn",
            "Brass: Fe + Zn; Bronze: Cu + Pb; Solder: Sn + Zn",
            "Brass: Cu + Ni; Bronze: Cu + Al; Solder: Hg + Ag"
          ],
          "correctIndex": 1,
          "hint": "Brass combines copper and zinc; bronze combines copper and tin; solder combines lead and tin.",
          "explanation": "Brass (Cu + Zn) and bronze (Cu + Sn) are poor electrical conductors compared to pure copper, while solder (Pb + Sn) has a low melting point ideal for joining electrical wires.",
          "chapter": "Metals and Non-metals",
          "topic": "Compositions of Brass, Bronze, and Solder",
          "studyTip": "Match Brass = Cu + Zn, Bronze = Cu + Sn, and low-melting Solder = Pb + Sn."
        },
        {
          "id": 18,
          "question": "Which two atomic properties of carbon enable it to form millions of stable organic compounds, whereas silicon (directly below carbon in Group 14) forms only reactive chains of 7 or 8 atoms?",
          "options": [
            "Radioactivity and metallic bonding",
            "Catenation (forming strong, stable C-C bonds due to carbon's small atomic size) and tetravalency (valency of 4)",
            "Ionic crystal formation and low electronegativity",
            "Ability to form C⁴⁺ ions easily in water"
          ],
          "correctIndex": 1,
          "hint": "Carbon's small nucleus holds shared electron pairs very tightly compared to larger silicon atoms.",
          "explanation": "Strong self-linking (catenation) enabled by carbon's small atomic radius, combined with tetravalency, allows carbon to build diverse, stable chains, branches, and rings.",
          "chapter": "Carbon and its Compounds",
          "topic": "Catenation & Tetravalency of Carbon",
          "studyTip": "Carbon's small atomic size yields uniquely strong C–C bonds (catenation), unlike larger Si atoms whose chains remain unstable."
        },
        {
          "id": 19,
          "question": "What is the molecular formula of cyclopentane, and how many total single covalent bonds are present in a single molecule of cyclopentane?",
          "options": [
            "C₅H₁₂; 16 single bonds",
            "C₅H₁₀; 15 single bonds",
            "C₅H₈; 13 single bonds",
            "C₅H₁₀; 10 single bonds"
          ],
          "correctIndex": 1,
          "hint": "Cyclopentane is a saturated 5-carbon ring where each carbon is bonded to 2 adjacent carbons and 2 hydrogen atoms.",
          "explanation": "Cyclopentane (C₅H₁₀) contains 5 C-C ring bonds plus 10 C-H bonds, totaling 15 single covalent bonds.",
          "chapter": "Carbon and its Compounds",
          "topic": "Cyclopentane Formula & Total Covalent Bonds",
          "studyTip": "In C_n H_{2n} saturated rings, count n C–C bonds plus 2n C–H bonds (5 + 10 = 15 single bonds in cyclopentane)."
        },
        {
          "id": 20,
          "question": "When the air inlets at the base of a household gas stove become clogged with soot and grease, the flame turns yellow and deposits black soot on the bottom of cooking pots. What causes this?",
          "options": [
            "Excess oxygen cools down the burner flame",
            "Insufficient air supply causes incomplete combustion of hydrocarbons, producing glowing unburnt carbon particles (soot) and wasting fuel",
            "Soot is formed by complete oxidation of carbon dioxide",
            "Blocked air holes convert methane into ethanol"
          ],
          "correctIndex": 1,
          "hint": "Clean blue combustion requires adequate oxygen mixing through the burner's air holes.",
          "explanation": "Restricted air intake starves the flame of oxygen, leading to incomplete combustion that produces a luminous yellow sooty flame.",
          "chapter": "Carbon and its Compounds",
          "topic": "Clogged Air Inlets & Incomplete Combustion",
          "studyTip": "Blocking air holes restricts O₂, turning complete blue combustion into incomplete yellow smoky combustion that wastes fuel."
        },
        {
          "id": 21,
          "question": "Burning fossil fuels such as coal and petroleum releases oxides of sulfur and nitrogen into the atmosphere. How do these gaseous pollutants damage historical marble monuments?",
          "options": [
            "They react with sunlight to form solid calcium sulfate dust",
            "They dissolve in atmospheric moisture to form acid rain (sulfuric and nitric acids), which reacts chemically with calcium carbonate (CaCO₃) in marble",
            "They freeze water inside marble pores",
            "They reduce calcium carbonate into metallic calcium"
          ],
          "correctIndex": 1,
          "hint": "Acid rain corrodes basic calcium carbonate stone.",
          "explanation": "Sulfur and nitrogen oxides form acidic rainwater that reacts with marble (CaCO₃), causing surface erosion known as marble cancer.",
          "chapter": "Carbon and its Compounds",
          "topic": "Acid Rain Erosion of Marble Monuments",
          "studyTip": "Sulfur and nitrogen oxides dissolve in rain as H₂SO₄/HNO₃, reacting chemically with CaCO₃ marble."
        },
        {
          "id": 22,
          "question": "When a small piece of dry sodium metal is dropped into pure ethanol (CH₃CH₂OH), steady bubbles of gas are released. What are the exact chemical products formed?",
          "options": [
            "Sodium hydroxide (NaOH) and ethane (C₂H₆)",
            "Sodium ethoxide (CH₃CH₂ONa) and hydrogen gas (H₂)",
            "Sodium ethanoate (CH₃COONa) and carbon dioxide (CO₂)",
            "Ethene (C₂H₄) and sodium hydride (NaH)"
          ],
          "correctIndex": 1,
          "hint": "Sodium replaces the acidic -OH hydrogen atom of ethanol: 2Na + 2CH₃CH₂OH → 2CH₃CH₂ONa + H₂.",
          "explanation": "Alcohols react with active sodium metal to liberate H₂ gas and form metal alkoxide salts (sodium ethoxide).",
          "chapter": "Carbon and its Compounds",
          "topic": "Reaction of Ethanol with Sodium Metal",
          "studyTip": "Active sodium replaces ethanol's hydroxyl hydrogen to liberate H₂ gas and form sodium ethoxide (CH₃CH₂ONa)."
        },
        {
          "id": 23,
          "question": "Compare the products formed when ethanoic acid (CH₃COOH) reacts with (i) aqueous sodium hydroxide (NaOH) and (ii) solid sodium carbonate (Na₂CO₃):",
          "options": [
            "Both reactions produce only sodium ethanoate and hydrogen gas",
            "Both reactions form sodium ethanoate (CH₃COONa) and water, while reaction (ii) with Na₂CO₃ additionally evolves carbon dioxide gas (CO₂)",
            "Reaction (i) forms an ester; reaction (ii) forms ethanol",
            "Reaction (i) evolves CO₂; reaction (ii) forms only water"
          ],
          "correctIndex": 1,
          "hint": "Acid + Base → Salt + Water, whereas Acid + Metal Carbonate → Salt + Water + Carbon dioxide.",
          "explanation": "Neutralization with NaOH yields CH₃COONa + H₂O, while reaction with Na₂CO₃ yields 2CH₃COONa + H₂O + CO₂↑.",
          "chapter": "Carbon and its Compounds",
          "topic": "Ethanoic Acid with NaOH vs Na₂CO₃",
          "studyTip": "Neutralization with NaOH gives salt + water, whereas carbonate reaction adds brisk CO₂ effervescence."
        },
        {
          "id": 24,
          "question": "What is the correct IUPAC name of the organic compound CH₃-CH₂-CH₂-CO-CH₃?",
          "options": [
            "Pentanal",
            "Pentan-2-one",
            "Pentan-3-one",
            "Pentanoic acid"
          ],
          "correctIndex": 1,
          "hint": "Number the 5-carbon chain from the end closer to the -CO- ketone functional group so it receives the lowest locant number.",
          "explanation": "A 5-carbon chain with a ketone carbonyl group at carbon-2 is named pentan-2-one.",
          "chapter": "Carbon and its Compounds",
          "topic": "IUPAC Naming of Ketones",
          "studyTip": "Number the longest carbon chain from the end nearest the –CO– carbonyl group to give it the lowest locant."
        },
        {
          "id": 25,
          "question": "Why is mechanical agitation (scrubbing, beating, or churning in a washing machine) essential after soap micelles encapsulate oily dirt particles in water?",
          "options": [
            "Agitation breaks covalent bonds inside grease molecules",
            "Negatively charged ionic heads on the outer surfaces of soap micelles repel one another so oil droplets remain suspended as an emulsion; mechanical agitation dislodges these droplets from fabric fibers so they rinse away cleanly",
            "Agitation heats the water above 100°C",
            "Agitation converts hard water into soft water"
          ],
          "correctIndex": 1,
          "hint": "Micelles form a stable colloidal emulsion in water, but physical motion frees the trapped droplets from cloth fibers.",
          "explanation": "Electrostatic repulsion between charged micelle exteriors prevents oil droplets from coalescing, while agitation detaches the micelle-trapped dirt from the cloth surface.",
          "chapter": "Carbon and its Compounds",
          "topic": "Micelle Repulsion & Mechanical Agitation",
          "studyTip": "Ionic micelle heads stabilize emulsified oil droplets by repulsion, while scrubbing/agitation dislodges them from fabric fibers."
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
          "question": "In the bell-jar photosynthesis experiment, two healthy destarched potted plants are kept under sunlight on glass plates—one beside a watch-glass containing potassium hydroxide (KOH) and the other without KOH. Why does a leaf from the KOH jar fail to turn blue-black when tested with iodine?",
          "options": [
            "KOH vapor bleaches chlorophyll pigments directly inside chloroplasts",
            "KOH absorbs carbon dioxide inside the sealed jar, preventing photosynthetic starch synthesis",
            "KOH blocks all visible light wavelengths from passing through the glass bell jar",
            "KOH accelerates cellular respiration so all starch is consumed immediately"
          ],
          "correctIndex": 1,
          "hint": "Potassium hydroxide is a strong alkali that chemically traps acidic CO₂ gas from the enclosed air.",
          "explanation": "By absorbing CO₂ inside the bell jar, KOH deprives the plant of the raw material needed to synthesize carbohydrates, demonstrating that CO₂ is essential for photosynthesis.",
          "chapter": "Life Processes",
          "topic": "KOH Bell-Jar CO₂ Requirement Experiment",
          "studyTip": "KOH chemically absorbs enclosed CO₂, proving plants cannot synthesize starch without atmospheric carbon dioxide."
        },
        {
          "id": 2,
          "question": "How do the inner intestinal villi maximize nutrient absorption in humans, and what happens to the absorbed nutrients immediately afterward?",
          "options": [
            "Villi secrete hydrochloric acid to dissolve fats; nutrients pass directly into the colon",
            "Finger-like villi vastly increase absorptive surface area and are richly supplied with blood vessels that transport absorbed food to every cell for energy, tissue building, and repair",
            "Villi contract peristaltically to pump undigested fiber into the liver",
            "Villi absorb only water while proteins diffuse through the stomach wall"
          ],
          "correctIndex": 1,
          "hint": "Connect increased surface area and dense capillary networks to cellular assimilation.",
          "explanation": "Villi expand the surface area of the small intestine and carry absorbed nutrients via their dense blood capillary network to body tissues for energy release, growth, and tissue repair.",
          "chapter": "Life Processes",
          "topic": "Small Intestine Villi & Nutrient Assimilation",
          "studyTip": "Villi expand surface area and feed dense capillaries that distribute absorbed nutrients for energy, growth, and repair."
        },
        {
          "id": 3,
          "question": "Why does simple diffusion across the general body surface fail to meet the oxygen requirements of large multicellular animals like humans, necessitating specialized respiratory pigments like hemoglobin?",
          "options": [
            "Human skin is completely impermeable to all gases",
            "Diffusion over macroscopic body distances is far too slow (taking years for oxygen to diffuse from lungs to toes), so hemoglobin in RBCs binds O₂ with high affinity for rapid vascular transport",
            "Carbon dioxide is heavier than oxygen and sinks to the feet",
            "Cellular mitochondria cannot use dissolved oxygen unless it is bound to iron"
          ],
          "correctIndex": 1,
          "hint": "Compare the speed of molecular diffusion over millimeters versus meters.",
          "explanation": "Because simple diffusion cannot deliver oxygen rapidly across large body volumes, respiratory pigments like hemoglobin pick up O₂ in lung alveoli and carry it via circulating blood to distant tissues.",
          "chapter": "Life Processes",
          "topic": "Limits of Diffusion & Role of Hemoglobin",
          "studyTip": "Diffusion takes years across large animals, so hemoglobin binds O₂ inside RBCs for fast circulatory delivery."
        },
        {
          "id": 4,
          "question": "If a newborn infant has a congenital ventricular septal defect (an opening in the muscular septum separating the left and right ventricles), what immediate physiological consequence occurs?",
          "options": [
            "Deoxygenated blood stops entering the right atrium completely",
            "Oxygenated blood in the left ventricle mixes with deoxygenated blood in the right ventricle, lowering the oxygen saturation of blood pumped to systemic organs",
            "Blood flows backward from the aorta into the pulmonary veins",
            "Lymphatic fluid enters the left atrium directly"
          ],
          "correctIndex": 1,
          "hint": "Complete ventricular separation prevents oxygen-rich and oxygen-poor blood from mixing.",
          "explanation": "An interventricular opening permits mixing of oxygenated and deoxygenated blood, reducing oxygen delivery efficiency to metabolically demanding body tissues.",
          "chapter": "Life Processes",
          "topic": "Consequence of Ventricular Septal Defect",
          "studyTip": "Mixing oxygenated left-ventricular and deoxygenated right-ventricular blood lowers arterial oxygen delivery to tissues."
        },
        {
          "id": 5,
          "question": "Which contrast accurately distinguishes transport in xylem vessels/tracheids from translocation in phloem sieve tubes?",
          "options": [
            "Xylem uses ATP energy to pump water downward; phloem relies on passive evaporation",
            "Xylem conducts water and minerals upward via physical forces (root pressure and transpiration pull) through dead hollow conduits, whereas phloem translocates sucrose and amino acids both upward and downward using ATP energy through living sieve tubes",
            "Both xylem and phloem transport water and sucrose exclusively upward",
            "Phloem consists of dead lignified cells, whereas xylem consists of living companion cells"
          ],
          "correctIndex": 1,
          "hint": "Contrast passive physical forces in dead xylem elements with ATP-driven bidirectional transport in living phloem.",
          "explanation": "Xylem relies on physical osmotic and transpirational forces in dead tubes, whereas phloem actively loads sucrose using ATP to drive bidirectional flow via osmotic pressure gradients.",
          "chapter": "Life Processes",
          "topic": "Xylem Physical Flow vs Phloem Active Translocation",
          "studyTip": "Dead xylem moves water upward via physical transpiration pull, whereas living phloem uses ATP to move sucrose bidirectionally."
        },
        {
          "id": 6,
          "question": "Unlike animals, plants lack specialized excretory organs. How do terrestrial plants eliminate excess water, gaseous metabolic wastes, and non-gaseous waste products?",
          "options": [
            "By pumping liquid urea out through root hairs into the soil",
            "Excess water exits via transpiration; O₂ and CO₂ diffuse through stomata; solid/liquid wastes are stored in cellular vacuoles, shed in falling dead leaves, or stored as resins and gums in old xylem",
            "By digesting all waste products inside chloroplasts at night",
            "By excreting uric acid crystals through flower petals"
          ],
          "correctIndex": 1,
          "hint": "Plants use transpiration, stomatal diffusion, vacuolar storage, leaf abscission, and resin/gum deposition.",
          "explanation": "Plants manage waste through transpiration, stomatal gas exchange, compartmentalization in cell vacuoles, shedding old leaves, and depositing resins and gums in non-functional xylem.",
          "chapter": "Life Processes",
          "topic": "Plant Waste Excretion Mechanisms",
          "studyTip": "Plants lose water by transpiration, gases via stomata, and lock solid wastes in vacuoles, shed leaves, or old xylem resins/gums."
        },
        {
          "id": 7,
          "question": "Why do nervous systems use chemical neurotransmitters across synapses between neurons rather than direct electrical continuity?",
          "options": [
            "Electrical impulses cannot travel along axons longer than 1 millimeter",
            "Chemical synapses bridge physical gaps between neurons and enable signal integration and regulation from multiple inputs, even though chemical diffusion is slower than electrical conduction",
            "Neurotransmitters generate heat to warm the spinal cord",
            "Electrical impulses travel only in muscles, never in nerves"
          ],
          "correctIndex": 1,
          "hint": "Electrical conduction is rapid within a single cell, whereas chemical signaling across gaps permits control and integration.",
          "explanation": "While electrical impulses travel rapidly along an axon, chemical release at synapses spans intercellular clefts and allows complex modulation across neural networks.",
          "chapter": "Control and Coordination",
          "topic": "Role of Chemical Synapses Between Neurons",
          "studyTip": "Chemical neurotransmitters bridge physical synaptic gaps and enable signal modulation and integration across pathways."
        },
        {
          "id": 8,
          "question": "Match each physiological response to its primary controlling region in the human central nervous system:\n(i) Salivation upon smelling food\n(ii) Constriction of the pupil in bright light\n(iii) Walking along a straight narrow line\n(iv) Sensation of feeling full after a meal",
          "options": [
            "(i) Cerebrum, (ii) Cerebellum, (iii) Medulla, (iv) Midbrain",
            "(i) Medulla, (ii) Midbrain, (iii) Cerebellum, (iv) Forebrain",
            "(i) Midbrain, (ii) Forebrain, (iii) Medulla, (iv) Cerebellum",
            "(i) Cerebellum, (ii) Medulla, (iii) Forebrain, (iv) Midbrain"
          ],
          "correctIndex": 1,
          "hint": "Salivation/vomiting are in the medulla, visual/pupillary reflexes involve the midbrain, balance/posture is in the cerebellum, and hunger/satiety is in the forebrain.",
          "explanation": "Involuntary salivation is regulated by the hindbrain medulla, pupillary light reflexes by the midbrain, equilibrium and voluntary precision by the cerebellum, and satiety centers by the forebrain.",
          "chapter": "Control and Coordination",
          "topic": "Brain Regions: Medulla, Midbrain, Cerebellum, Forebrain",
          "studyTip": "Map salivation → medulla, pupil reflex → midbrain, walking balance → cerebellum, and satiety → forebrain."
        },
        {
          "id": 9,
          "question": "Which plant growth response is an example of positive chemotropism, and how do roots and shoots respond oppositely to gravity?",
          "options": [
            "Bending of leaves toward sunlight; both roots and shoots show positive geotropism",
            "Growth of a pollen tube down the style toward chemical attractants in the ovule; roots grow downward (positive geotropism) while shoots grow upward (negative geotropism)",
            "Coiling of pea tendrils around a support; roots show negative geotropism",
            "Folding of touch-me-not leaflets; shoots show positive hydrotropism"
          ],
          "correctIndex": 1,
          "hint": "Chemotropism is directional growth in response to a chemical gradient, exemplified during plant fertilization.",
          "explanation": "Pollen tubes grow toward ovules guided by chemical signals (positive chemotropism), while roots exhibit positive geotropism and shoots exhibit negative geotropism.",
          "chapter": "Control and Coordination",
          "topic": "Positive Chemotropism & Root/Shoot Geotropism",
          "studyTip": "Pollen tube growth toward ovule chemicals illustrates chemotropism, while roots show positive and shoots negative geotropism."
        },
        {
          "id": 10,
          "question": "Why is the pituitary gland situated at the base of the brain critically important for childhood physical stature, and what disorders result from severe deficiency versus excess of its growth hormone during childhood?",
          "options": [
            "It secretes thyroxine; deficiency causes goitre and excess causes diabetes",
            "It secretes growth hormone regulating body growth and development; childhood deficiency leads to dwarfism while excess leads to gigantism",
            "It secretes adrenaline; deficiency causes anemia and excess causes hypertension",
            "It secretes insulin; deficiency causes obesity and excess causes rickets"
          ],
          "correctIndex": 1,
          "hint": "Growth hormone secreted by the pituitary controls bone and tissue elongation during childhood.",
          "explanation": "Pituitary growth hormone stimulates growth in all organs; under-secretion in childhood results in a very short stature (dwarfism), whereas over-secretion results in abnormally tall stature (gigantism).",
          "chapter": "Control and Coordination",
          "topic": "Pituitary Growth Hormone Disorders",
          "studyTip": "Pituitary growth hormone governs stature: childhood deficiency causes dwarfism, while childhood excess causes gigantism."
        },
        {
          "id": 11,
          "question": "Aside from regulating gamete maturation, which secondary sexual changes at puberty are driven by testosterone in males and estrogen in females?",
          "options": [
            "Testosterone causes breast development; estrogen causes facial hair growth",
            "Testosterone stimulates thick facial/body hair growth and deepening of the voice; estrogen stimulates breast development, widening of the pelvic region, and regulation of the menstrual cycle",
            "Both hormones stop bone growth immediately at age 10",
            "Testosterone triggers ovulation; estrogen triggers spermatogenesis"
          ],
          "correctIndex": 1,
          "hint": "Associate male androgenic changes with testosterone and female pubertal changes with estrogen.",
          "explanation": "At puberty, testes secrete testosterone to drive male secondary sexual traits, while ovaries secrete estrogen to drive female secondary sexual traits and reproductive cycling.",
          "chapter": "Control and Coordination",
          "topic": "Pubertal Roles of Testosterone & Estrogen",
          "studyTip": "Testosterone drives male secondary traits (voice, facial/body hair), while estrogen drives female traits and menstrual cycling."
        },
        {
          "id": 12,
          "question": "How does budding in multicellular Hydra differ from budding in unicellular Yeast?",
          "options": [
            "Hydra reproduces by spores, whereas Yeast uses binary fission",
            "In Hydra, regenerative cells divide repeatedly at one site to form a multicellular bud that develops tentacles and detaches as an independent individual; in Yeast, a small outgrowth receives a divided nucleus and may remain attached in chains",
            "Yeast buds only inside host red blood cells, whereas Hydra buds only on dry land",
            "Both produce identical haploid gametes during budding"
          ],
          "correctIndex": 1,
          "hint": "Contrast multicellular tissue differentiation in Hydra against single-cell nuclear division and outgrowth in Yeast.",
          "explanation": "Hydra builds a complete miniature multicellular organism via localized cell proliferation, whereas Yeast forms single-celled buds that often stay linked in chains.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Multicellular Budding in Hydra vs Yeast",
          "studyTip": "Hydra buds form differentiated multicellular polyps with tentacles that detach, whereas unicellular Yeast buds pinch off after nuclear division."
        },
        {
          "id": 13,
          "question": "In horticultural tissue culture (micropropagation), tiny tissue pieces are removed from the growing tip of a disease-free parent plant and placed on a sterile nutrient medium. What is the resulting undifferentiated mass of dividing cells called, and what is the major agricultural advantage of this method?",
          "options": [
            "Zygote; produces genetically diverse hybrid seeds",
            "Callus; produces thousands of disease-free, genetically identical plants rapidly from a single parent",
            "Sporangium; eliminates the need for photosynthesis",
            "Cotyledon; converts annual crops into perennial trees"
          ],
          "correctIndex": 1,
          "hint": "An unorganized mass of proliferating cells forms first before hormone treatment induces shoot and root formation.",
          "explanation": "Cells divide rapidly on the nutrient medium to form an undifferentiated callus, which is transferred to hormone-containing media to grow into plantlets—enabling rapid propagation of disease-free ornamental and crop plants.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Callus Formation in Plant Tissue Culture",
          "studyTip": "Explants form an undifferentiated dividing callus mass first before hormones induce roots and shoots into clonal plantlets."
        },
        {
          "id": 14,
          "question": "During sexual reproduction, two gametes fuse to form a zygote. If each gamete contained the full somatic DNA amount, DNA content would double every generation. How does sexual reproduction avoid DNA doubling while generating greater genetic diversity than asexual reproduction?",
          "options": [
            "Half of the DNA is digested by lysosomes after fertilization",
            "Specialized reproductive cells undergo meiosis to halve the chromosome and DNA content in gametes, and random fusion of gametes from two distinct individuals combines novel DNA variations",
            "Gametes contain only mitochondrial DNA without nuclear chromosomes",
            "Asexual reproduction involves meiosis, whereas sexual reproduction involves only mitosis"
          ],
          "correctIndex": 1,
          "hint": "Connect meiotic reduction division in germ cells with biparental genetic mixing.",
          "explanation": "Meiosis halves the DNA and chromosome complement in gametes so fertilization restores the species' exact diploid count while combining variations accumulated across two parental lineages.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Meiosis & Biparental Variation",
          "studyTip": "Meiosis halves DNA in gametes so fertilization keeps species chromosome counts constant while combining two parental gene pools."
        },
        {
          "id": 15,
          "question": "When wind or insects deposit pollen grains from several different plant species onto the stigma of a hibiscus flower, why does fertilization occur only with hibiscus pollen?",
          "options": [
            "Foreign pollen grains are blown off immediately by wind",
            "Biochemical recognition on the stigma surface allows only compatible conspecific pollen to hydrate and germinate a pollen tube through the style",
            "Foreign pollen grains lack male germ cells",
            "The hibiscus ovary physically closes whenever foreign pollen lands"
          ],
          "correctIndex": 1,
          "hint": "Pollen-pistil interaction relies on chemical compatibility between the pollen grain and stigma surface.",
          "explanation": "Chemical dialogue between the stigma and pollen ensures that only pollen of the same species germinates to send a pollen tube down the style to the ovule.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Stigma-Pollen Biochemical Compatibility",
          "studyTip": "Chemical recognition on the stigma selects only conspecific compatible pollen to hydrate and grow a pollen tube."
        },
        {
          "id": 16,
          "question": "Trace the exact path of sperm from their site of synthesis to exit from the human male body, and state the dual purpose of the seminal vesicle and prostate gland secretions:",
          "options": [
            "Vas deferens → Testis → Urethra; secretions neutralize stomach acid",
            "Testis → Vas deferens → Urethra; secretions provide a liquid medium for easy sperm transport and supply fructose/nutrients for motility",
            "Urethra → Vas deferens → Testis; secretions destroy defective ova",
            "Testis → Ureter → Bladder; secretions synthesize testosterone"
          ],
          "correctIndex": 1,
          "hint": "Sperm are made in the testes, carried by the vas deferens, and join glandular fluids in the urethra.",
          "explanation": "Sperm travel from the testes through the vas deferens into the urethra, where fluids from the seminal vesicles and prostate gland lubricate transport and nourish the sperm.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Male Reproductive Tract & Accessory Glands",
          "studyTip": "Trace sperm flow Testis → Vas deferens → Urethra, aided by seminal vesicle and prostate fluids for transport and nutrition."
        },
        {
          "id": 17,
          "question": "If both fallopian tubes (oviducts) of a healthy adult woman are surgically blocked (tubectomy), what happens to monthly ovulation and menstruation?",
          "options": [
            "Both ovulation and menstruation stop permanently",
            "Ovulation stops immediately, but menstruation continues normally",
            "Both ovulation and monthly menstruation continue normally, while sperm are physically prevented from reaching the released egg",
            "Eggs travel backward through the uterus into the bloodstream"
          ],
          "correctIndex": 2,
          "hint": "Ovaries and the uterus remain intact and hormonally active after tubal ligation.",
          "explanation": "Tubectomy blocks only the oviduct passage so sperm cannot meet the egg; ovaries continue releasing eggs and hormones, and the unfertilized uterine lining still sheds monthly.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Tubectomy Effects on Ovulation & Menstruation",
          "studyTip": "Blocking oviducts stops sperm-egg meeting without halting ovarian hormone cycles, ovulation, or monthly menstruation."
        },
        {
          "id": 18,
          "question": "Why has the Government of India strictly outlawed prenatal sex determination using ultrasound imaging?",
          "options": [
            "Ultrasound waves cause mutations in fetal chromosomes",
            "To prevent selective female foeticide driven by societal bias, which dangerously lowers the female-to-male child sex ratio",
            "Prenatal ultrasound prevents normal placental attachment",
            "Sex chromosomes cannot be detected before birth"
          ],
          "correctIndex": 1,
          "hint": "Think of the demographic and ethical consequences of reckless female foeticide.",
          "explanation": "Legal prohibition of prenatal sex determination protects female fetuses from selective abortion and safeguards a healthy sex ratio in society.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Prohibition of Prenatal Sex Determination",
          "studyTip": "Banning fetal ultrasound sexing counters selective female foeticide and protects a balanced child sex ratio."
        },
        {
          "id": 19,
          "question": "In Mendel's monohybrid cross between a pure-breeding violet-flowered pea plant (VV) and a pure-breeding white-flowered pea plant (vv), why do 100% of the F₁ plants produce violet flowers despite carrying the recessive v allele?",
          "options": [
            "The v allele is deleted from F₁ somatic cells",
            "A single copy of the dominant V allele synthesizes enough functional pigment enzyme to produce the violet phenotype, masking the non-functional or less efficient v allele",
            "White flower color is expressed only at low temperatures",
            "The V allele converts the v allele into V during mitosis"
          ],
          "correctIndex": 1,
          "hint": "Dominance means one functional allele copy suffices to express the complete trait.",
          "explanation": "In heterozygous Vv plants, one dominant V allele directs sufficient pigment synthesis for violet coloration, rendering v recessive.",
          "chapter": "Heredity and Evolution",
          "topic": "Dominant Allele Enzyme Sufficiency",
          "studyTip": "One functional dominant copy (V) makes enough pigment enzyme for full expression, masking recessive v in heterozygotes."
        },
        {
          "id": 20,
          "question": "In Mendel's dihybrid cross (RRYY × rryy), the F₂ generation produces non-parental recombinant phenotypes—round green (R_yy) and wrinkled yellow (rrY_) seeds—alongside the parental phenotypes. What genetic principle does this prove?",
          "options": [
            "Law of Dominance only",
            "Law of Independent Assortment: alleles for seed shape (R/r) and seed color (Y/y) segregate and are inherited independently of one another",
            "Acquired characters are inherited directly from soil nutrients",
            "Dominant traits always remain linked together on the same chromosome"
          ],
          "correctIndex": 1,
          "hint": "Seed texture and seed color are inherited as separate, unlinked traits.",
          "explanation": "The emergence of new trait combinations (3/16 round green and 3/16 wrinkled yellow) proves that the inheritance of seed shape is independent of seed color.",
          "chapter": "Heredity and Evolution",
          "topic": "Dihybrid Cross & Independent Assortment",
          "studyTip": "New recombinant F₂ phenotypes (round green, wrinkled yellow) prove unlinked seed traits assort independently."
        },
        {
          "id": 21,
          "question": "A couple already has three daughters and is expecting their fourth child. What is the statistical probability that their fourth child will be a boy, and why?",
          "options": [
            "100%, because three girls have already been born",
            "50%, because each fertilization is an independent event in which the father's sperm has an equal 50% chance of carrying an X or a Y chromosome",
            "25%, because the father has fewer Y-bearing sperm",
            "75%, due to maternal hormonal balance"
          ],
          "correctIndex": 1,
          "hint": "Past births do not alter the 1 : 1 ratio of X-bearing and Y-bearing sperm in subsequent conceptions.",
          "explanation": "Every conception is an independent 50–50 event determined by whether an X-bearing or Y-bearing sperm fertilizes the mother's X-bearing ovum.",
          "chapter": "Heredity and Evolution",
          "topic": "Independent Probability of Human Sex Determination",
          "studyTip": "Each conception is an independent 50% event because fathers produce equal proportions of X- and Y-bearing sperm."
        },
        {
          "id": 22,
          "question": "Why are green plants and photosynthetic cyanobacteria designated as producers (autotrophs) in every ecosystem, and how do they sustain all heterotrophic trophic levels?",
          "options": [
            "They decompose dead animals into minerals",
            "Using chlorophyll and radiant solar energy, they synthesize energy-rich organic carbohydrates from inorganic CO₂ and H₂O, providing the foundational food energy for all consumers and decomposers",
            "They absorb thermal energy from Earth's core to produce proteins",
            "They convert atmospheric nitrogen directly into glucose"
          ],
          "correctIndex": 1,
          "hint": "Producers convert inorganic raw materials into organic chemical energy using sunlight.",
          "explanation": "Autotrophs fix solar energy into organic compounds via photosynthesis, serving as the primary energy source for all heterotrophic organisms.",
          "chapter": "Our Environment",
          "topic": "Autotrophic Producers Supporting Ecosystems",
          "studyTip": "Producers trap solar energy into organic food using chlorophyll, forming the sole energy entry point for all consumers."
        },
        {
          "id": 23,
          "question": "In a terrestrial food chain (Grass → Rabbit → Snake → Hawk), primary producers store 40,000 J of chemical energy in their biomass from incident sunlight. Applying the 1% solar capture rule and the 10% trophic transfer law, how much energy reaches the hawk, and how much incident solar energy originally fell on the grass?",
          "options": [
            "40 J to hawk; 4,000,000 J incident solar energy",
            "400 J to hawk; 400,000 J incident solar energy",
            "4 J to hawk; 4,000,000 J incident solar energy",
            "40 J to hawk; 400,000 J incident solar energy"
          ],
          "correctIndex": 0,
          "hint": "Divide by 10 for each trophic step up to the hawk, and multiply grass biomass energy by 100 to find original incident sunlight.",
          "explanation": "Grass (40,000 J) → Rabbit (4,000 J) → Snake (400 J) → Hawk (40 J). Since green plants capture 1% of incident sunlight, incident solar energy = 40,000 × 100 = 4,000,000 J.",
          "chapter": "Our Environment",
          "topic": "10% Law & 1% Solar Energy Capture Calculation",
          "studyTip": "Step down by 10× per consumer level to reach the hawk, and multiply producer energy by 100× for incident solar input."
        },
        {
          "id": 24,
          "question": "Which specific component of solar radiation is absorbed by the stratospheric ozone (O₃) layer, and what severe human health hazard increases if ozone depletion allows this radiation to penetrate to Earth's surface?",
          "options": [
            "Infrared radiation; hypothermia",
            "Ultraviolet (UV) radiation; skin cancer and eye cataracts",
            "Radio waves; hearing loss",
            "Visible green light; night blindness"
          ],
          "correctIndex": 1,
          "hint": "High-energy UV photons damage cellular DNA and ocular lenses.",
          "explanation": "Stratospheric ozone shields Earth's surface from damaging solar UV radiation, which otherwise induces skin cancer, cataracts, and immune damage in humans.",
          "chapter": "Our Environment",
          "topic": "Stratospheric Ozone UV Shielding & Health Risk",
          "studyTip": "Ozone blocks damaging solar UV radiation; thinning increases human skin cancer and cataract risk."
        },
        {
          "id": 25,
          "question": "Why do synthetic plastics persist virtually unchanged in soil for hundreds of years whereas vegetable peels decompose within a few days?",
          "options": [
            "Plastics are denser than soil microbes",
            "Microbial decomposer enzymes are specific in their action and can break down natural organic compounds in vegetable peels, but cannot digest man-made synthetic plastic polymers",
            "Vegetable peels contain hydrochloric acid that dissolves them",
            "Plastics kill all bacteria on contact"
          ],
          "correctIndex": 1,
          "hint": "Enzyme specificity governs what substances bacteria and fungi can biodegrade.",
          "explanation": "Because biological enzymes target specific natural chemical bonds, synthetic plastics resist microbial breakdown and remain non-biodegradable.",
          "chapter": "Our Environment",
          "topic": "Enzyme Specificity & Non-Biodegradable Plastics",
          "studyTip": "Decomposer enzymes break down natural organic bonds in peels rapidly but cannot act on synthetic plastic polymers."
        }
      ]
    }
  ],
  "6": [
    {
      "id": "math",
      "title": "Mathematics",
      "questionCount": 25,
      "questions": [
        {
          "id": 1,
          "question": "Two positive integers x and y (with x > y) satisfy HCF(x, y) = 18 and x + y = 216. How many such ordered pairs (x, y) exist?",
          "options": [
            "1",
            "2",
            "3",
            "6"
          ],
          "correctIndex": 1,
          "hint": "Express x = 18a and y = 18b where a and b are coprime positive integers with a > b, and count valid pairs (a, b) summing to 216 / 18.",
          "explanation": "Let x = 18a and y = 18b with gcd(a, b) = 1 and a > b. Then 18(a + b) = 216 → a + b = 12. The positive integer pairs (a, b) with a > b summing to 12 are (11, 1), (10, 2), (9, 3), (8, 4), and (7, 5). Of these, only (11, 1) and (7, 5) are coprime, yielding 2 ordered pairs: (198, 18) and (126, 90).",
          "chapter": "Real Numbers",
          "topic": "Counting Coprime Pairs from Fixed HCF & Sum",
          "studyTip": "Write x = ha and y = hb with gcd(a, b) = 1; count strictly ordered pairs (a > b) summing to Sum/HCF that share no common factor."
        },
        {
          "id": 2,
          "question": "In a proof by contradiction that √3 + √5 is irrational, one assumes √3 + √5 = r, where r is a non-zero rational number. Squaring both sides isolates which irrational radical in terms of r?",
          "options": [
            "√3 = (r² - 8)/2",
            "√15 = (r² - 8)/2",
            "√15 = (r² + 8)/2",
            "√8 = r² - 15"
          ],
          "correctIndex": 1,
          "hint": "Expand (√3 + √5)² = r² using (a + b)² = a² + b² + 2ab and solve for √15.",
          "explanation": "Squaring √3 + √5 = r gives 3 + 5 + 2√15 = r² → 8 + 2√15 = r² → √15 = (r² - 8)/2, which contradicts the irrationality of √15 because the right-hand side is rational.",
          "chapter": "Real Numbers",
          "topic": "Contradiction Proof for Sum of Two Square Roots",
          "studyTip": "Square √3 + √5 = r cleanly to isolate the single radical 2√15 = r² - 8 and expose the rational-vs-irrational contradiction."
        },
        {
          "id": 3,
          "question": "If α and β are the non-zero zeroes of the quadratic polynomial f(x) = x² - px + q, what is the quadratic polynomial whose zeroes are α/β and β/α?",
          "options": [
            "qx² - (p² - 2q)x + q",
            "qx² + (p² - 2q)x + q",
            "px² - (q² - 2p)x + p",
            "qx² - (p² + 2q)x + q"
          ],
          "correctIndex": 0,
          "hint": "Compute the new sum α/β + β/α = ((α + β)² - 2αβ)/αβ and new product α/β · β/α = 1.",
          "explanation": "Here α + β = p and αβ = q. Sum of new zeroes = (α² + β²)/αβ = (p² - 2q)/q, and product = 1. Substituting into q[x² - (sum)x + (product)] gives qx² - (p² - 2q)x + q.",
          "chapter": "Polynomials",
          "topic": "Symmetric Rational Zeroes α/β and β/α",
          "studyTip": "Compute sum (α² + β²)/(αβ) = ((α + β)² - 2αβ)/(αβ) and product 1 before rebuilding q[x² - (sum)x + product]."
        },
        {
          "id": 4,
          "question": "The zeroes α and β (with α > β) of the quadratic polynomial f(x) = x² - 5x + k satisfy α - β = 1. If α is also a zero of g(x) = 2x² + mx - 3, what is the value of k + m?",
          "options": [
            "-1",
            "1",
            "5",
            "11"
          ],
          "correctIndex": 1,
          "hint": "Solve α + β = 5 and α - β = 1 simultaneously to find α and β, compute k = αβ, and substitute x = α into g(x) = 0.",
          "explanation": "Solving α + β = 5 and α - β = 1 gives α = 3 and β = 2, so k = 3 × 2 = 6. Since g(3) = 0, 2(3)² + 3m - 3 = 0 → 15 + 3m = 0 → m = -5. Therefore, k + m = 6 + (-5) = 1.",
          "chapter": "Polynomials",
          "topic": "Combining Sum & Difference of Zeroes",
          "studyTip": "Pair α + β = -b/a with the given α - β = 1 to solve α and β individually, then evaluate g(α) = 0."
        },
        {
          "id": 5,
          "question": "A two-digit number is obtained either by multiplying the sum of its digits by 8 and subtracting 5, or by multiplying the difference of its digits by 16 and adding 3. If the tens digit exceeds the units digit, what is the number?",
          "options": [
            "38",
            "74",
            "83",
            "92"
          ],
          "correctIndex": 2,
          "hint": "Let the two-digit number be 10x + y with x > y, and set up 10x + y = 8(x + y) - 5 and 10x + y = 16(x - y) + 3.",
          "explanation": "Simplifying the two equations gives 2x - 7y = -5 and 6x - 17y = -3. Multiplying the first by 3 gives 6x - 21y = -15; subtracting from the second yields 4y = 12 → y = 3, and 2x = 21 - 5 = 16 → x = 8. The number is 83.",
          "chapter": "Pair of Linear Equations",
          "topic": "Two-Digit Number Digit Sum & Difference System",
          "studyTip": "Represent the two-digit number as 10x + y with x > y, expand both relations into ax + by = c, and eliminate cleanly."
        },
        {
          "id": 6,
          "question": "A person invested one sum at 12% simple interest per annum and another sum at 10% simple interest per annum, receiving a total annual interest of ₹130. Had the invested amounts been interchanged, the annual interest would have been ₹4 more. How much money was invested at 12%?",
          "options": [
            "₹400",
            "₹500",
            "₹600",
            "₹700"
          ],
          "correctIndex": 1,
          "hint": "Set up 0.12x + 0.10y = 130 and 0.10x + 0.12y = 134, then add and subtract the equations to solve for x and y.",
          "explanation": "Multiplying by 100 gives 12x + 10y = 13000 and 10x + 12y = 13400. Adding both gives 22(x + y) = 26400 → x + y = 1200; subtracting gives 2(y - x) = 400 → y - x = 200. Solving gives x = ₹500 and y = ₹700.",
          "chapter": "Pair of Linear Equations",
          "topic": "Interchanged Simple Interest Coefficient System",
          "studyTip": "When coefficients swap (12x + 10y, 10x + 12y), add and subtract the equations first to obtain x + y and y - x rapidly."
        },
        {
          "id": 7,
          "question": "A train covers a distance of 360 km at a uniform speed. Had its speed been 5 km/h greater, it would have taken 48 minutes less for the same journey. What is the original uniform speed of the train?",
          "options": [
            "40 km/h",
            "45 km/h",
            "50 km/h",
            "60 km/h"
          ],
          "correctIndex": 1,
          "hint": "Convert 48 minutes to 4/5 hours and solve 360/x - 360/(x + 5) = 4/5.",
          "explanation": "(360(x + 5 - x))/(x(x + 5)) = 4/5 → 1800 × 5 = 4(x² + 5x) → x² + 5x - 2250 = 0 → (x + 50)(x - 45) = 0. Since speed is positive, x = 45 km/h.",
          "chapter": "Quadratic Equations",
          "topic": "Time-Speed Difference Quadratic Equation",
          "studyTip": "Convert minutes to hours cleanly (48/60 = 4/5) before solving D/x - D/(x + Δv) = Δt."
        },
        {
          "id": 8,
          "question": "If -5 is a root of the quadratic equation 2x² + px - 15 = 0 and the quadratic equation p(x² + x) + k = 0 has real and equal roots, what is the value of k?",
          "options": [
            "4/7",
            "7/4",
            "7/2",
            "49/4"
          ],
          "correctIndex": 1,
          "hint": "Substitute x = -5 into the first equation to find p, then set the discriminant D = 0 in px² + px + k = 0.",
          "explanation": "Substituting x = -5 gives 2(25) - 5p - 15 = 0 → 35 = 5p → p = 7. For 7x² + 7x + k = 0 to have equal roots, D = 7² - 4(7)(k) = 0 → 49 = 28k → k = 7/4.",
          "chapter": "Quadratic Equations",
          "topic": "Shared Root & Equal Roots Discriminant",
          "studyTip": "Plug the known root x = -5 into the first equation to determine p first, then set b² - 4ac = 0 in p(x² + x) + k = 0."
        },
        {
          "id": 9,
          "question": "If the ratio of the 11th term of an Arithmetic Progression (AP) to its 18th term is 2 : 3, what is the ratio of the sum of its first 5 terms to the sum of its first 21 terms (S₅ : S₂₁)?",
          "options": [
            "5 : 21",
            "5 : 49",
            "10 : 63",
            "15 : 98"
          ],
          "correctIndex": 1,
          "hint": "Use (a + 10d)/(a + 17d) = 2/3 to express a in terms of d, then substitute into S₅ and S₂₁.",
          "explanation": "Cross-multiplying (a + 10d)/(a + 17d) = 2/3 gives 3a + 30d = 2a + 34d → a = 4d. Now S₅ = 5/2[2(4d) + 4d] = 30d and S₂₁ = 21/2[2(4d) + 20d] = 294d. Hence, S₅ : S₂₁ = 30 : 294 = 5 : 49.",
          "chapter": "Arithmetic Progressions",
          "topic": "Term Ratio Determining Prefix Sum Ratio S_m : S_n",
          "studyTip": "Express a in terms of d using a_11 / a_18 = 2/3, then substitute into S_5 and S_21 so d cancels cleanly."
        },
        {
          "id": 10,
          "question": "A spiral is formed by successive semicircles with centers alternately at A and B, starting at A, of radii 0.5 cm, 1.0 cm, 1.5 cm, 2.0 cm, … What is the total length of a spiral made of 13 consecutive semicircles? (Use π = 22/7)",
          "options": [
            "121 cm",
            "132 cm",
            "143 cm",
            "286 cm"
          ],
          "correctIndex": 2,
          "hint": "The length of the n-th semicircle is π rₙ = π (0.5n); sum the AP from n = 1 to n = 13.",
          "explanation": "Total length L = π(0.5 + 1.0 + 1.5 + … + 6.5) = 22/7 × 13/2[2(0.5) + 12(0.5)] = 11/7 × 13 × 7 = 143 cm.",
          "chapter": "Arithmetic Progressions",
          "topic": "Total Arc Length of Semicircular Spiral",
          "studyTip": "Notice semicircle circumferences πr_n form an AP; factor π outside before summing 0.5 + 1.0 + … + 6.5."
        },
        {
          "id": 11,
          "question": "In Δ ABC, ∠ B = ∠ C, and points D and E lie on sides AB and AC respectively such that BD = CE. If AD : DB = 3 : 2, what is the ratio DE : BC?",
          "options": [
            "2 : 3",
            "3 : 2",
            "3 : 5",
            "9 : 25"
          ],
          "correctIndex": 2,
          "hint": "Since ∠ B = ∠ C, AB = AC; subtracting BD = CE yields AD = AE, so DE ∥ BC by the converse of BPT.",
          "explanation": "From AB = AC and BD = CE, we get AD = AE, meaning AD/DB = AE/EC = 3/2 and DE ∥ BC. Thus Δ ADE ~ Δ ABC, so DE/BC = AD/AB = 3/(3 + 2) = 3/5.",
          "chapter": "Triangles",
          "topic": "Isosceles Sides & Converse of Basic Proportionality Theorem",
          "studyTip": "Equal base angles give AB = AC; subtracting BD = CE forces AD/DB = AE/EC, making DE ∥ BC and ΔADE ~ ΔABC."
        },
        {
          "id": 12,
          "question": "Two vertical poles of heights a meters and b meters stand on level horizontal ground at a distance p meters apart. What is the height above the ground of the intersection point of the straight lines joining the top of each pole to the foot of the opposite pole?",
          "options": [
            "(a + b)/2",
            "√ab",
            "ab/(a + b)",
            "ab/p"
          ],
          "correctIndex": 2,
          "hint": "Let the intersection height be h dividing the horizontal span p into segments x and p - x, and add the two similar-triangle ratios h/a + h/b.",
          "explanation": "By AA similarity of right triangles, h/a = x/p and h/b = (p - x)/p. Adding both equations gives h(1/a + 1/b) = (x + p - x)/p = 1 → h = ab/(a + b).",
          "chapter": "Triangles",
          "topic": "Harmonic Height of Crossed Pole Lines",
          "studyTip": "Apply AA similarity from each pole vertically to get h/a + h/b = 1, giving the harmonic height h = ab/(a + b)."
        },
        {
          "id": 13,
          "question": "Point P on the y-axis is equidistant from A(-5, -2) and B(3, 2). What is the area of Δ PAB?",
          "options": [
            "5 sq. units",
            "10 sq. units",
            "15 sq. units",
            "20 sq. units"
          ],
          "correctIndex": 1,
          "hint": "Set P = (0, y), equate PA² = PB² to find y, then compute the area of Δ PAB.",
          "explanation": "Equating (-5 - 0)² + (-2 - y)² = (3 - 0)² + (2 - y)² gives 25 + 4 + 4y + y² = 9 + 4 - 4y + y² → 8y = -16 → y = -2, so P = (0, -2). Using the area formula for vertices (0, -2), (-5, -2), (3, 2): Area = 1/2|0(-2 - 2) + (-5)(2 - (-2)) + 3(-2 - (-2))| = 1/2|-20| = 10 sq. units.",
          "chapter": "Coordinate Geometry",
          "topic": "Equidistant Y-Axis Point & Triangle Area",
          "studyTip": "Set P = (0, y), equate squared distances PA² = PB² to find y = -2, then compute ΔPAB area with the determinant formula."
        },
        {
          "id": 14,
          "question": "For what value(s) of k are the three points A(k + 1, 2k), B(3k, 2k + 3), and C(5k - 1, 5k) collinear?",
          "options": [
            "k = 2 only",
            "k = 1/2 only",
            "k = 2 or k = 1/2",
            "k = -2 or k = 1/2"
          ],
          "correctIndex": 2,
          "hint": "Set up the collinearity condition (y₂ - y₁)(x₃ - x₂) = (y₃ - y₂)(x₂ - x₁) without dividing out (2k - 1) prematurely.",
          "explanation": "Equating cross-products gives 3(2k - 1) = (3k - 3)(2k - 1) → (2k - 1)(3k - 6) = 0 → k = 1/2 or k = 2. At k = 1/2, all three points have x = 3/2 (a vertical line); at k = 2, the points are (3, 4), (6, 7), (9, 10) on y = x + 1.",
          "chapter": "Coordinate Geometry",
          "topic": "Collinearity Including Vertical-Line Case",
          "studyTip": "Never divide out common factor (2k - 1) in collinearity equations—keep both roots k = 1/2 (vertical line) and k = 2."
        },
        {
          "id": 15,
          "question": "If tan θ + sin θ = m and tan θ - sin θ = n, which expression equals m² - n²?",
          "options": [
            "4mn",
            "4√mn",
            "2√mn",
            "√mn"
          ],
          "correctIndex": 1,
          "hint": "Compute m² - n² = 4tanθ sinθ and simplify mn = tan²θ - sin²θ using tanθ = sinθ/cosθ.",
          "explanation": "m² - n² = (tanθ + sinθ)² - (tanθ - sinθ)² = 4tanθsinθ. Meanwhile, mn = tan²θ - sin²θ = sin²θ(sec²θ - 1) = sin²θtan²θ → √mn = tanθsinθ, so m² - n² = 4√mn.",
          "chapter": "Introduction to Trigonometry",
          "topic": "Product-Difference Identity (tan θ ± sin θ)",
          "studyTip": "Compute m² - n² = 4 tan θ sin θ and show mn = tan²θ - sin²θ = tan²θ sin²θ so √(mn) = tan θ sin θ."
        },
        {
          "id": 16,
          "question": "If sec θ = x + 1/4x (where x > 0), what are the possible values of sec θ + tan θ?",
          "options": [
            "2x or 1/2x",
            "x or 1/4x",
            "4x or 1/x",
            "2x only"
          ],
          "correctIndex": 0,
          "hint": "Calculate tan²θ = sec²θ - 1 as a perfect square (x - 1/4x)², and remember tanθ can take either sign.",
          "explanation": "tan²θ = (x + 1/4x)² - 1 = x² - 1/2 + 1/16x² = (x - 1/4x)², so tanθ = ±(x - 1/4x). Adding to secθ yields 2x or 1/2x.",
          "chapter": "Introduction to Trigonometry",
          "topic": "Signed Square Root in sec²θ - 1 = tan²θ",
          "studyTip": "Factor tan²θ = (x - 1/(4x))² carefully and preserve both + and - signs for tan θ when finding sec θ + tan θ."
        },
        {
          "id": 17,
          "question": "Evaluate: (cos 58°)/(sin 32°) + (sin 22°)/(cos 68°) - (cos 38° cosec 52°)/(tan 18° tan 35° tan 60° tan 72° tan 55°).",
          "options": [
            "(6 - √3)/3",
            "(2 - √3)/3",
            "2 - √3",
            "(3 - √3)/3"
          ],
          "correctIndex": 0,
          "hint": "Use complementary angle identities (sin 32° = cos 58°, cos 68° = sin 22°, cosec 52° = sec 38°, and tan(90° - θ) = cotθ).",
          "explanation": "The first two terms each equal 1. In the third term, numerator = cos 38° sec 38° = 1, and denominator = (tan 18° cot 18°)(tan 35° cot 35°)tan 60° = √3. Total = 1 + 1 - 1/√3 = (6 - √3)/3.",
          "chapter": "Introduction to Trigonometry",
          "topic": "Complementary Trig Ratios & tan 60° Product",
          "studyTip": "Match complementary pairs summing to 90° so cos/sin and tan·cot simplify to 1, leaving only 1 + 1 - 1/√3."
        },
        {
          "id": 18,
          "question": "A ladder rests against a vertical wall at an inclination α to the horizontal ground. Its foot is pulled away from the wall by a distance p, causing its top to slide down the wall by a distance q and reducing its inclination with the ground to β. What is the ratio p/q?",
          "options": [
            "(sinα - sinβ)/(cosβ - cosα)",
            "(cosβ - cosα)/(sinα - sinβ)",
            "(cosα - cosβ)/(sinβ - sinα)",
            "(tanα - tanβ)/(1 + tanαtanβ)"
          ],
          "correctIndex": 1,
          "hint": "Let L be the constant length of the ladder; express p as the increase in horizontal base and q as the decrease in vertical wall height.",
          "explanation": "Horizontal shift p = Lcosβ - Lcosα = L(cosβ - cosα), and vertical drop q = Lsinα - Lsinβ = L(sinα - sinβ). Dividing gives p/q = (cosβ - cosα)/(sinα - sinβ).",
          "chapter": "Applications of Trigonometry",
          "topic": "Sliding Ladder Base Shift vs Vertical Drop",
          "studyTip": "Express horizontal base L cos θ and vertical height L sin θ at both angles α and β using constant ladder length L."
        },
        {
          "id": 19,
          "question": "An aeroplane flying horizontally at a constant height of 1 km above the ground is observed at an angle of elevation of 60°. After 10 seconds, its angle of elevation from the same observation point becomes 30°. What is the uniform speed of the aeroplane? (Use √3 = 1.732)",
          "options": [
            "207.84 km/h",
            "360.00 km/h",
            "415.68 km/h",
            "720.00 km/h"
          ],
          "correctIndex": 2,
          "hint": "Find horizontal distances 1/tan 60° and 1/tan 30°, subtract them to find the distance traveled in 10 s, and divide by 10/3600 h.",
          "explanation": "Distance covered = √3 - 1/√3 = 2/√3 km in 10/3600 h. Speed = 2/√3/1/360 = 720/√3 = 240√3 ≈ 415.68 km/h.",
          "chapter": "Applications of Trigonometry",
          "topic": "Speed of Flying Plane from Elevation Drop",
          "studyTip": "Convert time into hours (10/3600 h) and keep altitude 1 km consistent with km/h when subtracting horizontal cot distances."
        },
        {
          "id": 20,
          "question": "Two circles of radii 5 cm and 3 cm intersect at two distinct points, and the distance between their centers is 4 cm. What is the exact length of their common chord?",
          "options": [
            "3 cm",
            "4.8 cm",
            "6 cm",
            "8 cm"
          ],
          "correctIndex": 2,
          "hint": "Notice that 3² + 4² = 5², meaning the line of centers is perpendicular to the radius of the smaller circle at the intersection points.",
          "explanation": "Since 3² + 4² = 5², the triangle formed by the two centers and an intersection point has a right angle at the center of the 3 cm circle. Thus, the common chord passes through the center of the smaller circle as its diameter, giving length 2 × 3 = 6 cm.",
          "chapter": "Circles",
          "topic": "Pythagorean Triple & Common Chord of Intersecting Circles",
          "studyTip": "Spot 3-4-5 right triangle immediately: the common chord passes perpendicularly through the smaller circle's center as its full diameter."
        },
        {
          "id": 21,
          "question": "A quadrilateral ABCD is drawn to circumscribe a circle, with ∠ A = ∠ D = 90°. If AB = 12 cm, BC = 15 cm, and CD = 14 cm, what is the radius of the inscribed circle?",
          "options": [
            "4.5 cm",
            "5.5 cm",
            "6.0 cm",
            "7.5 cm"
          ],
          "correctIndex": 1,
          "hint": "Use AB + CD = BC + AD to find AD, and note that because ∠ A = ∠ D = 90°, side AD is perpendicular to both parallel tangents AB and CD.",
          "explanation": "For a circumscribed quadrilateral, AB + CD = BC + AD → 12 + 14 = 15 + AD → AD = 11 cm. Since ∠ A = ∠ D = 90°, AD equals the diameter of the circle (2r = 11 cm), so r = 5.5 cm.",
          "chapter": "Circles",
          "topic": "Circumscribed Quadrilateral Opposite Sides Sum",
          "studyTip": "Use AB + CD = BC + AD for tangent quadrilaterals; parallel perpendicular tangents at 90° corners force AD = 2r."
        },
        {
          "id": 22,
          "question": "In a circle of radius 21 cm, a chord subtends an angle of 60° at the center. What is the exact area of the minor segment cut off by this chord? (Use π = 22/7)",
          "options": [
            "(231 - 441√3/4) cm²",
            "(231 - 441√3/2) cm²",
            "(462 - 441√3/4) cm²",
            "(132 - 441√3/4) cm²"
          ],
          "correctIndex": 0,
          "hint": "Subtract the area of the central equilateral triangle (√3/4r²) from the area of the 60° sector.",
          "explanation": "Sector area = 60/360 × 22/7 × 21² = 231 cm². Since the central angle is 60°, the triangle is equilateral with area √3/4(21)² = 441√3/4 cm². Subtracting gives the minor segment area.",
          "chapter": "Areas Related to Circles",
          "topic": "Area of 60° Minor Circular Segment",
          "studyTip": "A 60° central angle makes ΔOAB equilateral (area √3/4 r²); subtract it cleanly from the 1/6 circle sector area."
        },
        {
          "id": 23,
          "question": "A solid right circular cylinder has base radius 7 cm and height 24 cm. A conical cavity of the exact same height (24 cm) and base radius (7 cm) is hollowed out from one flat end. What is the total surface area of the remaining solid? (Use π = 22/7)",
          "options": [
            "1210 cm²",
            "1606 cm²",
            "1760 cm²",
            "1914 cm²"
          ],
          "correctIndex": 2,
          "hint": "Compute the cone's slant height l = √(7² + 24²) = 25 cm, and add outer cylinder CSA, one circular base, and inner conical CSA.",
          "explanation": "Total surface area = 2π r h + π r² + π r l = π r(2h + r + l) = 22/7 × 7 × (48 + 7 + 25) = 22 × 80 = 1760 cm².",
          "chapter": "Surface Areas and Volumes",
          "topic": "Cylinder with Conical Cavity Total Surface Area",
          "studyTip": "Sum exposed surfaces carefully: outer cylinder CSA (2πrh) + closed bottom base (πr²) + inner cone CSA (πrl)."
        },
        {
          "id": 24,
          "question": "The mode of the following grouped frequency distribution is 36, and the total frequency is 104:\nClass intervals: 0–10 (8), 10–20 (12), 20–30 (f₁), 30–40 (30), 40–50 (f₂), 50–60 (14).\nWhat are the missing frequencies f₁ and f₂?",
          "options": [
            "f₁ = 16, f₂ = 24",
            "f₁ = 18, f₂ = 22",
            "f₁ = 20, f₂ = 20",
            "f₁ = 22, f₂ = 18"
          ],
          "correctIndex": 1,
          "hint": "Use f₁ + f₂ = 104 - 64 = 40 and substitute into Mode = 30 + ((30 - f₁)/(60 - f₁ - f₂)) × 10 = 36.",
          "explanation": "From f₁ + f₂ = 40, the denominator in the mode formula is 60 - 40 = 20. Setting 36 = 30 + (10(30 - f₁))/20 gives 6 = (30 - f₁)/2 → 12 = 30 - f₁ → f₁ = 18, and f₂ = 40 - 18 = 22.",
          "chapter": "Statistics",
          "topic": "Grouped Mode Formula with Two Missing Frequencies",
          "studyTip": "Notice (2f_m - f_1 - f_2) in the mode denominator uses (f_1 + f_2) directly from total N before solving for f_1 individually."
        },
        {
          "id": 25,
          "question": "All red face cards (Jacks, Queens, and Kings of Hearts and Diamonds) are removed from a standard 52-card deck. One card is then drawn at random from the remaining cards. What is the probability that the drawn card is either a black Queen or a number card bearing a prime number?",
          "options": [
            "9/23",
            "10/23",
            "9/26",
            "4/23"
          ],
          "correctIndex": 0,
          "hint": "Six red face cards are removed leaving 46 cards; count the 2 black Queens plus all four suits of prime-numbered cards (2, 3, 5, 7).",
          "explanation": "Remaining cards = 52 - 6 = 46. Favorable cards include 2 black Queens (Spade, Club) plus 16 prime-number cards (2, 3, 5, and 7 across all 4 suits), totaling 18 cards. Probability = 18 / 46 = 9 / 23.",
          "chapter": "Probability",
          "topic": "Deck Probability After Removing Red Face Cards",
          "studyTip": "Subtract the 6 removed red face cards (N = 46 remaining) before counting 2 black Queens and 16 prime number cards (2, 3, 5, 7)."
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
          "question": "A concave mirror of focal length 18 cm produces an image that is 3 times the size of a real object. What is the distance between the two possible object positions that yield this magnification?",
          "options": [
            "6 cm",
            "12 cm",
            "18 cm",
            "36 cm"
          ],
          "correctIndex": 1,
          "hint": "Solve the mirror formula separately for m = -3 (real image, v = 3u) and m = +3 (virtual image, v = -3u) with f = -18 cm, then subtract |u₁| - |u₂|.",
          "explanation": "For real image (m = -3, v = 3u): 1/(-18) = 1/(3u) + 1/u = 4/(3u) → u₁ = -24 cm. For virtual image (m = +3, v = -3u): 1/(-18) = -1/(3u) + 1/u = 2/(3u) → u₂ = -12 cm. Separation = 24 - 12 = 12 cm.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Distance Between Real & Virtual Mirror Object Positions",
          "studyTip": "Solve mirror formula for both m = -3 (u = -24 cm) and m = +3 (u = -12 cm), then subtract their magnitudes."
        },
        {
          "id": 2,
          "question": "For a spherical mirror, a straight-line graph is plotted with 1/v on the y-axis and 1/u on the x-axis using standard Cartesian sign conventions. What are the slope of this line and the physical meaning of its x-intercept?",
          "options": [
            "Slope = +1; x-intercept = f",
            "Slope = -1; x-intercept = 1/f",
            "Slope = -1; x-intercept = -1/f",
            "Slope = 0; x-intercept = 2f"
          ],
          "correctIndex": 1,
          "hint": "Rearrange the mirror formula 1/v + 1/u = 1/f into linear form y = mx + c.",
          "explanation": "Rewriting 1/v = (-1)1/u + 1/f shows slope m = -1, and setting 1/v = 0 gives the x-intercept 1/u = 1/f.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Linear Graph of 1/v vs 1/u for Mirrors",
          "studyTip": "Rewrite 1/v = (-1)(1/u) + 1/f directly as y = mx + c to read slope -1 and intercepts 1/f."
        },
        {
          "id": 3,
          "question": "When a monochromatic ray of light passes obliquely through a parallel-sided rectangular glass slab, which set of three independent modifications will all increase the lateral displacement of the emergent ray?",
          "options": [
            "Decreasing slab thickness, decreasing angle of incidence, and decreasing refractive index",
            "Increasing slab thickness, increasing angle of incidence, and increasing refractive index of the slab material",
            "Increasing slab thickness, decreasing angle of incidence, and immersing the slab in glass of identical refractive index",
            "Lateral displacement is a fixed constant independent of slab thickness and incidence angle"
          ],
          "correctIndex": 1,
          "hint": "Lateral shift grows wider when the ray travels a longer oblique path inside a more strongly refracting slab.",
          "explanation": "Greater slab thickness, steeper angle of incidence, and higher refractive index each increase the perpendicular offset between the incident and emergent ray paths.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Factors Increasing Lateral Displacement in Glass Slab",
          "studyTip": "Thicker glass slab, steeper angle of incidence, and higher refractive index all lengthen transverse ray offset."
        },
        {
          "id": 4,
          "question": "A light ray in air (n₁ = 1.0) enters a horizontal layer of oil (n₂ = 1.4) floating on water (n₃ = 1.33), and finally enters a flat glass plate (n₄ = 1.5) at the bottom. If the angle of incidence in air is i and the angle of refraction inside the glass is r₄, which equation holds true?",
          "options": [
            "sin i = 1.4 sin r₄",
            "sin i = 1.33 sin r₄",
            "sin i = 1.5 sin r₄",
            "sin i = (1.4 × 1.33 × 1.5)sin r₄"
          ],
          "correctIndex": 2,
          "hint": "Apply Snell's law sequentially across parallel boundaries: n₁ sin i = n₂ sin r₂ = n₃ sin r₃ = n₄ sin r₄.",
          "explanation": "Across parallel interfaces, intermediate refractive indices cancel out in the Snell's law chain, leaving 1.0 sin i = 1.5 sin r₄.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Snell's Law Through Multi-Layer Parallel Media",
          "studyTip": "Across parallel flat layers, n_1 sin i_1 = n_2 sin r_2 = ... skips intermediate media directly to n_4 sin r_4."
        },
        {
          "id": 5,
          "question": "A converging convex lens of focal length 24 cm forms a real image magnified 2 times (m = -2). If the object is moved toward the lens until a virtual image magnified 2 times (m = +2) is formed, by what distance and in which direction was the object shifted?",
          "options": [
            "12 cm toward the lens",
            "24 cm toward the lens",
            "24 cm away from the lens",
            "36 cm toward the lens"
          ],
          "correctIndex": 1,
          "hint": "Solve 1/f = 1/v - 1/u with f = +24 cm first for v = -2u and then for v = +2u.",
          "explanation": "For m = -2 (v = -2u₁): 1/24 = -1/(2u₁) - 1/u₁ = -3/(2u₁) → u₁ = -36 cm. For m = +2 (v = +2u₂): 1/24 = 1/(2u₂) - 1/u₂ = -1/(2u₂) → u₂ = -12 cm. The object moved 36 - 12 = 24 cm toward the lens.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Shifting Convex Lens from Real to Virtual Magnification",
          "studyTip": "Solve 1/f = 1/v - 1/u at m = -2 (u = -36 cm) and m = +2 (u = -12 cm) carefully with sign conventions."
        },
        {
          "id": 6,
          "question": "A converging lens of focal length +40 cm is placed in direct contact with an unknown lens, and the combination behaves as a diverging lens of focal length -200 cm. What is the focal length of the unknown lens?",
          "options": [
            "-33.33 cm",
            "-50.00 cm",
            "+33.33 cm",
            "-160.00 cm"
          ],
          "correctIndex": 0,
          "hint": "Convert focal lengths to dioptres (P = 100 / f_cm) and use P_net = P₁ + P₂.",
          "explanation": "P₁ = 100 / 40 = +2.5 D and P_net = 100 / (-200) = -0.5 D. Thus P₂ = -0.5 - 2.5 = -3.0 D, giving f₂ = 100 / (-3.0) = -33.33 cm.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Unknown Lens in Diverging Contact Combination",
          "studyTip": "Sum optical powers P_1 + P_2 = P_net in dioptres first, then convert P_2 back to focal length f = 100/P."
        },
        {
          "id": 7,
          "question": "An object placed in front of a convex mirror of focal length 20 cm is moved from u₁ = -60 cm to u₂ = -20 cm. By what distance does its virtual image shift behind the mirror?",
          "options": [
            "5 cm toward the mirror",
            "5 cm away from the mirror",
            "10 cm toward the mirror",
            "15 cm away from the mirror"
          ],
          "correctIndex": 0,
          "hint": "Calculate v₁ and v₂ using 1/f = 1/v + 1/u with f = +20 cm, and take |v₁ - v₂|.",
          "explanation": "At u₁ = -60 cm, 1/v₁ = 1/20 + 1/60 = 4/60 → v₁ = +15 cm. At u₂ = -20 cm, 1/v₂ = 1/20 + 1/20 = 2/20 → v₂ = +10 cm. The virtual image moves 15 - 10 = 5 cm closer to the pole.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Virtual Image Shift in a Convex Mirror",
          "studyTip": "Compute v = uf/(u - f) carefully with f = +20 cm at u = -60 cm and u = -20 cm to track virtual image motion toward pole."
        },
        {
          "id": 8,
          "question": "A myopic student wears spectacles of power -2.0 D to view distant objects clearly. When the spectacles are taken off, what is the maximum distance (far point) at which this student can see objects distinctly?",
          "options": [
            "20 cm",
            "50 cm",
            "100 cm",
            "200 cm"
          ],
          "correctIndex": 1,
          "hint": "The corrective lens forms a virtual image of an object at infinity (u = -∞) right at the eye's far point (v = f).",
          "explanation": "f = 1 / (-2.0 D) = -0.5 m = -50 cm, so the uncorrected far point of the myopic eye is 50 cm.",
          "chapter": "Human Eye and Colourful World",
          "topic": "Finding Myopic Far Point from Spectacle Power",
          "studyTip": "For a myopic lens, focal length f = 1/P in meters equals the negative of the student's uncorrected far point."
        },
        {
          "id": 9,
          "question": "A hypermetropic person wears reading spectacles of power +2.5 D to read a book held at the normal near point of 25 cm. Without spectacles, what is the nearest distance (near point) at which this person can read clearly?",
          "options": [
            "40.0 cm",
            "50.0 cm",
            "66.7 cm",
            "100.0 cm"
          ],
          "correctIndex": 2,
          "hint": "Use 1/f = 1/v - 1/u with 1/f = +2.5 m⁻¹ and u = -0.25 m to solve for the eye's uncorrected near point v.",
          "explanation": "1/v = +2.5 + 1/(-0.25) = 2.5 - 4.0 = -1.5 m⁻¹ → v = -1 / 1.5 m = -66.7 cm, so the near point is 66.7 cm.",
          "chapter": "Human Eye and Colourful World",
          "topic": "Finding Hypermetropic Near Point from Reading Power",
          "studyTip": "Plug 1/f = +2.5 m⁻¹ and u = -0.25 m into 1/f = 1/v - 1/u to recover the eye's actual near point v."
        },
        {
          "id": 10,
          "question": "When a monochromatic ray of light passes symmetrically through an equilateral glass prism (A = 60°) at the angle of minimum deviation (Dₘ = 30°), what are the angle of incidence i and the refractive index n of the prism glass?",
          "options": [
            "i = 45° and n = √2 ≈ 1.414",
            "i = 30° and n = √3 ≈ 1.732",
            "i = 45° and n = 1.50",
            "i = 60° and n = √2 ≈ 1.414"
          ],
          "correctIndex": 0,
          "hint": "At minimum deviation, i = e = (A + Dₘ)/2 and internal angle of refraction r = A/2; apply n = sin i / sin r.",
          "explanation": "i = (60° + 30°)/2 = 45° and r = 60° / 2 = 30°. Snell's law gives n = (sin 45°)/(sin 30°) = 1/√2/1/2 = √2 ≈ 1.414.",
          "chapter": "Human Eye and Colourful World",
          "topic": "Prism Refractive Index at Minimum Deviation",
          "studyTip": "At symmetric minimum deviation, use i = (A + D_m)/2 and r = A/2 inside Snell's law n = sin i / sin r."
        },
        {
          "id": 11,
          "question": "Why can age-related cataract NOT be corrected by prescribing concave, convex, or bifocal spectacle lenses?",
          "options": [
            "Cataract is caused by extreme elongation of the eyeball beyond 5 cm",
            "In cataract, the crystalline lens becomes milky and cloudy, physically scattering and blocking light rather than merely shifting the focal plane relative to the retina",
            "Spectacle glass reacts chemically with tear fluid in cataract patients",
            "Cataract destroys the optic nerve behind the retina"
          ],
          "correctIndex": 1,
          "hint": "Lenses only bend light rays to adjust focus; they cannot clear an opaque or cloudy biological lens.",
          "explanation": "Because a cataract clouds the crystalline lens itself, restoring clear vision requires surgical removal/replacement of the opaque lens rather than external refractive glasses.",
          "chapter": "Human Eye and Colourful World",
          "topic": "Why Spectacles Cannot Correct Cataract",
          "studyTip": "Cataract clouds the biological lens itself, blocking/scattering light rather than mis-focusing it—surgery is needed."
        },
        {
          "id": 12,
          "question": "A steady electric current of 1.6 A flows through a copper conductor. How many electrons pass through any cross-section of the wire in 2.5 minutes? (Charge on one electron = 1.6 × 10⁻¹⁹ C)",
          "options": [
            "1.5 × 10¹⁹",
            "2.5 × 10²⁰",
            "1.5 × 10²¹",
            "2.4 × 10²¹"
          ],
          "correctIndex": 2,
          "hint": "Convert 2.5 minutes to 150 seconds, compute Q = I × t, and divide by e = 1.6 × 10⁻¹⁹ C.",
          "explanation": "Total charge Q = 1.6 A × 150 s = 240 C. Number of electrons n = 240/(1.6 × 10⁻¹⁹) = 1.5 × 10²¹.",
          "chapter": "Electricity",
          "topic": "Calculating Electron Flow Count Over Time",
          "studyTip": "Convert minutes to seconds (2.5 min = 150 s), calculate total charge Q = It, and divide by e = 1.6 × 10⁻¹⁹ C."
        },
        {
          "id": 13,
          "question": "A uniform cylindrical metallic wire of resistance R is melted and drawn into a thinner uniform wire whose diameter is halved (at constant volume and temperature). What is the new electrical resistance of the wire?",
          "options": [
            "2R",
            "4R",
            "8R",
            "16R"
          ],
          "correctIndex": 3,
          "hint": "Halving diameter reduces cross-sectional area A = π r² to A/4, which quadruples the length L at constant volume V = L · A.",
          "explanation": "With A' = A/4 and L' = 4L, new resistance R' = (ρ (4L))/A/4 = 16((ρ L)/A) = 16R.",
          "chapter": "Electricity",
          "topic": "Resistance Scaling When Wire Diameter Is Halved",
          "studyTip": "At constant volume, halving diameter cuts area to A/4 and stretches length to 4L, multiplying R by 4 × 4 = 16."
        },
        {
          "id": 14,
          "question": "Given three individual resistors of resistances 2 Ω, 3 Ω, and 6 Ω, how must they be connected to obtain an exact equivalent resistance of 4 Ω?",
          "options": [
            "All three connected in series",
            "All three connected in parallel",
            "3 Ω and 6 Ω connected in parallel, and this combination connected in series with 2 Ω",
            "2 Ω and 3 Ω connected in parallel, and this combination connected in series with 6 Ω"
          ],
          "correctIndex": 2,
          "hint": "Calculate the parallel resistance of 3 Ω and 6 Ω first, then add 2 Ω.",
          "explanation": "Rₚ = (3 × 6)/(3 + 6) = 2 Ω; adding the 2 Ω resistor in series gives R_eq = 2 Ω + 2 Ω = 4 Ω.",
          "chapter": "Electricity",
          "topic": "Targeting Equivalent Resistance 4 Ω from 2, 3, 6 Ω",
          "studyTip": "Combine 3 Ω ∥ 6 Ω = 2 Ω first, then wire that parallel block in series with the remaining 2 Ω resistor."
        },
        {
          "id": 15,
          "question": "A uniform wire of total resistance 24 Ω is bent into a closed regular hexagon. What is the equivalent resistance between two adjacent corners of the hexagon?",
          "options": [
            "3.33 Ω",
            "4.00 Ω",
            "6.00 Ω",
            "12.00 Ω"
          ],
          "correctIndex": 0,
          "hint": "Each of the 6 sides has resistance 24 / 6 = 4 Ω; between adjacent corners, 1 side (4 Ω) is in parallel with the remaining 5 sides in series (20 Ω).",
          "explanation": "Connecting 4 Ω and 20 Ω in parallel gives R_eq = (4 × 20)/(4 + 20) = 80/24 = 10/3 Ω ≈ 3.33 Ω.",
          "chapter": "Electricity",
          "topic": "Equivalent Resistance Across Adjacent Hexagon Corners",
          "studyTip": "Divide total wire resistance 24 Ω equally into six 4 Ω sides; adjacent nodes put 4 Ω in parallel with 5 × 4 = 20 Ω."
        },
        {
          "id": 16,
          "question": "Two resistors rated (10 Ω, 40 W) and (20 Ω, 20 W) are connected in series across a variable DC supply. What is the maximum safe voltage that can be applied across the series combination without exceeding the power rating of either resistor?",
          "options": [
            "20 V",
            "30 V",
            "40 V",
            "60 V"
          ],
          "correctIndex": 1,
          "hint": "Compute each resistor's maximum safe current via I_max = √(P / R), take the smaller current limit for the series chain, and multiply by R_series.",
          "explanation": "For the 10 Ω resistor, I₁ = √(40 / 10) = 2 A; for the 20 Ω resistor, I₂ = √(20 / 20) = 1 A. The series current cannot exceed 1 A, so V_max = 1 A × (10 Ω + 20 Ω) = 30 V.",
          "chapter": "Electricity",
          "topic": "Maximum Safe Voltage for Rated Series Resistors",
          "studyTip": "Find each resistor's current cap √(P/R) individually, then multiply the lower limiting current by total series R."
        },
        {
          "id": 17,
          "question": "Why is a domestic safety fuse made of an alloy (such as tin-lead) with a low melting point and higher resistivity rather than a thick piece of pure copper wire?",
          "options": [
            "Pure copper is a magnetic insulator that blocks alternating current",
            "Pure copper has very low resistance and a high melting point (1085°C), so excessive fault current would overheat wall wiring and start a fire long before the copper wire melts",
            "Alloys conduct electricity only in one direction",
            "Thick copper wire melts at 40°C in summer"
          ],
          "correctIndex": 1,
          "hint": "A fuse must melt and break the circuit before household copper wiring overheats.",
          "explanation": "Low-melting-point fuse alloys rapidly reach their melting temperature via I²Rt heating during overloads or short circuits, breaking the circuit safely.",
          "chapter": "Electricity",
          "topic": "Why Fuse Alloys Beat Copper Wire",
          "studyTip": "A fuse must have high enough resistivity and low melting point to blow before copper house wires overheat and ignite."
        },
        {
          "id": 18,
          "question": "Two bulbs rated (220 V, 60 W) and (220 V, 100 W) are connected in parallel across a 220 V domestic mains supply. Which bulb glows brighter, and what is the ratio of power consumed by the 60 W bulb to that consumed by the 100 W bulb?",
          "options": [
            "The 60 W bulb; ratio 5 : 3",
            "The 100 W bulb; ratio 3 : 5",
            "Both glow equally; ratio 1 : 1",
            "The 100 W bulb; ratio 9 : 25"
          ],
          "correctIndex": 1,
          "hint": "In parallel across their rated 220 V voltage, each bulb operates at its exact nameplate wattage.",
          "explanation": "Across 220 V in parallel, the 100 W bulb dissipates 100 W and the 60 W bulb dissipates 60 W, so the 100 W bulb glows brighter and the power ratio is 60 : 100 = 3 : 5.",
          "chapter": "Electricity",
          "topic": "Bulbs in Parallel Brightness & Power Ratio",
          "studyTip": "In parallel at rated voltage 220 V, each bulb consumes its exact rated wattage—higher wattage always glows brighter."
        },
        {
          "id": 19,
          "question": "What is the exact geometry of the magnetic field line passing directly through the center of a circular current-carrying wire loop?",
          "options": [
            "A tiny closed circle lying in the plane of the loop",
            "A straight line perpendicular to the plane of the loop",
            "A spiral hugging the wire circumference",
            "Magnetic field is zero at the exact center of the loop"
          ],
          "correctIndex": 1,
          "hint": "Every small arc of the circular wire produces magnetic field lines pointing in the exact same axial direction through the center.",
          "explanation": "Near the wire, field lines are concentric circles, but as they reach the center of the loop, the arcs straighten out into a straight line perpendicular to the loop plane.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Field Line Geometry at Center of Circular Loop",
          "studyTip": "Symmetry merges circular wire field loops into a straight perpendicular line right through the loop center."
        },
        {
          "id": 20,
          "question": "Which set of three modifications will all increase the magnetic field strength inside a current-carrying solenoid?",
          "options": [
            "Decreasing current, reducing number of turns, and removing the iron core",
            "Increasing electric current, increasing number of turns per unit length, and inserting a soft iron core",
            "Reversing battery polarity, stretching the coils apart, and inserting a wooden rod",
            "Using thinner insulation and lowering supply voltage"
          ],
          "correctIndex": 1,
          "hint": "Solenoid field strength scales directly with current I, turn density n, and core magnetic permeability.",
          "explanation": "Raising current or turn density increases the solenoid's magnetizing field, while a soft iron core strongly concentrates magnetic flux.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Strengthening a Current-Carrying Solenoid",
          "studyTip": "Boost internal solenoid magnetic field by raising current, packing more turns per unit length, and inserting a soft iron core."
        },
        {
          "id": 21,
          "question": "A vertical straight conductor carries steady direct current vertically downward. A positively charged proton moving horizontally toward North passes directly due South of the wire. In which direction is the proton deflected at that instant?",
          "options": [
            "Vertically upward",
            "Vertically downward",
            "Horizontally toward East",
            "Horizontally toward West"
          ],
          "correctIndex": 0,
          "hint": "Use Maxwell's right-hand thumb rule (thumb downward) to find the wire's field direction at a point South of the wire (West), then apply Fleming's left-hand rule to the Northward-moving proton.",
          "explanation": "With thumb pointing downward, fingers curl clockwise from above, so the magnetic field at a point due South of the wire points toward West. Pointing the left forefinger West (field) and middle finger North (current/proton velocity) directs the thumb vertically upward.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Right-Hand Rule + Fleming Left-Hand Rule Chain",
          "studyTip": "Find B direction at the proton's position with right-hand thumb rule first, then apply Fleming's left-hand rule for force."
        },
        {
          "id": 22,
          "question": "Why does a freely suspended magnetic compass needle align itself along the geographic North–South direction, and where is Earth's magnetic South pole located?",
          "options": [
            "Earth's magnetic South pole lies near the geographic North pole, attracting the North pole of the compass needle",
            "Earth's magnetic South pole lies near the geographic South pole",
            "Earth's magnetic poles lie on the geographic equator",
            "Solar wind pushes compass needles toward North"
          ],
          "correctIndex": 0,
          "hint": "Opposite magnetic poles attract: the North-seeking pole of a compass is attracted toward Earth's magnetic South pole.",
          "explanation": "Because unlike magnetic poles attract, the North pole of a freely pivoted magnet points toward geographic North, where Earth's magnetic South pole is situated.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Earth's Magnetic Poles vs Compass Alignment",
          "studyTip": "Opposite magnetic poles attract: the compass North pole points geographically North toward Earth's magnetic South pole."
        },
        {
          "id": 23,
          "question": "A 220 V domestic power circuit protected by a 15 A fuse already has a 2000 W heater and a 500 W refrigerator operating continuously. What is the maximum number of 100 W bulbs that can be switched on simultaneously in parallel on the same circuit without blowing the fuse?",
          "options": [
            "5 bulbs",
            "8 bulbs",
            "10 bulbs",
            "15 bulbs"
          ],
          "correctIndex": 1,
          "hint": "Compute maximum safe circuit power P_max = 220 V × 15 A = 3300 W, subtract existing loads, and divide by 100 W.",
          "explanation": "Total safe power capacity = 220 × 15 = 3300 W. Remaining power available = 3300 - (2000 + 500) = 800 W, supporting 800 / 100 = 8 bulbs of 100 W each.",
          "chapter": "Electricity",
          "topic": "Maximum Parallel Bulbs Before Tripping 15 A Fuse",
          "studyTip": "Calculate total safe circuit wattage 220 V × 15 A = 3300 W, subtract running loads, and divide leftover capacity by 100 W."
        },
        {
          "id": 24,
          "question": "Inside a metal-bodied washing machine, the live wire insulation wears away and touches the outer steel casing. Contrast what happens if (Case 1) the machine is properly earthed via a three-pin plug versus (Case 2) the earth wire is disconnected:",
          "options": [
            "Case 1: User gets a mild shock; Case 2: Fuse blows immediately",
            "Case 1: Low-resistance earth path draws a large current surge that melts the live fuse and disconnects power; Case 2: The casing remains at 220 V potential and gives a severe electric shock to anyone touching it",
            "Both cases are completely harmless because steel does not conduct AC",
            "Case 1 doubles the motor speed; Case 2 stops the motor"
          ],
          "correctIndex": 1,
          "hint": "The earth wire provides a low-resistance conducting path to ground that keeps the casing at earth potential and trips the fuse during a live fault.",
          "explanation": "Earthing prevents electric shock by routing fault current directly to the ground, triggering fuse blow-out instead of letting current pass through a human body.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Earthing Protection on Metal-Bodied Appliances",
          "studyTip": "A grounded three-pin casing keeps the shell at 0 V potential and triggers a fuse-blowing surge on live fault instead of shocking users."
        },
        {
          "id": 25,
          "question": "Why are heating elements of electric toasters and standard resistance coils made of alloys such as nichrome or constantan rather than pure metals like copper?",
          "options": [
            "Alloys have zero resistivity and never heat up",
            "Alloys possess higher electrical resistivity than pure metals, exhibit minimal change in resistance with temperature, and do not oxidize (burn) readily at high red-hot temperatures",
            "Pure metals cannot conduct alternating current",
            "Alloys melt at room temperature to absorb excess heat"
          ],
          "correctIndex": 1,
          "hint": "Compare the resistivity and high-temperature oxidation resistance of alloys versus pure metals.",
          "explanation": "Higher resistivity generates effective I²Rt heat, while resistance to oxidation prevents the coil from burning out in air when red-hot.",
          "chapter": "Electricity",
          "topic": "Why Heating Coils Use Nichrome Alloys",
          "studyTip": "Alloys like nichrome combine higher resistivity for strong heating with high-temperature resistance against oxidation."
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
          "question": "In the balanced chemical equation for the complete combustion of propane gas (C₃H₈ + xO₂ → yCO₂ + zH₂O), what are the smallest whole-number values of x, y, and z?",
          "options": [
            "x = 4, y = 3, z = 4",
            "x = 5, y = 3, z = 4",
            "x = 5, y = 3, z = 8",
            "x = 7, y = 3, z = 4"
          ],
          "correctIndex": 1,
          "hint": "Balance carbon (y) and hydrogen (z) atoms first, then count total oxygen atoms on the product side to find x.",
          "explanation": "Three carbon atoms give 3CO₂ (y = 3), and eight hydrogen atoms give 4H₂O (z = 4). Total oxygen atoms on the right = 3(2) + 4(1) = 10, requiring 5O₂ (x = 5).",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Balancing Hydrocarbon Combustion Equations",
          "studyTip": "Always balance C and H atoms first on the product side, then sum oxygen atoms cleanly to fix O₂."
        },
        {
          "id": 2,
          "question": "Combination reactions such as burning coal or slaking quicklime are frequently exothermic, whereas decomposition reactions are almost universally endothermic. Why?",
          "options": [
            "Decomposition reactions occur only in liquid nitrogen",
            "Breaking chemical bonds inside a single reactant compound requires absorbing external energy in the form of heat, light, or electricity",
            "Decomposition reactions always form ionic solids",
            "Products of decomposition always have lower energy than reactants"
          ],
          "correctIndex": 1,
          "hint": "Bond formation releases energy, whereas bond cleavage requires energy input.",
          "explanation": "Splitting a compound into simpler substances requires continuous energy input (thermal, photolytic, or electrolytic) to overcome the chemical bonds holding the reactant together.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Why Decomposition Reactions Are Endothermic",
          "studyTip": "Separating bonded atoms inside a single compound requires sustained external heat, light, or electrical energy input."
        },
        {
          "id": 3,
          "question": "When a clean iron nail is dipped into blue aqueous copper(II) sulfate (CuSO₄) solution, the blue color fades to pale green and a reddish-brown layer deposits on the nail. Why does no reaction occur when a copper strip is placed into pale green aqueous ferrous sulfate (FeSO₄)?",
          "options": [
            "Iron sulfate is insoluble in cold water",
            "Iron is more reactive than copper and displaces Cu²⁺ ions from solution, whereas less reactive copper cannot displace Fe²⁺ ions from FeSO₄",
            "Copper forms an unreactive layer of copper hydride",
            "Ferrous sulfate reacts only with non-metals"
          ],
          "correctIndex": 1,
          "hint": "Compare the positions of iron and copper in the electrochemical reactivity series.",
          "explanation": "Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s) proceeds because iron lies above copper in the reactivity series; the reverse displacement cannot occur.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Activity Series Control in Displacement Reactions",
          "studyTip": "More reactive iron displaces Cu²⁺ from CuSO₄, whereas less reactive copper cannot displace Fe²⁺ from FeSO₄."
        },
        {
          "id": 4,
          "question": "In the metallurgical reduction reaction ZnO(s) + C(s) → Zn(s) + CO(g), which pair accurately identifies the substance reduced and the reducing agent?",
          "options": [
            "C is reduced; ZnO is the reducing agent",
            "ZnO is reduced; C is the reducing agent",
            "Zn is reduced; CO is the reducing agent",
            "CO is reduced; C is the reducing agent"
          ],
          "correctIndex": 1,
          "hint": "Losing oxygen is reduction, and the reactant that removes oxygen (getting oxidized itself) is the reducing agent.",
          "explanation": "ZnO loses oxygen to form metallic Zn (reduction), while carbon (C) gains oxygen to form CO (oxidation) and thus acts as the reducing agent.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Identifying Reduced Substance & Reducing Agent",
          "studyTip": "Oxygen loss marks reduction (ZnO → Zn), while the oxygen-gaining partner (C → CO) acts as the reducing agent."
        },
        {
          "id": 5,
          "question": "Which combination of three practical measures effectively prevents or retards rancidity in fat- and oil-containing foods?",
          "options": [
            "Exposing food to bright sunlight, adding water, and storing in open bowls",
            "Adding chemical antioxidants, storing food in airtight containers, and refrigerating at low temperatures",
            "Bubbling oxygen gas through cooking oil and heating continuously",
            "Mixing dilute hydrochloric acid with fried snacks"
          ],
          "correctIndex": 1,
          "hint": "Rancidity is aerial oxidation of fats and oils; blocking oxygen, adding antioxidants, and cooling slow the reaction.",
          "explanation": "Antioxidants inhibit oxidation, airtight packaging restricts oxygen access, and low temperatures reduce the rate of lipid oxidation.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Three Practical Ways to Prevent Rancidity",
          "studyTip": "Slow down fat/oil oxidation by adding antioxidants, sealing in airtight containers, and refrigerating."
        },
        {
          "id": 6,
          "question": "Five aqueous solutions A, B, C, D, and E tested with universal indicator exhibit pH values of 4, 1, 11, 7, and 9 respectively. Which option arranges these solutions in increasing order of hydrogen ion concentration [H⁺] (from lowest [H⁺] to highest [H⁺])?",
          "options": [
            "B < A < D < E < C",
            "C < E < D < A < B",
            "D < A < B < E < C",
            "C < D < E < A < B"
          ],
          "correctIndex": 1,
          "hint": "Remember that higher pH corresponds to lower [H⁺] concentration, and lower pH corresponds to higher [H⁺] concentration.",
          "explanation": "Strongly basic C (pH 11) has the lowest [H⁺], followed by weakly basic E (pH 9), neutral D (pH 7), weakly acidic A (pH 4), and strongly acidic B (pH 1) with the highest [H⁺].",
          "chapter": "Acids, Bases and Salts",
          "topic": "Ordering Solutions by [H⁺] from pH Values",
          "studyTip": "Lower pH means higher [H⁺]; sort from highest pH (lowest [H⁺]) down to lowest pH (highest [H⁺])."
        },
        {
          "id": 7,
          "question": "Which option correctly matches all three products of the industrial chlor-alkali process with their primary commercial uses?",
          "options": [
            "Cl₂: water treatment and PVC; H₂: fuels, margarine, and ammonia for fertilizers; NaOH: soaps, detergents, and paper making",
            "Cl₂: margarine hydrogenation; H₂: swimming pool disinfection; NaOH: bleaching cotton",
            "Cl₂: rocket fuel; H₂: PVC manufacture; NaOH: glass etching",
            "Cl₂: fertilizer nitrogen; H₂: degreasing metals; NaOH: water chlorination"
          ],
          "correctIndex": 0,
          "hint": "Match chlorine to disinfection/PVC, hydrogen to fuel/hydrogenation/ammonia, and caustic soda to soaps/paper.",
          "explanation": "Electrolysis of brine yields Cl₂ (disinfectants, PVC), H₂ (fuels, ammonia synthesis, vegetable oil hydrogenation), and NaOH (soaps, detergents, paper, artificial fibers).",
          "chapter": "Acids, Bases and Salts",
          "topic": "Industrial Uses of Chlor-Alkali Products",
          "studyTip": "Connect Cl₂ to disinfectants/PVC, H₂ to fuel/margarine/ammonia, and NaOH to soaps/paper."
        },
        {
          "id": 8,
          "question": "How is bleaching powder (CaOCl₂) synthesized commercially using chlorine gas obtained from the chlor-alkali process?",
          "options": [
            "By bubbling chlorine gas through molten calcium chloride",
            "By the action of chlorine gas on dry slaked lime [Ca(OH)₂]",
            "By heating limestone (CaCO₃) with hydrochloric acid",
            "By electrolyzing aqueous calcium sulfate"
          ],
          "correctIndex": 1,
          "hint": "Write the equation: Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O.",
          "explanation": "Passing chlorine gas over dry calcium hydroxide (slaked lime) yields calcium oxychloride (bleaching powder) and water.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Commercial Synthesis of Bleaching Powder",
          "studyTip": "Dry slaked lime Ca(OH)₂ absorbs chlorine gas cleanly to produce bleaching powder CaOCl₂ + H₂O."
        },
        {
          "id": 9,
          "question": "Why is magnesium hydroxide [Mg(OH)₂, Milk of Magnesia] used as an oral antacid to relieve excess gastric acidity rather than sodium hydroxide (NaOH)?",
          "options": [
            "Mg(OH)₂ is an acid that dissolves stomach ulcers",
            "Mg(OH)₂ is a mild, sparingly soluble weak base that safely neutralizes excess stomach HCl without damaging delicate tissues, whereas NaOH is a strongly corrosive caustic alkali",
            "NaOH does not react with hydrochloric acid",
            "Mg(OH)₂ converts stomach acid into oxygen gas"
          ],
          "correctIndex": 1,
          "hint": "Antacids must be mild bases safe for internal ingestion, not strong corrosive alkalis.",
          "explanation": "Mild bases such as magnesium hydroxide neutralize excess gastric acid gently without causing chemical burns to the esophagus or stomach lining.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Why Antacids Use Mild Bases Like Mg(OH)₂",
          "studyTip": "Milk of magnesia gently neutralizes excess HCl in the stomach, unlike corrosive strong alkalis like NaOH."
        },
        {
          "id": 10,
          "question": "Soil testing reveals that a farmer's field has become strongly acidic (pH 4.8), severely stunting crop growth. Which soil amendment should the farmer apply to restore a healthy neutral pH?",
          "options": [
            "Ammonium sulfate or dilute sulfuric acid",
            "Quicklime (CaO), slaked lime [Ca(OH)₂], or chalk (CaCO₃)",
            "Common salt (NaCl)",
            "Sulfur powder"
          ],
          "correctIndex": 1,
          "hint": "Neutralizing acidic soil requires adding a basic calcium compound.",
          "explanation": "Basic calcium compounds (calcium oxide, calcium hydroxide, or calcium carbonate) neutralize excess soil acids to optimize pH for plant growth.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Treating Acidic Agricultural Soil",
          "studyTip": "Apply basic calcium amendments (CaO, Ca(OH)₂, or CaCO₃) to neutralize acidic soil back near pH 7."
        },
        {
          "id": 11,
          "question": "How many molecules of water react with two formula units of Plaster of Paris (2[CaSO₄ · 1/2H₂O]) to harden into solid gypsum (2[CaSO₄ · 2H₂O])?",
          "options": [
            "1 molecule",
            "2 molecules",
            "3 molecules",
            "4 molecules"
          ],
          "correctIndex": 2,
          "hint": "Balance the equation 2(CaSO₄ · 1/2H₂O) + xH₂O → 2(CaSO₄ · 2H₂O).",
          "explanation": "Two formula units of Plaster of Paris already contain 2 × 1/2 = 1 water molecule and require 3 additional H₂O molecules to reach the 4 water molecules present in 2(CaSO₄ · 2H₂O).",
          "chapter": "Acids, Bases and Salts",
          "topic": "Stoichiometry of Plaster of Paris Setting to Gypsum",
          "studyTip": "Count half-hydrates carefully: 2 formula units need 3 additional H₂O molecules to convert 1 H₂O total into 4 H₂O."
        },
        {
          "id": 12,
          "question": "Why does freshly prepared aqua regia dissolve gold and platinum completely even though concentrated HCl alone or concentrated HNO₃ alone has zero visible effect on them?",
          "options": [
            "Aqua regia boils at 500°C and melts gold physically",
            "Concentrated HNO₃ acts as a powerful oxidizing agent while excess concentrated HCl supplies chloride ions that form stable soluble chloro-complexes with the metal ions",
            "Hydrochloric acid reduces gold into soluble gold hydride",
            "Nitric acid converts platinum into platinum carbonate"
          ],
          "correctIndex": 1,
          "hint": "It is a synergistic action between a strong oxidizer (HNO₃) and a complexing chloride source (HCl) in a 1 : 3 volume ratio.",
          "explanation": "The 3 : 1 mixture of conc. HCl and conc. HNO₃ combines strong oxidation with chloride complexation to dissolve noble metals like gold and platinum.",
          "chapter": "Metals and Non-metals",
          "topic": "Synergistic Dissolution of Gold in Aqua Regia",
          "studyTip": "Nitric acid oxidizes while 3 parts HCl supply Cl⁻ ligands to lock noble metals into soluble chloro-complexes."
        },
        {
          "id": 13,
          "question": "Moderately reactive metals such as zinc and iron are reduced industrially from their oxides using carbon (coke), whereas manganese dioxide (MnO₂) and iron(III) oxide (Fe₂O₃) in welding are reduced using aluminium powder. Why is aluminium effective here?",
          "options": [
            "Aluminium has a lower melting point than carbon monoxide",
            "Aluminium lies higher in the reactivity series and acts as a powerful reducing agent, displacing less reactive metals in highly exothermic reactions",
            "Aluminium forms gaseous aluminium oxide that escapes easily",
            "Carbon cannot react with any metal oxide above 200°C"
          ],
          "correctIndex": 1,
          "hint": "Highly reactive metals like aluminium can displace less reactive metals from their oxides.",
          "explanation": "Because aluminium is more reactive than manganese and iron, it strips oxygen from MnO₂ and Fe₂O₃ while releasing large amounts of heat.",
          "chapter": "Metals and Non-metals",
          "topic": "Aluminium as Thermite Reducing Agent",
          "studyTip": "More reactive aluminium displaces Mn and Fe from their oxides in intensely exothermic reactions."
        },
        {
          "id": 14,
          "question": "Mercury is extracted from its sulfide ore cinnabar (HgS) simply by heating in air without needing carbon as a reducing agent. Which two-step chemical sequence represents this extraction?",
          "options": [
            "2HgS + 3O₂ —[heat]→ 2HgO + 2SO₂, followed by 2HgO —[heat]→ 2Hg + O₂",
            "HgS + H₂ → Hg + H₂S, followed by Hg + O₂ → HgO₂",
            "HgS + 2O₂ → HgSO₄, followed by HgSO₄ + C → Hg + SO₂ + CO₂",
            "2HgS —[heat, no air]→ 2Hg + S₂"
          ],
          "correctIndex": 0,
          "hint": "Low-reactivity metal oxides such as HgO decompose directly into free metal and oxygen upon strong heating.",
          "explanation": "Roasting converts cinnabar (HgS) into mercuric oxide (HgO), which thermally decomposes upon further heating into liquid mercury and oxygen gas.",
          "chapter": "Metals and Non-metals",
          "topic": "Extracting Mercury from Cinnabar Ore",
          "studyTip": "Roast HgS in air to HgO, which then decomposes on simple heating into liquid Hg and O₂ without carbon."
        },
        {
          "id": 15,
          "question": "Match the four metals Sodium (Na), Magnesium (Mg), Iron (Fe), and Copper (Cu) with their exact reactivity behavior toward water:",
          "options": [
            "Na: reacts only with steam; Mg: reacts with cold water; Fe: no reaction; Cu: reacts with hot water",
            "Na: reacts violently with cold water; Mg: reacts with hot water; Fe: reacts only with steam; Cu: does not react with water at all",
            "Na: reacts with hot water; Mg: reacts with cold water; Fe: reacts with cold water; Cu: reacts with steam",
            "All four metals react vigorously with cold water to release hydrogen"
          ],
          "correctIndex": 1,
          "hint": "Reactivity with water decreases down the activity series from cold water → hot water → steam → no reaction.",
          "explanation": "Sodium reacts explosively with cold water, magnesium reacts with hot water (and floats due to H₂ bubbles), iron requires red-hot steam, and copper is unreactive toward water.",
          "chapter": "Metals and Non-metals",
          "topic": "Comparing Metal Reactivity Toward Water",
          "studyTip": "Trace reactivity series downward: Na (cold water) → Mg (hot water) → Fe (steam) → Cu (no reaction)."
        },
        {
          "id": 16,
          "question": "Why are ionic compounds such as NaCl and MgCl₂ generally soluble in water, yet completely insoluble in non-polar organic solvents like kerosene or petrol?",
          "options": [
            "Kerosene reacts chemically with sodium ions to precipitate metallic sodium",
            "Polar water molecules interact strongly with Na⁺ and Cl⁻ ions to overcome electrostatic lattice forces, whereas non-polar kerosene cannot separate the ions",
            "Ionic compounds form covalent bonds with water molecules",
            "Water has a higher boiling point than petrol"
          ],
          "correctIndex": 1,
          "hint": "Polar solvents stabilize separated cations and anions; non-polar hydrocarbons cannot.",
          "explanation": "Solvation by polar water molecules overcomes the strong inter-ionic attraction in the crystal lattice, whereas non-polar solvents lack dipoles to stabilize ions.",
          "chapter": "Metals and Non-metals",
          "topic": "Polar vs Non-Polar Solubility of Ionic Salts",
          "studyTip": "Polar water stabilizes separated Na⁺ and Cl⁻ ions, while non-polar kerosene/petrol cannot overcome ionic lattice energy."
        },
        {
          "id": 17,
          "question": "Pure iron is soft when hot and rusts rapidly in damp air. Which metals are alloyed with iron (along with a tiny trace of carbon) to produce hard, rust-proof stainless steel?",
          "options": [
            "Copper and Zinc",
            "Nickel and Chromium",
            "Lead and Tin",
            "Aluminium and Magnesium"
          ],
          "correctIndex": 1,
          "hint": "Recall the exact composition of stainless steel given in NCERT Class 10 Chapter 3 (Metals and Non-metals).",
          "explanation": "Mixing iron with nickel (Ni) and chromium (Cr) produces stainless steel, which is hard and resistant to corrosion.",
          "chapter": "Metals and Non-metals",
          "topic": "Alloy Elements of Stainless Steel",
          "studyTip": "Nickel and chromium alloyed with iron (plus trace carbon) impart hardness and corrosion resistance."
        },
        {
          "id": 18,
          "question": "How many shared electron pairs (covalent bonds) and how many unshared valence electron pairs (lone pairs) exist in a diatomic nitrogen molecule (N₂) versus a diatomic oxygen molecule (O₂)?",
          "options": [
            "N₂: 3 shared pairs and 2 lone pairs; O₂: 2 shared pairs and 4 lone pairs",
            "N₂: 2 shared pairs and 4 lone pairs; O₂: 3 shared pairs and 2 lone pairs",
            "N₂: 3 shared pairs and 4 lone pairs; O₂: 2 shared pairs and 2 lone pairs",
            "N₂: 1 shared pair and 6 lone pairs; O₂: 2 shared pairs and 4 lone pairs"
          ],
          "correctIndex": 0,
          "hint": "Nitrogen (atomic number 7, 5 valence electrons) forms a triple bond (N≡N); oxygen (atomic number 8, 6 valence electrons) forms a double bond (O=O).",
          "explanation": "Each N atom shares 3 electrons (3 shared pairs) and retains 1 lone pair (2 lone pairs total); each O atom shares 2 electrons (2 shared pairs) and retains 2 lone pairs (4 lone pairs total).",
          "chapter": "Carbon and its Compounds",
          "topic": "Bonding & Lone Pairs in N₂ vs O₂ Molecules",
          "studyTip": "Draw Lewis structures: N≡N shares 3 pairs leaving 2 lone pairs; O=O shares 2 pairs leaving 4 lone pairs."
        },
        {
          "id": 19,
          "question": "What is the systematic IUPAC name of the branched alcohol CH₃-CH(CH₃)-CH₂-OH?",
          "options": [
            "Butan-1-ol",
            "Butan-2-ol",
            "2-methylpropan-1-ol",
            "2-methylpropan-2-ol"
          ],
          "correctIndex": 2,
          "hint": "Identify the longest continuous carbon chain containing the -OH carbon (3 carbons = propane) and number from the -OH end.",
          "explanation": "Numbering from the -CH₂OH carbon gives a 3-carbon parent chain (propan-1-ol) with a methyl branch at carbon-2: 2-methylpropan-1-ol.",
          "chapter": "Carbon and its Compounds",
          "topic": "IUPAC Naming of Branched Alcohols",
          "studyTip": "Start numbering the longest carbon chain containing –OH from the –CH₂OH end so –OH gets locant 1."
        },
        {
          "id": 20,
          "question": "Which option accurately matches the general formulas of open-chain alkanes, alkenes, alkynes, and monocyclic cycloalkanes (for n ≥ 3)?",
          "options": [
            "Alkane: CₙH₂ₙ₊₂; Alkene: CₙH₂ₙ; Alkyne: CₙH₂ₙ₋₂; Cycloalkane: CₙH₂ₙ",
            "Alkane: CₙH₂ₙ; Alkene: CₙH₂ₙ₋₂; Alkyne: CₙH₂ₙ₋₄; Cycloalkane: CₙH₂ₙ₊₂",
            "Alkane: CₙH₂ₙ₊₂; Alkene: CₙH₂ₙ₋₂; Alkyne: CₙH₂ₙ; Cycloalkane: CₙH₂ₙ₋₂",
            "Alkane: CₙH₂ₙ₊₁; Alkene: CₙH₂ₙ; Alkyne: CₙH₂ₙ₋₁; Cycloalkane: CₙH₂ₙ"
          ],
          "correctIndex": 0,
          "hint": "Forming one ring removes 2 hydrogens from an alkane, giving cycloalkanes the exact same general formula as alkenes.",
          "explanation": "Open-chain alkanes follow CₙH₂ₙ₊₂, alkenes CₙH₂ₙ, alkynes CₙH₂ₙ₋₂, and single-ring saturated cycloalkanes CₙH₂ₙ (e.g., cyclopropane C₃H₆ and propene C₃H₆).",
          "chapter": "Carbon and its Compounds",
          "topic": "General Formulas of Hydrocarbons & Cycloalkanes",
          "studyTip": "Closed saturated rings drop 2 H atoms from alkanes, sharing general formula CₙH₂ₙ with open-chain alkenes."
        },
        {
          "id": 21,
          "question": "Why is ethanol (CH₃CH₂OH) blended with petrol as a cleaner motor fuel additive?",
          "options": [
            "Ethanol releases pure hydrogen gas from the exhaust pipe",
            "Ethanol undergoes clean complete combustion in sufficient air to yield only harmless carbon dioxide and water without producing soot or sulfur oxides",
            "Ethanol cools engine cylinders below 0°C",
            "Ethanol converts carbon monoxide into solid graphite inside the engine"
          ],
          "correctIndex": 1,
          "hint": "Recall the clean combustion equation CH₃CH₂OH + 3O₂ → 2CO₂ + 3H₂O + Heat and light.",
          "explanation": "Because ethanol burns cleanly to CO₂ and H₂O in adequate oxygen, blending it with petrol reduces particulate soot and toxic emissions.",
          "chapter": "Carbon and its Compounds",
          "topic": "Clean Combustion of Ethanol Fuel Blends",
          "studyTip": "Adequate oxygen oxidizes ethanol completely into CO₂ and H₂O without soot or sulfur emissions."
        },
        {
          "id": 22,
          "question": "In the esterification reaction between ethanoic acid and ethanol, a few drops of concentrated sulfuric acid (H₂SO₄) are added. What dual chemical role does concentrated H₂SO₄ play?",
          "options": [
            "It acts as an oxidizing agent and a base",
            "It acts both as an acid catalyst to accelerate the reaction and as a dehydrating agent that removes water (H₂O) to drive ester formation forward",
            "It neutralizes ethanoic acid into sodium ethanoate",
            "It supplies sulfate ions incorporated into the ester molecule"
          ],
          "correctIndex": 1,
          "hint": "Esterification is reversible and produces water as a byproduct; removing water shifts the reaction toward ester formation.",
          "explanation": "Concentrated H₂SO₄ catalyzes proton transfer and absorbs the water produced during condensation, maximizing ester yield.",
          "chapter": "Carbon and its Compounds",
          "topic": "Dual Role of Conc. H₂SO₄ in Esterification",
          "studyTip": "Concentrated H₂SO₄ catalyzes esterification AND removes produced water to push the reversible reaction forward."
        },
        {
          "id": 23,
          "question": "Why is accidental consumption of even a small quantity of methanol (CH₃OH) fatal or blinding in humans, whereas dilute ethanol causes temporary intoxication?",
          "options": [
            "Methanol freezes blood inside arteries at 37°C",
            "In the liver, methanol is oxidized to methanal (HCHO), which reacts rapidly with cell components, coagulates protoplasm, and destroys the optic nerve",
            "Methanol dissolves calcium from skull bones",
            "Methanol converts hemoglobin into carboxyhemoglobin"
          ],
          "correctIndex": 1,
          "hint": "Recall the toxic liver oxidation product of methanol described in NCERT Chapter 4 (Carbon and its Compounds).",
          "explanation": "Hepatic oxidation converts methanol into methanal (formaldehyde), which coagulates cellular protoplasm and damages the optic nerve, causing blindness and death.",
          "chapter": "Carbon and its Compounds",
          "topic": "Toxicity of Methanol vs Dilute Ethanol",
          "studyTip": "Liver enzymes oxidize methanol into methanal (HCHO), coagulating cellular protoplasm and destroying the optic nerve."
        },
        {
          "id": 24,
          "question": "Which balanced chemical equation accurately represents the formation of insoluble scum when sodium stearate soap (C₁₇H₃₅COONa) is used in hard water containing dissolved calcium chloride (CaCl₂)?",
          "options": [
            "C₁₇H₃₅COONa + CaCl₂ → C₁₇H₃₅COOCl + CaNaCl",
            "2C₁₇H₃₅COONa(aq) + CaCl₂(aq) → (C₁₇H₃₅COO)₂Ca(s)↓ + 2NaCl(aq)",
            "C₁₇H₃₅COONa + CaCl₂ → CaCO₃(s) + C₁₇H₃₅Cl + NaCl",
            "2C₁₇H₃₅COONa + CaCl₂ → CaH₂ + 2CO₂ + 2NaCl"
          ],
          "correctIndex": 1,
          "hint": "Divalent Ca²⁺ pairs with two stearate anions (C₁₇H₃₅COO⁻) to form an insoluble calcium soap precipitate.",
          "explanation": "Two stearate ions precipitate with one Ca²⁺ ion as insoluble calcium stearate scum, consuming soap before any lather can form.",
          "chapter": "Carbon and its Compounds",
          "topic": "Calcium Stearate Scum Precipitation Equation",
          "studyTip": "Divalent Ca²⁺ precipitates two stearate anions together as insoluble (C₁₇H₃₅COO)₂Ca scum in hard water."
        },
        {
          "id": 25,
          "question": "When methane (CH₄) reacts with excess chlorine gas in the presence of diffused sunlight, chlorine atoms sequentially replace hydrogen atoms one by one. What is the final fully substituted product at the end of this chain of reactions?",
          "options": [
            "Chloromethane (CH₃Cl)",
            "Dichloromethane (CH₂Cl₂)",
            "Trichloromethane / chloroform (CHCl₃)",
            "Tetrachloromethane / carbon tetrachloride (CCl₄)"
          ],
          "correctIndex": 3,
          "hint": "All four C-H bonds of methane are eventually replaced by C-Cl bonds in excess chlorine.",
          "explanation": "Sequential substitution proceeds CH₄ → CH₃Cl → CH₂Cl₂ → CHCl₃ → CCl₄, ending at tetrachloromethane (CCl₄).",
          "chapter": "Carbon and its Compounds",
          "topic": "Exhaustive Photochemical Chlorination of Methane",
          "studyTip": "In excess Cl₂ under UV sunlight, step-by-step substitution continues all the way to tetrachloromethane (CCl₄)."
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
          "question": "How does the mode of food intake in Paramoecium differ structurally from that in Amoeba, even though both are unicellular heterotrophic organisms?",
          "options": [
            "Paramoecium absorbs dissolved sugars across its entire pellicle, whereas Amoeba uses cilia",
            "Amoeba uses temporary finger-like pseudopodia anywhere on its cell surface to engulf food into a food vacuole, whereas Paramoecium has a definite cell shape and uses coordinated hair-like cilia covering its surface to sweep food to a specific oral spot",
            "Paramoecium digests food extracellularly outside its body, whereas Amoeba uses chloroplasts",
            "Both engulf food exclusively through a permanent mouth pore at the anterior tip"
          ],
          "correctIndex": 1,
          "hint": "Contrast temporary pseudopodial engulfment on a flexible cell membrane against ciliary sweeping toward a fixed cytostome.",
          "explanation": "Amoeba extends temporary pseudopodia from any point on its changing cell surface, while Paramoecium maintains a fixed shape and directs food particles to a specific ingestion site using cilia.",
          "chapter": "Life Processes",
          "topic": "Food Ingestion in Paramoecium vs Amoeba",
          "studyTip": "Amoeba extends temporary pseudopodia anywhere, whereas fixed-shape Paramoecium sweeps food via cilia to an oral groove."
        },
        {
          "id": 2,
          "question": "Which option accurately pairs each human digestive enzyme with its secretory gland, active pH environment, and catalytic product?",
          "options": [
            "Pepsin: Pancreas, alkaline pH, fatty acids; Trypsin: Stomach, acidic pH, maltose",
            "Pepsin: Gastric glands, acidic pH, peptones/proteoses; Trypsin: Pancreas, alkaline pH, peptides; Lipase: Pancreas/intestinal juice, alkaline pH, fatty acids and glycerol",
            "Salivary amylase: Liver, acidic pH, amino acids; Lipase: Gastric glands, neutral pH, glucose",
            "Trypsin: Salivary glands, neutral pH, glycerol; Pepsin: Small intestine, alkaline pH, amino acids"
          ],
          "correctIndex": 1,
          "hint": "Stomach enzymes require acidic HCl, whereas pancreatic and intestinal enzymes operate in alkaline bile-neutralized chyme.",
          "explanation": "Gastric pepsin initiates protein breakdown in acidic gastric juice, while pancreatic trypsin and lipase digest proteins and emulsified fats respectively in the alkaline small intestine.",
          "chapter": "Life Processes",
          "topic": "Gland, Optimum pH & Products of Digestive Enzymes",
          "studyTip": "Match acidic gastric pepsin (proteins → peptones) vs alkaline pancreatic trypsin and lipase in the small intestine."
        },
        {
          "id": 3,
          "question": "During cellular respiration, energy released from glucose breakdown is used immediately to synthesize ATP from ADP and inorganic phosphate (Pᵢ). How much energy is released when the terminal phosphate linkage in ATP is broken using water, and which cellular processes depend on it?",
          "options": [
            "3.05 kJ/mol; exclusively passive osmosis in roots",
            "30.5 kJ/mol; endothermic cellular processes including muscle contraction, protein synthesis, and conduction of nervous impulses",
            "305 kJ/mol; only extracellular digestion in the stomach",
            "0.305 kJ/mol; stomatal closing by evaporation"
          ],
          "correctIndex": 1,
          "hint": "Recall the exact standard bond-hydrolysis energy figure quoted for ATP in NCERT Chapter 5 (Life Processes).",
          "explanation": "Hydrolysis of ATP's terminal phosphate bond releases 30.5 kJ/mol of energy to drive energy-requiring cellular work such as muscle contraction, macromolecule synthesis, and nerve impulse conduction.",
          "chapter": "Life Processes",
          "topic": "ATP Hydrolysis Energy Value (30.5 kJ/mol)",
          "studyTip": "Breaking ATP's terminal phosphate bond releases 30.5 kJ/mol to drive muscle contraction, protein synthesis, and nerve signaling."
        },
        {
          "id": 4,
          "question": "How does the net direction of gas exchange across green plant leaves change between dark nighttime conditions and bright daytime sunlight?",
          "options": [
            "At night, O₂ release dominates; during the day, CO₂ release dominates",
            "At night, photosynthesis stops so CO₂ elimination is the major net exchange; during the day, CO₂ generated in respiration is used up for photosynthesis so O₂ release is the major net event",
            "Plants absorb O₂ and release CO₂ exclusively at noon",
            "Stomata remain hermetically sealed both day and night in all mesophytes"
          ],
          "correctIndex": 1,
          "hint": "Respiration runs continuously 24 hours a day, whereas photosynthesis occurs only in light and consumes CO₂ faster than respiration produces it.",
          "explanation": "Without light at night, respiratory CO₂ diffuses out; in daylight, photosynthetic CO₂ fixation exceeds respiratory CO₂ output, resulting in net oxygen evolution.",
          "chapter": "Life Processes",
          "topic": "Day vs Night Net Leaf Gas Exchange",
          "studyTip": "Respiration emits CO₂ continuously, while bright daytime photosynthesis outpaces respiration to yield net O₂ release."
        },
        {
          "id": 5,
          "question": "Normal human arterial blood pressure is approximately 120 / 80 mm Hg. What do the two readings represent physically, and what vascular change directly causes hypertension (high blood pressure)?",
          "options": [
            "120 mm Hg is atrial relaxation pressure and 80 mm Hg is venous pressure; caused by dilation of veins",
            "120 mm Hg is systolic pressure during ventricular contraction and 80 mm Hg is diastolic pressure during ventricular relaxation; hypertension is caused by constriction of arterioles increasing resistance to blood flow",
            "120 mm Hg is pulmonary pressure and 80 mm Hg is lymphatic pressure; caused by excess platelets",
            "Both numbers measure blood pressure inside the vena cava"
          ],
          "correctIndex": 1,
          "hint": "Ventricular systole generates peak arterial pressure, while arteriole narrowing increases peripheral vascular resistance.",
          "explanation": "Systolic pressure (120 mm Hg) occurs during ventricular contraction and diastolic pressure (80 mm Hg) during relaxation; narrowed arterioles elevate resistance and can lead to artery rupture and internal bleeding.",
          "chapter": "Life Processes",
          "topic": "Systolic vs Diastolic Pressure & Hypertension",
          "studyTip": "Ventricle contraction creates 120 mm Hg systolic pressure; narrowed arterioles raise flow resistance, causing hypertension."
        },
        {
          "id": 6,
          "question": "What immediate physiological crisis occurs if a patient suffers a severe drop in circulating blood platelets following an infection?",
          "options": [
            "Red blood cells lose all hemoglobin immediately",
            "Blood fails to clot at sites of vascular injury, causing prolonged blood loss and a drop in pressure that reduces the pumping efficiency of the circulatory system",
            "White blood cells digest healthy arterial walls",
            "Lymphatic vessels stop absorbing digested fats in the intestine"
          ],
          "correctIndex": 1,
          "hint": "Platelets circulate throughout the body and plug leaks by clotting blood at points of injury.",
          "explanation": "Without platelets to initiate clot formation at injured vessels, continuous leakage lowers systemic blood pressure and impairs cardiac pumping efficiency.",
          "chapter": "Life Processes",
          "topic": "Role of Blood Platelets in Clotting & Pressure",
          "studyTip": "Platelets seal damaged blood vessels; low platelet counts prevent clotting, causing leaks that drop circulatory pressure."
        },
        {
          "id": 7,
          "question": "Which two physiological parameters directly regulate how much water is reabsorbed as glomerular filtrate passes along a human nephron tubule?",
          "options": [
            "Heart rate and lung tidal volume",
            "How much excess water is present in the body and how much dissolved waste needs to be excreted",
            "Blood platelet count and bile secretion rate",
            "Ambient air temperature and salivary amylase concentration"
          ],
          "correctIndex": 1,
          "hint": "Osmoregulation balances body hydration against the minimum water needed to flush dissolved urea and salts.",
          "explanation": "Tubular water reabsorption adjusts dynamically according to the body's hydration state and the solute load requiring excretion.",
          "chapter": "Life Processes",
          "topic": "Physiological Control of Nephron Water Reabsorption",
          "studyTip": "Renal tubules adjust water reabsorption dynamically based on excess body water and dissolved waste load."
        },
        {
          "id": 8,
          "question": "Trace the exact intracellular sequence of signal transmission within a single neuron from stimulus detection to chemical release at the synapse:",
          "options": [
            "Axon terminal → Axon → Cell body → Dendritic tip",
            "Dendritic tip (creates electrical impulse) → Cell body (cyton) → Axon → Axon terminal (releases neurotransmitters)",
            "Cell body → Myelin sheath → Dendrite → Nucleus",
            "Synapse → Axon → Dendrite → Receptor"
          ],
          "correctIndex": 1,
          "hint": "Information is acquired at the branched dendritic tips and travels down the long axon to its nerve endings.",
          "explanation": "A chemical stimulus at a dendritic tip triggers an electrical impulse that propagates through the cell body and along the axon to release neurotransmitters at the axon terminal.",
          "chapter": "Control and Coordination",
          "topic": "Intracellular Nerve Impulse Pathway in a Neuron",
          "studyTip": "Trace signal direction cleanly: dendritic tip → cell body (cyton) → axon → axon terminal synapse."
        },
        {
          "id": 9,
          "question": "Why did spinal reflex arcs evolve in animals despite the presence of a complex thinking brain?",
          "options": [
            "The brain is completely disconnected from sensory nerves in the skin",
            "Thinking in the cerebral cortex involves complex interactions across dense neural networks and is too slow to prevent severe burns or injury from sudden hazards",
            "Spinal neurons consume zero ATP energy",
            "Reflex arcs allow animals to see in total darkness"
          ],
          "correctIndex": 1,
          "hint": "Compare the speed of a direct local spinal connection against multi-neuron cognitive processing in the brain.",
          "explanation": "Routing input nerves directly to output nerves in the spinal cord produces rapid protective responses before slower cognitive processing in the brain can occur.",
          "chapter": "Control and Coordination",
          "topic": "Why Spinal Reflex Arcs Bypass Slow Brain Thinking",
          "studyTip": "Direct spinal input-to-output wiring cuts reaction latency to prevent burns before slow cortical processing finishes."
        },
        {
          "id": 10,
          "question": "Which anatomical structures protect the delicate central nervous system (brain and spinal cord) against physical impact and mechanical shock?",
          "options": [
            "Rib cage and sternum for both brain and spinal cord",
            "The brain sits inside a bony cranium (skull) cushioned by a fluid-filled balloon (meninges/cerebrospinal fluid), while the spinal cord is protected inside the bony vertebral column (backbone)",
            "Cartilaginous rings around the brain and smooth muscle around the spinal cord",
            "Pericardial membrane around the brain and pleural fluid around the spine"
          ],
          "correctIndex": 1,
          "hint": "Feel the hard bony coverings around your head and down the center of your back.",
          "explanation": "The bony cranium plus shock-absorbing cerebrospinal fluid shields the brain, while the segmented bony vertebral column houses and protects the spinal cord.",
          "chapter": "Control and Coordination",
          "topic": "Cranial, CSF & Vertebral Protection of CNS",
          "studyTip": "Bone (skull and vertebral column) plus fluid-filled cerebrospinal cushioning safeguard soft brain and spinal cord tissues."
        },
        {
          "id": 11,
          "question": "Which pairing accurately contrasts the physiological effects of gibberellins and abscisic acid (ABA) in higher plants?",
          "options": [
            "Gibberellins induce leaf wilting; abscisic acid promotes rapid stem elongation",
            "Gibberellins help in the growth of the stem (internode elongation), whereas abscisic acid inhibits growth and causes wilting of leaves",
            "Both inhibit cell division in fruits and seeds",
            "Gibberellins close stomata during drought; abscisic acid triggers phototropism"
          ],
          "correctIndex": 1,
          "hint": "Gibberellins act alongside auxins as growth promoters, whereas abscisic acid is the primary growth-inhibiting stress hormone.",
          "explanation": "Gibberellins stimulate stem elongation, whereas abscisic acid acts as a growth inhibitor that triggers stomatal closure and leaf wilting under stress.",
          "chapter": "Control and Coordination",
          "topic": "Gibberellins Stem Growth vs Abscisic Acid Stress",
          "studyTip": "Gibberellins partner with auxins to elongate stems, whereas abscisic acid acts as a stress inhibitor triggering leaf wilting."
        },
        {
          "id": 12,
          "question": "How does chemical coordination via hormones differ fundamentally from electrical coordination via nerve impulses in multicellular animals?",
          "options": [
            "Electrical impulses reach every cell in the body continuously, whereas hormones travel only along axons",
            "Electrical impulses reach only cells connected by nervous tissue and require reset time before firing again, whereas hormones diffuse via blood to reach all cells steadily and persistently, though slower to act",
            "Hormones travel faster than electrical impulses",
            "Nervous tissue uses blood plasma to conduct impulses"
          ],
          "correctIndex": 1,
          "hint": "Compare targeted, rapid, transient nerve wiring against widespread, slower, sustained bloodstream signaling.",
          "explanation": "Nerve impulses are fast and localized to innervated cells with refractory recovery periods, whereas blood-borne hormones provide broad, sustained systemic regulation.",
          "chapter": "Control and Coordination",
          "topic": "Electrical Nerve Signaling vs Hormonal Coordination",
          "studyTip": "Nerve signals hit wired targets fast but briefly; blood-borne hormones diffuse broadly for steady, sustained control."
        },
        {
          "id": 13,
          "question": "Why do subtle variations inevitably arise during DNA replication in dividing cells, and what happens if a newly generated DNA copy is so severely altered that it cannot work with the inherited cellular apparatus?",
          "options": [
            "DNA polymerase intentionally deletes half the genes; the cell becomes a virus",
            "Because no biochemical reaction is 100% reliable, minor copying variations occur; however, extreme DNA alterations incompatible with existing cellular machinery cause the newborn cell to die",
            "Variations occur only when cells are exposed to X-rays; severe mutations always create superior organisms",
            "Ribosomes rewrite DNA after cell division finishes"
          ],
          "correctIndex": 1,
          "hint": "Biochemical reactions have small error rates, and severe incompatibility with cytoplasmic machinery is lethal.",
          "explanation": "Imperfect biochemical copying introduces subtle genetic variations, whereas drastic changes that disrupt essential cellular functions result in cell death.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "DNA Copying Variations vs Fatal Incompatibility",
          "studyTip": "Imperfect replication generates minor adaptive variation, while drastic errors incompatible with cell machinery kill the daughter cell."
        },
        {
          "id": 14,
          "question": "Which combination of advantages explains why horticulturalists propagate banana, orange, rose, and jasmine via vegetative methods (cutting, layering, or grafting) rather than seeds?",
          "options": [
            "These plants produce toxic seeds; vegetative plants require no sunlight",
            "These plants have lost the capacity to produce viable seeds, vegetatively propagated plants bear flowers and fruits earlier than seed-grown plants, and all offspring remain genetically identical to the parent",
            "Vegetative propagation induces rapid genetic mutations in every generation",
            "Seeds of rose and banana can germinate only in saltwater"
          ],
          "correctIndex": 1,
          "hint": "Think about seedless crops, speed to flowering/fruiting, and preserving desirable parent traits.",
          "explanation": "Vegetative propagation enables cultivation of seedless varieties, accelerates flowering/fruiting, and preserves exact parental characteristics.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Advantages of Vegetative Propagation",
          "studyTip": "Propagate seedless plants (banana, rose), harvest earlier flowers/fruits, and preserve exact clonal parent traits."
        },
        {
          "id": 15,
          "question": "When a dicot seed germinates underground in total darkness before its first leaves unfold above the soil, what energy source sustains the growing embryo?",
          "options": [
            "Photosynthesis carried out by the radicle in the soil",
            "Stored reserve food inside the cotyledons is mobilized until the plumule emerges above ground and forms green photosynthetic leaves",
            "Absorption of glucose directly from soil humus through the seed coat",
            "Chemosynthesis by root nodule bacteria"
          ],
          "correctIndex": 1,
          "hint": "Cotyledons serve as the seed's built-in nutrient pantry during early germination.",
          "explanation": "Reserve nutrients packed in the cotyledons fuel respiration and growth of the radicle and plumule until green leaves emerge into sunlight.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Cotyledon Nutrition During Underground Germination",
          "studyTip": "Before green leaves reach sunlight, stored nutrients inside cotyledons power embryo respiration and early growth."
        },
        {
          "id": 16,
          "question": "Why does sexual maturation of reproductive tissues in humans occur gradually during adolescence rather than immediately during early childhood?",
          "options": [
            "Reproductive organs are absent at birth and form only at age 15",
            "During early childhood, bodily energy and resources are directed primarily toward general somatic growth to reach adult body size; as somatic growth slows down, reproductive tissues mature",
            "Pituitary hormones are inactive until bones stop growing completely",
            "Chromosomes duplicate only during teenage years"
          ],
          "correctIndex": 1,
          "hint": "Growing organisms allocate resources first to building overall body size before investing in reproductive maturity.",
          "explanation": "General body growth takes priority in childhood so the individual attains adequate size and physiological capacity before reproductive maturation begins at puberty.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Timing of Adolescent Sexual Maturation",
          "studyTip": "Childhood prioritizes overall somatic growth before reallocating energy toward reproductive tissue maturation at puberty."
        },
        {
          "id": 17,
          "question": "How are human male gametes (sperm) and female gametes (ova) structurally adapted to their respective functions in sexual reproduction?",
          "options": [
            "Sperm are large and stationary with heavy yolk; ova are tiny with long flagella",
            "Sperm are tiny, motile cells with a long tail to swim toward the female germ cell, whereas ova are large, non-motile cells containing rich nutrient stores to nourish the early embryo",
            "Both sperm and ova are flagellated and swim actively in the uterus",
            "Ova contain 46 chromosomes while sperm contain 23 chromosomes"
          ],
          "correctIndex": 1,
          "hint": "One gamete is specialized for active locomotion; the other is specialized for nutrient storage.",
          "explanation": "Motile sperm are streamlined for travel to the oviduct, while nutrient-dense ova support initial embryonic divisions prior to implantation.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Motile Sperm vs Nutrient-Rich Ovum Adaptations",
          "studyTip": "Flagellated sperm maximize travel efficiency, while large non-motile ova store cytoplasm/nutrients for the early zygote."
        },
        {
          "id": 18,
          "question": "Which classification accurately separates bacterial sexually transmitted diseases (STDs) from viral sexually transmitted diseases?",
          "options": [
            "Bacterial STDs: HIV-AIDS and Warts; Viral STDs: Gonorrhea and Syphilis",
            "Bacterial STDs: Gonorrhea and Syphilis; Viral STDs: Warts and HIV-AIDS",
            "Bacterial STDs: Malaria and Kala-azar; Viral STDs: Syphilis and Gonorrhea",
            "All STDs are caused by protozoans"
          ],
          "correctIndex": 1,
          "hint": "Recall the exact four STDs listed in NCERT Class 10 Chapter 7 (How do Organisms Reproduce?).",
          "explanation": "Gonorrhea and syphilis are bacterial infections, whereas genital warts and HIV-AIDS are viral infections transmitted through sexual contact.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Bacterial vs Viral Sexually Transmitted Diseases",
          "studyTip": "Group gonorrhea and syphilis cleanly under bacterial STDs, and genital warts and HIV-AIDS under viral STDs."
        },
        {
          "id": 19,
          "question": "A tall pea plant of unknown genotype is crossed with a homozygous dwarf pea plant (tt). Out of 120 offspring raised, 62 are tall and 58 are dwarf. What is the genotype of the tall parent, and what percentage of the tall offspring are homozygous dominant (TT)?",
          "options": [
            "TT; 50%",
            "Tt; 0%",
            "Tt; 25%",
            "Tt; 50%"
          ],
          "correctIndex": 1,
          "hint": "A 1 : 1 tall-to-dwarf test-cross ratio identifies the parent as Tt; write out the Punnett square of Tt × tt and inspect the genotypes of the tall progeny.",
          "explanation": "Crossing Tt × tt produces 50% Tt (tall) and 50% tt (dwarf). Because the dwarf parent contributes only t alleles, every single tall offspring is heterozygous (Tt), so 0% are homozygous dominant (TT).",
          "chapter": "Heredity and Evolution",
          "topic": "Monohybrid Test Cross Offspring Genotype",
          "studyTip": "In Tt × tt, every tall offspring receives a recessive t from the dwarf parent—meaning 100% are Tt and 0% are TT."
        },
        {
          "id": 20,
          "question": "In Mendel's dihybrid cross (RRYY × rryy), how many distinct genotypes appear among the 16 squares of the F₂ Punnett square, and what fraction of the F₂ plants are homozygous for both traits (RRYY, RRyy, rrYY, or rryy)?",
          "options": [
            "4 distinct genotypes; 1/16",
            "9 distinct genotypes; 4/16 (or 1/4)",
            "9 distinct genotypes; 2/16 (or 1/8)",
            "16 distinct genotypes; 9/16"
          ],
          "correctIndex": 1,
          "hint": "Multiply the 3 genotypes of seed shape (RR, Rr, rr) by the 3 genotypes of seed color (YY, Yy, yy), and count the 4 corner double-homozygotes.",
          "explanation": "Independent assortment yields 3 × 3 = 9 distinct genotypes in F₂, and the four double-homozygous genotypes (RRYY, RRyy, rrYY, rryy) each occur once out of 16, totaling 4/16 = 1/4.",
          "chapter": "Heredity and Evolution",
          "topic": "Counting Dihybrid F₂ Genotypes & Homozygotes",
          "studyTip": "Multiply 3 × 3 genotypes to get 9 total combinations; four double-homozygotes appear at 1/16 each (4/16 = 1/4 total)."
        },
        {
          "id": 21,
          "question": "Why do somatic cells of sexually reproducing organisms carry two copies (a homologous pair) of every chromosome, whereas mature gametes carry only a single set of chromosomes?",
          "options": [
            "One chromosome of each pair dissolves during puberty",
            "Each parent contributes one set of chromosomes to the zygote; during germ-cell formation, meiosis separates each homologous pair so each gamete receives only one chromosome from each pair, keeping chromosome count constant across generations",
            "Gametes contain only cytoplasmic DNA",
            "Somatic cells duplicate chromosomes every time they respire"
          ],
          "correctIndex": 1,
          "hint": "Meiotic segregation of homologous pairs ensures that fusing two gametes restores—rather than doubles—the diploid chromosome number.",
          "explanation": "Separating one member of each chromosome pair into gametes halves the chromosome number so fertilization restores the exact species-specific diploid complement.",
          "chapter": "Heredity and Evolution",
          "topic": "Homologous Chromosome Segregation in Gametes",
          "studyTip": "Meiosis separates one chromosome from each pair into gametes so fertilization preserves constant species chromosome count."
        },
        {
          "id": 22,
          "question": "In garden peas, round seed (R) is completely dominant over wrinkled seed (r). When two heterozygous round-seeded plants (Rr × Rr) are crossed, 400 F₂ seeds are collected. Approximately how many of these 400 seeds carry at least one recessive r allele?",
          "options": [
            "100 seeds",
            "200 seeds",
            "300 seeds",
            "400 seeds"
          ],
          "correctIndex": 2,
          "hint": "Write the F₂ genotypic ratio (1 RR : 2 Rr : 1 rr) and add the proportions of both Rr and rr.",
          "explanation": "In Rr × Rr, 1/4 are RR, 2/4 are Rr, and 1/4 are rr. Both Rr and rr carry at least one r allele, accounting for 3/4 × 400 = 300 seeds.",
          "chapter": "Heredity and Evolution",
          "topic": "Counting Recessive Allele Carriers in F₂",
          "studyTip": "Sum both heterozygotes (Rr, 2/4) and homozygous recessives (rr, 1/4) to get 3/4 carrying at least one r allele."
        },
        {
          "id": 23,
          "question": "Why does a natural pond or lake remain clean and self-sustaining without human intervention, whereas a home glass aquarium requires periodic water cleaning and an oxygen aerator?",
          "options": [
            "Pond water contains dissolved chlorine that sterilizes waste",
            "A natural pond is a complete, self-sustaining ecosystem containing diverse decomposers (bacteria and fungi) that recycle organic wastes, whereas an artificial aquarium lacks a complete decomposer community and natural circulation",
            "Aquarium fish excrete ten times more urea than pond fish",
            "Glass walls block all visible light from reaching aquarium plants"
          ],
          "correctIndex": 1,
          "hint": "Compare a complete natural ecosystem with decomposers against an incomplete artificial ecosystem.",
          "explanation": "Natural ponds possess balanced populations of producers, consumers, and decomposers that break down waste and recycle nutrients, whereas artificial aquariums lack self-sustaining decomposer cycles.",
          "chapter": "Our Environment",
          "topic": "Natural Pond vs Artificial Aquarium Sustainability",
          "studyTip": "Natural ponds include complete decomposer food webs that recycle wastes, unlike artificial aquariums needing manual cleaning."
        },
        {
          "id": 24,
          "question": "In the four-step aquatic food chain: Algae → Aquatic Insect Larvae → Small Minnow → Kingfisher Bird, which organism occupies the third trophic level and functions as a secondary consumer?",
          "options": [
            "Algae",
            "Aquatic insect larvae",
            "Small minnow",
            "Kingfisher bird"
          ],
          "correctIndex": 2,
          "hint": "Producers occupy trophic level 1, primary consumers occupy trophic level 2, and secondary consumers occupy trophic level 3.",
          "explanation": "Algae (1st trophic level, producer) → Insect larvae (2nd trophic level, primary consumer) → Small minnow (3rd trophic level, secondary consumer) → Kingfisher (4th trophic level, tertiary consumer).",
          "chapter": "Our Environment",
          "topic": "Identifying Trophic Levels in Aquatic Food Chains",
          "studyTip": "Count carefully: Producer = 1st, Primary consumer = 2nd, Secondary consumer = 3rd trophic level (small minnow)."
        },
        {
          "id": 25,
          "question": "What landmark international agreement was forged under the United Nations Environment Programme (UNEP) in 1987 to protect the stratospheric ozone layer, and what binding action did it mandate?",
          "options": [
            "Kyoto Protocol; banned all nitrogen fertilizers",
            "Montreal Protocol; mandated freezing CFC production at 1986 levels and phasing out CFCs in refrigeration and fire extinguishers",
            "Paris Accord; required replacing all paper cups with clay cups",
            "Geneva Convention; banned nuclear reactors globally"
          ],
          "correctIndex": 1,
          "hint": "Recall the 1987 UNEP treaty named after a Canadian city that targeted chlorofluorocarbons.",
          "explanation": "Under the 1987 UNEP Montreal Protocol, nations agreed to freeze CFC production at 1986 levels and mandate CFC-free refrigerators worldwide to halt ozone depletion.",
          "chapter": "Our Environment",
          "topic": "1987 UNEP Montreal Protocol on CFCs",
          "studyTip": "The 1987 Montreal Protocol froze CFC production at 1986 levels globally to protect stratospheric ozone."
        }
      ]
    }
  ],
  "7": [
    {
      "id": "math",
      "title": "Mathematics",
      "questionCount": 25,
      "questions": [
        {
          "id": 1,
          "question": "If the HCF of 657 and 963 is expressible in the form 657x + 963(-15), what is the value of x?",
          "options": [
            "20",
            "22",
            "24",
            "26"
          ],
          "correctIndex": 1,
          "hint": "Use Euclid's Division Algorithm to find HCF(657, 963) first, then equate it to the linear combination.",
          "explanation": "963 = 657(1) + 306; 657 = 306(2) + 45; 306 = 45(6) + 36; 45 = 36(1) + 9; 36 = 9(4) + 0. Thus, HCF = 9. Setting 657x - 14445 = 9 → 657x = 14454 → x = 22.",
          "chapter": "Real Numbers",
          "topic": "HCF Linear Combination via Euclid's Algorithm",
          "studyTip": "Find HCF(657, 963) = 9 first via Euclid's steps, then solve the single-variable linear equation for x."
        },
        {
          "id": 2,
          "question": "Let p be a prime number and k be a positive integer. If p divides k², which of the following statements is NOT necessarily true?",
          "options": [
            "p divides k",
            "p² divides k²",
            "p³ divides k³",
            "p² divides k"
          ],
          "correctIndex": 3,
          "hint": "Apply the Fundamental Theorem of Arithmetic to the prime factorization of k.",
          "explanation": "If p | k², then p must appear in the prime factorization of k at least once (p | k). Therefore, p² | k² and p³ | k³ are guaranteed. However, if k = p, p² does not divide k.",
          "chapter": "Real Numbers",
          "topic": "Prime Divisibility Theorem on Squares",
          "studyTip": "If prime p divides k², then p divides k (and pⁿ divides kⁿ), though k = p shows p² need not divide k."
        },
        {
          "id": 3,
          "question": "If α and β are the zeroes of the quadratic polynomial f(x) = x² - p(x + 1) - c, then what is the value of (α + 1)(β + 1)?",
          "options": [
            "1 - c",
            "c - 1",
            "1 + c",
            "-c"
          ],
          "correctIndex": 0,
          "hint": "Rewrite f(x) in standard quadratic form ax² + bx + c = 0 before finding the sum and product of zeroes.",
          "explanation": "f(x) = x² - px - (p + c). Here, α + β = p and αβ = -(p + c). Expanding (α + 1)(β + 1) = αβ + (α + β) + 1 = -p - c + p + 1 = 1 - c.",
          "chapter": "Polynomials",
          "topic": "Expanding Non-Standard Quadratic Coefficients",
          "studyTip": "Rewrite f(x) = x² - px - (p + c) cleanly before extracting Vieta's sum and product of zeroes."
        },
        {
          "id": 4,
          "question": "For what value of k does the system of linear equations (k - 3)x + 3y = k and kx + ky = 12 have infinitely many solutions?",
          "options": [
            "6",
            "-6",
            "3",
            "0"
          ],
          "correctIndex": 0,
          "hint": "Use the condition a₁/a₂ = b₁/b₂ = c₁/c₂ and verify that k satisfies both resulting equations simultaneously.",
          "explanation": "(k - 3)/k = 3/k = k/12. From 3/k = k/12 → k² = 36 → k = ± 6. Checking (k - 3)/k = 3/k → k - 3 = 3 → k = 6. (k = -6 gives (-9)/(-6) ≠ 3/(-6)).",
          "chapter": "Pair of Linear Equations",
          "topic": "Consistent Verification of Infinite Solutions",
          "studyTip": "After solving b₁/b₂ = c₁/c₂ for k = ±6, substitute both candidates back into a₁/a₂ to reject k = -6."
        },
        {
          "id": 5,
          "question": "If the roots of the equation (b - c)x² + (c - a)x + (a - b) = 0 are equal, then which of the following relations holds true?",
          "options": [
            "2b = a + c",
            "b² = ac",
            "2a = b + c",
            "a + b + c = 0"
          ],
          "correctIndex": 0,
          "hint": "Notice that x = 1 is always a root of this quadratic equation.",
          "explanation": "Substituting x = 1 gives (b - c) + (c - a) + (a - b) = 0, so 1 is a root. Since roots are equal, both roots are 1. Product of roots = 1 × 1 = (a - b)/(b - c) → b - c = a - b → 2b = a + c.",
          "chapter": "Quadratic Equations",
          "topic": "Unit Root Recognition for Equal Roots",
          "studyTip": "Notice coefficients (b - c) + (c - a) + (a - b) sum to 0, making x = 1 a root and forcing product c/a = 1."
        },
        {
          "id": 6,
          "question": "In an Arithmetic Progression, the sum of the first p terms is q and the sum of the first q terms is p (p ≠ q). What is the sum of the first (p + q) terms?",
          "options": [
            "p + q",
            "0",
            "-(p + q)",
            "pq"
          ],
          "correctIndex": 2,
          "hint": "Set up two equations using Sₙ = n/2[2a + (n - 1)d] and subtract them to isolate the common difference d.",
          "explanation": "p/2[2a + (p - 1)d] = q and q/2[2a + (q - 1)d] = p. Subtracting gives 2a(p - q) + d[p² - q² - (p - q)] = 2(q - p). Dividing by (p - q) yields 2a + (p + q - 1)d = -2. Therefore, S_p+q = (p+q)/2[-2] = -(p + q).",
          "chapter": "Arithmetic Progressions",
          "topic": "Symmetric Sum Relation S_p = q, S_q = p",
          "studyTip": "Subtract S_p - S_q and divide by (p - q) to reach 2a + (p + q - 1)d = -2, giving S_{p+q} = -(p + q)."
        },
        {
          "id": 7,
          "question": "In Δ ABC, D and E are points on sides AB and AC respectively such that DE ∥ BC. If AD = x, DB = x - 2, AE = x + 2, and EC = x - 1, what is the length of AB?",
          "options": [
            "4",
            "6",
            "8",
            "10"
          ],
          "correctIndex": 1,
          "hint": "Apply Basic Proportionality Theorem (AD/DB = AE/EC) to solve for x, then add AD + DB.",
          "explanation": "x/(x - 2) = (x + 2)/(x - 1) → x(x - 1) = (x - 2)(x + 2) → x² - x = x² - 4 → x = 4. Thus, AB = AD + DB = 4 + (4 - 2) = 6.",
          "chapter": "Triangles",
          "topic": "Thales' Theorem Segment Length",
          "studyTip": "Equate AD/DB = AE/EC to find x = 4, then sum AD + DB carefully rather than stopping at x."
        },
        {
          "id": 8,
          "question": "In Δ ABC and Δ DEF, ∠ B = ∠ E, ∠ F = ∠ C, and AB = 3DE. Then the two triangles are:",
          "options": [
            "Congruent but not similar",
            "Similar but not congruent",
            "Neither congruent nor similar",
            "Congruent as well as similar"
          ],
          "correctIndex": 1,
          "hint": "Check the AA similarity criterion first, then compare side ratios for congruence.",
          "explanation": "By AA criterion, Δ ABC ~ Δ DEF. However, since AB/DE = 3 ≠ 1, the corresponding sides are not equal, so they are not congruent.",
          "chapter": "Triangles",
          "topic": "Distinguishing Similarity vs Congruence",
          "studyTip": "Two matching angles guarantee AA similarity, whereas unequal side ratio AB/DE = 3 rules out congruence."
        },
        {
          "id": 9,
          "question": "The line segment joining the points A(3, -2) and B(-7, 4) is trisected at points P and Q (P is nearer to A). If P also lies on the line 2x - y + k = 0, find the value of k.",
          "options": [
            "-4/3",
            "2/3",
            "-2/3",
            "4/3"
          ],
          "correctIndex": 1,
          "hint": "Point P divides AB internally in the ratio 1:2.",
          "explanation": "Coordinates of P = ((1(-7) + 2(3))/3, (1(4) + 2(-2))/3) = (-1/3, 0). Substituting into the line equation: 2(-1/3) - 0 + k = 0 → -2/3 + k = 0 → k = 2/3.",
          "chapter": "Coordinate Geometry",
          "topic": "Trisection Section Formula & Linear Membership",
          "studyTip": "Point P nearer A splits AB in ratio 1:2; find P(-1/3, 0) first before plugging into 2x - y + k = 0."
        },
        {
          "id": 10,
          "question": "If the centroid of a triangle formed by (7, x), (y, -6), and (9, 10) is at (6, 3), what is the value of x + y?",
          "options": [
            "5",
            "7",
            "9",
            "11"
          ],
          "correctIndex": 1,
          "hint": "Centroid coordinates are ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3).",
          "explanation": "(7 + y + 9)/3 = 6 → 16 + y = 18 → y = 2. (x - 6 + 10)/3 = 3 → x + 4 = 9 → x = 5. Thus, x + y = 7.",
          "chapter": "Coordinate Geometry",
          "topic": "Missing Vertex Coordinates from Centroid",
          "studyTip": "Apply centroid averages (x₁ + x₂ + x₃)/3 and (y₁ + y₂ + y₃)/3 independently to find y and x."
        },
        {
          "id": 11,
          "question": "If sinθ + cosθ = √3, then what is the value of tanθ + cotθ?",
          "options": [
            "1",
            "2",
            "√3",
            "3"
          ],
          "correctIndex": 0,
          "hint": "Square both sides of the given equation to find sinθcosθ, then convert tanθ + cotθ into sine and cosine.",
          "explanation": "Squaring gives sin²θ + cos²θ + 2sinθcosθ = 3 → 1 + 2sinθcosθ = 3 → sinθcosθ = 1. Now, tanθ + cotθ = sinθ/cosθ + cosθ/sinθ = (sin²θ + cos²θ)/sinθcosθ = 1/1 = 1.",
          "chapter": "Introduction to Trigonometry",
          "topic": "Sum-to-Product Trig Ratio Identity",
          "studyTip": "Square sinθ + cosθ = √3 to extract sinθ cosθ = 1, then convert tanθ + cotθ into 1/(sinθ cosθ)."
        },
        {
          "id": 12,
          "question": "If secθ + tanθ = p, then sinθ in terms of p is:",
          "options": [
            "(p² + 1)/(p² - 1)",
            "(p² - 1)/(p² + 1)",
            "2p/(p² + 1)",
            "(p² - 1)/2p"
          ],
          "correctIndex": 1,
          "hint": "Use the identity sec²θ - tan²θ = 1 to find secθ - tanθ = 1/p.",
          "explanation": "Adding secθ + tanθ = p and secθ - tanθ = 1/p gives 2secθ = p + 1/p → secθ = (p² + 1)/2p. Subtracting gives 2tanθ = (p² - 1)/p → tanθ = (p² - 1)/2p. Thus, sinθ = tanθ/secθ = (p² - 1)/(p² + 1).",
          "chapter": "Introduction to Trigonometry",
          "topic": "Solving sinθ from secθ + tanθ = p",
          "studyTip": "Pair secθ + tanθ = p with secθ - tanθ = 1/p using sec²θ - tan²θ = 1, then compute sinθ = tanθ / secθ."
        },
        {
          "id": 13,
          "question": "From a point on a bridge across a river, the angles of depression of the banks on opposite sides of the river are 30° and 45° respectively. If the bridge is at a height of 3 m from the banks, what is the width of the river?",
          "options": [
            "3(√3 - 1) m",
            "3(√3 + 1) m",
            "3√3 m",
            "6 m"
          ],
          "correctIndex": 1,
          "hint": "The bridge divides the river's width into two right triangles sharing the vertical height of 3 m.",
          "explanation": "Let the two segments of the river width be x and y. tan 30° = 3/x → x = 3√3. tan 45° = 3/y → y = 3. Total width = x + y = 3(√3 + 1) m.",
          "chapter": "Applications of Trigonometry",
          "topic": "River Width from Bridge Depression Angles",
          "studyTip": "Split river width into two right triangles sharing bridge height 3 m and add 3 cot 30° + 3 cot 45°."
        },
        {
          "id": 14,
          "question": "Two tangents PA and PB are drawn to a circle with center O from an external point P. If OP is equal to the diameter of the circle, what is the measure of ∠ APB?",
          "options": [
            "30°",
            "45°",
            "60°",
            "90°"
          ],
          "correctIndex": 2,
          "hint": "In right Δ OAP, express sin(∠ APO) using the radius r and hypotenuse OP = 2r.",
          "explanation": "Radius OA = r, and OP = 2r. In right Δ OAP, sin(∠ APO) = OA/OP = r/2r = 1/2 → ∠ APO = 30°. By symmetry, ∠ APB = 2 × 30° = 60°.",
          "chapter": "Circles",
          "topic": "External Tangent Angle When OP Equals Diameter",
          "studyTip": "In right ΔOAP, OP = 2r makes sin(∠APO) = r/(2r) = 1/2 (30°), so ∠APB = 60°."
        },
        {
          "id": 15,
          "question": "A quadrilateral ABCD is drawn to circumscribe a circle. If AB = 12 cm, BC = 15 cm, and CD = 14 cm, then what is the length of AD?",
          "options": [
            "10 cm",
            "11 cm",
            "12 cm",
            "13 cm"
          ],
          "correctIndex": 1,
          "hint": "Opposite sides of a quadrilateral circumscribing a circle subtend supplementary angles and satisfy AB + CD = BC + AD.",
          "explanation": "Using tangent equality from external vertices: AB + CD = BC + AD → 12 + 14 = 15 + AD → 26 = 15 + AD → AD = 11 cm.",
          "chapter": "Circles",
          "topic": "Tangent Sum Property of Circumscribed Quadrilateral",
          "studyTip": "Equal tangents from each vertex always enforce opposite-side sum balance AB + CD = BC + AD."
        },
        {
          "id": 16,
          "question": "A chord of a circle of radius 10 cm subtends a right angle at the center. What is the area of the corresponding major segment? (Use π = 3.14)",
          "options": [
            "285.5 cm²",
            "235.5 cm²",
            "28.5 cm²",
            "314 cm²"
          ],
          "correctIndex": 0,
          "hint": "Area of major segment = Area of circle - Area of minor segment.",
          "explanation": "Area of circle = 3.14 × 10² = 314 cm². Area of minor sector = 90/360 × 314 = 78.5 cm². Area of right triangle = 1/2 × 10 × 10 = 50 cm². Area of minor segment = 78.5 - 50 = 28.5 cm². Area of major segment = 314 - 28.5 = 285.5 cm².",
          "chapter": "Areas Related to Circles",
          "topic": "Major Segment Area via Complement",
          "studyTip": "Find minor segment = minor sector - central triangle first, then subtract from total circle area πr²."
        },
        {
          "id": 17,
          "question": "The hour hand of a clock is 6 cm long. What is the area swept by it between 11:20 AM and 11:55 AM?",
          "options": [
            "5.5 cm²",
            "11 cm²",
            "16.5 cm²",
            "22 cm²"
          ],
          "correctIndex": 0,
          "hint": "The hour hand moves 0.5° per minute (360° in 720 minutes).",
          "explanation": "Time elapsed = 35 minutes. Angle swept θ = 35 × 0.5° = 17.5°. Area = 17.5/360 × 22/7 × 6 × 6 = 17.5/10 × 22/7 = 2.5 × 2.2 = 5.5 cm².",
          "chapter": "Areas Related to Circles",
          "topic": "Clock Hand Swept Sector Area",
          "studyTip": "Remember the hour hand sweeps 360° / 720 min = 0.5° per minute (17.5° in 35 minutes)."
        },
        {
          "id": 18,
          "question": "A solid metallic sphere of radius 10.5 cm is melted and recast into a number of smaller cones, each of radius 3.5 cm and height 3 cm. How many cones are formed?",
          "options": [
            "105",
            "112",
            "126",
            "135"
          ],
          "correctIndex": 2,
          "hint": "Equate the volume of the sphere (4/3π R³) to n times the volume of one cone (1/3π r² h).",
          "explanation": "n = (4/3π (10.5)³)/(1/3π (3.5)² (3)) = (4 × 10.5 × 10.5 × 10.5)/(3.5 × 3.5 × 3) = (4 × 3 × 3 × 10.5)/3 = 12 × 10.5 = 126.",
          "chapter": "Surface Areas and Volumes",
          "topic": "Recasting Sphere into Equal Small Cones",
          "studyTip": "Divide sphere volume (4/3)πR³ by cone volume (1/3)πr²h; π/3 cancels immediately to simplify arithmetic."
        },
        {
          "id": 19,
          "question": "A hemispherical depression is cut out from one face of a cubical wooden block of edge l such that the diameter of the hemisphere is equal to the edge of the cube. What is the total surface area of the remaining solid?",
          "options": [
            "1/4l²(24 + π)",
            "1/4l²(24 - π)",
            "l²(6 + π)",
            "1/2l²(12 + π)"
          ],
          "correctIndex": 0,
          "hint": "Add the curved surface area of the hemisphere to the cube's surface area, then subtract the circular top opening.",
          "explanation": "Radius r = l/2. TSA = 6l² - π r² + 2π r² = 6l² + π(l/2)² = l²(6 + π/4) = 1/4l²(24 + π).",
          "chapter": "Surface Areas and Volumes",
          "topic": "Cube with Hemispherical Depression TSA",
          "studyTip": "Replace the missing circular top patch (-πr²) with the concave hemisphere CSA (+2πr²) for net +πr²."
        },
        {
          "id": 20,
          "question": "If the difference of Mode and Median of a data set is 24, then what is the difference of Median and Mean?",
          "options": [
            "8",
            "12",
            "24",
            "36"
          ],
          "correctIndex": 1,
          "hint": "Use the empirical relationship: Mode = 3Median - 2Mean.",
          "explanation": "Mode - Median = 2Median - 2Mean = 2(Median - Mean). Given 24 = 2(Median - Mean) → Median - Mean = 12.",
          "chapter": "Statistics",
          "topic": "Empirical Relation Between Mean, Median, Mode",
          "studyTip": "Use Mode - Median = 2(Median - Mean) directly derived from Mode = 3 Median - 2 Mean."
        },
        {
          "id": 21,
          "question": "Consider the following frequency distribution:\nClass: 0-5, 5-10, 10-15, 15-20, 20-25\nFrequency: 10, 15, 12, 20, 9\nWhat is the sum of the lower limit of the median class and the upper limit of the modal class?",
          "options": [
            "25",
            "30",
            "35",
            "40"
          ],
          "correctIndex": 1,
          "hint": "Find N/2 using cumulative frequencies to locate the median class, and identify the highest frequency for the modal class.",
          "explanation": "N = 10 + 15 + 12 + 20 + 9 = 66 → N/2 = 33. Cumulative frequencies: 10, 25, 37, 57, 66. Thus, median class is 10-15 (lower limit = 10). Highest frequency is 20, so modal class is 15-20 (upper limit = 20). Sum = 10 + 20 = 30.",
          "chapter": "Statistics",
          "topic": "Identifying Median & Modal Class Limits",
          "studyTip": "Use cumulative frequencies to locate N/2 = 33 in 10–15 (lower limit 10) and peak frequency 20 in 15–20 (upper limit 20)."
        },
        {
          "id": 22,
          "question": "What is the probability that a non-leap year selected at random will contain 53 Sundays?",
          "options": [
            "1/7",
            "2/7",
            "52/365",
            "53/365"
          ],
          "correctIndex": 0,
          "hint": "A non-leap year has 365 days, which is 52 full weeks plus 1 extra day.",
          "explanation": "52 weeks give 52 Sundays. The remaining 1 day can be any of the 7 days of the week. For 53 Sundays, that extra day must be Sunday, giving probability 1/7.",
          "chapter": "Probability",
          "topic": "53 Sundays in a Non-Leap Year",
          "studyTip": "365 days equal 52 complete weeks plus 1 extra weekday, giving a 1/7 chance that extra day is Sunday."
        },
        {
          "id": 23,
          "question": "Two dice are thrown simultaneously. What is the probability that the product of the numbers appearing on the top of the dice is a prime number?",
          "options": [
            "1/6",
            "5/36",
            "7/36",
            "1/9"
          ],
          "correctIndex": 0,
          "hint": "For a product of two positive integers to be prime, one of the numbers must be 1 and the other must be prime.",
          "explanation": "Total outcomes = 36. Favorable pairs: (1,2), (1,3), (1,5), (2,1), (3,1), (5,1) → 6 outcomes. Probability = 6/36 = 1/6.",
          "chapter": "Probability",
          "topic": "Two-Dice Prime Product Outcomes",
          "studyTip": "Only 1 paired with a prime face (2, 3, 5) produces a prime product: 6 favorable outcomes out of 36."
        },
        {
          "id": 24,
          "question": "If the sum of the first n terms of an AP is 3n² + 5n and its m-th term is 164, find the value of m.",
          "options": [
            "26",
            "27",
            "28",
            "29"
          ],
          "correctIndex": 1,
          "hint": "Use aₙ = Sₙ - Sₙ₋₁ to find the general term of the AP.",
          "explanation": "a₁ = S₁ = 3(1) + 5(1) = 8. S₂ = 3(4) + 5(2) = 22 → a₂ = 22 - 8 = 14. So a = 8, d = 6. aₘ = 8 + (m - 1)6 = 164 → 6(m - 1) = 156 → m - 1 = 26 → m = 27.",
          "chapter": "Arithmetic Progressions",
          "topic": "Extracting General Term from Quadratic S_n",
          "studyTip": "Compute a = S₁ and a₂ = S₂ - S₁ cleanly to determine a and d, then solve a_m = 164."
        },
        {
          "id": 25,
          "question": "A quadratic equation ax² + bx + c = 0 has no real roots. If a + b + c < 0, then which of the following MUST be true?",
          "options": [
            "c = 0",
            "c > 0",
            "c < 0",
            "b > 0"
          ],
          "correctIndex": 2,
          "hint": "Since f(x) = ax² + bx + c has no real roots, f(x) never crosses the x-axis, meaning it keeps the same sign for all real x.",
          "explanation": "Because f(x) has no real roots, f(x) is either strictly positive or strictly negative for all x ∈ ℝ. Since f(1) = a + b + c < 0, f(x) < 0 for all x. Evaluating at x = 0 gives f(0) = c < 0.",
          "chapter": "Quadratic Equations",
          "topic": "Sign Invariance of No-Real-Roots Quadratic",
          "studyTip": "With no real roots, f(x) cannot change sign; f(1) = a + b + c < 0 forces f(0) = c < 0."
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
          "question": "An object is placed at a distance of 30 cm in front of a concave mirror of focal length 20 cm. If the object is moved 15 cm closer to the mirror, how does the nature and position of the image change?",
          "options": [
            "From real and inverted at -60 cm to virtual and erect at +60 cm",
            "From real and inverted at -60 cm to real and inverted at -30 cm",
            "From virtual and erect at +60 cm to real and inverted at -60 cm",
            "From real and diminished to virtual and diminished"
          ],
          "correctIndex": 0,
          "hint": "Apply the mirror formula 1/f = 1/v + 1/u for u₁ = -30 cm and u₂ = -15 cm with f = -20 cm.",
          "explanation": "Case 1: 1/v₁ = 1/(-20) - 1/(-30) = -1/60 → v₁ = -60 cm (real, inverted). Case 2: u₂ = -15 cm (between F and P); 1/v₂ = 1/(-20) - 1/(-15) = +1/60 → v₂ = +60 cm (virtual, erect).",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Real-to-Virtual Transition Across Focus of Concave Mirror",
          "studyTip": "With f = -20 cm, moving from u = -30 cm (outside F) to u = -15 cm (inside F) flips the image from real -60 cm to virtual +60 cm."
        },
        {
          "id": 2,
          "question": "A ray of light travels from medium A (refractive index nA = 1.5) into medium B (refractive index nB = 2.0). If the speed of light in medium A is 2 × 10⁸ m/s, what is the speed of light in medium B, and how does the ray bend at the interface?",
          "options": [
            "1.5 × 10⁸ m/s; bends toward the normal",
            "2.67 × 10⁸ m/s; bends away from the normal",
            "1.5 × 10⁸ m/s; bends away from the normal",
            "3 × 10⁸ m/s; passes undeviated"
          ],
          "correctIndex": 0,
          "hint": "nA vA = nB vB = c; light entering an optically denser medium slows down and bends toward the normal.",
          "explanation": "c = 1.5 × (2 × 10⁸) = 3 × 10⁸ m/s. Thus, vB = (3 × 10⁸)/2.0 = 1.5 × 10⁸ m/s. Since nB > nA, it bends toward the normal.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Optical Density Speed Scaling & Refraction Bending",
          "studyTip": "Higher refractive index lowers light speed (n_A v_A = n_B v_B) and bends refracted rays toward the normal."
        },
        {
          "id": 3,
          "question": "Two thin lenses of powers +4.5 D and -2.0 D are placed in contact coaxially. What is the focal length of the combination, and where should an object be placed to obtain a real image of the exact same size as the object?",
          "options": [
            "+40 cm; at 80 cm in front of the combination",
            "+25 cm; at 50 cm in front of the combination",
            "-40 cm; at 80 cm in front of the combination",
            "+40 cm; at 40 cm in front of the combination"
          ],
          "correctIndex": 0,
          "hint": "P_net = P₁ + P₂, f = 100/Pₙet cm, and same-size real image occurs at 2f.",
          "explanation": "P_net = 4.5 - 2.0 = +2.5 D. f = 100/2.5 = +40 cm (converging). Same-size real image is formed at u = 2f = 80 cm.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Combined Lens Power & 2f Same-Size Object Position",
          "studyTip": "Sum powers algebraically first (4.5 - 2.0 = +2.5 D → f = +40 cm), then place object at 2f = 80 cm for same-size real image."
        },
        {
          "id": 4,
          "question": "A person with myopia cannot see objects clearly beyond 1.2 m from their eye. What is the nature and power of the corrective lens required to restore normal distant vision?",
          "options": [
            "Convex lens of power +0.83 D",
            "Concave lens of power -0.83 D",
            "Concave lens of power -1.20 D",
            "Convex lens of power +1.20 D"
          ],
          "correctIndex": 1,
          "hint": "The corrective lens must form a virtual image of an object at infinity (u = -∞) at the person's far point (v = -1.2 m).",
          "explanation": "1/f = 1/(-1.2) - 1/(-∞) = -1/1.2 m⁻¹ → P = -1/1.2 ≈ -0.83 D (concave).",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Myopia Corrective Lens Power from Far Point",
          "studyTip": "Set concave lens focal length equal to negative far point in meters (-1.2 m) so P = -1/1.2 ≈ -0.83 D."
        },
        {
          "id": 5,
          "question": "A hypermetropic eye has its near point shifted to 100 cm. What power of spectacle lens is needed for the person to read a book held at the normal near point of 25 cm?",
          "options": [
            "+3.0 D",
            "-3.0 D",
            "+4.0 D",
            "+1.0 D"
          ],
          "correctIndex": 0,
          "hint": "Set u = -25 cm = -0.25 m and v = -100 cm = -1.0 m in the lens formula.",
          "explanation": "P = 1/f = 1/(-1.0) - 1/(-0.25) = -1 + 4 = +3.0 D.",
          "chapter": "Human Eye and Colourful World",
          "topic": "Hypermetropia Corrective Lens Power",
          "studyTip": "Plug u = -0.25 m (normal near point) and v = -1.0 m (eye's near point) into P = 1/v - 1/u."
        },
        {
          "id": 6,
          "question": "Why does the Sun appear reddish at sunrise and sunset, whereas the sky directly overhead at noon appears blue?",
          "options": [
            "At sunrise/sunset, sunlight travels a much longer atmospheric path, scattering away most shorter blue wavelengths and leaving longer red wavelengths to reach the eye",
            "Ozone in the upper atmosphere emits red light at low solar angles",
            "Blue light travels faster than red light in a vacuum",
            "Dust particles absorb all red light at noon"
          ],
          "correctIndex": 0,
          "hint": "Rayleigh scattering intensity is inversely proportional to the fourth power of wavelength (∝ 1/λ⁴).",
          "explanation": "Longer atmospheric path near the horizon depletes blue light via scattering, leaving predominantly unscattered red/orange wavelengths.",
          "chapter": "Human Eye and Colourful World",
          "topic": "Rayleigh Scattering Path Length at Horizon vs Noon",
          "studyTip": "Thick horizon atmosphere scatters short blue waves away, leaving red/orange hues; thin noon path keeps sky blue overhead."
        },
        {
          "id": 7,
          "question": "When white light passes through an equilateral glass prism, violet light bends more than red light because:",
          "options": [
            "Violet light has a longer wavelength and higher speed in glass than red light",
            "Glass has a higher refractive index for violet light (shorter wavelength, slower speed in glass) than for red light",
            "Red light undergoes total internal reflection at the first face",
            "Violet light carries less energy than red light"
          ],
          "correctIndex": 1,
          "hint": "Refractive index of glass increases as wavelength decreases (n_violet > n_red).",
          "explanation": "Because v_violet < v_red inside glass, n_violet > n_red, causing greater angular deviation for violet.",
          "chapter": "Human Eye and Colourful World",
          "topic": "Prism Dispersion & Wavelength-Dependent Refractive Index",
          "studyTip": "Shorter-wavelength violet light slows more in glass (higher n_violet > n_red), producing greater bending."
        },
        {
          "id": 8,
          "question": "A uniform cylindrical wire of resistance R is stretched uniformly until its length becomes 3 times its original length, assuming volume remains constant. What is its new resistance?",
          "options": [
            "3R",
            "6R",
            "9R",
            "R/9"
          ],
          "correctIndex": 2,
          "hint": "If length becomes nL at constant volume (V = AL), cross-sectional area becomes A/n.",
          "explanation": "R' = ρ 3L/A/3 = 9 (ρ L/A) = 9R.",
          "chapter": "Electricity",
          "topic": "Resistance Scaling Under 3× Wire Stretching",
          "studyTip": "Stretching length 3× at constant volume divides area by 3, multiplying resistance by 3² = 9."
        },
        {
          "id": 9,
          "question": "Three resistors of 2 Ω, 3 Ω, and 6 Ω are available. How should they be connected to obtain a total equivalent resistance of 4 Ω?",
          "options": [
            "All three in series",
            "All three in parallel",
            "3 Ω and 6 Ω in parallel, connected in series with 2 Ω",
            "2 Ω and 3 Ω in parallel, connected in series with 6 Ω"
          ],
          "correctIndex": 2,
          "hint": "Check parallel combinations that yield an integer resistance less than 4 Ω.",
          "explanation": "(3 × 6)/(3 + 6) = 18/9 = 2 Ω. Adding 2 Ω in series gives 2 Ω + 2 Ω = 4 Ω.",
          "chapter": "Electricity",
          "topic": "Resistor Network Synthesis for 4 Ω",
          "studyTip": "Wire 3 Ω and 6 Ω in parallel (2 Ω equivalent), then connect in series with the 2 Ω resistor."
        },
        {
          "id": 10,
          "question": "Two electric bulbs rated 100 W, 220 V and 60 W, 220 V are connected in series across a 220 V mains supply. Which bulb glows brighter and why?",
          "options": [
            "100 W bulb, because it has higher rated power",
            "60 W bulb, because it has higher electrical resistance and dissipates more power (P = I²R) for the same series current",
            "Both glow with equal brightness because the supply voltage is 220 V",
            "Neither bulb glows because series connection blocks AC current"
          ],
          "correctIndex": 1,
          "hint": "Use R = V²/Pᵣated to find which bulb has higher resistance, then compare P_actual = I²R.",
          "explanation": "R₆₀ = 220²/60 > R₁₀₀ = 220²/100. In series, current I is identical through both, so P = I²R is larger for the higher-resistance 60 W bulb.",
          "chapter": "Electricity",
          "topic": "Series Bulb Brightness Comparison via R = V²/P",
          "studyTip": "Higher-resistance lower-wattage bulbs (60 W > 100 W resistance) dissipate larger P = I²R when wired in series."
        },
        {
          "id": 11,
          "question": "An electric heater of resistance 20 Ω draws a current of 5 A for 2 minutes. How much heat energy is developed in the heater?",
          "options": [
            "60 kJ",
            "30 kJ",
            "12 kJ",
            "1 kJ"
          ],
          "correctIndex": 0,
          "hint": "Convert time to seconds (2 min = 120 s) and apply Joule's law H = I²Rt.",
          "explanation": "H = (5)² × 20 × 120 = 25 × 20 × 120 = 60,000 J = 60 kJ.",
          "chapter": "Electricity",
          "topic": "Joule's Law Thermal Energy Calculation",
          "studyTip": "Convert time into seconds (120 s) first before multiplying H = I²Rt."
        },
        {
          "id": 12,
          "question": "A household uses a 2 kW air conditioner for 4 hours daily and five 40 W LED bulbs for 10 hours daily. What is the total electrical energy consumed in a 30-day month in commercial units (kWh)?",
          "options": [
            "240 kWh",
            "300 kWh",
            "360 kWh",
            "420 kWh"
          ],
          "correctIndex": 1,
          "hint": "Calculate daily energy in kWh for both appliances, add them, and multiply by 30.",
          "explanation": "Daily AC energy = 2 kW × 4 h = 8 kWh. Daily bulb energy = (5 × 0.04 kW) × 10 h = 2 kWh. Total daily = 10 kWh. For 30 days = 300 kWh.",
          "chapter": "Electricity",
          "topic": "Monthly Household Commercial Energy (kWh)",
          "studyTip": "Convert watts to kilowatts first (5 × 40 W = 0.2 kW), sum daily kWh, and multiply by 30 days."
        },
        {
          "id": 13,
          "question": "A straight horizontal wire carries a steady electric current from West to East. According to the Right-Hand Thumb Rule, what is the direction of the magnetic field at a point directly below the wire?",
          "options": [
            "Towards North",
            "Towards South",
            "Vertically upwards",
            "Vertically downwards"
          ],
          "correctIndex": 0,
          "hint": "Point your right thumb East (direction of current) and observe the curl of your fingers underneath the wire.",
          "explanation": "With thumb pointing East, fingers curl downward on the South side, Northward underneath the wire, and upward on the North side.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Right-Hand Thumb Rule Below Horizontal Wire",
          "studyTip": "Point right thumb East (current); below the wire, curled fingers point horizontally toward North."
        },
        {
          "id": 14,
          "question": "An electron enters a uniform magnetic field at right angles to it, with the magnetic field pointing into the page and the electron moving horizontally to the right. In which direction is the magnetic force acting on the electron?",
          "options": [
            "Upwards (towards the top of the page)",
            "Downwards (towards the bottom of the page)",
            "Out of the page",
            "Into the page"
          ],
          "correctIndex": 1,
          "hint": "Apply Fleming's Left-Hand Rule, remembering that conventional current flows opposite to the motion of a negatively charged electron.",
          "explanation": "Electron moves right → conventional current points left. Forefinger points into the page (field), middle finger points left (current) → thumb points downwards.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Fleming's Left-Hand Rule on Moving Electron",
          "studyTip": "Point middle finger Left (opposite to rightward electron motion) and forefinger Into page to find Downward force."
        },
        {
          "id": 15,
          "question": "Inside a current-carrying long solenoid, the magnetic field lines are parallel straight lines. What does this indicate about the magnetic field inside the solenoid?",
          "options": [
            "It is zero along the central axis",
            "It is uniform (same magnitude and direction at all points inside)",
            "It increases exponentially from one end to the other",
            "It alternates direction every centimeter"
          ],
          "correctIndex": 1,
          "hint": "Parallel, equidistant field lines represent a uniform field.",
          "explanation": "Parallel, equally spaced magnetic field lines indicate a uniform magnetic field throughout the interior of the solenoid.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Uniform Interior Magnetic Field of a Solenoid",
          "studyTip": "Parallel, evenly spaced magnetic field lines inside a long solenoid signify uniform field magnitude and direction."
        },
        {
          "id": 16,
          "question": "Why is the earth wire connected to the metallic body of high-power appliances like electric irons and toasters?",
          "options": [
            "To double the voltage supplied to the heating element",
            "To provide a low-resistance conducting path to the ground so that any leakage of current to the metallic casing keeps its potential equal to the earth and trips the fuse/MCB, preventing electric shock",
            "To step down the AC frequency from 50 Hz to 0 Hz",
            "To store excess static charge for backup power"
          ],
          "correctIndex": 1,
          "hint": "Think of user safety when live wire insulation fails inside a metal-bodied appliance.",
          "explanation": "Low-resistance earthing surges fault current to blow the fuse immediately rather than passing lethal current through a person touching the casing.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Safety Role of Earth Wire on Metallic Casings",
          "studyTip": "Low-resistance earthing diverts live casing faults safely to ground and triggers the fuse/MCB before electric shock occurs."
        },
        {
          "id": 17,
          "question": "In domestic electric circuits, why are appliances connected in parallel rather than in series?",
          "options": [
            "Parallel circuits reduce total current drawn from the mains",
            "Each appliance receives the full rated mains voltage (220 V) and can be operated independently with its own switch without affecting others",
            "Parallel wiring requires half as much copper wire",
            "Series circuits cause alternating current to turn into direct current"
          ],
          "correctIndex": 1,
          "hint": "Consider voltage division and single-bulb failure in series vs. parallel circuits.",
          "explanation": "Parallel branches maintain constant potential difference across every load and allow independent switching.",
          "chapter": "Electricity",
          "topic": "Independent Switching & Full Voltage in Parallel Wiring",
          "studyTip": "Parallel domestic branches give every appliance full 220 V and independent on/off control."
        },
        {
          "id": 18,
          "question": "An electric fuse is always connected in series with the live wire and is made of an alloy with:",
          "options": [
            "High resistance and high melting point",
            "Low resistance and high melting point",
            "Relatively high resistivity and low melting point",
            "Zero resistance and infinite melting point"
          ],
          "correctIndex": 2,
          "hint": "A fuse must melt quickly via I²Rt heating when current exceeds a safe threshold.",
          "explanation": "High resistivity generates sufficient Joule heat during overcurrent, and a low melting point ensures the wire melts promptly to break the live circuit.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Properties of Fuse Alloy & Live-Wire Series Connection",
          "studyTip": "A fuse pairs relatively high resistivity with a low melting point in series with the live wire so fault currents melt it fast."
        },
        {
          "id": 19,
          "question": "A concave mirror produces a three-times magnified real image of an object placed at 10 cm in front of it. Where is the image located, and what is the focal length of the mirror?",
          "options": [
            "v = -30 cm, f = -7.5 cm",
            "v = +30 cm, f = +7.5 cm",
            "v = -30 cm, f = -15 cm",
            "v = -10 cm, f = -5 cm"
          ],
          "correctIndex": 0,
          "hint": "For a real image formed by a mirror, magnification m = -v/u = -3.",
          "explanation": "m = -3 = -v/(-10) → v = -30 cm. Using mirror formula: 1/f = 1/(-30) + 1/(-10) = -4/30 → f = -7.5 cm.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Concave Mirror Focal Length from Real Magnification",
          "studyTip": "Use m = -v/u = -3 to get v = 3u = -30 cm before solving 1/f = 1/v + 1/u."
        },
        {
          "id": 20,
          "question": "A student plots a V-I graph for a nichrome wire at two different temperatures T₁ and T₂ (with V on the y-axis and I on the x-axis). If the slope of the line at T₁ is steeper than at T₂, what can be concluded?",
          "options": [
            "T₁ > T₂ because metallic resistance increases with temperature",
            "T₁ < T₂ because metallic resistance decreases with temperature",
            "T₁ = T₂",
            "Nichrome is a superconductor at T₁"
          ],
          "correctIndex": 0,
          "hint": "Slope of a V vs. I graph equals resistance R = V/I.",
          "explanation": "Steeper V/I slope means higher resistance R₁ > R₂. Since metallic alloys increase in resistance as temperature rises, T₁ > T₂.",
          "chapter": "Electricity",
          "topic": "Temperature Dependence of Metallic Resistance on V-I Plot",
          "studyTip": "Higher V/I slope means higher resistance; since metallic resistance rises with temperature, steeper slope implies higher temperature."
        },
        {
          "id": 21,
          "question": "If the current flowing through a fixed resistor is increased by 100%, by what percentage will the heat dissipated in the resistor increase (assuming temperature remains constant)?",
          "options": [
            "100%",
            "200%",
            "300%",
            "400%"
          ],
          "correctIndex": 2,
          "hint": "Increasing by 100% means doubling the current (I' = 2I). Calculate (H' - H)/H × 100%.",
          "explanation": "H' = (2I)² R t = 4 I² R t = 4H. Percentage increase = (4H - H)/H × 100% = 300%.",
          "chapter": "Electricity",
          "topic": "Percentage Increase in Heat when Current Doubles",
          "studyTip": "Remember 'increased by 100%' means I' = 2I, making H' = 4H (a 300% increase, not 400%)."
        },
        {
          "id": 22,
          "question": "What happens to the magnetic field strength at the center of a circular current-carrying coil if the number of turns is doubled, the radius of the coil is halved, and the current is kept constant?",
          "options": [
            "It remains unchanged",
            "It becomes 2 times stronger",
            "It becomes 4 times stronger",
            "It becomes 8 times stronger"
          ],
          "correctIndex": 2,
          "hint": "Magnetic field at the center of a circular coil is directly proportional to N and I, and inversely proportional to radius r (B ∝ NI/r).",
          "explanation": "B' ∝ (2N · I)/r/2 = 4 (NI/r) = 4B.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Circular Coil Center Field Scaling B ∝ NI/r",
          "studyTip": "Doubling turns N and halving radius r multiplies B by 2 / (1/2) = 4."
        },
        {
          "id": 23,
          "question": "An object 4 cm in height is placed at 25 cm in front of a concave mirror of focal length 15 cm. At what distance from the mirror should a screen be placed to obtain a sharp image, and what is the height of the image?",
          "options": [
            "37.5 cm in front of the mirror; -6 cm (inverted)",
            "37.5 cm behind the mirror; +6 cm (erect)",
            "18.75 cm in front of the mirror; -3 cm (inverted)",
            "37.5 cm in front of the mirror; -2.67 cm (inverted)"
          ],
          "correctIndex": 0,
          "hint": "Use 1/v = 1/f - 1/u with f = -15 cm and u = -25 cm, then h' = -v/u h.",
          "explanation": "1/v = 1/(-15) - 1/(-25) = (-5 + 3)/75 = -2/75 → v = -37.5 cm. Image height h' = -((-37.5)/(-25)) × 4 = -1.5 × 4 = -6 cm.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Screen Position & Image Height in Concave Mirror",
          "studyTip": "Solve v = -37.5 cm from 1/f = 1/v + 1/u, then scale height with h' = -(v/u)h."
        },
        {
          "id": 24,
          "question": "Why do stars twinkle at night while planets do not appear to twinkle?",
          "options": [
            "Stars emit pulsed light whereas planets emit continuous light",
            "Stars act as point-sized sources of light whose apparent position and brightness fluctuate due to atmospheric refraction, whereas planets are extended sources whose variations average out to zero",
            "Planets are located inside the Earth's stratosphere",
            "Atmospheric refraction affects only monochromatic starlight"
          ],
          "correctIndex": 1,
          "hint": "Compare the angular size of distant stars versus much closer planets.",
          "explanation": "A planet behaves as a collection of many point-sized sources; random refractive fluctuations across all points average out, keeping total brightness steady.",
          "chapter": "Human Eye and Colourful World",
          "topic": "Why Stars Twinkle While Planets Do Not",
          "studyTip": "Distant point-source stars flicker under atmospheric refraction shifts, whereas extended-disk planets average those shifts out."
        },
        {
          "id": 25,
          "question": "Which phenomenon is responsible for the Tyndall effect observed when a fine beam of sunlight enters a smoke-filled room through a small hole?",
          "options": [
            "Total internal reflection of light by air molecules",
            "Scattering of light by colloidal smoke and dust particles suspended in air, making the path of the beam visible",
            "Dispersion of white light into seven colors by nitrogen gas",
            "Interference of coherent light waves"
          ],
          "correctIndex": 1,
          "hint": "Colloidal particles are large enough to scatter visible wavelengths.",
          "explanation": "Suspended smoke/dust particles form a colloidal aerosol that scatters light toward the observer's eye, illuminating the light beam's path.",
          "chapter": "Human Eye and Colourful World",
          "topic": "Tyndall Scattering by Colloidal Aerosol Particles",
          "studyTip": "Fine smoke and dust particles scatter visible beam light sideways, making sunbeams visible in a smoky room."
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
          "question": "Balance the following chemical equation and find the ratio of stoichiometric coefficients (a : b : c : d):\n\n a FeS₂ + b O₂ → c Fe₂O₃ + d SO₂",
          "options": [
            "2 : 5 : 1 : 4",
            "4 : 11 : 2 : 8",
            "4 : 7 : 2 : 4",
            "2 : 11 : 1 : 8"
          ],
          "correctIndex": 1,
          "hint": "Balance Fe and S first, then count total oxygen atoms on the right side.",
          "explanation": "Setting c = 2 gives 4 Fe (a = 4) and 8 S (d = 8). Right-hand oxygen atoms = 2(3) + 8(2) = 22, requiring b = 11 O₂. Ratio is 4 : 11 : 2 : 8.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Balancing Pyrite Roasting Stoichiometry",
          "studyTip": "Fix Fe and S first (c = 2 → a = 4, d = 8), then count right-hand oxygen atoms (6 + 16 = 22 → b = 11)."
        },
        {
          "id": 2,
          "question": "When lead(II) nitrate powder is heated strongly in a dry boiling tube, brown fumes are evolved and a yellow residue remains. Which statement is INCORRECT regarding this reaction?",
          "options": [
            "It is a thermal decomposition reaction",
            "The brown fumes consist of nitrogen dioxide (NO₂) gas",
            "The yellow residue is lead(II) oxide (PbO)",
            "Oxygen gas is absorbed from the atmosphere during heating"
          ],
          "correctIndex": 3,
          "hint": "Write out the complete thermal decomposition equation for Pb(NO₃)₂.",
          "explanation": "2Pb(NO₃)₂(s) —[Δ]→ 2PbO(s) + 4NO₂(g) + O₂(g). Oxygen is evolved as a product, not absorbed.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Thermal Decomposition of Lead(II) Nitrate",
          "studyTip": "2Pb(NO₃)₂ → 2PbO (yellow) + 4NO₂ (brown fumes) + O₂ evolves oxygen rather than absorbing it."
        },
        {
          "id": 3,
          "question": "Identify the oxidizing agent and the substance oxidized in the following redox reaction:\n\n MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂",
          "options": [
            "Oxidizing agent: HCl; Substance oxidized: MnO₂",
            "Oxidizing agent: MnO₂; Substance oxidized: HCl",
            "Oxidizing agent: MnCl₂; Substance oxidized: Cl₂",
            "Oxidizing agent: H₂O; Substance oxidized: HCl"
          ],
          "correctIndex": 1,
          "hint": "The oxidizing agent gets reduced (loses oxygen/gains electrons), while the oxidized substance loses hydrogen/electrons.",
          "explanation": "MnO₂ loses oxygen to become MnCl₂ (reduced, so it is the oxidizing agent). HCl loses hydrogen to form Cl₂ (oxidized).",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Redox Identification with MnO₂ + HCl",
          "studyTip": "MnO₂ loses oxygen to MnCl₂ (oxidizing agent reduced), while HCl loses hydrogen to Cl₂ (oxidized)."
        },
        {
          "id": 4,
          "question": "Four aqueous solutions P, Q, R, and S have pH values of 2, 6, 8, and 13 respectively. Which pair of solutions, when mixed in appropriate proportions, can produce a neutral salt solution with pH = 7, and which solution has the highest concentration of OH⁻ ions?",
          "options": [
            "P and S; highest [OH⁻] is S",
            "Q and R; highest [OH⁻] is P",
            "P and Q; highest [OH⁻] is S",
            "R and S; highest [OH⁻] is R"
          ],
          "correctIndex": 0,
          "hint": "A strong acid (pH = 2) and a strong base (pH = 13) neutralize each other completely; higher pH means higher [OH⁻].",
          "explanation": "P (pH 2, strong acid) and S (pH 13, strong base) neutralize to pH 7. Solution S has the highest pH, hence the highest hydroxide ion concentration.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Strong Acid-Base Neutralization & [OH⁻] Rank",
          "studyTip": "Pair strong acid (pH 2) with strong base (pH 13) for pH 7 neutralization; highest pH holds highest [OH⁻]."
        },
        {
          "id": 5,
          "question": "Why does dry HCl gas fail to change the color of dry blue litmus paper, whereas aqueous hydrochloric acid turns it red?",
          "options": [
            "Dry HCl is an ionic solid",
            "Hydrogen ions (H⁺) cannot dissociate from HCl molecules in the absence of water to form hydronium (H₃O⁺) ions",
            "Blue litmus paper only reacts with chlorine gas",
            "Dry HCl has a pH greater than 7"
          ],
          "correctIndex": 1,
          "hint": "Acids exhibit acidic behavior only in aqueous solutions.",
          "explanation": "Ionization of covalent HCl requires water molecules to solvate H⁺ into H₃O⁺. Without water, no free H⁺ ions exist.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Aqueous Ionization Requirement for Acid Behavior",
          "studyTip": "Dry covalent HCl gas produces no free H₃O⁺ ions without water, so dry litmus stays unchanged."
        },
        {
          "id": 6,
          "question": "A white chemical compound X is used by doctors to support fractured bones in the right position. On mixing with water, it sets into a hard solid mass Y. If X is heated above 373 K, it forms an anhydrous substance Z known as dead burnt plaster. Identify X, Y, and Z.",
          "options": [
            "X = CaSO₄ · 2H₂O, Y = CaSO₄ · 1/2H₂O, Z = CaO",
            "X = CaSO₄ · 1/2H₂O, Y = CaSO₄ · 2H₂O, Z = CaSO₄",
            "X = CaCO₃, Y = Ca(OH)₂, Z = CaO",
            "X = NaHCO₃, Y = Na₂CO₃, Z = Na₂O"
          ],
          "correctIndex": 1,
          "hint": "Plaster of Paris is calcium sulfate hemihydrate, which rehydrates into gypsum.",
          "explanation": "Plaster of Paris (CaSO₄ · 1/2H₂O) reacts with 1.5 H₂O to form hard gypsum (CaSO₄ · 2H₂O). Overheating drives off all water of crystallization, leaving anhydrous CaSO₄.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Plaster of Paris, Gypsum & Dead Burnt Plaster",
          "studyTip": "Remember hemihydrate (½H₂O) sets to dihydrate gypsum (2H₂O), while overheating (>373 K) leaves anhydrous CaSO₄."
        },
        {
          "id": 7,
          "question": "During the chlor-alkali process, brine is electrolyzed. Which products are formed at the cathode, at the anode, and near the cathode respectively?",
          "options": [
            "Cl₂, H₂, NaOH",
            "H₂, Cl₂, NaOH",
            "NaOH, Cl₂, H₂",
            "O₂, H₂, NaClO"
          ],
          "correctIndex": 1,
          "hint": "Cations (H⁺) migrate to the negative cathode, while anions (Cl⁻) migrate to the positive anode.",
          "explanation": "2NaCl(aq) + 2H₂O(l) → 2NaOH(aq) + Cl₂(g) + H₂(g). H₂ is liberated at the cathode, Cl₂ at the anode, and NaOH forms in solution near the cathode.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Chlor-Alkali Products & Electrode Locations",
          "studyTip": "Electrolysis of brine liberates H₂ at cathode, Cl₂ at anode, and forms NaOH solution near the cathode."
        },
        {
          "id": 8,
          "question": "An element M reacts with oxygen to form an oxide M₂O₃ which reacts with both HCl and NaOH to produce salt and water. Which of the following metals could M be?",
          "options": [
            "Sodium (Na)",
            "Magnesium (Mg)",
            "Aluminium (Al)",
            "Calcium (Ca)"
          ],
          "correctIndex": 2,
          "hint": "An oxide that reacts with both acids and bases is amphoteric.",
          "explanation": "Aluminium forms Al₂O₃, an amphoteric oxide (Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O and Al₂O₃ + 2NaOH → 2NaAlO₂ + H₂O).",
          "chapter": "Metals and Non-metals",
          "topic": "Amphoteric Aluminium Oxide M₂O₃",
          "studyTip": "Aluminium forms Al₂O₃, which neutralizes both HCl and NaOH to produce salt and water."
        },
        {
          "id": 9,
          "question": "Why is concentrated nitric acid (HNO₃) NOT used to prepare hydrogen gas by reaction with zinc metal, whereas dilute H₂SO₄ is?",
          "options": [
            "Zinc does not react with nitric acid at all",
            "HNO₃ is a strong oxidizing agent that oxidizes the produced H₂ into water and itself gets reduced to nitrogen oxides (NO, NO₂, N₂O)",
            "Zinc forms an insoluble passive layer of zinc sulfate",
            "HNO₃ decomposes into ammonia gas upon touching zinc"
          ],
          "correctIndex": 1,
          "hint": "Only very dilute HNO₃ with Mg or Mn evolves H₂.",
          "explanation": "Nitric acid oxidizes nascent hydrogen to H₂O, preventing H₂ gas evolution.",
          "chapter": "Metals and Non-metals",
          "topic": "Why Nitric Acid Oxidizes Nascent H₂ to Water",
          "studyTip": "Strong oxidizing HNO₃ oxidizes evolved hydrogen to H₂O while reducing itself to nitrogen oxides."
        },
        {
          "id": 10,
          "question": "In the electrolytic refining of impure copper, what are the cathode, anode, and electrolyte made of, and where do precious metals like gold and silver collect?",
          "options": [
            "Cathode: impure copper; Anode: pure copper; Electrolyte: CuO; Precious metals: dissolved in solution",
            "Cathode: thin strip of pure copper; Anode: thick block of impure copper; Electrolyte: acidified CuSO₄ solution; Precious metals: anode mud",
            "Cathode: graphite; Anode: impure copper; Electrolyte: CuCl₂; Precious metals: cathode mud",
            "Cathode: pure copper; Anode: zinc; Electrolyte: CuSO₄; Precious metals: floating scum"
          ],
          "correctIndex": 1,
          "hint": "Pure metal deposits on the cathode from the electrolyte, while the anode dissolves.",
          "explanation": "Impure copper oxidizes at the anode into Cu²⁺ ions, which reduce onto the pure copper cathode. Less reactive impurities (Au, Ag) settle beneath the anode as anode mud.",
          "chapter": "Metals and Non-metals",
          "topic": "Electrolytic Refining of Copper & Anode Mud",
          "studyTip": "Pure Cu cathode + impure Cu anode in acidified CuSO₄ deposits pure Cu while noble metals settle as anode mud."
        },
        {
          "id": 11,
          "question": "Which of the following pairs of metals are extracted exclusively by electrolytic reduction of their molten chlorides/oxides because carbon cannot reduce their oxides?",
          "options": [
            "Fe and Zn",
            "Cu and Ag",
            "Na and Al",
            "Pb and Sn"
          ],
          "correctIndex": 2,
          "hint": "Metals high in the reactivity series have a higher affinity for oxygen than carbon does.",
          "explanation": "Highly reactive metals like sodium, magnesium, calcium, and aluminium cannot be reduced by carbon and require electrolysis of molten salts/oxides.",
          "chapter": "Metals and Non-metals",
          "topic": "Electrolytic Extraction of Highly Reactive Metals",
          "studyTip": "Top-activity metals like Na and Al bind oxygen tighter than carbon and must be extracted electrolytically."
        },
        {
          "id": 12,
          "question": "Galvanization protects iron from rusting even if the zinc coating is scratched and the underlying iron is exposed. Why?",
          "options": [
            "Zinc forms a waterproof plastic polymer over the scratch",
            "Zinc is more reactive than iron and undergoes preferential oxidation (sacrificial protection), preventing iron from losing electrons",
            "Iron becomes chemically inert when touching zinc",
            "Zinc reacts with nitrogen in the air to seal the scratch"
          ],
          "correctIndex": 1,
          "hint": "Compare the positions of zinc and iron in the reactivity series.",
          "explanation": "Because Zn is higher than Fe in the reactivity series, Zn oxidizes first even when broken, cathodically protecting the exposed iron.",
          "chapter": "Metals and Non-metals",
          "topic": "Sacrificial Galvanization When Scratched",
          "studyTip": "More reactive zinc preferentially oxidizes instead of exposed iron, protecting iron even across scratches."
        },
        {
          "id": 13,
          "question": "How many structural isomers are possible for pentane (C₅H₁₂), and what is the total number of covalent bonds present in a single molecule of pentane?",
          "options": [
            "2 isomers; 15 covalent bonds",
            "3 isomers; 16 covalent bonds",
            "3 isomers; 17 covalent bonds",
            "4 isomers; 16 covalent bonds"
          ],
          "correctIndex": 1,
          "hint": "Count n-pentane, isopentane, and neopentane; sum all C-C and C-H single bonds.",
          "explanation": "The 3 isomers are n-pentane, 2-methylbutane, and 2,2-dimethylpropane. Each has 4 C-C bonds and 12 C-H bonds = 16 covalent bonds.",
          "chapter": "Carbon and its Compounds",
          "topic": "Pentane Structural Isomers & Covalent Bond Count",
          "studyTip": "Pentane has 3 isomers (n-, iso-, neo-pentane), each holding 4 C–C + 12 C–H = 16 single covalent bonds."
        },
        {
          "id": 14,
          "question": "An organic compound A (C₂H₆O) on heating with excess concentrated H₂SO₄ at 443 K gives an unsaturated hydrocarbon B (C₂H₄). Compound B reacts with 1 mole of H₂ in the presence of nickel catalyst to form C (C₂H₆). What happens when A reacts with sodium metal?",
          "options": [
            "Carbon dioxide gas is evolved",
            "Hydrogen gas is evolved along with sodium ethoxide (CH₃CH₂ONa)",
            "Ethene gas is liberated at room temperature",
            "No reaction occurs"
          ],
          "correctIndex": 1,
          "hint": "A is ethanol, B is ethene, and C is ethane.",
          "explanation": "2CH₃CH₂OH + 2Na → 2CH₃CH₂ONa + H₂↑.",
          "chapter": "Carbon and its Compounds",
          "topic": "Ethanol Dehydration, Hydrogenation & Sodium Reaction",
          "studyTip": "C₂H₆O heated with conc. H₂SO₄ at 443 K is ethanol; ethanol reacts with Na to evolve H₂ + CH₃CH₂ONa."
        },
        {
          "id": 15,
          "question": "A sweet-smelling ester X (CH₃COOC₂H₅) is refluxed with aqueous NaOH to form sodium ethanoate and ethanol. What is this specific reaction called, and why is it industrially significant?",
          "options": [
            "Esterification; used to manufacture synthetic perfumes",
            "Saponification; used in the preparation of soap",
            "Hydrogenation; used to convert vegetable oils into vanaspati ghee",
            "Fermentation; used to brew industrial alcohol"
          ],
          "correctIndex": 1,
          "hint": "Alkaline hydrolysis of esters yields soap when applied to long-chain triglycerides.",
          "explanation": "Alkaline hydrolysis of an ester (RCOOR' + NaOH → RCOONa + R'OH) is called saponification and is the basis of soap making.",
          "chapter": "Carbon and its Compounds",
          "topic": "Saponification of Ethyl Ethanoate",
          "studyTip": "Alkaline hydrolysis of esters with NaOH produces soap carboxylate salts and alcohol (saponification)."
        },
        {
          "id": 16,
          "question": "Why do soaps fail to form lather in hard water and instead produce an insoluble white curdy precipitate (scum)?",
          "options": [
            "Soap molecules decompose into hydrochloric acid in hard water",
            "Calcium (Ca²⁺) and magnesium (Mg²⁺) ions in hard water react with sodium/potassium salts of fatty acids to form insoluble calcium/magnesium precipitates",
            "Hard water contains excess ethanol which dissolves soap micelles",
            "High temperature of hard water destroys the hydrocarbon tail of soap"
          ],
          "correctIndex": 1,
          "hint": "Hard water contains dissolved bicarbonates, chlorides, and sulfates of Ca and Mg.",
          "explanation": "Ca²⁺ and Mg²⁺ displace Na⁺ from soap, precipitating insoluble calcium/magnesium stearate until all hardness ions are consumed.",
          "chapter": "Carbon and its Compounds",
          "topic": "Hard Water Scum Formation by Ca²⁺ and Mg²⁺",
          "studyTip": "Ca²⁺ and Mg²⁺ ions precipitate long-chain fatty acid anions as insoluble scum before lather forms."
        },
        {
          "id": 17,
          "question": "Which of the following hydrocarbons will decolorize bromine water AND give a sooty yellow flame on combustion in air?",
          "options": [
            "C₃H₈",
            "C₄H₁₀",
            "C₃H₆",
            "CH₄"
          ],
          "correctIndex": 2,
          "hint": "Unsaturated hydrocarbons (CₙH₂ₙ or CₙH₂ₙ₋₂) undergo addition with bromine water and burn with a sooty flame due to higher carbon percentage.",
          "explanation": "Propene (C₃H₆) is an alkene (unsaturated), so it undergoes addition across its double bond with Br₂ water and burns incompletely with a sooty flame.",
          "chapter": "Carbon and its Compounds",
          "topic": "Unsaturated Alkene Bromine Water & Sooty Flame",
          "studyTip": "Propene (C₃H₆, double bond) decolorizes bromine water by addition and burns with a yellow sooty flame."
        },
        {
          "id": 18,
          "question": "Consider the following reaction:\n\n CH₃CH₂OH —[Alkaline KMnO₄ + Δ]→ CH₃COOH \n\nWhat is the role of alkaline KMnO₄ in this reaction?",
          "options": [
            "Dehydrating agent",
            "Reducing agent",
            "Oxidizing agent",
            "Catalyst that remains completely unconsumed without supplying oxygen"
          ],
          "correctIndex": 2,
          "hint": "Ethanol gains one oxygen atom and loses two hydrogen atoms to become ethanoic acid.",
          "explanation": "Alkaline potassium permanganate adds oxygen to primary alcohols, oxidizing ethanol to ethanoic acid.",
          "chapter": "Carbon and its Compounds",
          "topic": "Alkaline KMnO₄ Oxidation of Ethanol",
          "studyTip": "Potassium permanganate supplies oxygen to convert ethanol into ethanoic acid as an oxidizing agent."
        },
        {
          "id": 19,
          "question": "Two elements X (atomic number 12) and Y (atomic number 17) combine chemically. What is the formula of the compound formed, the nature of its chemical bond, and its electrical conductivity in the solid state vs. molten state?",
          "options": [
            "XY₂; covalent; non-conductor in both states",
            "XY₂; ionic; non-conductor in solid state, good conductor in molten state",
            "X₂Y; ionic; good conductor in solid state, non-conductor in molten state",
            "XY; covalent; good conductor in aqueous state only"
          ],
          "correctIndex": 1,
          "hint": "X is Mg (2,8,2) and Y is Cl (2,8,7).",
          "explanation": "Mg donates 2 electrons to two Cl atoms forming ionic MgCl₂. Rigid crystal lattice locks ions in the solid state, while molten state frees ions to conduct electricity.",
          "chapter": "Metals and Non-metals",
          "topic": "Ionic MgCl₂ Formation & Molten Conductivity",
          "studyTip": "Mg (2,8,2) and Cl (2,8,7) form ionic MgCl₂: rigid insulator as solid crystal, conductive once molten."
        },
        {
          "id": 20,
          "question": "A reddish-brown metal X on heating in air turns black due to the formation of compound Y. When hydrogen gas is passed over heated Y, the reddish-brown metal X is regenerated. Identify X and Y.",
          "options": [
            "X = Fe, Y = Fe₂O₃",
            "X = Cu, Y = CuO",
            "X = Ag, Y = Ag₂S",
            "X = Al, Y = Al₂O₃"
          ],
          "correctIndex": 1,
          "hint": "Copper forms a black oxide layer when heated in oxygen.",
          "explanation": "2Cu + O₂ —[Δ]→ 2CuO (black). Then CuO + H₂ —[Δ]→ Cu + H₂O.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Copper Oxidation to Black CuO & Hydrogen Reduction",
          "studyTip": "Reddish-brown Cu oxidizes in air to black CuO, and H₂ reduces hot CuO back to metallic Cu."
        },
        {
          "id": 21,
          "question": "Which of the following salts will produce an aqueous solution with a pH LESS than 7?",
          "options": [
            "Sodium carbonate (Na₂CO₃)",
            "Ammonium chloride (NH₄Cl)",
            "Sodium acetate (CH₃COONa)",
            "Potassium sulfate (K₂SO₄)"
          ],
          "correctIndex": 1,
          "hint": "Salts of a strong acid and a weak base hydrolyze to produce acidic solutions.",
          "explanation": "NH₄Cl is formed from strong acid (HCl) and weak base (NH₄OH), giving an acidic solution (pH < 7).",
          "chapter": "Acids, Bases and Salts",
          "topic": "Acidic Hydrolysis of Strong-Acid/Weak-Base Salts",
          "studyTip": "Salts from strong acid HCl + weak base NH₄OH (like NH₄Cl) yield acidic aqueous solutions (pH < 7)."
        },
        {
          "id": 22,
          "question": "In the thermite reaction used to join cracked railway tracks:\n\n Fe₂O₃(s) + 2Al(s) → 2Fe(l) + Al₂O₃(s) + Heat \n\nWhy is iron obtained in the molten state?",
          "options": [
            "Because the reaction is strongly endothermic and requires external furnace heating",
            "Because the displacement reaction is so highly exothermic that the heat evolved exceeds the melting point of iron",
            "Because aluminium lowers the melting point of iron to room temperature",
            "Because Fe₂O₃ is a liquid at standard pressure"
          ],
          "correctIndex": 1,
          "hint": "Displacement of a less reactive metal by a much more reactive metal releases massive thermal energy.",
          "explanation": "The intense exothermic heat melts the newly reduced iron, allowing it to flow into track gaps and solidify.",
          "chapter": "Metals and Non-metals",
          "topic": "Exothermic Heat in Thermite Railway Welding",
          "studyTip": "More reactive Al reduces Fe₂O₃ so exothermically that released heat melts the reduced iron."
        },
        {
          "id": 23,
          "question": "What is the IUPAC name of the compound CH₃-CH₂-CO-CH₃, and to which homologous series does it belong?",
          "options": [
            "Butanal; Aldehyde",
            "Butanone; Ketone",
            "Butanoic acid; Carboxylic acid",
            "Butanol; Alcohol"
          ],
          "correctIndex": 1,
          "hint": "The -CO- functional group is situated between two carbon atoms.",
          "explanation": "A 4-carbon chain containing an internal carbonyl (>C=O) group is a ketone named butan-2-one (butanone).",
          "chapter": "Carbon and its Compounds",
          "topic": "IUPAC Naming of 4-Carbon Ketone",
          "studyTip": "Internal >C=O on a 4-carbon chain defines the ketone butanone (butan-2-one)."
        },
        {
          "id": 24,
          "question": "When bleaching powder (CaOCl₂) is exposed to air, it gradually loses its chlorine smell and effectiveness because it reacts with atmospheric:",
          "options": [
            "Nitrogen to form calcium nitride",
            "Carbon dioxide to form calcium carbonate and chlorine gas",
            "Argon to form an inert complex",
            "Hydrogen to form calcium hydride"
          ],
          "correctIndex": 1,
          "hint": "Atmospheric CO₂ is an acidic oxide that displaces chlorine from bleaching powder.",
          "explanation": "CaOCl₂ + CO₂ → CaCO₃ + Cl₂↑, slowly releasing chlorine gas into the air.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Reaction of Bleaching Powder with Atmospheric CO₂",
          "studyTip": "CO₂ slowly displaces Cl₂ from CaOCl₂ forming CaCO₃, gradually weakening exposed bleaching powder."
        },
        {
          "id": 25,
          "question": "Which of the following statements about diamond and graphite is TRUE?",
          "options": [
            "Both diamond and graphite have tetrahedral 3D rigid networks and conduct electricity",
            "In diamond, each carbon is bonded to 4 other carbons; in graphite, each carbon is bonded to 3 other carbons with one delocalized electron per atom",
            "Graphite is harder than diamond because of weak van der Waals forces between layers",
            "Diamond has a higher electrical conductivity than graphite due to compact packing"
          ],
          "correctIndex": 1,
          "hint": "Compare the bonding valency of carbon (4 vs. 3) in these two allotropes.",
          "explanation": "Diamond uses all 4 valence electrons in rigid C-C bonds (insulator, hardest); graphite forms hexagonal sheets with 3 bonds per carbon and 1 free electron (conductor, slippery).",
          "chapter": "Carbon and its Compounds",
          "topic": "Diamond vs Graphite Bonding Contrast",
          "studyTip": "4-bonded 3D diamond locks every valence electron (hard insulator); 3-bonded layered graphite retains mobile electrons."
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
          "question": "During cellular respiration in human skeletal muscles under acute oxygen debt, pyruvate is converted into lactic acid. How many net ATP molecules are generated per glucose molecule in this specific pathway, and where does the conversion occur?",
          "options": [
            "2 ATP, mitochondrial matrix",
            "2 ATP, cytoplasm",
            "38 ATP, cytoplasm",
            "0 ATP, mitochondrial cristae"
          ],
          "correctIndex": 1,
          "hint": "Anaerobic glycolysis does not enter the mitochondria.",
          "explanation": "Glycolysis occurs in the cytoplasm, yielding a net gain of 2 ATP and 2 pyruvate molecules. Under anaerobic conditions in muscle cells, pyruvate is reduced to lactic acid in the cytoplasm without producing additional ATP.",
          "chapter": "Life Processes",
          "topic": "Anaerobic Muscle Respiration ATP Yield & Site",
          "studyTip": "Muscle glycolysis in the cytoplasm converts glucose to lactic acid with a net yield of only 2 ATP."
        },
        {
          "id": 2,
          "question": "Which of the following events would happen first if the hepatic portal vein in a mammal were completely blocked?",
          "options": [
            "Blood glucose levels in the systemic circulation would surge uncontrollably",
            "Absorbed nutrients from the small intestine would fail to reach the liver directly for processing",
            "Deoxygenated blood from the kidneys would fail to reach the inferior vena cava",
            "Bile secretion into the duodenum would immediately cease"
          ],
          "correctIndex": 1,
          "hint": "Recall the specific anatomical connection mediated by the hepatic portal system.",
          "explanation": "The hepatic portal vein transports nutrient-rich blood directly from the gastrointestinal tract (small intestine) to the liver before it enters general systemic circulation.",
          "chapter": "Life Processes",
          "topic": "Hepatic Portal Vein Nutrient Transport Role",
          "studyTip": "The hepatic portal vein carries absorbed small-intestine nutrients directly to the liver before general circulation."
        },
        {
          "id": 3,
          "question": "In a nephron, if the afferent arteriole constricts while the efferent arteriole dilates, what is the immediate effect on the Glomerular Filtration Rate (GFR)?",
          "options": [
            "GFR increases due to higher hydrostatic pressure",
            "GFR decreases due to reduced glomerular hydrostatic pressure",
            "GFR remains unchanged due to tubular secretion",
            "Urine output doubles immediately"
          ],
          "correctIndex": 1,
          "hint": "Filtration in Bowman's capsule relies on high blood pressure inside the glomerulus.",
          "explanation": "Narrowing the incoming vessel (afferent) and widening the outgoing vessel (efferent) drops blood pressure inside the glomerular capillaries, lowering filtration pressure and reducing GFR.",
          "chapter": "Life Processes",
          "topic": "Glomerular Filtration Pressure & Vessel Diameter",
          "studyTip": "Constricting the afferent inlet and dilating the efferent outlet drops glomerular blood pressure and lowers GFR."
        },
        {
          "id": 4,
          "question": "Guard cells regulate stomatal opening. Which physiological change directly causes stomata to close during midday water stress?",
          "options": [
            "Active influx of K⁺ ions into guard cells",
            "Efflux of water from guard cells making them flaccid",
            "Increase in turgor pressure inside guard cells",
            "Thickening of the outer thin wall of guard cells"
          ],
          "correctIndex": 1,
          "hint": "Stomatal pore geometry depends on osmotic water movement and differential cell wall thickness.",
          "explanation": "Under water stress (mediated by abscisic acid), ions leave guard cells, causing water to exit by osmosis. Guard cells become flaccid, and their thick inner walls straighten to close the pore.",
          "chapter": "Life Processes",
          "topic": "Osmotic Efflux & Flaccidity Closing Stomata",
          "studyTip": "Water exit drops guard-cell turgor so thick inner walls relax together, closing the stomatal pore."
        },
        {
          "id": 5,
          "question": "A patient suffers damage to the medulla oblongata while the cerebrum and cerebellum remain intact. Which of the following functions will be most severely impaired?",
          "options": [
            "Memory recall and voluntary motor coordination",
            "Maintenance of body posture and equilibrium",
            "Involuntary regulation of blood pressure, salivation, and vomiting",
            "Visual perception and auditory processing"
          ],
          "correctIndex": 2,
          "hint": "Distinguish between hindbrain components: cerebellum vs. medulla.",
          "explanation": "The medulla oblongata controls vital involuntary autonomic functions including heart rate, breathing, blood pressure, salivation, and vomiting.",
          "chapter": "Control and Coordination",
          "topic": "Medulla Autonomic Control vs Cortical/Cerebellar Roles",
          "studyTip": "Medulla oblongata governs involuntary blood pressure, salivation, vomiting, and breathing reflexes."
        },
        {
          "id": 6,
          "question": "Why does a tendril of a pea plant coil around a support when it comes in contact with it?",
          "options": [
            "Auxin accumulates on the side in contact with the support, stimulating faster cell elongation there",
            "Auxin diffuses away from the side of contact, causing faster cell elongation on the opposite side",
            "Gibberellins destroy cells on the contact side",
            "Cytokinins trigger rapid cell division exclusively on the inner curve"
          ],
          "correctIndex": 1,
          "hint": "Think of thigmotropism in terms of asymmetric growth caused by auxin redistribution.",
          "explanation": "Contact inhibits auxin on the touching side; higher auxin concentration on the free side stimulates greater cell elongation, bending the tendril around the support.",
          "chapter": "Control and Coordination",
          "topic": "Auxin-Driven Thigmotropism in Plant Tendrils",
          "studyTip": "Touch lowers auxin on the contact side; faster elongation on the outer free side curls the tendril around supports."
        },
        {
          "id": 7,
          "question": "Which endocrine gland secretes a hormone that requires iodine for its synthesis, and what is the direct metabolic consequence of its hyposecretion in adults?",
          "options": [
            "Pituitary gland; gigantism",
            "Thyroid gland; reduced basal metabolic rate (BMR) and goitre",
            "Adrenal cortex; elevated blood glucose",
            "Parathyroid gland; muscle tetany"
          ],
          "correctIndex": 1,
          "hint": "This gland regulates carbohydrate, protein, and fat metabolism.",
          "explanation": "The thyroid gland synthesizes thyroxine using iodine. Hyposecretion slows overall metabolism (low BMR) and causes thyroid enlargement (goitre).",
          "chapter": "Control and Coordination",
          "topic": "Thyroid Iodine Requirement & Hypothyroidism Effects",
          "studyTip": "Iodine is mandatory for thyroxine synthesis; deficiency lowers basal metabolic rate and causes goitre."
        },
        {
          "id": 8,
          "question": "Identify the correct sequence of events during double fertilization in angiosperms:",
          "options": [
            "Syngamy → Pollen tube entry into synergid → Triple fusion",
            "Pollen tube entry into ovule → Release of two male gametes → Syngamy and triple fusion",
            "Triple fusion → Pollination → Formation of diploid endosperm",
            "Formation of zygote → Germination of pollen grain → Degeneration of antipodals"
          ],
          "correctIndex": 1,
          "hint": "One male gamete fuses with the egg cell, and the other fuses with the diploid secondary nucleus.",
          "explanation": "After pollen tube growth through the style into the embryo sac, two male gametes are discharged: one fuses with the egg (syngamy → diploid zygote) and the other fuses with two polar nuclei (triple fusion → triploid primary endosperm nucleus).",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Sequence of Double Fertilization Events",
          "studyTip": "Pollen tube discharges two male gametes into the embryo sac: syngamy (zygote) + triple fusion (endosperm)."
        },
        {
          "id": 9,
          "question": "Why is the surgical removal of ovaries (oophorectomy) in a human female followed by the cessation of menstruation, even if the uterus remains completely healthy?",
          "options": [
            "The pituitary gland stops producing all hormones",
            "Ovarian follicles and corpus luteum are the source of estrogen and progesterone needed to build and maintain the endometrium",
            "Ovulation continues inside the fallopian tubes without shedding",
            "The uterine lining becomes permanently calcified"
          ],
          "correctIndex": 1,
          "hint": "Menstruation is the shedding of a thickened endometrial lining built up by ovarian steroids.",
          "explanation": "Without ovaries, estrogen and progesterone are not secreted, so the uterine endometrium never proliferates or thickens, halting the menstrual cycle.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Ovarian Hormones Sustaining Endometrial Menstrual Cycling",
          "studyTip": "Without ovarian estrogen and progesterone after oophorectomy, the endometrium never thickens or sheds."
        },
        {
          "id": 10,
          "question": "Which contraceptive method alters the hormonal balance of the body to prevent ovulation AND carries zero protection against Sexually Transmitted Diseases (STDs)?",
          "options": [
            "Copper-T (IUCD)",
            "Oral contraceptive pills",
            "Male latex condoms",
            "Tubectomy"
          ],
          "correctIndex": 1,
          "hint": "Distinguish between mechanical barriers, intrauterine devices, surgical sterilization, and systemic hormonal methods.",
          "explanation": "Oral pills contain synthetic estrogen/progesterone that inhibit FSH/LH release, blocking ovulation, but offer no physical barrier against pathogens.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Hormonal Oral Pills vs STD Protection",
          "studyTip": "Oral pills suppress ovulation hormonally but provide no physical barrier against sexually transmitted infections."
        },
        {
          "id": 11,
          "question": "In a Mendelian dihybrid cross between a homozygous round-yellow pea plant (RRYY) and a homozygous wrinkled-green pea plant (rryy), what proportion of the F₂ progeny will be phenotypically round-green AND genotypically homozygous for both traits?",
          "options": [
            "3/16",
            "1/16",
            "9/16",
            "2/16"
          ],
          "correctIndex": 1,
          "hint": "Phenotypically round-green corresponds to R_yy; check how many out of 16 are specifically RRyy.",
          "explanation": "Out of 16 F₂ combinations, 3 are round-green (1 RRyy + 2 Rryy). Only 1/16 is homozygous for both traits (RRyy).",
          "chapter": "Heredity and Evolution",
          "topic": "Counting Double-Homozygous Recombinant in F₂",
          "studyTip": "Out of 3/16 round-green seeds in dihybrid F₂, only 1/16 has the homozygous RRyy genotype."
        },
        {
          "id": 12,
          "question": "A man with blood group A marries a woman with blood group B. Their first child has blood group O. What is the probability that their second child will have blood group AB?",
          "options": [
            "0%",
            "25%",
            "50%",
            "75%"
          ],
          "correctIndex": 1,
          "hint": "Having a child with blood group O (ii) proves both parents are heterozygous.",
          "explanation": "Father's genotype is Iᴬ i and mother's genotype is Iᴮ i. The possible offspring genotypes are Iᴬ Iᴮ (AB), Iᴬ i (A), Iᴮ i (B), and ii (O), each with a 25% (1/4) probability.",
          "chapter": "Heredity and Evolution",
          "topic": "ABO Blood Group Heterozygous Cross Probability",
          "studyTip": "A child with blood group O (ii) proves parents are Iᴬi × Iᴮi, giving 25% (1/4) probability of IᴬIᴮ (AB)."
        },
        {
          "id": 13,
          "question": "In human beings, why is the statistical probability of a child being a boy or a girl strictly 50% at each conception?",
          "options": [
            "Females produce two types of ova (X and Y) in equal proportions",
            "Males produce 50% X-bearing sperm and 50% Y-bearing sperm, and fertilization is random",
            "The Y chromosome is dominant over two X chromosomes",
            "Environmental temperature inside the uterus determines sex"
          ],
          "correctIndex": 1,
          "hint": "Humans exhibit XX-XY male heterogamety.",
          "explanation": "Mothers always contribute an X chromosome, while fathers produce equal numbers of X and Y gametes during meiosis.",
          "chapter": "Heredity and Evolution",
          "topic": "XY Male Heterogamety & 50% Sex Ratio",
          "studyTip": "Fathers produce 50% X-sperm and 50% Y-sperm, making each conception an independent 50–50 event."
        },
        {
          "id": 14,
          "question": "Which of the following correctly explains why variation is beneficial to a species over evolutionary time even if it may not immediately benefit an individual?",
          "options": [
            "Variations always increase the reproductive rate of every individual",
            "If an environmental niche drastically changes, a subset of individuals with pre-existing adaptive variations can survive and prevent species extinction",
            "Variations prevent mutations from occurring in DNA",
            "All variations are acquired during an organism's lifetime and passed directly to offspring"
          ],
          "correctIndex": 1,
          "hint": "Think of bacterial resistance to sudden heatwaves or antibiotics.",
          "explanation": "Pre-existing genetic variation acts as an evolutionary buffer against sudden environmental shifts, ensuring population survival.",
          "chapter": "Heredity and Evolution",
          "topic": "Evolutionary Survival Value of Pre-Existing Variation",
          "studyTip": "Pre-existing genetic diversity ensures some variants survive abrupt environmental shifts to save the species."
        },
        {
          "id": 15,
          "question": "In a terrestrial ecosystem, green plants capture about 1% of the solar energy falling on their leaves. If 10,000 J of solar energy strikes the leaves of plants in a food chain: Plant → Deer → Tiger, how much energy will be available to the tiger?",
          "options": [
            "100 J",
            "10 J",
            "1 J",
            "0.1 J"
          ],
          "correctIndex": 2,
          "hint": "Apply the 1% solar capture rule at the producer level, then the 10% law for each subsequent trophic transfer.",
          "explanation": "Plants capture 1% of 10,000 J = 100 J. Deer gets 10% of 100 J = 10 J. Tiger gets 10% of 10 J = 1 J.",
          "chapter": "Our Environment",
          "topic": "1% Solar Capture & 10% Trophic Energy Calculation",
          "studyTip": "Apply 1% at producer level (10,000 → 100 J), then 10% per trophic transfer (100 → 10 → 1 J)."
        },
        {
          "id": 16,
          "question": "Why are food chains in nature generally restricted to only 3 or 4 trophic levels?",
          "options": [
            "Top carnivores cannot digest plant cellulose",
            "Due to the 10% law of energy transfer, very little usable energy remains after 3 or 4 steps to support another trophic level",
            "Decomposers consume all energy at the third trophic level",
            "Solar radiation is completely absorbed by primary consumers"
          ],
          "correctIndex": 1,
          "hint": "Energy flow is unidirectional and suffers massive respiratory heat loss at each step.",
          "explanation": "Roughly 90% of energy is lost as heat and metabolic work at each trophic transfer, leaving insufficient energy beyond the fourth level.",
          "chapter": "Our Environment",
          "topic": "Why Food Chains Rarely Exceed 3–4 Trophic Levels",
          "studyTip": "~90% energy dissipates as metabolic heat per transfer, leaving too little usable energy beyond level 4."
        },
        {
          "id": 17,
          "question": "Which chemical reaction accurately represents the formation of ozone in the stratosphere?",
          "options": [
            "O₂ —[UV]→ O + O; followed by O + O₂ → O₃",
            "3CO₂ —[UV]→ 2O₃ + 3C",
            "CFC + O₂ —[UV]→ O₃ + Cl",
            "2H₂O —[UV]→ O₃ + 2H₂"
          ],
          "correctIndex": 0,
          "hint": "High-energy UV radiation splits molecular oxygen into free oxygen atoms.",
          "explanation": "UV radiation splits O₂ into free oxygen atoms (O), which combine with intact O₂ molecules to form ozone (O₃).",
          "chapter": "Our Environment",
          "topic": "UV-Driven Stratospheric Ozone Synthesis",
          "studyTip": "Solar UV splits O₂ into free O atoms that combine with O₂ molecules to generate stratospheric O₃."
        },
        {
          "id": 18,
          "question": "Biomagnification of DDT in an aquatic food chain (Phytoplankton → Zooplankton → Small Fish → Fish-eating Bird) occurs primarily because DDT is:",
          "options": [
            "Rapidly excreted through gills and kidneys",
            "Non-biodegradable and fat-soluble, accumulating in tissues at progressively higher trophic levels",
            "Synthesized naturally by phytoplankton",
            "Converted into glucose by decomposers"
          ],
          "correctIndex": 1,
          "hint": "Think of why persistent synthetic chemicals cannot be metabolized or excreted.",
          "explanation": "Because DDT is neither metabolized nor excreted, its concentration multiplies as organisms at each higher level consume large biomass from the lower level.",
          "chapter": "Our Environment",
          "topic": "DDT Fat-Solubility & Biological Magnification",
          "studyTip": "Non-biodegradable fat-soluble toxins resist breakdown/excretion and concentrate at higher trophic levels."
        },
        {
          "id": 19,
          "question": "What happens during the light-independent phase (dark reaction) of photosynthesis in plants?",
          "options": [
            "Splitting of water molecules into hydrogen and oxygen using solar photons",
            "Reduction of carbon dioxide to carbohydrates using ATP and NADPH produced during the light reaction",
            "Excitation of chlorophyll electrons by red and blue light",
            "Opening of lenticels for nocturnal transpiration"
          ],
          "correctIndex": 1,
          "hint": "The dark reaction does not require direct light, only the chemical energy carriers formed in the light reaction.",
          "explanation": "Photolysis of water and chlorophyll excitation occur in the light reaction; CO₂ reduction into glucose occurs in the stroma via chemical energy from ATP/NADPH.",
          "chapter": "Life Processes",
          "topic": "Light-Independent CO₂ Reduction Using ATP/NADPH",
          "studyTip": "The stroma dark reaction reduces CO₂ into carbohydrates using chemical energy stored by light reactions."
        },
        {
          "id": 20,
          "question": "In human digestion, why is it essential for the acidic chyme entering the duodenum from the stomach to be made alkaline?",
          "options": [
            "To activate salivary amylase",
            "Because pancreatic enzymes like trypsin and lipase function optimally only in an alkaline medium",
            "To prevent the emulsification of fats by bile salts",
            "To kill anaerobic bacteria in the large intestine"
          ],
          "correctIndex": 1,
          "hint": "Pepsin requires acidic pH, whereas pancreatic juice enzymes require basic pH.",
          "explanation": "Bile juice and pancreatic bicarbonate neutralize gastric HCl so trypsin and pancreatic lipase can act efficiently in an alkaline environment.",
          "chapter": "Life Processes",
          "topic": "Bile Alkalinization for Pancreatic Enzymes",
          "studyTip": "Bile salts and bicarbonate neutralize acidic chyme so pancreatic trypsin and lipase act in alkaline pH."
        },
        {
          "id": 21,
          "question": "Which chamber of the human heart has the thickest muscular wall, and why?",
          "options": [
            "Right atrium, because it receives blood from the entire body",
            "Right ventricle, because it pumps blood to the lungs against high resistance",
            "Left ventricle, because it pumps oxygenated blood into the aorta to reach all systemic organs at high pressure",
            "Left atrium, because it receives oxygenated blood from four pulmonary veins"
          ],
          "correctIndex": 2,
          "hint": "Compare the distance and vascular resistance of pulmonary circulation versus systemic circulation.",
          "explanation": "Systemic circulation spans the entire body and requires significantly higher pressure than pulmonary circulation to the nearby lungs.",
          "chapter": "Life Processes",
          "topic": "Why the Left Ventricle Wall Is Thickest",
          "studyTip": "The left ventricle drives oxygenated blood through high-resistance systemic arteries to the whole body."
        },
        {
          "id": 22,
          "question": "In vegetative propagation by grafting, the rooted plant is called the stock and the stem cutting grafted onto it is called the scion. Which traits will the fruits produced on the scion branches exhibit?",
          "options": [
            "Exclusively the genetic traits of the stock",
            "Exclusively the genetic traits of the scion",
            "A 50:50 genetic hybrid of stock and scion",
            "Seedless sterile traits due to chromosome doubling"
          ],
          "correctIndex": 1,
          "hint": "Grafting joins tissues without sexual fusion of gametes.",
          "explanation": "The stock provides water, minerals, and anchorage, while the scion retains its original genotype and produces flowers and fruits true to the scion variety.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Stock Support vs Scion Genetic Fruit Traits",
          "studyTip": "Rooted stock supplies water and minerals, while scion tissues dictate the genetic variety of fruits produced."
        },
        {
          "id": 23,
          "question": "What is the role of the prostate gland and seminal vesicles in the human male reproductive system?",
          "options": [
            "Production of testosterone and maturation of spermatids",
            "Secretion of fluid that provides nutrition (fructose) and a liquid medium for easy transport of sperms",
            "Filtration of urine before ejaculation",
            "Meiotic division of spermatogonia"
          ],
          "correctIndex": 1,
          "hint": "Sperms are produced in the testes, whereas accessory glands contribute seminal plasma.",
          "explanation": "Along the vas deferens, seminal vesicles and the prostate add secretions forming semen, supplying energy and motility fluid for sperm.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Accessory Gland Secretions in Male Semen",
          "studyTip": "Prostate and seminal vesicles add nutrient-rich fluid supporting sperm energy and transport along the urethra."
        },
        {
          "id": 24,
          "question": "If a plant species reproduces exclusively via asexual spores for thousands of generations in a stable environment, what is its primary evolutionary disadvantage compared to a sexually reproducing species?",
          "options": [
            "Inability to colonize new habitats rapidly",
            "Extremely low genetic diversity, making the entire population vulnerable to a single novel pathogen or climate shift",
            "High energy expenditure in finding mates",
            "Loss of photosynthetic pigments"
          ],
          "correctIndex": 1,
          "hint": "Asexual spores are produced mitotically and are genetically identical clones.",
          "explanation": "Without meiosis and gametic fusion, genetic recombination is absent, leaving the uniform population defenseless against new selective pressures.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Clonal Asexual Spores & Pathogen Vulnerability",
          "studyTip": "Zero meiotic recombination yields genetically uniform clones vulnerable to any new disease or climate stress."
        },
        {
          "id": 25,
          "question": "Which of the following pathways correctly traces a reflex arc when a person accidentally touches a hot iron?",
          "options": [
            "Thermoreceptor → Motor neuron → Spinal cord → Sensory neuron → Effector muscle",
            "Thermoreceptor → Sensory neuron → Relay neuron (spinal cord) → Motor neuron → Effector muscle",
            "Effector muscle → Sensory neuron → Cerebrum → Motor neuron → Thermoreceptor",
            "Thermoreceptor → Relay neuron → Cerebellum → Motor neuron → Effector muscle"
          ],
          "correctIndex": 1,
          "hint": "Sensory (afferent) fibers carry impulses to the CNS, and motor (efferent) fibers carry commands away from the CNS.",
          "explanation": "Heat receptors trigger an impulse along a sensory neuron to the spinal cord interneuron (relay neuron), which immediately signals a motor neuron to contract the arm muscle.",
          "chapter": "Control and Coordination",
          "topic": "Complete Reflex Arc Receptor-to-Effector Pathway",
          "studyTip": "Trace direction: thermoreceptor → sensory neuron → spinal relay neuron → motor neuron → effector muscle."
        }
      ]
    }
  ],
  "8": [
    {
      "id": "math",
      "title": "Mathematics",
      "questionCount": 25,
      "questions": [
        {
          "id": 1,
          "question": "If the HCF of 657 and 963 is expressible in the form 657x + 963(-15), then the value of x is:",
          "options": [
            "21",
            "22",
            "23",
            "24"
          ],
          "correctIndex": 1,
          "hint": "Find HCF(657, 963) first using prime factorization or Euclid's division algorithm, then equate it to 657x - 14445.",
          "explanation": "657 = 3² × 73 and 963 = 3² × 107, so HCF = 9. Setting 657x + 963(-15) = 9 → 657x = 14445 + 9 = 14454 → x = 14454 / 657 = 22.",
          "chapter": "Real Numbers",
          "topic": "Linear Combination of HCF(657, 963)",
          "studyTip": "Compute HCF via Euclid's algorithm or prime factors first, then solve 657x - 963×15 = HCF."
        },
        {
          "id": 2,
          "question": "If α and β are the zeroes of the quadratic polynomial f(x) = x² - p(x + 1) - c, then the value of (α + 1)(β + 1) is:",
          "options": [
            "c - 1",
            "1 - c",
            "c",
            "1 + c"
          ],
          "correctIndex": 1,
          "hint": "Expand the polynomial into standard form ax² + bx + k to find α + β and αβ.",
          "explanation": "f(x) = x² - px - (p + c). Thus, α + β = p and αβ = -(p + c). Now, (α + 1)(β + 1) = αβ + α + β + 1 = -p - c + p + 1 = 1 - c.",
          "chapter": "Polynomials",
          "topic": "Zeroes Product Expression (α + 1)(β + 1)",
          "studyTip": "Expand f(x) into x² - px - (p + c) before extracting sum α + β and product αβ."
        },
        {
          "id": 3,
          "question": "For what value of k does the system of equations kx + 3y = k - 3 and 12x + ky = k have infinitely many solutions?",
          "options": [
            "6",
            "-6",
            "± 6",
            "3"
          ],
          "correctIndex": 0,
          "hint": "Apply a₁/a₂ = b₁/b₂ = c₁/c₂ and verify that both ratios hold simultaneously for the chosen value of k.",
          "explanation": "k/12 = 3/k → k² = 36 → k = ± 6. Also, 3/k = (k - 3)/k → k - 3 = 3 → k = 6. For k = -6, 3/(-6) = -1/2 while (-9)/(-6) = 3/2, which are unequal. Thus, k = 6.",
          "chapter": "Pair of Linear Equations",
          "topic": "Verifying Consistent Infinite Solutions Parameter",
          "studyTip": "Test both ±6 roots from a₁/a₂ = b₁/b₂ in the constant ratio c₁/c₂ to discard inconsistent k = -6."
        },
        {
          "id": 4,
          "question": "If the roots of the equation (b - c)x² + (c - a)x + (a - b) = 0 are equal, then which of the following is true?",
          "options": [
            "2b = a + c",
            "b² = ac",
            "2a = b + c",
            "2c = a + b"
          ],
          "correctIndex": 0,
          "hint": "Notice that x = 1 satisfies the equation, or set the discriminant D = 0.",
          "explanation": "Since the sum of coefficients (b - c) + (c - a) + (a - b) = 0, x = 1 is a root. Because the roots are equal, both roots equal 1. Product of roots = 1 × 1 = (a - b)/(b - c) → b - c = a - b → 2b = a + c.",
          "chapter": "Quadratic Equations",
          "topic": "Equal Roots with Zero Coefficient Sum",
          "studyTip": "Verify x = 1 satisfies (b - c) + (c - a) + (a - b) = 0, forcing double root 1 and c/a = 1."
        },
        {
          "id": 5,
          "question": "If the pᵗʰ term of an AP is q and the qᵗʰ term is p, then its (p + q)ᵗʰ term is:",
          "options": [
            "p + q",
            "p - q",
            "0",
            "1"
          ],
          "correctIndex": 2,
          "hint": "Subtract the two equations a + (p - 1)d = q and a + (q - 1)d = p to find the common difference d.",
          "explanation": "Subtracting gives (p - q)d = q - p → d = -1. Substituting back gives a = p + q - 1. Then a_p+q = a + (p + q - 1)d = (p + q - 1) + (p + q - 1)(-1) = 0.",
          "chapter": "Arithmetic Progressions",
          "topic": "Zero (p + q)ᵗʰ Term Property",
          "studyTip": "Subtract a_p = q and a_q = p to find d = -1 and a = p + q - 1, giving a_{p+q} = 0."
        },
        {
          "id": 6,
          "question": "The ratio of the sum of n terms of two APs is (7n + 1) : (4n + 27). The ratio of their mᵗʰ terms is:",
          "options": [
            "(14m - 6) : (8m + 23)",
            "(14m + 6) : (8m - 23)",
            "(7m - 1) : (4m + 27)",
            "(14m - 1) : (8m + 23)"
          ],
          "correctIndex": 0,
          "hint": "Replace n with 2m - 1 in the ratio of sums, because (S₂m-1)/(S'₂m-1) = aₘ/a'ₘ.",
          "explanation": "Sₙ/S'ₙ = (2a₁ + (n-1)d₁)/(2a₂ + (n-1)d₂). For the mᵗʰ term, we need (n-1)/2 = m - 1 → n = 2m - 1. Substituting n = 2m - 1 gives (7(2m - 1) + 1)/(4(2m - 1) + 27) = (14m - 6)/(8m + 23).",
          "chapter": "Arithmetic Progressions",
          "topic": "mᵗʰ Term Ratio from Prefix Sum Ratio",
          "studyTip": "Match (n - 1)/2 = m - 1 by substituting n = 2m - 1 into the ratio of S_n formulas."
        },
        {
          "id": 7,
          "question": "In Δ ABC, DE ∥ BC where D lies on AB and E lies on AC. If AD = x, DB = x - 2, AE = x + 2, and EC = x - 1, then the value of x is:",
          "options": [
            "3",
            "4",
            "5",
            "6"
          ],
          "correctIndex": 1,
          "hint": "Apply Thales' Theorem (Basic Proportionality Theorem): AD/DB = AE/EC.",
          "explanation": "x/(x - 2) = (x + 2)/(x - 1) → x(x - 1) = (x - 2)(x + 2) → x² - x = x² - 4 → x = 4.",
          "chapter": "Triangles",
          "topic": "Thales' Theorem Equation in x",
          "studyTip": "Set AD/DB = AE/EC, cross-multiply cleanly, and verify x - 2 > 0."
        },
        {
          "id": 8,
          "question": "A vertical pole of length 6 m casts a shadow 4 m long on the ground and at the same time a tower casts a shadow 28 m long. If a second pole next to the tower casts a shadow of 10 m, what is the difference between the height of the tower and the second pole?",
          "options": [
            "27 m",
            "25 m",
            "30 m",
            "21 m"
          ],
          "correctIndex": 0,
          "hint": "At the same time, the ratio of height to shadow length is constant for all vertical objects.",
          "explanation": "Height-to-shadow ratio = 6/4 = 1.5. Tower height = 28 × 1.5 = 42 m. Second pole height = 10 × 1.5 = 15 m. Difference = 42 - 15 = 27 m.",
          "chapter": "Triangles",
          "topic": "Simultaneous Shadow Proportions",
          "studyTip": "At the same solar angle, height-to-shadow ratio stays constant for all vertical poles and towers."
        },
        {
          "id": 9,
          "question": "The coordinates of the circumcenter of the triangle formed by the points A(3, 0), B(-1, -6), and C(4, -1) are:",
          "options": [
            "(1, -3)",
            "(2, -3)",
            "(1, -2)",
            "(2, -2)"
          ],
          "correctIndex": 0,
          "hint": "Equate the squared distances OA² = OB² = OC² for circumcenter O(x, y).",
          "explanation": "(x - 3)² + y² = (x + 1)² + (y + 6)² → -6x + 9 = 2x + 1 + 12y + 36 → 8x + 12y = -28 → 2x + 3y = -7. Also, (x - 3)² + y² = (x - 4)² + (y + 1)² → -6x + 9 = -8x + 16 + 2y + 1 → 2x - 2y = 8 → x - y = 4. Solving gives x = 1, y = -3.",
          "chapter": "Coordinate Geometry",
          "topic": "Circumcenter from Equidistant Vertices",
          "studyTip": "Equate OA² = OB² and OA² = OC² to obtain two linear equations in x and y."
        },
        {
          "id": 10,
          "question": "If the points A(a, 0), B(0, b), and C(1, 1) are collinear, then the value of 1/a + 1/b is:",
          "options": [
            "0",
            "1",
            "-1",
            "2"
          ],
          "correctIndex": 1,
          "hint": "Set the area of Δ ABC equal to zero.",
          "explanation": "Area = 1/2|a(b - 1) + 0(1 - 0) + 1(0 - b)| = 0 → ab - a - b = 0 → a + b = ab. Dividing by ab gives 1/a + 1/b = 1.",
          "chapter": "Coordinate Geometry",
          "topic": "Collinear Intercept Condition 1/a + 1/b = 1",
          "studyTip": "Set triangle area to zero for (a, 0), (0, b), (1, 1) and divide ab - a - b = 0 by ab."
        },
        {
          "id": 11,
          "question": "If secθ + tanθ = p, then the value of sinθ in terms of p is:",
          "options": [
            "(p² - 1)/(p² + 1)",
            "(p² + 1)/(p² - 1)",
            "2p/(p² + 1)",
            "(p² - 1)/2p"
          ],
          "correctIndex": 0,
          "hint": "Use sec²θ - tan²θ = 1 to get secθ - tanθ = 1/p, then solve for secθ and tanθ.",
          "explanation": "Adding secθ + tanθ = p and secθ - tanθ = 1/p gives 2secθ = (p² + 1)/p. Subtracting gives 2tanθ = (p² - 1)/p. Dividing the second by the first yields tanθ/secθ = sinθ = (p² - 1)/(p² + 1).",
          "chapter": "Introduction to Trigonometry",
          "topic": "Expressing sinθ from secθ + tanθ = p",
          "studyTip": "Combine secθ + tanθ = p with secθ - tanθ = 1/p using sec²θ - tan²θ = 1."
        },
        {
          "id": 12,
          "question": "If sinθ + sin²θ + sin³θ = 1, then the value of cos⁶θ - 4cos⁴θ + 8cos²θ is:",
          "options": [
            "2",
            "3",
            "4",
            "1"
          ],
          "correctIndex": 2,
          "hint": "Rewrite the given equation as sinθ(1 + sin²θ) = 1 - sin²θ = cos²θ, then square both sides.",
          "explanation": "sinθ(2 - cos²θ) = cos²θ. Squaring both sides: (1 - cos²θ)(4 - 4cos²θ + cos⁴θ) = cos⁴θ → 4 - 8cos²θ + 5cos⁴θ - cos⁶θ = cos⁴θ → cos⁶θ - 4cos⁴θ + 8cos²θ = 4.",
          "chapter": "Introduction to Trigonometry",
          "topic": "Higher-Degree Cos Polynomial from Sin Identity",
          "studyTip": "Rewrite sinθ(2 - cos²θ) = cos²θ, square both sides, and convert sin²θ to 1 - cos²θ."
        },
        {
          "id": 13,
          "question": "From the top of a tower h m high, the angles of depression of two objects on the ground on the same side of the tower are α and β (α > β). The distance between the two objects is:",
          "options": [
            "h(cotβ - cotα)",
            "h(tanα - tanβ)",
            "h(cotα - cotβ)",
            "h(tanβ - tanα)"
          ],
          "correctIndex": 0,
          "hint": "The larger angle of depression α corresponds to the object closer to the base of the tower.",
          "explanation": "Distance of nearer object x₁ = hcotα and farther object x₂ = hcotβ. Since α > β, cotβ > cotα, so distance = x₂ - x₁ = h(cotβ - cotα).",
          "chapter": "Applications of Trigonometry",
          "topic": "Same-Side Depression Distance Between Objects",
          "studyTip": "Remember larger depression angle α lies closer to the tower base, so distance is h(cotβ - cotα)."
        },
        {
          "id": 14,
          "question": "A circle is inscribed in a Δ ABC having sides AB = 8 cm, BC = 10 cm, and CA = 12 cm. If the circle touches AB, BC, and CA at D, E, and F respectively, then AD × BE × CF equals:",
          "options": [
            "105 cm³",
            "90 cm³",
            "120 cm³",
            "75 cm³"
          ],
          "correctIndex": 0,
          "hint": "Tangents from an external point are equal; use AD = s - BC, BE = s - AC, and CF = s - AB where s is the semi-perimeter.",
          "explanation": "Semi-perimeter s = (8 + 10 + 12)/2 = 15 cm. Then AD = 15 - 10 = 5 cm, BE = 15 - 12 = 3 cm, and CF = 15 - 8 = 7 cm. Product = 5 × 3 × 7 = 105 cm³.",
          "chapter": "Circles",
          "topic": "Incircle Tangent Segments Product",
          "studyTip": "Compute semi-perimeter s = 15 cm first, then find AD = s - BC, BE = s - AC, CF = s - AB."
        },
        {
          "id": 15,
          "question": "Two tangents PA and PB are drawn to a circle with center O from an external point P. If OP equals the diameter of the circle, then Δ PAB is:",
          "options": [
            "Right-angled",
            "Isosceles but not equilateral",
            "Equilateral",
            "Scalene"
          ],
          "correctIndex": 2,
          "hint": "Find ∠ APO using sin(∠ APO) = OA/OP where OA = r and OP = 2r.",
          "explanation": "In right Δ OAP, sin(∠ APO) = r/2r = 1/2 → ∠ APO = 30°. By symmetry, ∠ APB = 60°. Since PA = PB, ∠ PAB = ∠ PBA = (180° - 60°)/2 = 60°, making Δ PAB equilateral.",
          "chapter": "Circles",
          "topic": "Equilateral Tangent Triangle When OP = 2r",
          "studyTip": "Use sin(∠APO) = r/(2r) = 1/2 → ∠APB = 60°; equal tangents PA = PB make ΔPAB equilateral."
        },
        {
          "id": 16,
          "question": "A chord of a circle of radius 10 cm subtends a right angle at the center. The area of the major segment is (use π = 3.14):",
          "options": [
            "285.5 cm²",
            "235.5 cm²",
            "264.5 cm²",
            "28.5 cm²"
          ],
          "correctIndex": 0,
          "hint": "Area of major segment = Area of circle - Area of minor segment.",
          "explanation": "Area of minor sector = 90/360 × 3.14 × 100 = 78.5 cm². Area of triangle = 1/2 × 10 × 10 = 50 cm². Minor segment = 78.5 - 50 = 28.5 cm². Major segment = 314 - 28.5 = 285.5 cm².",
          "chapter": "Areas Related to Circles",
          "topic": "Major Segment Area via Minor Segment Subtraction",
          "studyTip": "Subtract central right-triangle area from 90° sector first, then subtract minor segment from πr²."
        },
        {
          "id": 17,
          "question": "Three circles each of radius r touch each other externally. The area enclosed between them is:",
          "options": [
            "r²(√3 - π/2)",
            "r²(2√3 - π)",
            "r²(√3 - π)",
            "r²/2(√3 - π)"
          ],
          "correctIndex": 0,
          "hint": "Joining the centers forms an equilateral triangle of side 2r; subtract the areas of three 60° sectors.",
          "explanation": "Area of equilateral triangle = √3/4(2r)² = √3r². Combined area of three 60° sectors = 3 × 60/360π r² = (π r²)/2. Enclosed area = r²(√3 - π/2).",
          "chapter": "Areas Related to Circles",
          "topic": "Area Between Three Externally Tangent Circles",
          "studyTip": "Form an equilateral triangle of side 2r joining centers and subtract three 60° sectors (1 semicircle)."
        },
        {
          "id": 18,
          "question": "A hollow internal-external spherical shell of internal radius 3 cm and external radius 5 cm is melted and recast into a solid cylinder of diameter 14 cm. The height of the cylinder is:",
          "options": [
            "8/3 cm",
            "4/3 cm",
            "2 cm",
            "16/3 cm"
          ],
          "correctIndex": 0,
          "hint": "Equate 4/3π(R³ - r³) = π r_cyl² h.",
          "explanation": "4/3π(5³ - 3³) = π(7)² h → 4/3(125 - 27) = 49h → (4 × 98)/3 = 49h → h = 8/3 cm.",
          "chapter": "Surface Areas and Volumes",
          "topic": "Melting Spherical Shell into Solid Cylinder",
          "studyTip": "Equate shell volume (4/3)π(R³ - r³) directly to cylinder volume πr_cyl² h."
        },
        {
          "id": 19,
          "question": "If the radius of the base of a right circular cylinder is halved, keeping the height same, the ratio of the volume of the reduced cylinder to that of the original cylinder is:",
          "options": [
            "1 : 2",
            "1 : 4",
            "1 : 8",
            "4 : 1"
          ],
          "correctIndex": 1,
          "hint": "Volume is directly proportional to the square of the radius when height is constant.",
          "explanation": "V_new = π(r/2)² h = 1/4π r² h = 1/4V_orig, so the ratio is 1 : 4.",
          "chapter": "Surface Areas and Volumes",
          "topic": "Cylinder Volume Scaling on Halving Radius",
          "studyTip": "Cylinder volume V = πr²h scales with r² when height h stays fixed, reducing to 1/4."
        },
        {
          "id": 20,
          "question": "If the mode of a data set exceeds its mean by 12, then the mode exceeds the median by:",
          "options": [
            "4",
            "8",
            "6",
            "10"
          ],
          "correctIndex": 1,
          "hint": "Use the empirical formula Mode = 3Median - 2Mean and substitute Mean = Mode - 12.",
          "explanation": "Mode = 3Median - 2(Mode - 12) → 3Mode - 3Median = 24 → Mode - Median = 8.",
          "chapter": "Statistics",
          "topic": "Empirical Relation Mode - Median from Mode - Mean",
          "studyTip": "Substitute Mean = Mode - 12 into Mode = 3 Median - 2 Mean to isolate Mode - Median."
        },
        {
          "id": 21,
          "question": "The median of the following distribution is 28.5, and the total frequency is 60. What are the values of x and y respectively for class intervals 0-10 (5), 10-20 (x), 20-30 (20), 30-40 (15), 40-50 (y), 50-60 (5)?",
          "options": [
            "8, 7",
            "7, 8",
            "9, 6",
            "6, 9"
          ],
          "correctIndex": 0,
          "hint": "Use 45 + x + y = 60 and the median formula L + ((N/2 - cf)/f)h = 28.5 with median class 20-30.",
          "explanation": "20 + ((30 - (5 + x))/20) × 10 = 28.5 → (25 - x)/2 = 8.5 → 25 - x = 17 → x = 8. Since x + y = 15, y = 7.",
          "chapter": "Statistics",
          "topic": "Median Formula Missing Frequencies",
          "studyTip": "Set 5 + x + 20 + 15 + y + 5 = 60 and solve 28.5 = 20 + ((30 - (5 + x))/20)×10."
        },
        {
          "id": 22,
          "question": "Two dice are thrown simultaneously. What is the probability that the product of the numbers appearing on the top faces is a prime number?",
          "options": [
            "1/6",
            "1/12",
            "5/36",
            "7/36"
          ],
          "correctIndex": 0,
          "hint": "A product of two integers is prime only if one integer is 1 and the other is a prime number.",
          "explanation": "Favorable outcomes are (1, 2), (1, 3), (1, 5), (2, 1), (3, 1), (5, 1) — a total of 6 outcomes out of 36. Probability = 6/36 = 1/6.",
          "chapter": "Probability",
          "topic": "Two-Dice Prime Product Probability",
          "studyTip": "Count pairs (1, p) and (p, 1) where p ∈ {2, 3, 5}: 6 favorable outcomes out of 36."
        },
        {
          "id": 23,
          "question": "A bag contains 5 red balls and some blue balls. If the probability of drawing a blue ball is double that of a red ball, and then 5 more blue balls are added, what is the new probability of drawing a red ball?",
          "options": [
            "1/4",
            "1/3",
            "2/5",
            "1/5"
          ],
          "correctIndex": 0,
          "hint": "Find the initial number of blue balls first using P(B) = 2P(R), then update the total count.",
          "explanation": "Initially, x/(5 + x) = 2(5/(5 + x)) → x = 10 blue balls. Adding 5 more blue balls gives 15 blue and 5 red balls (total 20). New P(Red) = 5/20 = 1/4.",
          "chapter": "Probability",
          "topic": "Updating Sample Space After Adding Balls",
          "studyTip": "Solve P(B) = 2P(R) for initial 10 blue balls, then add 5 blue balls for N = 20."
        },
        {
          "id": 24,
          "question": "If x = asecθcosφ, y = bsecθsinφ, and z = ctanθ, then x²/a² + y²/b² - z²/c² equals:",
          "options": [
            "0",
            "1",
            "-1",
            "2"
          ],
          "correctIndex": 1,
          "hint": "Factor out sec²θ after summing x²/a² + y²/b².",
          "explanation": "x²/a² + y²/b² = sec²θ(cos²φ + sin²φ) = sec²θ. Subtracting z²/c² = tan²θ gives sec²θ - tan²θ = 1.",
          "chapter": "Introduction to Trigonometry",
          "topic": "3D Parametric Trig Identity Elimination",
          "studyTip": "Factor sec²θ from x²/a² + y²/b² using cos²φ + sin²φ = 1, then apply sec²θ - tan²θ = 1."
        },
        {
          "id": 25,
          "question": "If the zeros of the polynomial x³ - 3x² + x + 1 are a - b, a, and a + b, then a + b equals:",
          "options": [
            "1 ± √2",
            "-1 ± √2",
            "1 ± √3",
            "2 ± √2"
          ],
          "correctIndex": 0,
          "hint": "Use the sum of zeros to find a, and the product of zeros to find b.",
          "explanation": "Sum of zeros: (a - b) + a + (a + b) = 3 → 3a = 3 → a = 1. Product of zeros: (1 - b)(1)(1 + b) = -1 → 1 - b² = -1 → b² = 2 → b = ±√2. Thus, a + b = 1 ± √2.",
          "chapter": "Polynomials",
          "topic": "Cubic Polynomial Roots in AP",
          "studyTip": "Use sum of cubic roots -b/a = 3a to fix middle root a = 1, then product -d/a for b."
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
          "question": "An object is placed 15 cm in front of a concave mirror of focal length 10 cm. If the object is moved 5 cm away from the mirror (to 20 cm), by what distance and in which direction does the image shift?",
          "options": [
            "10 cm toward the mirror",
            "10 cm away from the mirror",
            "15 cm toward the mirror",
            "30 cm away from the mirror"
          ],
          "correctIndex": 0,
          "hint": "Compute v₁ at u₁ = -15 cm using 1/f = 1/v + 1/u, and note that u₂ = -20 cm is at the center of curvature 2f.",
          "explanation": "For u₁ = -15 cm, f = -10 cm: 1/v₁ = -1/10 - (-1/15) = -1/30 → v₁ = -30 cm. At u₂ = -20 cm (= 2f), v₂ = -20 cm. Thus, the image shifts from 30 cm to 20 cm, moving 10 cm toward the mirror.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Image Shift When Moving Object to 2f",
          "studyTip": "At u₂ = -20 cm = 2f, v₂ = -20 cm immediately; compare with v₁ = -30 cm from mirror formula."
        },
        {
          "id": 2,
          "question": "A convex lens of focal length 20 cm is placed in contact with a concave lens of focal length 50 cm. What is the power of the combination and the nature of the combined lens system?",
          "options": [
            "+3.0 D, converging",
            "-3.0 D, diverging",
            "+7.0 D, converging",
            "+0.03 D, diverging"
          ],
          "correctIndex": 0,
          "hint": "Convert focal lengths to meters first (f₁ = +0.20 m, f₂ = -0.50 m) and sum their powers P = P₁ + P₂.",
          "explanation": "P₁ = 1/(+0.20) = +5.0 D and P₂ = 1/(-0.50) = -2.0 D. Net power P = +5.0 - 2.0 = +3.0 D. Since P > 0, the combination acts as a converging lens.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Combined Power & Nature of Contact Lenses",
          "studyTip": "Convert focal lengths to meters preserving signs (+0.20 m, -0.50 m) before adding powers."
        },
        {
          "id": 3,
          "question": "Light enters from air into a glass slab of refractive index 1.50. If the speed of light in vacuum is 3 × 10⁸ m/s, what is the percentage reduction in the wavelength of light inside the glass?",
          "options": [
            "50%",
            "33.3%",
            "66.7%",
            "25%"
          ],
          "correctIndex": 1,
          "hint": "Frequency remains constant across media, so λ_glass = λₐir/n.",
          "explanation": "λ_glass = λ/1.5 = 2/3λ. The fractional decrease is (λ - 2/3λ)/λ = 1/3 ≈ 33.3%.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Wavelength Reduction Percentage Inside Glass",
          "studyTip": "Frequency stays constant across boundaries, so λ scales inversely with n: Δλ/λ = 1 - 1/1.5 = 33.3%."
        },
        {
          "id": 4,
          "question": "A concave mirror produces a three-times magnified real image of an object placed at 10 cm in front of it. Where is the image located, and what is the radius of curvature of the mirror?",
          "options": [
            "-30 cm in front of mirror; R = 15 cm",
            "+30 cm behind mirror; R = 15 cm",
            "-30 cm in front of mirror; R = 7.5 cm",
            "-20 cm in front of mirror; R = 15 cm"
          ],
          "correctIndex": 0,
          "hint": "For a real image formed by a mirror, magnification m = -v/u = -3.",
          "explanation": "m = -3 = -v/(-10) → v = -30 cm. Using the mirror formula: 1/f = 1/(-30) + 1/(-10) = -4/30 → f = -7.5 cm. Radius of curvature |R| = 2|f| = 15 cm.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Image Position & Radius of Curvature",
          "studyTip": "Apply m = -v/u = -3 first to locate v = -30 cm, solve f = -7.5 cm, and double |f| for R = 15 cm."
        },
        {
          "id": 5,
          "question": "A ray of light is incident at an angle of 60° on one face of a rectangular glass slab of thickness t and refractive index √3. What is the angle of refraction inside the slab, and what is the angle between the incident ray direction and the emergent ray?",
          "options": [
            "30° and 0°",
            "30° and 30°",
            "45° and 0°",
            "60° and 0°"
          ],
          "correctIndex": 0,
          "hint": "Use Snell's law sin i = nsin r, and remember that opposite faces of a rectangular slab are parallel.",
          "explanation": "sin r = (sin 60°)/√3 = √3/2/√3 = 1/2 → r = 30°. Because the two refracting faces are parallel, the emergent ray exits at 60°, parallel to the incident ray (0° angular deviation, only lateral shift).",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Refraction & Parallel Emergence in Glass Slab",
          "studyTip": "Find sin r = sin 60° / √3 = 1/2 (r = 30°); parallel slab faces keep emergent angle equal to 60° (0° deviation)."
        },
        {
          "id": 6,
          "question": "A person cannot see objects distinctly beyond 2 m from their eyes. What type of lens and power are required to restore normal distant vision?",
          "options": [
            "Concave lens of power -0.5 D",
            "Convex lens of power +0.5 D",
            "Concave lens of power -2.0 D",
            "Convex lens of power +2.0 D"
          ],
          "correctIndex": 0,
          "hint": "For myopia with far point d = 2 m, the corrective lens must form a virtual image of an object at ∞ at v = -2 m.",
          "explanation": "1/f = 1/(-2) - 1/∞ = -0.5 m⁻¹ → P = -0.5 D (concave/diverging lens).",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Concave Lens Power from Myopic Far Point",
          "studyTip": "Place virtual image at far point v = -2 m for distant u = -∞ to get P = -0.5 D."
        },
        {
          "id": 7,
          "question": "A hypermetropic eye has a near point at 75 cm. What is the power of the corrective lens needed to read a book held at the normal near point of 25 cm?",
          "options": [
            "+2.67 D",
            "-2.67 D",
            "+4.00 D",
            "+1.33 D"
          ],
          "correctIndex": 0,
          "hint": "Set u = -25 cm = -0.25 m and v = -75 cm = -0.75 m in the lens formula.",
          "explanation": "P = 1/f = 1/(-0.75) - 1/(-0.25) = -4/3 + 4 = +8/3 D ≈ +2.67 D.",
          "chapter": "Human Eye and Colourful World",
          "topic": "Convex Lens Power from Hypermetropic Near Point",
          "studyTip": "Substitute v = -0.75 m and u = -0.25 m into 1/f = 1/v - 1/u to compute P = +8/3 ≈ +2.67 D."
        },
        {
          "id": 8,
          "question": "When white light passes through an equilateral glass prism, violet light bends the most while red light bends the least. Which physical relationship explains this dispersion?",
          "options": [
            "Refractive index of glass is inversely proportional to wavelength (λ_violet < λ_red → n_violet > n_red)",
            "Violet light travels faster in glass than red light",
            "Red light undergoes total internal reflection at the first face",
            "Frequency of violet light decreases inside the prism"
          ],
          "correctIndex": 0,
          "hint": "Shorter wavelengths interact more strongly with the medium and travel slower in glass.",
          "explanation": "Since λ_violet ≈ 400 nm is shorter than λ_red ≈ 700 nm, glass has a higher refractive index for violet light, causing greater angular deviation.",
          "chapter": "Human Eye and Colourful World",
          "topic": "Wavelength Dependence of Prism Dispersion",
          "studyTip": "Shorter wavelength violet light experiences higher refractive index in glass (n_violet > n_red) and bends more."
        },
        {
          "id": 9,
          "question": "Why do stars appear to twinkle at night whereas planets do not?",
          "options": [
            "Stars emit pulsed light, while planets emit steady reflected light",
            "Stars act as point sources of light whose apparent position and brightness fluctuate due to atmospheric refraction, whereas planets are extended sources where fluctuations average out to zero",
            "Planets are above the Earth's atmosphere",
            "Light from planets undergoes Rayleigh scattering while starlight does not"
          ],
          "correctIndex": 1,
          "hint": "Compare the angular size of distant stars versus relatively nearby planets as seen from Earth.",
          "explanation": "A planet subtends a larger apparent disc composed of many point-sized light elements; turbulent atmospheric refraction shifts cancel out across the disc, keeping total brightness steady.",
          "chapter": "Human Eye and Colourful World",
          "topic": "Why Stars Twinkle While Extended Planets Do Not",
          "studyTip": "Atmospheric turbulence shifts point-starlight noticeably, whereas extended planet discs average shifts to zero."
        },
        {
          "id": 10,
          "question": "A cylindrical copper wire of resistance R is stretched uniformly so that its length increases by 100% (doubles), while its volume remains constant. What is its new resistance?",
          "options": [
            "2R",
            "4R",
            "8R",
            "R/2"
          ],
          "correctIndex": 1,
          "hint": "When length doubles at constant volume (A₁ L₁ = A₂ L₂), cross-sectional area halves.",
          "explanation": "L' = 2L and A' = A/2. Therefore, R' = ρL'/A' = ρ2L/A/2 = 4ρL/A = 4R.",
          "chapter": "Electricity",
          "topic": "Resistance Scaling on 100% Length Stretch",
          "studyTip": "Doubling length (L' = 2L) halves area (A' = A/2) at constant volume, quadrupling resistance to 4R."
        },
        {
          "id": 11,
          "question": "Three resistors of 2 Ω, 3 Ω, and 6 Ω are connected to achieve an equivalent resistance of 4 Ω. How are they connected?",
          "options": [
            "All three in series",
            "All three in parallel",
            "3 Ω and 6 Ω in parallel, and this combination in series with 2 Ω",
            "2 Ω and 3 Ω in parallel, and this combination in series with 6 Ω"
          ],
          "correctIndex": 2,
          "hint": "Find a parallel pair whose combined resistance is 2 Ω, then add 2 Ω in series.",
          "explanation": "Parallel combination of 3 Ω and 6 Ω gives Rₚ = (3 × 6)/(3 + 6) = 2 Ω. Adding 2 Ω in series yields 2 Ω + 2 Ω = 4 Ω.",
          "chapter": "Electricity",
          "topic": "Combining 2 Ω, 3 Ω, 6 Ω for 4 Ω Total",
          "studyTip": "Combine 3 Ω and 6 Ω in parallel (2 Ω) first, then place in series with 2 Ω."
        },
        {
          "id": 12,
          "question": "Two electric bulbs rated 100 W, 220 V and 60 W, 220 V are connected in series across a 220 V mains supply. Which bulb glows brighter and why?",
          "options": [
            "The 100 W bulb, because it has lower resistance",
            "The 60 W bulb, because it has higher resistance and the same current flows through both in series (P = I² R)",
            "Both glow with equal brightness",
            "The 100 W bulb, because it draws more current"
          ],
          "correctIndex": 1,
          "hint": "From R = V²/Pᵣated, the lower-wattage bulb has higher resistance; in series, power dissipated is proportional to R.",
          "explanation": "R₆₀ = 220²/60 ≈ 806.7 Ω and R₁₀₀ = 220²/100 = 484 Ω. In series, current I is identical through both, so P_actual = I² R is greater for the 60 W bulb.",
          "chapter": "Electricity",
          "topic": "Series Brightness via P = I²R",
          "studyTip": "Lower-wattage bulb (60 W) has higher resistance R = V²/P, glowing brighter under shared series current."
        },
        {
          "id": 13,
          "question": "An electric heater of resistance 20 Ω draws a current of 5 A from the service mains for 2 hours. Calculate the rate at which heat is developed in the heater and the total electrical energy consumed in kWh.",
          "options": [
            "500 W and 1.0 kWh",
            "100 W and 0.2 kWh",
            "500 W and 1000 kWh",
            "250 W and 0.5 kWh"
          ],
          "correctIndex": 0,
          "hint": "Rate of heat development is power P = I² R, and energy in kWh is P(in kW) × t(in hours).",
          "explanation": "P = I² R = 5² × 20 = 500 W = 0.5 kW. Energy consumed = 0.5 kW × 2 h = 1.0 kWh.",
          "chapter": "Electricity",
          "topic": "Heater Power & kWh Consumption Over 2 Hours",
          "studyTip": "Compute heating power P = I²R = 500 W = 0.5 kW first, then multiply by 2 hours for 1.0 kWh."
        },
        {
          "id": 14,
          "question": "A positively charged alpha particle projected toward the west is deflected toward the north by a magnetic field. What is the direction of the magnetic field?",
          "options": [
            "Toward south",
            "Toward east",
            "Downward",
            "Upward"
          ],
          "correctIndex": 3,
          "hint": "Apply Fleming's Left-Hand Rule: current (direction of positive alpha particle) points West, Force points North.",
          "explanation": "Pointing the middle finger (current) West and the thumb (force) North, the forefinger (magnetic field) points vertically upward.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Fleming's Left-Hand Rule on Alpha Particle",
          "studyTip": "Positive alpha velocity equals conventional current direction (West); thumb North forces forefinger Upward."
        },
        {
          "id": 15,
          "question": "Two long parallel straight conductors carry equal currents I in the same direction. What is the net magnetic field at a point exactly midway between the two wires?",
          "options": [
            "Zero",
            "Twice the field due to a single wire",
            "Directed parallel to the currents",
            "Half the field due to a single wire"
          ],
          "correctIndex": 0,
          "hint": "Use the Right-Hand Thumb Rule for each wire at the midpoint.",
          "explanation": "By the Right-Hand Thumb Rule, the magnetic fields produced by the two equal parallel currents at the midpoint have equal magnitude but opposite directions (one into the page, one out of the page), canceling to zero.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Midpoint Magnetic Field of Equal Like Currents",
          "studyTip": "Right-hand thumb rule gives equal magnitude and opposite directions at midpoint, canceling to zero."
        },
        {
          "id": 16,
          "question": "How does the magnetic field inside a long current-carrying solenoid vary as one moves from the center toward the ends along its axis?",
          "options": [
            "It increases linearly toward the ends",
            "It is uniform throughout the interior and drops to half its central value right at the ends",
            "It is zero at the center and maximum at the ends",
            "It alternates in direction every half-turn"
          ],
          "correctIndex": 1,
          "hint": "Field lines inside a long solenoid are parallel and equidistant, diverging only near the openings.",
          "explanation": "Inside a long solenoid, the magnetic field is nearly uniform (B = μ₀ n I) away from the edges, and decreases to 1/2μ₀ n I at the exact ends as field lines spread out.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Uniform Core Field vs End Falloff in Long Solenoid",
          "studyTip": "Long solenoid interior field stays uniform (μ₀nI) and halves at the ends where lines diverge."
        },
        {
          "id": 17,
          "question": "In domestic electric circuits, why are all appliances connected in parallel rather than in series, and what is the primary function of an earth wire?",
          "options": [
            "Parallel ensures equal voltage (220 V) across each appliance; the earth wire provides a low-resistance path to ground preventing electric shock if a metallic body becomes live",
            "Parallel reduces total current drawn from the mains; the earth wire prevents short circuits",
            "Series causes fuses to melt immediately; the earth wire steps down voltage",
            "Parallel saves electrical energy; the earth wire acts as a backup neutral wire"
          ],
          "correctIndex": 0,
          "hint": "Parallel connections allow independent switching and full voltage, while earthing protects users against insulation failure.",
          "explanation": "Parallel circuits give every appliance full 220 V and independent switches; if the live wire touches a metal casing, the low-resistance earth wire draws a huge current that blows the fuse instead of shocking the user.",
          "chapter": "Electricity",
          "topic": "Parallel Domestic Circuits & Earth Wire Protection",
          "studyTip": "Parallel wiring gives constant 220 V and independent control; earthing shunts casing faults to blow the fuse."
        },
        {
          "id": 18,
          "question": "A wire of resistance 16 Ω is bent in the form of a closed circle. What is the effective resistance between the two ends of any diameter of this circle?",
          "options": [
            "16 Ω",
            "8 Ω",
            "4 Ω",
            "2 Ω"
          ],
          "correctIndex": 2,
          "hint": "A diameter divides the circular wire into two semicircular halves connected in parallel.",
          "explanation": "Each semicircle has resistance 16/2 = 8 Ω. Connected in parallel across the diameter, R_eq = (8 × 8)/(8 + 8) = 4 Ω.",
          "chapter": "Electricity",
          "topic": "Resistance Across Circle Diameter",
          "studyTip": "A diameter splits a 16 Ω loop into two 8 Ω semicircles wired in parallel (8 ∥ 8 = 4 Ω)."
        },
        {
          "id": 19,
          "question": "An electron enters a uniform magnetic field at right angles to the field lines. Which physical quantity of the electron changes during its motion inside the magnetic field?",
          "options": [
            "Speed",
            "Kinetic energy",
            "Momentum (direction)",
            "Magnitude of charge"
          ],
          "correctIndex": 2,
          "hint": "Magnetic force acts perpendicular to velocity, so it performs zero work on the charged particle.",
          "explanation": "Because magnetic force is always perpendicular to the velocity vector, it changes the direction of motion (and hence vector momentum) while leaving speed and kinetic energy constant.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Velocity Direction vs Speed in Uniform Magnetic Field",
          "studyTip": "Magnetic force stays perpendicular to velocity, doing zero work (constant speed/KE, changing momentum direction)."
        },
        {
          "id": 20,
          "question": "A concave lens has a focal length of 15 cm. At what distance should an object be placed from the lens so that it forms an image at 10 cm from the lens?",
          "options": [
            "-30 cm",
            "-6 cm",
            "+30 cm",
            "-15 cm"
          ],
          "correctIndex": 0,
          "hint": "For a concave lens, both focal length (f = -15 cm) and image distance (v = -10 cm) are negative.",
          "explanation": "Using 1/f = 1/v - 1/u → 1/u = 1/v - 1/f = 1/(-10) - 1/(-15) = -3/30 + 2/30 = -1/30 → u = -30 cm.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Object Distance for Concave Lens",
          "studyTip": "Keep both f = -15 cm and v = -10 cm negative in 1/u = 1/v - 1/f to find u = -30 cm."
        },
        {
          "id": 21,
          "question": "If the current flowing through a fixed resistor is increased by 100%, by what percentage will the heat dissipated in the resistor increase over the same time interval?",
          "options": [
            "100%",
            "200%",
            "300%",
            "400%"
          ],
          "correctIndex": 2,
          "hint": "Joule heating H = I² Rt scales with the square of current; calculate (Hₙew - Hₒld)/Hₒld × 100%.",
          "explanation": "Doubling the current (I' = 2I) increases heat to H' = (2I)² Rt = 4H. The percentage increase is (4H - H)/H × 100% = 300%.",
          "chapter": "Electricity",
          "topic": "Percent Heat Increase on Doubling Current",
          "studyTip": "100% current increase doubles I to 2I, making H' = 4H—a 300% increase over H."
        },
        {
          "id": 22,
          "question": "What is the color of the sky as seen from the surface of the Moon by an astronaut, and why?",
          "options": [
            "Deep blue, due to Rayleigh scattering of sunlight by lunar dust",
            "Black, because the Moon has no atmosphere to scatter sunlight",
            "White, due to unfiltered solar radiation",
            "Reddish-orange, due to iron oxide on the lunar surface"
          ],
          "correctIndex": 1,
          "hint": "Scattering of sunlight requires gas molecules and suspended particles in an atmosphere.",
          "explanation": "Without an atmosphere, no air molecules exist to scatter sunlight into the astronaut's eyes, leaving the sky completely dark even during lunar daytime.",
          "chapter": "Magnetic Effects of Electric Current",
          "topic": "Center Magnetic Field Scaling B ∝ NI/r",
          "studyTip": "Doubling turns N and halving radius r scales B by 2 / (1/2) = 4."
        },
        {
          "id": 23,
          "question": "A fuse wire must have specific material properties to protect household circuits from overloading. Which combination of properties is essential for an ideal fuse wire?",
          "options": [
            "High resistivity and high melting point",
            "High resistivity and low melting point",
            "Low resistivity and high melting point",
            "Low resistivity and low melting point"
          ],
          "correctIndex": 1,
          "hint": "It must generate sufficient Joule heat (I² R) to melt quickly before appliance wiring overheats.",
          "explanation": "Higher resistivity ensures rapid heating when current exceeds the rated limit, and a low melting point (such as a tin-lead alloy) allows the wire to melt promptly and break the circuit.",
          "chapter": "Light – Reflection and Refraction",
          "topic": "Concave Mirror Screen Distance & Image Height",
          "studyTip": "Calculate v = -37.5 cm from 1/v = 1/f - 1/u, then compute h' = -(v/u)h = -6 cm."
        },
        {
          "id": 24,
          "question": "When a 12 V battery is connected across an unknown resistor, there is a current of 2.5 mA in the circuit. What is the resistance of the resistor, and how much charge flows through it in 4 minutes?",
          "options": [
            "4.8 kΩ and 0.6 C",
            "4.8 Ω and 10 C",
            "480 Ω and 0.6 C",
            "4.8 kΩ and 600 C"
          ],
          "correctIndex": 0,
          "hint": "Convert 2.5 mA = 2.5 × 10⁻³ A and 4 minutes = 240 s.",
          "explanation": "R = V/I = 12/(2.5 × 10⁻³) = 4800 Ω = 4.8 kΩ. Charge Q = I × t = (2.5 × 10⁻³ A) × 240 s = 0.6 C.",
          "chapter": "Human Eye and Colourful World",
          "topic": "Moon Sky Darkness Without Atmospheric Scattering",
          "studyTip": "Without atmospheric gas molecules on the Moon, sunlight is never scattered sideways, leaving the sky black."
        },
        {
          "id": 25,
          "question": "Which of the following optical phenomena is NOT involved in the formation of a primary rainbow in the sky after a rain shower?",
          "options": [
            "Refraction of sunlight entering raindrops",
            "Dispersion of white light into constituent colors",
            "Internal reflection at the back surface of raindrops",
            "Diffraction of light around dust particles"
          ],
          "correctIndex": 3,
          "hint": "Rainbow formation relies strictly on geometric optics inside spherical water droplets.",
          "explanation": "A rainbow is formed by refraction and dispersion upon entering a raindrop, internal reflection off the inner back wall of the droplet, and refraction again upon exiting—not diffraction.",
          "chapter": "Electricity",
          "topic": "Ideal Fuse Wire Properties & Calculations",
          "studyTip": "Match high resistivity + low melting point for fuses; for Ohm's law convert mA to A and minutes to seconds."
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
          "question": "Balance the chemical equation: aFeS₂ + bO₂ → cFe₂O₃ + dSO₂. What is the value of a + b + c + d in the smallest whole-number balanced equation?",
          "options": [
            "15",
            "21",
            "25",
            "29"
          ],
          "correctIndex": 2,
          "hint": "Balance Fe and S first, then double all coefficients if O₂ has a half-integer coefficient.",
          "explanation": "The balanced equation is 4FeS₂ + 11O₂ → 2Fe₂O₃ + 8SO₂. Summing the stoichiometric coefficients gives 4 + 11 + 2 + 8 = 25.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Sum of Stoichiometric Coefficients for Pyrite Roasting",
          "studyTip": "Balance 4FeS₂ + 11O₂ → 2Fe₂O₃ + 8SO₂ carefully and sum 4 + 11 + 2 + 8 = 25."
        },
        {
          "id": 2,
          "question": "When lead(II) nitrate crystals are heated strongly in a dry boiling tube, brown fumes are evolved along with a yellow residue. Which combination correctly identifies the brown fumes, the colorless gas released simultaneously, and the yellow residue?",
          "options": [
            "NO₂, O₂, PbO",
            "NO, N₂O, PbO₂",
            "NO₂, N₂, Pb",
            "N₂O₄, CO₂, PbO"
          ],
          "correctIndex": 0,
          "hint": "Recall the thermal decomposition equation: 2Pb(NO₃)₂ —[Δ]→ 2PbO + 4NO₂ + O₂.",
          "explanation": "Lead nitrate decomposes thermally into yellow lead(II) oxide (PbO), brown nitrogen dioxide fumes (NO₂), and oxygen gas (O₂).",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Thermal Decomposition Products of Lead Nitrate",
          "studyTip": "2Pb(NO₃)₂ → 2PbO (yellow) + 4NO₂ (brown) + O₂ (colorless gas)."
        },
        {
          "id": 3,
          "question": "In the redox reaction MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂, which statement accurately describes the roles of the reactants?",
          "options": [
            "MnO₂ is oxidized to MnCl₂, and HCl is the oxidizing agent",
            "MnO₂ is reduced to MnCl₂, and HCl acts as both a reducing agent and an acid",
            "HCl is reduced to Cl₂, and MnO₂ is the reducing agent",
            "Only 2 moles of HCl are oxidized while 2 moles are reduced"
          ],
          "correctIndex": 1,
          "hint": "Track oxidation states: Mn goes from +4 to +2, while two Cl⁻ ions go from -1 to 0.",
          "explanation": "MnO₂ gains electrons (reduced from +4 to +2), acting as the oxidizing agent. Two moles of HCl are oxidized to Cl₂ (reducing agent), while two moles form MnCl₂ and water (acidic role).",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Dual Role of HCl in MnO₂ Redox Reaction",
          "studyTip": "Track Mn (+4 → +2) and Cl (-1 → 0): half of HCl acts as reducing agent to Cl₂ and half forms MnCl₂ salt."
        },
        {
          "id": 4,
          "question": "Four aqueous solutions P, Q, R, and S have pH values of 2, 6, 8, and 13 respectively. By what factor is the hydrogen ion concentration [H⁺] of solution P greater than that of solution Q?",
          "options": [
            "4 times",
            "40 times",
            "1,000 times",
            "10,000 times"
          ],
          "correctIndex": 3,
          "hint": "Each unit decrease in pH corresponds to a tenfold (10¹) increase in [H⁺].",
          "explanation": "Since pH = -log₁₀[H⁺], a difference of 6 - 2 = 4 pH units corresponds to 10⁴ = 10,000 times higher [H⁺] in solution P.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Tenfold Logarithmic pH Scale Factor",
          "studyTip": "ΔpH = 6 - 2 = 4 units means [H⁺] in pH 2 is 10⁴ = 10,000 times higher than pH 6."
        },
        {
          "id": 5,
          "question": "During the chlor-alkali process, brine is electrolyzed to yield three commercially vital products. At which electrodes are chlorine gas, hydrogen gas, and sodium hydroxide solution produced respectively?",
          "options": [
            "Anode, Cathode, Near the cathode",
            "Cathode, Anode, Near the anode",
            "Anode, Anode, Bulk solution",
            "Cathode, Near the cathode, Anode"
          ],
          "correctIndex": 0,
          "hint": "Anions (Cl⁻) migrate to the positive anode, while cations (H⁺) are reduced at the negative cathode.",
          "explanation": "Cl⁻ is oxidized to Cl₂ at the anode; H₂O is reduced to H₂ gas and OH⁻ ions at the cathode, combining with Na⁺ to form NaOH near the cathode.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Chlor-Alkali Electrode Products",
          "studyTip": "Cl₂ evolves at positive anode, H₂ at negative cathode, and NaOH accumulates near the cathode."
        },
        {
          "id": 6,
          "question": "Why does plaster of Paris (CaSO₄ · 1/2H₂O) harden into a solid mass when mixed with an appropriate quantity of water?",
          "options": [
            "It absorbs atmospheric CO₂ to form insoluble CaCO₃",
            "It rehydrates to form an interlocking crystalline network of gypsum (CaSO₄ · 2H₂O)",
            "It undergoes thermal decomposition into anhydrous CaSO₄",
            "It forms soluble calcium hydroxide gel"
          ],
          "correctIndex": 1,
          "hint": "CaSO₄ · 1/2H₂O + 1 1/2H₂O → CaSO₄ · 2H₂O.",
          "explanation": "Mixing with water converts hemihydrate plaster of Paris back into calcium sulfate dihydrate (gypsum), whose needle-like crystals interlock into a rigid solid.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Hydration Hardening of Plaster of Paris",
          "studyTip": "Hemihydrate rehydrates with 1.5 H₂O into interlocking crystals of dihydrate gypsum (CaSO₄·2H₂O)."
        },
        {
          "id": 7,
          "question": "Which of the following pairs of oxides are both amphoteric in nature?",
          "options": [
            "Na₂O and MgO",
            "Al₂O₃ and ZnO",
            "SO₂ and CO₂",
            "Fe₂O₃ and CuO"
          ],
          "correctIndex": 1,
          "hint": "Amphoteric oxides react with both strong acids and strong alkalis to produce salt and water.",
          "explanation": "Aluminum oxide (Al₂O₃) and zinc oxide (ZnO) react with both HCl and NaOH (forming sodium aluminate and sodium zincate respectively).",
          "chapter": "Metals and Non-metals",
          "topic": "Identifying Both Amphoteric Oxides Al₂O₃ & ZnO",
          "studyTip": "Remember NCERT's classic amphoteric metal oxides: Al₂O₃ and ZnO react with both acids and alkalis."
        },
        {
          "id": 8,
          "question": "In the thermite reaction used to join cracked railway tracks, aluminum powder reacts with iron(III) oxide. Why is this reaction capable of welding steel tracks directly in situ?",
          "options": [
            "It is endothermic and absorbs heat from the surrounding rails",
            "It is highly exothermic, producing molten iron at temperatures above 2500°C",
            "Aluminum forms a low-melting alloy with iron at room temperature",
            "Iron(III) oxide acts as a catalyst for aluminum combustion"
          ],
          "correctIndex": 1,
          "hint": "Fe₂O₃(s) + 2Al(s) → 2Fe(l) + Al₂O₃(s) + Heat.",
          "explanation": "Aluminum reduces Fe₂O₃ with a massive release of enthalpy, melting the newly formed iron so it flows into and fuses the rail gap.",
          "chapter": "Metals and Non-metals",
          "topic": "Thermite Reaction Enthalpy for Rail Welding",
          "studyTip": "Aluminium reduces Fe₂O₃ so exothermically (>2500 °C) that molten iron pours directly into track gaps."
        },
        {
          "id": 9,
          "question": "During the electrolytic refining of impure copper, what happens to the impurities such as gold, silver, and zinc present in the blister copper anode?",
          "options": [
            "All three deposit onto the pure copper cathode",
            "Gold and silver settle below the anode as anode mud, while zinc dissolves into the electrolyte as Zn²⁺ ions",
            "Zinc settles as anode mud, while gold and silver dissolve into the electrolyte",
            "All three evaporate as volatile chlorides"
          ],
          "correctIndex": 1,
          "hint": "Compare the reactivity of zinc, copper, silver, and gold in the reactivity series.",
          "explanation": "Zinc is more reactive than copper and oxidizes into solution as Zn²⁺, whereas less reactive noble metals (gold, silver, platinum) remain unoxidized and fall beneath the anode as anode mud.",
          "chapter": "Metals and Non-metals",
          "topic": "Fate of Impurities in Copper Electrorefining",
          "studyTip": "More reactive Zn enters solution as Zn²⁺, while noble Au/Ag fall beneath the anode as anode mud."
        },
        {
          "id": 10,
          "question": "Which metal does NOT evolve hydrogen gas when treated with dilute nitric acid (HNO₃), and why?",
          "options": [
            "Magnesium, because it forms a passive oxide layer",
            "Copper, because HNO₃ is a strong oxidizing agent that oxidizes H₂ to H₂O while reducing itself to nitrogen oxides",
            "Zinc, because it is below hydrogen in the reactivity series",
            "Manganese, because it reacts only with concentrated sulfuric acid"
          ],
          "correctIndex": 1,
          "hint": "Only very dilute HNO₃ with Mg or Mn produces H₂; most other metals reduce nitrate ions instead.",
          "explanation": "Nitric acid oxidizes any nascent hydrogen into water and is itself reduced to NO or NO₂; furthermore, copper lies below hydrogen in the activity series.",
          "chapter": "Metals and Non-metals",
          "topic": "Why Dilute HNO₃ Suppresses H₂ Evolution",
          "studyTip": "Nitric acid oxidizes nascent H₂ into H₂O while reducing itself to NO/NO₂ (except very dilute HNO₃ with Mg/Mn)."
        },
        {
          "id": 11,
          "question": "How many structural isomers exist for hexane (C₆H₁₄)?",
          "options": [
            "3",
            "4",
            "5",
            "6"
          ],
          "correctIndex": 2,
          "hint": "Count the straight-chain isomer, two monomethylpentanes, and two dimethylbutanes.",
          "explanation": "The 5 constitutional isomers of C₆H₁₄ are: n-hexane, 2-methylpentane, 3-methylpentane, 2,2-dimethylbutane, and 2,3-dimethylbutane.",
          "chapter": "Carbon and its Compounds",
          "topic": "Counting Structural Isomers of Hexane (C₆H₁₄)",
          "studyTip": "List systematically: n-hexane, 2- & 3-methylpentane, and 2,2- & 2,3-dimethylbutane (5 total)."
        },
        {
          "id": 12,
          "question": "What is the total number of covalent bonds (counting single, double, and triple bonds individually) in a molecule of propyne (C₃H₄)?",
          "options": [
            "6",
            "7",
            "8",
            "9"
          ],
          "correctIndex": 2,
          "hint": "Draw the structure H-C≡C-CH₃ and count every shared electron pair.",
          "explanation": "Propyne has four C-H single bonds, one C-C single bond, and one C≡C triple bond (3 shared pairs), totaling 4 + 1 + 3 = 8 covalent bonds.",
          "chapter": "Carbon and its Compounds",
          "topic": "Counting Covalent Bonds in Propyne (C₃H₄)",
          "studyTip": "Sum 4 C–H single bonds + 1 C–C single bond + 3 bonds in C≡C = 8 shared pairs."
        },
        {
          "id": 13,
          "question": "An organic compound X (C₂H₆O) reacts with sodium metal to evolve a gas that burns with a pop sound. When X is heated with excess concentrated H₂SO₄ at 443 K, it yields an unsaturated hydrocarbon Y. What happens when Y is passed through bromine water?",
          "options": [
            "Bromine water turns from colorless to reddish-brown",
            "Bromine water is decolorized due to an addition reaction forming 1,2-dibromoethane",
            "A white precipitate of silver bromide is formed",
            "No reaction occurs because Y is a saturated alkane"
          ],
          "correctIndex": 1,
          "hint": "Identify X as ethanol and Y as ethene.",
          "explanation": "Ethanol dehydrates at 443 K with conc. H₂SO₄ to form ethene (CH₂=CH₂), which undergoes electrophilic addition across the double bond to decolorize reddish-brown bromine water.",
          "chapter": "Carbon and its Compounds",
          "topic": "Ethanol Dehydration & Bromine Water Test",
          "studyTip": "Ethanol dehydrates at 443 K to ethene, whose double bond decolorizes reddish-brown bromine water."
        },
        {
          "id": 14,
          "question": "Why do soaps fail to produce lather effectively in hard water, whereas synthetic detergents remain effective?",
          "options": [
            "Soaps decompose in the presence of dissolved oxygen in hard water",
            "Calcium and magnesium ions in hard water react with soap anions to form insoluble scum, while sulfonate salts of detergents remain soluble",
            "Detergents increase the surface tension of hard water",
            "Soaps are acidic and get neutralized by basic calcium carbonate"
          ],
          "correctIndex": 1,
          "hint": "Compare the solubility of calcium stearate versus calcium alkylbenzene sulfonate.",
          "explanation": "Ca²⁺ and Mg²⁺ ions precipitate long-chain carboxylate soap anions as insoluble curdy scum, whereas calcium and magnesium salts of detergent sulfonates stay water-soluble.",
          "chapter": "Carbon and its Compounds",
          "topic": "Soaps vs Sulfonate Detergents in Hard Water",
          "studyTip": "Carboxylate soaps precipitate with Ca²⁺/Mg²⁺ as scum, whereas sulfonate detergents stay soluble."
        },
        {
          "id": 15,
          "question": "When ethanoic acid reacts with absolute ethanol in the presence of an acid catalyst, a sweet-smelling ester is formed. What is the role of concentrated sulfuric acid in this esterification reaction?",
          "options": [
            "It acts solely as an oxidizing agent to convert ethanol to ethanal",
            "It acts as a catalyst and a dehydrating agent, shifting the reversible equilibrium toward ester formation",
            "It neutralizes the ethanoic acid to form sodium ethanoate",
            "It hydrolyzes the ester back into carboxylic acid and alcohol"
          ],
          "correctIndex": 1,
          "hint": "Removing water from a reversible reaction drives the equilibrium forward.",
          "explanation": "Concentrated H₂SO₄ protonates the carbonyl oxygen to accelerate catalysis and absorbs the water produced, driving the reversible esterification toward higher ester yield.",
          "chapter": "Carbon and its Compounds",
          "topic": "Catalytic & Dehydrating Role of Conc. H₂SO₄",
          "studyTip": "Concentrated H₂SO₄ speeds esterification and removes H₂O to shift equilibrium toward ester."
        },
        {
          "id": 16,
          "question": "Which of the following homologous series pairs has members with the exact same molecular formula (functional group isomerism)?",
          "options": [
            "Alkanes and Alkenes",
            "Aldehydes and Ketones",
            "Alcohols and Carboxylic acids",
            "Alkynes and Cycloalkanes"
          ],
          "correctIndex": 1,
          "hint": "Both carbonyl groups contain one degree of unsaturation (CₙH_2nO).",
          "explanation": "Aldehydes and ketones share the general molecular formula CₙH_2nO (for n ≥ 3, e.g., propanal and propanone are both C₃H₆O).",
          "chapter": "Carbon and its Compounds",
          "topic": "Functional Isomerism Between Aldehydes & Ketones",
          "studyTip": "Both aldehydes and ketones share the general formula CₙH₂ₙO (e.g., propanal and propanone)."
        },
        {
          "id": 17,
          "question": "A metal carbonate X on reacting with an acid gives a gas which when passed through a solution Y gives the carbonate back. On the other hand, a gas G obtained at the anode during electrolysis of brine is passed on dry Y, giving a compound Z used for disinfecting drinking water. Identify X, Y, G, and Z.",
          "options": [
            "CaCO₃, Ca(OH)₂, Cl₂, CaOCl₂",
            "Na₂CO₃, NaOH, H₂, NaHCO₃",
            "CaCO₃, CaO, Cl₂, CaCl₂",
            "MgCO₃, Mg(OH)₂, O₂, MgO"
          ],
          "correctIndex": 0,
          "hint": "Passing CO₂ through slaked lime forms calcium carbonate; passing Cl₂ over dry slaked lime produces bleaching powder.",
          "explanation": "CaCO₃ (X) releases CO₂, which turns limewater Ca(OH)₂ (Y) milky back into CaCO₃. Chlorine gas (G) from brine electrolysis reacts with dry Ca(OH)₂ to yield bleaching powder CaOCl₂ (Z).",
          "chapter": "Acids, Bases and Salts",
          "topic": "Limestone Cycle & Bleaching Powder Synthesis",
          "studyTip": "Follow CO₂ + Ca(OH)₂ → CaCO₃↓ and Cl₂ + dry Ca(OH)₂ → CaOCl₂ + H₂O."
        },
        {
          "id": 18,
          "question": "Why is sodium bicarbonate (NaHCO₃) preferred over sodium hydroxide (NaOH) as an antacid to relieve gastric hyperacidity?",
          "options": [
            "NaHCO₃ is a strong base that completely neutralizes stomach acid instantly",
            "NaHCO₃ is a mild, non-corrosive base that neutralizes excess HCl without damaging delicate mucosal tissues",
            "NaOH releases toxic chlorine gas upon reacting with stomach acid",
            "NaHCO₃ permanently stops parietal cells from secreting HCl"
          ],
          "correctIndex": 1,
          "hint": "Strong alkalis are caustic and cause severe chemical burns to the esophagus and stomach lining.",
          "explanation": "NaOH is a strong corrosive alkali that burns tissue, whereas baking soda (NaHCO₃) is weakly basic and safely neutralizes excess gastric HCl.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Why Antacids Use Mild NaHCO₃ Over Caustic NaOH",
          "studyTip": "Weak base NaHCO₃ relieves gastric acidity gently without causing corrosive alkali burns."
        },
        {
          "id": 19,
          "question": "In the extraction of metals of medium reactivity like zinc from zinc blende (ZnS), why is roasting performed prior to reduction with carbon?",
          "options": [
            "Metal sulfides cannot be reduced directly by carbon easily, whereas metal oxides are readily reduced",
            "Roasting melts zinc sulfide into pure liquid zinc directly",
            "Carbon reacts explosively with sulfur impurities",
            "Roasting converts zinc sulfide into soluble zinc sulfate"
          ],
          "correctIndex": 0,
          "hint": "Thermodynamically, carbon reduces metal oxides far more efficiently than metal sulfides.",
          "explanation": "Heating ZnS in excess air converts it to ZnO and SO₂; ZnO is then easily reduced by coke (C) because CO formation is thermodynamically favorable.",
          "chapter": "Metals and Non-metals",
          "topic": "Why Sulfide Ores Are Roasted Before Carbon Reduction",
          "studyTip": "Carbon reduces metal oxides far more readily than metal sulfides, making roasting to ZnO essential."
        },
        {
          "id": 20,
          "question": "Which allotrope of carbon conducts electricity despite carbon being a non-metal, and what structural feature enables this conductivity?",
          "options": [
            "Diamond, due to its rigid tetrahedral sp³ lattice",
            "Graphite, because each carbon atom is bonded to three others leaving one delocalized valence electron free to move between hexagonal layers",
            "Buckminsterfullerene (C₆₀), due to ionic bonds between cages",
            "Charcoal, due to trapped metallic impurities"
          ],
          "correctIndex": 1,
          "hint": "Carbon has 4 valence electrons; when only 3 form sigma bonds, the 4ᵗʰ remains mobile.",
          "explanation": "In graphite, each carbon forms three planar covalent bonds, leaving one delocalized π-electron per atom free to conduct electric current along the layers.",
          "chapter": "Carbon and its Compounds",
          "topic": "Delocalized Electrons in Conductive Graphite",
          "studyTip": "Each sp² carbon in graphite forms 3 bonds, freeing 1 delocalized electron per atom along sheets."
        },
        {
          "id": 21,
          "question": "An aqueous solution of copper(II) sulfate is blue in color. When an iron nail is immersed in it for 30 minutes, the solution turns pale green and a reddish-brown coating forms on the nail. What is the net ionic equation for this reaction?",
          "options": [
            "Fe²⁺(aq) + Cu(s) → Fe(s) + Cu²⁺(aq)",
            "Fe(s) + Cu²⁺(aq) → Fe²⁺(aq) + Cu(s)",
            "Fe(s) + SO₄²⁻(aq) → FeSO₄(s)",
            "2Fe(s) + 3Cu²⁺(aq) → 2Fe³⁺(aq) + 3Cu(s)"
          ],
          "correctIndex": 1,
          "hint": "Iron displaces copper from solution, forming aqueous Fe²⁺ ions (pale green) and solid copper.",
          "explanation": "Because iron is higher than copper in the reactivity series, solid Fe reduces aqueous Cu²⁺ to reddish-brown Cu(s) while oxidizing to pale-green Fe²⁺(aq).",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Net Ionic Displacement Equation Fe + Cu²⁺",
          "studyTip": "More reactive Fe reduces aqueous Cu²⁺ to reddish-brown Cu(s) while entering solution as pale green Fe²⁺."
        },
        {
          "id": 22,
          "question": "What happens when silver chloride (AgCl) is exposed to sunlight for a prolonged period, and what type of chemical reaction is this?",
          "options": [
            "It turns yellow; thermal decomposition",
            "It turns grey due to formation of metallic silver; photolytic decomposition",
            "It turns black due to formation of silver oxide; combination reaction",
            "It dissolves into moisture; double displacement reaction"
          ],
          "correctIndex": 1,
          "hint": "Light energy breaks down silver halides, a principle formerly used in black-and-white photography.",
          "explanation": "2AgCl(s) —[Sunlight]→ 2Ag(s) + Cl₂(g). Sunlight decomposes white AgCl into grey metallic silver and chlorine gas.",
          "chapter": "Chemical Reactions and Equations",
          "topic": "Photolytic Decomposition of Silver Chloride",
          "studyTip": "Sunlight decomposes white AgCl into grey metallic silver and Cl₂ gas."
        },
        {
          "id": 23,
          "question": "Which salt solution will turn red litmus paper blue?",
          "options": [
            "Ammonium chloride (NH₄Cl)",
            "Sodium chloride (NaCl)",
            "Sodium carbonate (Na₂CO₃)",
            "Copper sulfate (CuSO₄)"
          ],
          "correctIndex": 2,
          "hint": "A basic salt is formed from a strong base and a weak acid.",
          "explanation": "Na₂CO₃ is derived from a strong base (NaOH) and a weak acid (H₂CO₃), so its aqueous solution undergoes anionic hydrolysis to produce OH⁻ ions, turning red litmus blue.",
          "chapter": "Acids, Bases and Salts",
          "topic": "Hydrolysis of Basic Salt Na₂CO₃",
          "studyTip": "Salts of strong base NaOH and weak acid H₂CO₃ generate alkaline solutions (pH > 7) turning red litmus blue."
        },
        {
          "id": 24,
          "question": "Why are ionic compounds such as NaCl solid and brittle with high melting points, yet conduct electricity only in molten or aqueous states?",
          "options": [
            "Strong electrostatic forces hold ions rigidly in a crystal lattice; melting or dissolving frees the ions to carry charge",
            "Covalent bonds break only at high temperatures to release free electrons",
            "Water molecules donate free electrons to solid NaCl",
            "Ionic lattices contain delocalized sea of electrons that activate only when heated"
          ],
          "correctIndex": 0,
          "hint": "Electrical conduction requires mobile charged particles (either electrons or ions).",
          "explanation": "Overcoming strong inter-ionic electrostatic attraction requires high thermal energy; in the solid state ions are fixed in place, whereas melting or dissolving liberates mobile Na⁺ and Cl⁻ ions.",
          "chapter": "Metals and Non-metals",
          "topic": "Lattice Strength & Ionic Conduction of NaCl",
          "studyTip": "Strong electrostatic forces lock ions as solid insulators; melting or dissolving frees Na⁺ and Cl⁻ to conduct."
        },
        {
          "id": 25,
          "question": "During the complete combustion of 1 mole of butane (C₄H₁₀) in excess oxygen, how many moles of CO₂ and H₂O are produced respectively?",
          "options": [
            "4 moles of CO₂ and 5 moles of H₂O",
            "4 moles of CO₂ and 10 moles of H₂O",
            "8 moles of CO₂ and 10 moles of H₂O",
            "2 moles of CO₂ and 5 moles of H₂O"
          ],
          "correctIndex": 0,
          "hint": "Balance C₄H₁₀ + 13/2O₂ → xCO₂ + yH₂O for 1 mole of butane.",
          "explanation": "All 4 carbons form 4CO₂ and all 10 hydrogens form 5H₂O per mole of C₄H₁₀.",
          "chapter": "Carbon and its Compounds",
          "topic": "Stoichiometric Combustion of Butane (C₄H₁₀)",
          "studyTip": "Complete combustion of 1 mol C₄H₁₀ balances 4 C → 4CO₂ and 10 H → 5H₂O."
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
          "question": "During cellular respiration in yeast, pyruvate is converted into ethanol and carbon dioxide. If 1 mole of glucose undergoes complete anaerobic fermentation in yeast, how many net ATP molecules are produced and in which cellular compartment does the entire pathway occur?",
          "options": [
            "2 ATP, entirely in the cytoplasm",
            "2 ATP, glycolysis in cytoplasm and decarboxylation in mitochondria",
            "4 ATP, entirely in the cytoplasm",
            "38 ATP, in the mitochondria"
          ],
          "correctIndex": 0,
          "hint": "Yeast performs fermentation without oxygen, halting after glycolysis and pyruvate decarboxylation.",
          "explanation": "Both glycolysis (which yields a net gain of 2 ATP per glucose molecule) and the subsequent conversion of pyruvate to ethanol and CO₂ occur strictly in the cytoplasm without involving mitochondria.",
          "chapter": "Life Processes",
          "topic": "Cytoplasmic ATP Yield in Yeast Fermentation",
          "studyTip": "Yeast anaerobic fermentation takes place entirely in the cytoplasm with a net yield of 2 ATP per glucose."
        },
        {
          "id": 2,
          "question": "In human nephrons, selective reabsorption of glucose and amino acids occurs predominantly in the proximal convoluted tubule (PCT). If a patient's blood glucose exceeds the renal threshold, why does glucose appear in the urine despite intact nephron structure?",
          "options": [
            "Glomerular filtration stops completely",
            "Carrier proteins in the PCT become saturated",
            "Antidiuretic hormone (ADH) inhibits glucose transport",
            "Loop of Henle secretes excess glucose into the filtrate"
          ],
          "correctIndex": 1,
          "hint": "Active transport of glucose relies on membrane transport proteins with a maximum transport capacity.",
          "explanation": "Glucose is reabsorbed via secondary active transport carriers in the PCT. When blood glucose levels are excessively high, all available carrier proteins become saturated, leaving excess glucose unabsorbed in the filtrate.",
          "chapter": "Life Processes",
          "topic": "Saturation of PCT Glucose Carrier Proteins",
          "studyTip": "When blood glucose exceeds renal threshold, PCT active-transport carriers saturate and excess spills into urine."
        },
        {
          "id": 3,
          "question": "Which sequence accurately represents the path of oxygenated blood from the lungs to the systemic tissues in humans?",
          "options": [
            "Pulmonary artery → Left atrium → Tricuspid valve → Left ventricle → Aorta",
            "Pulmonary vein → Left atrium → Bicuspid valve → Left ventricle → Aorta",
            "Pulmonary vein → Right atrium → Bicuspid valve → Right ventricle → Pulmonary artery",
            "Vena cava → Left atrium → Mitral valve → Left ventricle → Aorta"
          ],
          "correctIndex": 1,
          "hint": "Pulmonary veins are the only veins carrying oxygenated blood, entering the left side of the heart.",
          "explanation": "Oxygenated blood returns from the lungs via the pulmonary veins into the left atrium, passes through the bicuspid (mitral) valve into the left ventricle, and is pumped into the aorta.",
          "chapter": "Life Processes",
          "topic": "Systemic Path of Oxygenated Blood in Heart",
          "studyTip": "Trace Pulmonary vein → Left atrium → Bicuspid (mitral) valve → Left ventricle → Aorta."
        },
        {
          "id": 4,
          "question": "In a variegated leaf used to demonstrate that chlorophyll is necessary for photosynthesis, why is the leaf boiled in alcohol using a water bath before adding iodine solution?",
          "options": [
            "To soften the cell walls so iodine can diffuse rapidly",
            "To extract chlorophyll safely since alcohol is flammable",
            "To convert all stored glucose into insoluble starch",
            "To denature amylase enzymes that would break down starch"
          ],
          "correctIndex": 1,
          "hint": "Alcohol decolorizes the leaf so the blue-black starch test is visible, and alcohol vapor ignites easily near an open flame.",
          "explanation": "Boiling in ethanol dissolves chlorophyll, making the leaf pale so the blue-black iodine reaction can be clearly observed; a water bath prevents direct ignition of flammable ethanol vapors.",
          "chapter": "Life Processes",
          "topic": "Ethanol Water-Bath Safety in Variegated Starch Test",
          "studyTip": "Boiling in alcohol decolorizes chlorophyll; a water bath keeps volatile ethanol vapor away from direct flame."
        },
        {
          "id": 5,
          "question": "Opening and closing of stomatal pores is regulated by guard cells. Which physiological event directly triggers stomatal opening during daylight?",
          "options": [
            "Efflux of K⁺ ions from guard cells, increasing water potential",
            "Influx of K⁺ ions into guard cells, causing endosmosis and increased turgor pressure",
            "Breakdown of starch into malic acid, causing exosmosis",
            "Thickening of the outer walls of guard cells relative to inner walls"
          ],
          "correctIndex": 1,
          "hint": "Guard cells swell when water enters them down a water potential gradient created by solute accumulation.",
          "explanation": "Accumulation of K⁺ ions lowers the water potential inside guard cells, drawing water in via endosmosis. Increased turgor pressure pulls the thin outer walls outward, bowing the thicker inner walls apart to open the pore.",
          "chapter": "Life Processes",
          "topic": "Potassium Ion Influx & Stomatal Opening",
          "studyTip": "Light-driven K⁺ influx lowers guard-cell water potential, pulling water in by endosmosis to bow pores open."
        },
        {
          "id": 6,
          "question": "A person suffers a localized lesion in the cerebellum following head trauma. Which specific neurological deficit is most likely to manifest?",
          "options": [
            "Loss of voluntary skeletal muscle initiation and speech comprehension",
            "Inability to maintain posture, balance, and precision in voluntary movements",
            "Failure of involuntary respiratory rhythm and heart rate regulation",
            "Loss of pupillary light reflex and auditory tracking"
          ],
          "correctIndex": 1,
          "hint": "Distinguish between the motor cortex of the cerebrum, the cerebellum, and the medulla oblongata.",
          "explanation": "The cerebellum coordinates voluntary motor precision, equilibrium, and posture, whereas the medulla controls involuntary vital reflexes and the cerebrum initiates voluntary actions.",
          "chapter": "Control and Coordination",
          "topic": "Cerebellar Lesion & Motor Equilibrium Deficit",
          "studyTip": "Cerebellum damage impairs posture, balance, and precision of voluntary movement while vitals stay intact."
        },
        {
          "id": 7,
          "question": "During synaptic transmission between two neurons, what prevents a nerve impulse from traveling backward from the dendrite of the postsynaptic neuron to the axon terminal of the presynaptic neuron?",
          "options": [
            "Myelin sheath insulates the postsynaptic membrane against depolarization",
            "Neurotransmitter vesicles are located only in the presynaptic axon terminals, while receptors are on the postsynaptic membrane",
            "Sodium-potassium pumps operate exclusively in one direction along the synaptic cleft",
            "Synaptic cleft fluid actively degrades backward-moving electrical currents"
          ],
          "correctIndex": 1,
          "hint": "Chemical synapses rely on localized release and reception of signaling molecules.",
          "explanation": "Unidirectional transmission across a chemical synapse occurs because synaptic vesicles containing neurotransmitters exist only in presynaptic terminals, while specific receptor proteins are restricted to the postsynaptic membrane.",
          "chapter": "Control and Coordination",
          "topic": "Structural Basis of Unidirectional Synapses",
          "studyTip": "Vesicles live strictly in presynaptic axon terminals and receptors strictly on postsynaptic membranes."
        },
        {
          "id": 8,
          "question": "Which plant hormone pair exhibits antagonistic behavior regarding seed dormancy and stomatal closure under water stress?",
          "options": [
            "Auxin and Cytokinin",
            "Gibberellin and Abscisic acid",
            "Ethylene and Auxin",
            "Cytokinin and Ethylene"
          ],
          "correctIndex": 1,
          "hint": "One hormone promotes germination by mobilizing endosperm reserves, while the other is a stress hormone inhibiting growth.",
          "explanation": "Gibberellins break seed dormancy and stimulate germination, whereas Abscisic acid (ABA) induces seed dormancy and triggers stomatal closure during drought stress.",
          "chapter": "Control and Coordination",
          "topic": "Antagonistic Roles of Gibberellins vs Abscisic Acid",
          "studyTip": "Gibberellins promote seed germination, whereas stress hormone ABA enforces dormancy and closes stomata."
        },
        {
          "id": 9,
          "question": "When a tendril of a pea plant comes into contact with a support, it coils around it. What is the underlying cellular mechanism driving this thigmotropic response?",
          "options": [
            "Rapid loss of turgor pressure on the side touching the support",
            "Higher auxin concentration on the side away from the support, stimulating faster cell elongation there",
            "Increased cytokinin synthesis at the point of contact, causing rapid cell division",
            "Negative phototropism bending the tendril toward the shaded support"
          ],
          "correctIndex": 1,
          "hint": "Differential growth rates on opposite sides of the tendril cause curvature toward the slower-growing side.",
          "explanation": "Auxin accumulates on the side of the tendril away from the object in contact, promoting greater cell elongation on that outer side so the tendril bends and coils around the support.",
          "chapter": "Control and Coordination",
          "topic": "Auxin-Mediated Thigmotropism in Tendrils",
          "studyTip": "Touch lowers auxin on contact side; faster outer-side cell elongation wraps the tendril around support."
        },
        {
          "id": 10,
          "question": "In flowering plants, double fertilization is a defining feature of angiosperms. What are the ploidy levels of the zygote and the primary endosperm nucleus (PEN) respectively in a diploid species where 2n = 24?",
          "options": [
            "24 and 36",
            "12 and 24",
            "24 and 24",
            "36 and 24"
          ],
          "correctIndex": 0,
          "hint": "Syngamy fuses two haploid gametes, while triple fusion joins one haploid male gamete with two haploid polar nuclei.",
          "explanation": "With 2n = 24, each haploid gamete and polar nucleus has n = 12 chromosomes. The diploid zygote (2n) has 24, and the triploid primary endosperm nucleus (3n) has 36 chromosomes.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Zygote (2n) vs Primary Endosperm Nucleus (3n) Ploidy",
          "studyTip": "Given 2n = 24 (n = 12), syngamy gives diploid zygote (24) and triple fusion gives triploid PEN (36)."
        },
        {
          "id": 11,
          "question": "Which method of vegetative propagation relies on totipotency of undifferentiated plant cells grown on a nutrient medium containing specific ratios of auxins and cytokinins?",
          "options": [
            "Layering",
            "Grafting",
            "Micropropagation (Tissue culture)",
            "Stem cutting"
          ],
          "correctIndex": 2,
          "hint": "This technique produces virus-free plantlets from a small explant under sterile laboratory conditions.",
          "explanation": "Micropropagation places a small tissue explant on an artificial nutrient agar medium where auxin-to-cytokinin ratios induce callus formation and subsequent shoot/root differentiation.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Auxin-Cytokinin Balance in Micropropagation",
          "studyTip": "Tissue culture exploits plant cell totipotency in sterile agar media with tuned hormone ratios."
        },
        {
          "id": 12,
          "question": "In human females, if fertilization fails to occur after ovulation, what hormonal shift directly triggers the shedding of the endometrial lining during menstruation?",
          "options": [
            "Surge in Luteinizing Hormone (LH) and Follicle-Stimulating Hormone (FSH)",
            "Degeneration of the corpus luteum leading to a sharp drop in progesterone and estrogen",
            "Spike in human chorionic gonadotropin (hCG) levels",
            "Continuous secretion of progesterone inhibiting uterine contractions"
          ],
          "correctIndex": 1,
          "hint": "The corpus luteum maintains the endometrium only for about 14 days unless rescued by an implanted embryo.",
          "explanation": "Without fertilization, the corpus luteum regresses into the corpus albicans, causing progesterone and estrogen levels to plummet, which leads to vasoconstriction and shedding of the endometrium.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Corpus Luteum Regression Triggering Menstruation",
          "studyTip": "Absent implantation, corpus luteum degenerates and progesterone/estrogen crash, shedding the endometrium."
        },
        {
          "id": 13,
          "question": "Which contraceptive method provides dual protection against both unintended pregnancy and sexually transmitted infections (STIs) such as HIV and syphilis?",
          "options": [
            "Copper-T (Intrauterine Device)",
            "Oral combined contraceptive pills",
            "Male latex condom",
            "Tubectomy"
          ],
          "correctIndex": 2,
          "hint": "Only a physical barrier that prevents direct contact of bodily fluids blocks pathogen transmission.",
          "explanation": "Male and female barrier condoms prevent sperm entry as well as direct mucosal and fluid contact, reducing STI transmission; hormonal pills, IUDs, and sterilization do not prevent STIs.",
          "chapter": "How do Organisms Reproduce?",
          "topic": "Dual Pregnancy & STI Protection via Condoms",
          "studyTip": "Latex barrier condoms uniquely prevent both sperm entry and pathogen-bearing fluid exchange."
        },
        {
          "id": 14,
          "question": "In a Mendelian dihybrid cross between a pure-breeding round-yellow pea plant (RRYY) and a wrinkled-green pea plant (rryy), what fraction of the F₂ progeny will be heterozygous for both traits?",
          "options": [
            "9/16",
            "4/16",
            "2/16",
            "1/16"
          ],
          "correctIndex": 1,
          "hint": "Calculate the probability of getting Rr (1/2) multiplied by the probability of getting Yy (1/2).",
          "explanation": "In an RrYy × RrYy cross, P(Rr) = 2/4 and P(Yy) = 2/4. Thus, P(RrYy) = 2/4 × 2/4 = 4/16 (or 1/4).",
          "chapter": "Heredity and Evolution",
          "topic": "Double-Heterozygote Fraction in Dihybrid F₂",
          "studyTip": "Multiply independent heterozygous probabilities: P(Rr) × P(Yy) = (1/2) × (1/2) = 4/16."
        },
        {
          "id": 15,
          "question": "A man with blood group A marries a woman with blood group B. Their first child has blood group O. What is the probability that their second child will have blood group AB?",
          "options": [
            "0%",
            "25%",
            "50%",
            "75%"
          ],
          "correctIndex": 1,
          "hint": "Having a child with blood group O (ii) proves both parents carry a recessive i allele.",
          "explanation": "The parents must have genotypes Iᴬ i and Iᴮ i. The possible offspring genotypes are Iᴬ Iᴮ (AB), Iᴬ i (A), Iᴮ i (B), and ii (O), giving a 1 in 4 (25%) chance for blood group AB.",
          "chapter": "Heredity and Evolution",
          "topic": "ABO Blood Group Probability from Type-O First Child",
          "studyTip": "A type-O (ii) child proves parents are Iᴬi × Iᴮi, yielding a 25% chance of IᴬIᴮ (AB)."
        },
        {
          "id": 16,
          "question": "Why does sex determination in humans depend entirely on the genetic contribution of the father rather than the mother?",
          "options": [
            "The Y chromosome carries genes that actively repress X-linked traits",
            "Human females are homogametic (XX), whereas males are heterogametic (XY)",
            "Maternal ova undergo unequal meiotic division discarding sex chromosomes",
            "Fertilization by an X-bearing sperm occurs only at higher temperatures"
          ],
          "correctIndex": 1,
          "hint": "Compare the types of gametes produced by human ovaries versus testes.",
          "explanation": "All ova contain a single X chromosome, while 50% of sperm carry an X chromosome and 50% carry a Y chromosome; hence the fertilizing sperm determines whether the zygote is XX or XY.",
          "chapter": "Heredity and Evolution",
          "topic": "Male XY Heterogamety Controlling Human Sex",
          "studyTip": "Mothers only pass X in ova; fathers produce 50% X and 50% Y sperm."
        },
        {
          "id": 17,
          "question": "In a terrestrial ecosystem, green plants capture 20,000 J of solar energy. According to Lindeman's 10% law of energy transfer, how much energy will be available to the tertiary consumers in a four-level food chain?",
          "options": [
            "2000 J",
            "200 J",
            "20 J",
            "2 J"
          ],
          "correctIndex": 2,
          "hint": "Count the trophic transfers carefully: Producers (T₁) → Primary (T₂) → Secondary (T₃) → Tertiary (T₄).",
          "explanation": "Producers hold 20,000 J. Primary consumers receive 10% = 2,000 J. Secondary consumers receive 10% = 200 J. Tertiary consumers receive 10% = 20 J.",
          "chapter": "Our Environment",
          "topic": "Lindeman's 10% Law Across Four Trophic Levels",
          "studyTip": "Step 20,000 J down three trophic transfers (÷10 each): 20,000 → 2,000 → 200 → 20 J."
        },
        {
          "id": 18,
          "question": "Which chemical reaction accurately summarizes the formation of stratospheric ozone from molecular oxygen?",
          "options": [
            "O₂ —[IR]→ O + O; O + O₂ → O₃",
            "O₂ —[UV]→ O + O; O + O₂ → O₃",
            "3O₂ + CFC → 2O₃",
            "O₂ + CO₂ —[UV]→ O₃ + CO"
          ],
          "correctIndex": 1,
          "hint": "High-energy ultraviolet radiation splits dioxygen into free oxygen atoms.",
          "explanation": "High-energy UV radiation photodissociates O₂ molecules into free oxygen atoms (O), which rapidly combine with intact O₂ molecules to form ozone (O₃).",
          "chapter": "Our Environment",
          "topic": "UV Photodissociation Forming Stratospheric Ozone",
          "studyTip": "Solar UV splits O₂ into reactive O atoms that combine with O₂ to generate O₃."
        },
        {
          "id": 19,
          "question": "Biomagnification of non-biodegradable pesticides like DDT causes severe reproductive failure in top-level predatory birds. Which physiological mechanism causes eggshell thinning in these birds?",
          "options": [
            "Direct replacement of calcium ions by DDT molecules in the shell matrix",
            "Inhibition of calcium-ATPase enzymes in the shell gland, reducing calcium deposition",
            "Neutralization of stomach acid preventing dietary calcium absorption",
            "Accelerated ossification of the bird's own skeleton depleting blood calcium"
          ],
          "correctIndex": 1,
          "hint": "DDT metabolites interfere with enzymatic calcium transport in the avian oviduct.",
          "explanation": "High concentrations of DDT/DDE in apex predators inhibit calcium-ATPase in the shell gland, impairing calcium carbonate deposition and producing fragile eggshells that break during incubation.",
          "chapter": "Our Environment",
          "topic": "DDT Shell-Gland Calcium-ATPase Inhibition",
          "studyTip": "Biomagnified DDT/DDE inhibits shell-gland calcium-ATPase, causing fragile thinned eggshells in apex birds."
        },
        {
          "id": 20,
          "question": "Which structural feature of the human small intestine is specifically adapted to maximize the surface area for nutrient absorption while transporting absorbed fatty acids and glycerol?",
          "options": [
            "Gastric rugae and chief cells",
            "Villi lined with microvilli and central lacteals",
            "Peyer's patches and goblet cells",
            "Ciliated columnar epithelium and Kupffer cells"
          ],
          "correctIndex": 1,
          "hint": "Lipids are too large to enter blood capillaries directly and instead enter specialized lymph vessels inside intestinal projections.",
          "explanation": "Finger-like villi and brush-border microvilli vastly expand surface area, while central lymphatic capillaries called lacteals absorb chylomicrons (re-esterified fats).",
          "chapter": "Life Processes",
          "topic": "Microvilli Surface Area & Lacteal Fat Transport",
          "studyTip": "Microvilli maximize nutrient uptake while central lymphatic lacteals absorb dietary fats/chylomicrons."
        },
        {
          "id": 21,
          "question": "During vigorous sprinting, human skeletal muscles experience oxygen debt and switch to anaerobic respiration. What causes the resulting acute muscle cramp and fatigue?",
          "options": [
            "Accumulation of ethanol and acetaldehyde in muscle fibers",
            "Accumulation of lactic acid from the reduction of pyruvate",
            "Depletion of carbon dioxide in the sarcoplasm",
            "Rapid breakdown of myosin filaments"
          ],
          "correctIndex": 1,
          "hint": "Unlike yeast, human muscle cells reduce pyruvate directly without releasing CO₂.",
          "explanation": "Under oxygen-limited conditions, pyruvate (a 3-carbon molecule) is reduced directly into lactic acid (also a 3-carbon molecule), lowering intracellular pH and causing muscle cramps.",
          "chapter": "Life Processes",
          "topic": "Lactic Acid Accumulation & Muscle Fatigue",
          "studyTip": "Oxygen debt reduces pyruvate to lactic acid in skeletal muscle cytoplasm, lowering pH and causing cramps."
        },
        {
          "id": 22,
          "question": "In plants, translocation of sucrose through the phloem is an active process driven by pressure flow. How does sucrose loading into sieve tube elements generate the hydrostatic pressure needed for transport?",
          "options": [
            "It increases water potential in sieve tubes, causing water to exit into xylem",
            "It lowers water potential in sieve tubes, drawing water in from adjacent xylem by osmosis",
            "Companion cells pump water directly into the sieve plates using ATP",
            "Root pressure pushes sap upward through dead phloem fibers"
          ],
          "correctIndex": 1,
          "hint": "High solute concentration in the phloem creates an osmotic gradient relative to the neighboring xylem.",
          "explanation": "Active loading of sucrose into sieve tubes decreases their water potential, inducing osmotic influx of water from adjacent xylem vessels and generating high turgor pressure that drives bulk flow toward sinks.",
          "chapter": "Life Processes",
          "topic": "Pressure-Flow Mechanism in Phloem Translocation",
          "studyTip": "Sucrose loading drops sieve-tube water potential, drawing xylem water in by osmosis to drive bulk flow."
        },
        {
          "id": 23,
          "question": "Why do ventricles of the human heart have significantly thicker muscular walls than the atria, with the left ventricle being thicker than the right ventricle?",
          "options": [
            "Ventricles must store larger volumes of blood during diastole",
            "Ventricles pump blood out of the heart under high pressure, and the left ventricle supplies the entire systemic circulation",
            "Atria lack cardiac muscle fibers and rely solely on gravity",
            "The left ventricle receives blood directly from the high-pressure aorta"
          ],
          "correctIndex": 1,
          "hint": "Compare the resistance and distance of pulmonary circulation versus systemic circulation.",
          "explanation": "Atria only push blood into adjacent ventricles, whereas ventricles pump blood to distant organs; the left ventricle generates higher pressure to overcome systemic vascular resistance across the whole body.",
          "chapter": "Life Processes",
          "topic": "Left Ventricle Wall Thickness & Systemic Pressure",
          "studyTip": "Left ventricle pumps blood to the whole body against high systemic resistance, requiring the thickest myocardium."
        },
        {
          "id": 24,
          "question": "If the spinal cord is severed in the thoracic region, which of the following responses would still remain intact below the level of injury?",
          "options": [
            "Voluntary movement of the toes",
            "Conscious sensation of pain from the foot",
            "Simple spinal reflex arcs such as the knee-jerk reflex",
            "Brain-mediated regulation of lower limb blood vessels"
          ],
          "correctIndex": 2,
          "hint": "Simple reflex arcs are integrated entirely within the gray matter of the spinal cord without requiring ascending/descending brain tracts.",
          "explanation": "Because reflex arcs synapse directly within the spinal cord segments below the thoracic lesion, local spinal reflexes persist even though voluntary motor control and conscious sensation from the brain are lost.",
          "chapter": "Control and Coordination",
          "topic": "Preservation of Local Spinal Reflexes Below Injury",
          "studyTip": "Knee-jerk reflexes synapse locally inside spinal gray matter without needing brain tract continuity."
        },
        {
          "id": 25,
          "question": "In a cross between a tall pea plant with purple flowers (TtPp) and a dwarf pea plant with white flowers (ttpp), what proportion of the offspring will exhibit the recessive phenotype for both traits?",
          "options": [
            "1/16",
            "1/4",
            "1/2",
            "3/4"
          ],
          "correctIndex": 1,
          "hint": "This is a dihybrid test cross; treat each gene pair independently (Tt × tt and Pp × pp).",
          "explanation": "P(tt) = 1/2 and P(pp) = 1/2. Therefore, the probability of obtaining ttpp (dwarf with white flowers) is 1/2 × 1/2 = 1/4.",
          "chapter": "Heredity and Evolution",
          "topic": "Dihybrid Test-Cross Double-Recessive Probability",
          "studyTip": "Treat Tt × tt and Pp × pp independently: P(tt) × P(pp) = (1/2) × (1/2) = 1/4."
        }
      ]
    }
  ]
};
