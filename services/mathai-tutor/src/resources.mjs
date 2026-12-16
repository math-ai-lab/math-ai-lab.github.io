export const RESOURCES = [
  {
    "id": "vectors",
    "subject": "Mathematics",
    "title": "Vector similarity",
    "keywords": "linear algebra dot product orthogonal perpendicular",
    "context": "Imagine two arrows pointing east and north. Neither points along the other. Their dot product is zero. For vectors (a,b) and (c,d), compute ac + bd.",
    "path": "/courses/linear-algebra/"
  },
  {
    "id": "matrix",
    "subject": "Data science",
    "title": "Data matrices",
    "keywords": "matrix rows columns feature shape dimensions linear algebra dataset",
    "context": "A table has one row per patient and one column per measurement. A matrix records its shape as rows × columns.",
    "path": "/courses/linear-algebra-for-data-science/"
  },
  {
    "id": "gradient",
    "subject": "Mathematics",
    "title": "The gradient",
    "keywords": "calculus partial derivative optimization descent multivariable slope",
    "context": "On a height map, the gradient points uphill most steeply. Its components are partial derivatives. For f=x²+y² the gradient is (2x,2y).",
    "path": "/courses/multivariable-calculus/"
  },
  {
    "id": "fit",
    "subject": "AI & ML",
    "title": "Least squares",
    "keywords": "linear algebra machine learning regression prediction loss mse residual model fit",
    "context": "A model misses two targets by opposite amounts. Adding signed errors can hide both mistakes. Least squares adds squared residuals instead.",
    "path": "/courses/linear-algebra-for-ml/"
  },
  {
    "id": "tokens",
    "subject": "AI & ML",
    "title": "Next-token prediction",
    "keywords": "gpt llm language model probability tokens transformer artificial intelligence",
    "context": "A text model assigns probabilities to possible next tokens. Greedy decoding selects the highest probability. Sampling can pick a less likely token.",
    "path": "/what-does-gpt-learn.html"
  },
  {
    "id": "python",
    "subject": "Computing",
    "title": "Python loops",
    "keywords": "code coding range list programming iteration debugging index",
    "context": "A loop can process readings one at a time. In Python, range(start, stop) includes start and stops before stop.",
    "path": "/sequence-labs.html"
  },
  {
    "id": "median",
    "subject": "Data science",
    "title": "Mean and median",
    "keywords": "statistics average outlier analytics skew central tendency",
    "context": "A single very long journey can inflate average travel time. The median uses the middle of sorted observations and is less sensitive to extreme values.",
    "path": "/courses/linear-algebra-for-data-science/"
  },
  {
    "id": "distance",
    "subject": "Digital artifacts",
    "title": "Locating a fault",
    "keywords": "landmark sensor signature graph distance network metric dimension resolving set",
    "context": "Suppose a sensor reports the number of edges to a fault. Two sites at equal distances produce the same reading. An ordered list of readings is a distance signature.",
    "path": "/locate-the-fault.html"
  },
  {
    "id": "colour",
    "subject": "Mini labs",
    "title": "Two-step colouring",
    "keywords": "coloring colouring distance two adjacency conflicts graph",
    "context": "A timetable may forbid a shared slot for events connected by one or two links. On a path, the two endpoints of a two-edge segment must then differ.",
    "path": "/two-step-colour-challenge.html"
  },
  {
    "id": "prime",
    "subject": "Mini labs",
    "title": "Prime numbers",
    "keywords": "prime lock composite factors divisibility number theory",
    "context": "A prime integer has exactly two positive divisors. To rule out factors of n greater than 1, test prime divisors up to and including √n.",
    "path": "/prime-lock.html"
  },
  {
    "id": "counter",
    "subject": "Research",
    "title": "Finding a counterexample",
    "keywords": "local global proof graph reasoning conjecture hypothesis",
    "context": "A universal claim fails if a single valid example violates it. To test “every connected graph has a cycle”, look for a connected graph without a loop of edges.",
    "path": "/graph-reasoning.html"
  },
  {
    "id": "study",
    "subject": "Research",
    "title": "Designing a fair comparison",
    "keywords": "research project experiment evaluation baseline evidence method teaching",
    "context": "Suppose you compare two prediction methods. Using the same unseen test examples and the same metric helps isolate the effect of changing the method.",
    "path": "/research.html"
  },
  {
    "id": "evidence",
    "subject": "AI & ML",
    "title": "Evaluating a claim",
    "keywords": "voice audio evidence synthetic detection credibility",
    "context": "A familiar voice can sound convincing even in synthetic audio. Independent evidence can help test a claim when the recording itself is uncertain.",
    "path": "/ai-voice-scam-test.html"
  },
  {
    "id": "algebra",
    "subject": "Mathematics",
    "title": "Linear equations",
    "keywords": "algebra solve equation unknown x isolate variable",
    "context": "An equation is a balance. Apply the same operation to both sides to keep equality. To solve 3x + 5 = 17, subtract 5, then divide by 3.",
    "path": "/courses.html"
  },
  {
    "id": "derivative",
    "subject": "Mathematics",
    "title": "Derivatives and rates",
    "keywords": "calculus differentiation derivative tangent slope power rule",
    "context": "A derivative measures instantaneous rate of change. For f(x)=xⁿ, f′(x)=nxⁿ⁻¹ for positive integers n.",
    "path": "/courses/multivariable-calculus/"
  },
  {
    "id": "integral",
    "subject": "Mathematics",
    "title": "Definite integrals",
    "keywords": "calculus integration area antiderivative fundamental theorem",
    "context": "A definite integral accumulates signed area. An antiderivative F gives ∫ₐᵇ f(x) dx = F(b) − F(a).",
    "path": "/courses.html"
  },
  {
    "id": "probability",
    "subject": "Data science",
    "title": "Conditional probability",
    "keywords": "probability statistics bayes conditional likelihood event",
    "context": "Conditional probability restricts the sample space. If P(B)>0, P(A given B)=P(A∩B)/P(B).",
    "path": "/courses/linear-algebra-for-data-science/"
  },
  {
    "id": "variance",
    "subject": "Data science",
    "title": "Variance and spread",
    "keywords": "statistics standard deviation population variance mean dispersion",
    "context": "Population variance is the mean squared deviation from the population mean. Standard deviation is its square root.",
    "path": "/courses/linear-algebra-for-data-science/"
  },
  {
    "id": "bayes",
    "subject": "Data science",
    "title": "Bayes' theorem",
    "keywords": "bayes posterior prior likelihood conditional probability",
    "context": "Bayes' theorem reverses conditioning: P(A given B)=P(B given A)P(A)/P(B).",
    "path": "/courses.html"
  },
  {
    "id": "matrixproduct",
    "subject": "Mathematics",
    "title": "Matrix multiplication",
    "keywords": "matrix matrices product dimensions row column linear algebra",
    "context": "For an m×n matrix A and n×p matrix B, AB has shape m×p. Each entry is a row-column dot product.",
    "path": "/courses/linear-algebra/"
  },
  {
    "id": "eigen",
    "subject": "Mathematics",
    "title": "Eigenvalues and eigenvectors",
    "keywords": "eigenvalue eigenvector diagonal matrix linear transformation pca",
    "context": "A nonzero vector v is an eigenvector of A if Av=λv. The transformation scales that direction by λ.",
    "path": "/courses/linear-algebra/"
  },
  {
    "id": "pythonlist",
    "subject": "Computing",
    "title": "Python lists and indexing",
    "keywords": "python list array index indexing slice programming zero based",
    "context": "Python lists are ordered. Index 0 selects the first element, and a negative index counts from the end.",
    "path": "/courses/python-for-beginners/"
  },
  {
    "id": "pyfunction",
    "subject": "Computing",
    "title": "Python functions",
    "keywords": "python def return function parameter argument coding",
    "context": "A function accepts inputs through parameters and can return a result. Returning and printing are different operations.",
    "path": "/courses/python-for-beginners/"
  },
  {
    "id": "classification",
    "subject": "AI & ML",
    "title": "Classification metrics",
    "keywords": "machine learning precision recall confusion matrix accuracy f1 classification",
    "context": "Precision measures the fraction of predicted positives that are true positives. Recall measures the fraction of actual positives detected.",
    "path": "/mathematical-workbench.html"
  },
  {
    "id": "overfit",
    "subject": "AI & ML",
    "title": "Overfitting and data leakage",
    "keywords": "machine learning train test validation generalization overfit leakage",
    "context": "A model may fit training examples closely without generalising. Test data must not influence fitting or model selection.",
    "path": "/research.html"
  },
  {
    "id": "metricdim",
    "subject": "Graph theory & research",
    "title": "Metric dimension",
    "keywords": "graph resolving set metric dimension landmark distance signature path cycle",
    "context": "A resolving set gives each vertex a distinct vector of shortest-path distances. Metric dimension is the minimum size of such a set.",
    "path": "/locate-the-fault.html"
  },
  {
    "id": "localmetric",
    "subject": "Graph theory & research",
    "title": "Local metric dimension",
    "keywords": "graph local resolving set adjacent pairs local metric dimension bipartite",
    "context": "A local resolving set distinguishes the endpoints of every edge, rather than every pair of distinct vertices.",
    "path": "/locate-the-fault.html"
  },
  {
    "id": "fractionalmetric",
    "subject": "Graph theory & research",
    "title": "Fractional metric dimension",
    "keywords": "fractional resolving function linear program graph metric dimension",
    "context": "Assign each vertex a weight in [0,1]. For every distinct pair, the weights of vertices that distinguish the pair must sum to at least 1. Minimize total weight.",
    "path": "/research.html"
  },
  {
    "id": "fixing",
    "subject": "Graph theory & research",
    "title": "Fixing and determining sets",
    "keywords": "graph automorphism symmetry fixing number determining number stabilizer",
    "context": "A fixing or determining set is a vertex set whose pointwise stabilizer is trivial: the identity is the only automorphism fixing every chosen vertex.",
    "path": "/research.html"
  },
  {
    "id": "gnn",
    "subject": "AI & ML",
    "title": "Graph neural networks",
    "keywords": "gnn graph learning message passing aggregation neighborhood wl",
    "context": "A message-passing GNN combines information from a node and its neighbors. With local one-hop aggregation, two layers can depend on nodes at distance at most two.",
    "path": "/research-mini-labs/missing-edge.html"
  },
  {
    "id": "d1",
    "subject": "Discrete mathematics",
    "title": "Propositions",
    "keywords": "proposition declarative statement commands question truth value true false",
    "context": "A proposition makes a claim that is either true or false. Even a false claim qualifies.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=1"
  },
  {
    "id": "d2",
    "subject": "Discrete mathematics",
    "title": "Logical operators",
    "keywords": "truth table logical operators conjunction disjunction and or not exclusive inclusive xor",
    "context": "Inclusive OR accepts either input or both. AND requires both. NOT reverses a truth value.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=2"
  },
  {
    "id": "d3",
    "subject": "Discrete mathematics",
    "title": "Negating universal claims",
    "keywords": "negation negate universal quantifier deny all every counterexample not everyone",
    "context": "To refute a claim about every member, exhibit one exception. Negate the property as you switch the quantifier.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=3"
  },
  {
    "id": "d4",
    "subject": "Discrete mathematics",
    "title": "Quantifiers and witnesses",
    "keywords": "predicate logic existential quantifier witness domain exists some all for every",
    "context": "A witness is a domain element that makes a predicate true. One witness establishes an existential claim.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=4"
  },
  {
    "id": "d5",
    "subject": "Discrete mathematics",
    "title": "Implications",
    "keywords": "conditional implication equivalence if then logical equivalent p implies q truth table",
    "context": "An implication P → Q rules out exactly one case, when P holds and Q fails.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=5"
  },
  {
    "id": "d6",
    "subject": "Discrete mathematics",
    "title": "Contraposition",
    "keywords": "contraposition contrapositive inverse converse reverse proof if then",
    "context": "The contrapositive of P → Q is ¬Q → ¬P. They have the same counterexamples.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=6"
  },
  {
    "id": "d7",
    "subject": "Discrete mathematics",
    "title": "Induction base case",
    "keywords": "induction base case starting step first domino proof",
    "context": "The base case anchors a chain of implications at the first value covered by the claim.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=7"
  },
  {
    "id": "d8",
    "subject": "Discrete mathematics",
    "title": "Inductive step",
    "keywords": "induction hypothesis inductive step proof k plus one assume",
    "context": "In ordinary induction, assume P(k) for an arbitrary allowed k and prove P(k + 1).",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=8"
  },
  {
    "id": "d9",
    "subject": "Discrete mathematics",
    "title": "Set intersection",
    "keywords": "sets intersection venn overlap common elements",
    "context": "Intersection keeps elements in both sets. Union keeps elements in at least one set.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=9"
  },
  {
    "id": "d10",
    "subject": "Discrete mathematics",
    "title": "Function composition",
    "keywords": "functions composition mapping fog gof composite input output",
    "context": "In (f ∘ g)(x), the output of g is the input of f. Work from the inside out.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=10"
  },
  {
    "id": "d11",
    "subject": "Discrete mathematics",
    "title": "Reflexive relations",
    "keywords": "relation reflexive self pairs diagonal",
    "context": "Reflexivity requires every domain element to relate to itself. Extra pairs are allowed.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=11"
  },
  {
    "id": "d12",
    "subject": "Discrete mathematics",
    "title": "Divisibility and order",
    "keywords": "partial order poset hasse diagram comparable divisibility ordering",
    "context": "In a divisibility order, a is below b if b is an integer multiple of a. A Hasse edge omits intermediate steps.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=12"
  },
  {
    "id": "d13",
    "subject": "Discrete mathematics",
    "title": "Greatest common divisors",
    "keywords": "number theory gcd greatest common divisor hcf euclidean algorithm divide sharing kits factors",
    "context": "An identical kit count must divide both totals. Euclid’s algorithm replaces the larger number by a remainder without changing the GCD.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=13"
  },
  {
    "id": "d14",
    "subject": "Discrete mathematics",
    "title": "Remainders and cycles",
    "keywords": "modulo mod modular arithmetic remainder day clock congruence cycle",
    "context": "A remainder locates a position within a repeating cycle. Multiples of the cycle length return to the start.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=14"
  },
  {
    "id": "d15",
    "subject": "Discrete mathematics",
    "title": "Geometric sequences",
    "keywords": "geometric sequence progression ratio nth term exponential doubling",
    "context": "A geometric sequence multiplies by a fixed ratio. From term 1 to term n there are n − 1 multiplications.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=15"
  },
  {
    "id": "d16",
    "subject": "Discrete mathematics",
    "title": "Finite sums",
    "keywords": "finite sum series sigma arithmetic sequence total terms",
    "context": "A series adds terms. In an arithmetic series, multiply the number of terms by the average of the first and last.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=16"
  },
  {
    "id": "d17",
    "subject": "Discrete mathematics",
    "title": "Initial conditions",
    "keywords": "initial conditions recurrence starting value seed recursive sequence",
    "context": "A recurrence specifies how to continue. Starting values select one sequence among the possible solutions.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=17"
  },
  {
    "id": "d18",
    "subject": "Discrete mathematics",
    "title": "Repeated substitution",
    "keywords": "recurrence recursive substitution iteration previous term",
    "context": "Substitute the previous output into the entire rule at every step.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=18"
  },
  {
    "id": "d19",
    "subject": "Discrete mathematics",
    "title": "Product rule",
    "keywords": "counting product rule multiplication principle stages choices",
    "context": "Multiply the number of choices across successive stages when every first choice permits the same number of next choices.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=19"
  },
  {
    "id": "d20",
    "subject": "Discrete mathematics",
    "title": "Pigeonhole principle",
    "keywords": "pigeonhole principle guarantee bins minimum maximum",
    "context": "If every box held at most k objects, b boxes would hold at most bk. Exceeding that capacity forces an extra object into some box.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=20"
  },
  {
    "id": "d21",
    "subject": "Discrete mathematics",
    "title": "Combinations",
    "keywords": "combinations choose unordered subsets ncr order matters versus",
    "context": "Use combinations when only membership matters. Divide the ordered count by the number of ways to rearrange each chosen group.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=21"
  },
  {
    "id": "d22",
    "subject": "Discrete mathematics",
    "title": "Permutations",
    "keywords": "permutations ordered ranking arrangements npr without replacement",
    "context": "Use permutations when positions or roles are distinct. Remove each selected person before filling the next role.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=22"
  },
  {
    "id": "d23",
    "subject": "Discrete mathematics",
    "title": "Degree sum",
    "keywords": "graph vertex degree sum edges handshake lemma handshaking",
    "context": "In an undirected graph each edge contributes two to the degree sum, one at each end.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=23"
  },
  {
    "id": "d24",
    "subject": "Discrete mathematics",
    "title": "Euler trails",
    "keywords": "euler eulerian trail circuit walk route exactly once odd degree",
    "context": "An Euler trail uses every edge exactly once. In a connected undirected graph, zero odd vertices permit a circuit and two permit an open trail.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=24"
  },
  {
    "id": "d25",
    "subject": "Discrete mathematics",
    "title": "Euler’s formula",
    "keywords": "planar graph euler formula faces vertices edges exterior",
    "context": "A connected plane graph satisfies V − E + F = 2. The unbounded exterior counts as a face.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=25"
  },
  {
    "id": "d26",
    "subject": "Discrete mathematics",
    "title": "Vertex colouring",
    "keywords": "colouring coloring chromatic number adjacent cycle conflict",
    "context": "A proper vertex colouring separates adjacent vertices. To prove a minimum, show a working colouring and rule out fewer colours.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=26"
  },
  {
    "id": "d27",
    "subject": "Discrete mathematics",
    "title": "Preorder traversal",
    "keywords": "tree preorder traversal root left right depth first",
    "context": "Preorder visits the root first, then the entire left subtree, then the right subtree.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=27"
  },
  {
    "id": "d28",
    "subject": "Discrete mathematics",
    "title": "Inorder traversal",
    "keywords": "tree inorder traversal binary left root right",
    "context": "Inorder visits the left subtree, then the root, then the right subtree. Repeat this rule at every node.",
    "path": "/courses/discrete-mathematics-for-ai/tutor.html?topic=28"
  }
];
