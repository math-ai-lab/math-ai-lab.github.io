(()=>{
const pages={
 "/courses/discrete-mathematics-for-ai/lectures/lecture-01.html": {
  "logic": "#activity"
 },
 "/courses/discrete-mathematics-for-ai/lectures/lecture-02.html": {
  "infer": "#detective",
  "quant": "#quantifier-check"
 },
 "/courses/discrete-mathematics-for-ai/lectures/lecture-03.html": {
  "equiv": "#workshop"
 },
 "/courses/discrete-mathematics-for-ai/lectures/lecture-04.html": {
  "induct": "#activity"
 },
 "/courses/discrete-mathematics-for-ai/lectures/lecture-05.html": {
  "function": "#activity"
 },
 "/courses/discrete-mathematics-for-ai/lectures/lecture-06.html": {
  "relation": "#activity"
 },
 "/courses/discrete-mathematics-for-ai/lectures/lecture-07.html": {
  "number": "#activity"
 },
 "/courses/discrete-mathematics-for-ai/lectures/lecture-08.html": {
  "reading": "#activity",
  "camera": "#storage-puzzle"
 },
 "/courses/discrete-mathematics-for-ai/lectures/lecture-09.html": {
  "recurrence": "#activity"
 },
 "/courses/discrete-mathematics-for-ai/lectures/lecture-10.html": {
  "count": "#activity"
 },
 "/courses/discrete-mathematics-for-ai/lectures/lecture-11.html": {
  "rank": "#activity"
 },
 "/courses/discrete-mathematics-for-ai/lectures/lecture-12.html": {
  "route": "#activity"
 },
 "/courses/discrete-mathematics-for-ai/lectures/lecture-13.html": {
  "schedule": "#activity"
 },
 "/courses/discrete-mathematics-for-ai/lectures/lecture-14.html": {
  "tree": "#activity"
 },
 "/courses/discrete-structures/lesson-01.html": {
  "network": "#apply"
 },
 "/courses/discrete-structures/lesson-02.html": {
  "portal": "#apply"
 },
 "/courses/discrete-structures/lesson-03.html": {
  "alert": "#apply"
 },
 "/courses/discrete-structures/lesson-04.html": {
  "argument": "#apply"
 },
 "/courses/discrete-structures/lesson-05.html": {
  "sets2": "#apply"
 },
 "/courses/discrete-structures/lesson-06.html": {
  "chain": "#apply"
 },
 "/courses/discrete-structures/lesson-07.html": {
  "adviser": "#apply"
 },
 "/courses/discrete-structures/lesson-08.html": {
  "growth": "#apply"
 },
 "/courses/discrete-structures/lesson-09.html": {
  "retention": "#apply"
 },
 "/courses/discrete-structures/lesson-10.html": {
  "panel": "#apply"
 },
 "/locate-the-fault.html": {
  "fault": "#experiment"
 },
 "/two-step-colour-challenge.html": {
  "colour": "#stages"
 },
 "/math-mini-labs.html": {
  "dinner": "#sets"
 },
 "/prime-lock.html": {
  "prime": ".story",
  "period": "#more-locks",
  "message": "#rsa-finale"
 },
 "/number-theory-arcade.html": {
  "pack": "#pack",
  "scan": "#scan"
 },
 "/sequence-labs.html": {
  "sim": "#simulator",
  "camera": "#quick-puzzle"
 },
 "/mathematical-workbench.html": {
  "work": "#experiment"
 },
 "/research-mini-labs/missing-edge.html": {
  "edge": "#edge-lab"
 },
 "/research-mini-labs/pattern-or-proof.html": {
  "proof": "[aria-labelledby=\"proof-puzzle\"]"
 },
 "/blogs/gnn-robust-expressivity.html": {
  "gnn": "#gnn-experiment"
 },
 "/landmark-data.html": {
  "land": "#explore"
 },
 "/thinkxp.html": {
  "sample": ".tx-demo"
 }
},
lessons={
 "logic": [
  "Logic Playground",
  "B5",
  "Truth values",
  "Check whether a motion sensor keeps its promise to turn on a lamp.",
  "P means motion and Q means light. An implication fails when its trigger is true but its promised outcome is false.",
  "Will the promise hold if the lamp is on without motion?",
  "Use P (motion) and Q (lamp) to set both to true.",
  "Turn only Q off. Compare AND with the implication.",
  "Try all four rows. Complete the table and select Check my table.",
  "Find an example where OR is true and AND is false.",
  "How many rows make P → Q false?",
  "1",
  "2",
  "3",
  "Only the row with motion and no light breaks the promise."
 ],
 "quant": [
  "Quantifier check",
  "B4",
  "Reading a set",
  "Decide which submission claim a class register supports.",
  "Every requires all names. At least one requires a witness. None requires zero witnesses.",
  "Does one missing submission rule out every claim?",
  "Read the three names in D and mark each submission yes or no.",
  "Select the claim that your marks support.",
  "Read the feedback and name a witness or a counterexample.",
  "Rewrite the claim if nobody submits.",
  "How many exceptions refute an “every” claim?",
  "1",
  "2",
  "All learners",
  "One counterexample is enough even if everyone else submits."
 ],
 "infer": [
  "Inference Detective",
  "I8",
  "If–then statements",
  "Decide whether a proposed conclusion follows from the evidence.",
  "A conclusion follows if every allowed case supports it. If both outcomes are possible, the evidence is incomplete.",
  "Would knowing the result always tell you its cause?",
  "Read the facts on the first case and underline the direction of the rule.",
  "Choose a verdict. Compare your reason with the feedback.",
  "Try the next case and look for a missing premise.",
  "Invent two different causes for the same email.",
  "If rain implies wet ground, does wet ground prove rain?",
  "No",
  "Yes",
  "Only at night",
  "A sprinkler could produce the same observation."
 ],
 "equiv": [
  "Equivalence Workshop",
  "I8",
  "Truth tables",
  "Test whether two door-access rules always agree.",
  "Equivalent rules match on every input. The converse swaps the condition and conclusion.",
  "Will swapping the two statements preserve every decision?",
  "Set P to false and Q to true with the two toggle buttons.",
  "Compare the three outputs and note any disagreement.",
  "Change one input at a time until all four pairs have been tested.",
  "Write one input pair that separates a rule from its converse.",
  "How many mismatches disprove equivalence?",
  "1",
  "2",
  "4",
  "One different output prevents equality on all inputs."
 ],
 "induct": [
  "Induction Builder",
  "I8",
  "Square numbers",
  "Explain how a growing tile square illustrates a proof for every stage.",
  "A proof by induction checks the first stage and proves a general step from k to k + 1.",
  "How many tiles turn a 2 by 2 square into a 3 by 3 square?",
  "Select Add a layer once and count the new border tiles.",
  "Add another layer and compare the increase with your prediction.",
  "Choose the statement that justifies the general step. Reset to replay.",
  "Explain why checking five squares cannot establish the general step.",
  "How many tiles take side 4 to side 5?",
  "9",
  "8",
  "10",
  "The new border adds 5² − 4² = 9 tiles, in general 2k + 1."
 ],
 "function": [
  "Function Inspector",
  "B7",
  "Sets and arrows",
  "Decide when a mapping can be reversed.",
  "Each input needs one output. An inverse on the full codomain requires exactly one incoming arrow at every target.",
  "Can two students share an adviser and still define a function?",
  "On card 1 count outgoing arrows at each input.",
  "Check the target side and choose the matching verdict.",
  "Use Next card and compare a shared output with a missing output.",
  "Draw a function that misses one target.",
  "Two inputs share one output. Is an inverse function possible?",
  "No",
  "Always",
  "Only for three inputs",
  "Reversing the arrows would give that output two possible originals."
 ],
 "relation": [
  "Relation Detective",
  "I8",
  "Ordered pairs",
  "Classify a relation by checking pairs rather than guessing from its picture.",
  "Reflexivity needs every loop. Symmetry needs reverse pairs. Transitivity needs each two-step shortcut. Antisymmetry forbids reverse pairs between distinct elements.",
  "Can a relation be symmetric and antisymmetric at once?",
  "On card 1 list any missing loops.",
  "Check reverse pairs and two-step paths. Tick every property that holds.",
  "Select Check reasoning, then compare the next card.",
  "Test the identity relation on three elements.",
  "Is the identity relation both symmetric and antisymmetric?",
  "Yes",
  "No",
  "Only on an empty set",
  "Every pair is a loop. No distinct pair appears in both directions."
 ],
 "number": [
  "Number Detective",
  "B7",
  "Integer division",
  "Explain which day numbers share a weekday and how remainders reveal a GCD.",
  "Numbers with the same remainder modulo 7 are whole weeks apart. Euclid replaces a pair by the divisor and remainder.",
  "Will days 10 and 17 occupy the same clock position?",
  "Move the day slider to 10 and note the remainder.",
  "Move to 17 and compare. Try a third day seven days later.",
  "Use Reveal next step on 84 and 30. Stop when the remainder is zero.",
  "Explain why the last nonzero remainder divides both inputs.",
  "What is gcd(84,30)?",
  "6",
  "12",
  "14",
  "The successive remainders are 24, 6 and 0. The last nonzero one is 6."
 ],
 "reading": [
  "Reading Count Lab",
  "B6",
  "Substitution",
  "Distinguish the number read on one day from the running total.",
  "For day n the term is 2n + 1. The total adds the terms from day 1 through n.",
  "Which value grows by two each day?",
  "Set the day slider to 1 and write both values.",
  "Move to day 2 and day 3. Compare each increase in the total with the daily count.",
  "Use the pattern cards to check differences and ratios.",
  "Derive the total n(n + 2) by summing 2n + 1 over the days.",
  "What is the total through day 3?",
  "15",
  "7",
  "9",
  "The daily terms are 3, 5 and 7. Their sum is 15."
 ],
 "camera": [
  "Which Camera Fits?",
  "B3",
  "Addition",
  "Choose a camera that keeps all its batches within a fixed storage limit.",
  "A daily term counts one day. Storage must cover the sum of all retained days.",
  "Does matching on day four imply equal storage needs?",
  "Read the four entries in row A and add them.",
  "Repeat for B. Compare each sum with 32.",
  "Select the option matching both comparisons, then check the explanation.",
  "Repeat with space for exactly 40 batches.",
  "What if capacity is 29 batches?",
  "Neither fits",
  "Only A fits",
  "Both fit",
  "A needs 40 and B needs 30. Both totals exceed 29."
 ],
 "recurrence": [
  "Pass the Value",
  "B6",
  "Addition and multiplication",
  "Use a recurrence to update a support queue.",
  "Start with the stated initial value. Each new term uses the preceding term, not the starting value again.",
  "After two updates, will the queue have grown by two or four?",
  "Choose the support desk model and read the starting backlog of 12.",
  "Enter your next value and use Check and reveal.",
  "Repeat once, then choose the doubling model and compare changes.",
  "Find a starting number for which doubling and adding two agree once.",
  "Starting at 12 and adding 2, what is the third updated value?",
  "18",
  "16",
  "20",
  "The starting term is indexed zero. Three updates give 14, 16 and 18."
 ],
 "count": [
  "Counting Detective",
  "B7",
  "Multiplication",
  "Choose a counting rule by describing one complete outcome.",
  "Add disjoint alternatives. Multiply successive choices when every first choice has the stated number of continuations.",
  "Does an outcome need one choice or a sequence of choices?",
  "Read the first case and describe one allowed outcome.",
  "Select a count and compare your reasoning with the explanation.",
  "Use Next case. Record where the number of available choices changes.",
  "Count three shirts with two scarves if one pairing is forbidden.",
  "How many unrestricted shirt and scarf pairs are there?",
  "6",
  "5",
  "9",
  "Each of three shirts pairs with either scarf, giving 3 × 2."
 ],
 "rank": [
  "Choice or Rank?",
  "I7",
  "Factorials",
  "Decide whether different orders represent different outcomes.",
  "A ranking records order. An unordered selection groups together all orders of the same members.",
  "Does exchanging two people change the outcome here?",
  "Read the roles in the first challenge and swap two people mentally.",
  "Select your count, then inspect how repeated orders are handled.",
  "Choose Next challenge and compare one selection with a ranking.",
  "Choose two students from five, then assign them different roles.",
  "How many unranked pairs can five people form?",
  "10",
  "20",
  "25",
  "Each of 5 × 4 ordered choices is counted twice when roles are identical."
 ],
 "route": [
  "Route Inspector",
  "I10",
  "Vertices and edges",
  "Find a walk that uses every campus walkway exactly once.",
  "A trail can revisit a vertex but cannot reuse an edge. At each internal visit an arrival needs a departure.",
  "Will every starting building work?",
  "Choose L and use Start / reset route.",
  "Select a walkway touching your current building. Continue until every edge is used or you get stuck.",
  "Restart at an even-degree building. Compare unused edges and endpoints.",
  "When exactly two vertices have odd degree, explain why they must be endpoints of any Euler trail.",
  "Can an Euler trail repeat a vertex?",
  "Yes",
  "Never",
  "Only on a tree",
  "The restriction applies to edges. Different unused edges may lead back to a visited vertex."
 ],
 "schedule": [
  "Schedule Studio",
  "I9",
  "Graph adjacency",
  "Assign exam slots so that no conflicting exams coincide.",
  "Each exam is a vertex. An edge means two exams need different slots.",
  "Can three mutually conflicting exams fit in two slots?",
  "Find A, B and C in the conflict list. Choose your predicted slot count.",
  "Assign a slot to each exam and press Check all conflicts.",
  "Use the reported edges to repair the schedule. Clear schedule starts a fresh attempt.",
  "Find a schedule and a separate reason that fewer slots cannot work.",
  "How many slots does a triangle require?",
  "3",
  "2",
  "1",
  "Every pair in the triangle conflicts, so all three need different slots."
 ],
 "tree": [
  "Traversal Explorer",
  "I8",
  "Rooted trees",
  "Explain why the same tree gives different visit orders.",
  "Preorder records the root before its subtrees, inorder between left and right, and postorder after both.",
  "In which traversal will the root be recorded last?",
  "Choose Preorder and locate the root.",
  "Select the next node and use Check prediction. Follow the highlighted nodes.",
  "Restart in Postorder and compare the position of the root.",
  "For root A with children B and C, write all three orders.",
  "What is the inorder list for that tree with B on the left?",
  "B A C",
  "A B C",
  "B C A",
  "Inorder visits the left subtree, the root and then the right subtree."
 ],
 "network": [
  "Network failure",
  "B6",
  "Points and links",
  "Decide whether a new cable keeps a printer reachable after a hub fails.",
  "A path follows consecutive edges. Removing a device also removes all its incident cables.",
  "Would joining two computers protect the route to the printer?",
  "Sketch hub H with separate links to A, B, C, D and printer P.",
  "Draw A–B and cross out H and its links. Look for a route from A to P.",
  "Compare your reasoning below, then try the challenge.",
  "Add one cable so B can print after H fails.",
  "How many edges join A to P through H?",
  "2",
  "3",
  "1",
  "The route A–H–P uses two cables and visits three vertices."
 ],
 "portal": [
  "Quiz permissions",
  "B6",
  "True and false",
  "Check whether an override accidentally lets an unenrolled learner in.",
  "E means enrolled, R means reading complete and T means override. Evaluate brackets first. ∧ needs both inputs and ∨ needs at least one.",
  "Should an override waive enrolment?",
  "Set E and R false and T true on paper.",
  "Evaluate E ∧ (R ∨ T), then (E ∧ R) ∨ T.",
  "Compare both decisions with the worked answer below.",
  "Test a learner who is enrolled but has no reading or override.",
  "What does E ∧ (R ∨ T) give when only T holds?",
  "False",
  "True",
  "Undefined",
  "The outer AND still requires enrolment."
 ],
 "alert": [
  "Test an alert rule",
  "B6",
  "Boolean inputs",
  "Decide whether a notification policy allows false alarms.",
  "P means file arrived and Q means alert sent. P → Q fails only when P holds and Q does not.",
  "Can the rule hold when there is an alert without a file?",
  "List the four input pairs for P and Q.",
  "Mark the two rows with Q true. Check the implication on both.",
  "Compare with the reasoning below and try the stronger rule.",
  "Design a rule that rejects both missed files and false alarms.",
  "Which pair violates the original promise?",
  "1, 0",
  "0, 1",
  "1, 1",
  "The file arrived but no alert followed."
 ],
 "argument": [
  "Audit an inference",
  "B6",
  "Implication",
  "Separate a guaranteed conclusion from an unreliable notification.",
  "If P implies Q and Q is false, then P must be false as long as the rule holds.",
  "Does a missing email always disprove registration?",
  "Write P for registration and Q for email received.",
  "Assume P true and Q false. Compare this with the guaranteed rule.",
  "Open the explanation, then repeat with an unreliable server.",
  "Explain what extra evidence would settle the case.",
  "Which condition is essential here?",
  "Guaranteed delivery",
  "A long password",
  "A second address",
  "If delivery can fail, a valid registration might produce no email."
 ],
 "sets2": [
  "Workshop badges",
  "B6",
  "Set membership",
  "Count distinct students and registrations separately.",
  "Python has {1,2,3} and robotics has {2,3,4}. A union counts each person once. An intersection lists shared members.",
  "Does a student attending twice need two badges?",
  "Add student 5 to both lists.",
  "List the union and count the two workshop lists separately.",
  "Compare with the answer and check the timetable clash.",
  "Add a learner to only one workshop and repeat.",
  "How many names are now common after adding 5 to both?",
  "3",
  "2",
  "4",
  "Students 2, 3 and 5 appear in both lists."
 ],
 "chain": [
  "Prerequisite chains",
  "I6",
  "Directed edges",
  "Find hidden requirements in a course catalogue.",
  "An arrow points from prerequisite to later course. Transitivity adds a direct relation for every reachable pair.",
  "How many requirements does the final course have?",
  "Draw A → B → C → D.",
  "Trace all paths of length two or three and record their endpoints.",
  "Open the reasoning and check for a missing long path.",
  "Add D → A. Can any course now be taken first?",
  "How many new pairs complete this chain transitively?",
  "3",
  "2",
  "6",
  "Add AC, BD and AD. The other three pairs were already present."
 ],
 "adviser": [
  "Student to office",
  "B5",
  "Functions",
  "Follow a student through two mappings and test whether the result can be reversed.",
  "f sends a student to an adviser. g sends the adviser to an office. Apply f first in g ∘ f.",
  "Can an office identify a single student?",
  "Draw arrows from A and B to M and from M to office 12.",
  "Trace both students to the final output.",
  "Check the explanation and change the office in the challenge.",
  "Give an example where two advisers also share an office.",
  "Which function changes directly when M moves offices?",
  "g",
  "f",
  "Neither",
  "The student assignments stay fixed. The office rule changes."
 ],
 "growth": [
  "Backup threshold",
  "B5",
  "Powers of two",
  "Find the first backup that exceeds a capacity limit.",
  "The first size is 8 MB. Term n is 8 × 2⁽ⁿ⁻¹⁾ because only n − 1 doublings have occurred.",
  "Does equality satisfy a strict limit?",
  "Write the first five backup sizes.",
  "Circle the first size strictly greater than 128 MB, continuing if necessary.",
  "Compare the reasoning with the at-least version below.",
  "Repeat for 256 MB.",
  "Which term first exceeds 128 MB?",
  "6",
  "5",
  "7",
  "Term five equals 128 MB. Term six is the first larger one."
 ],
 "retention": [
  "Backup retention",
  "B6",
  "Finite sums",
  "Find how many recent backups fit on a device.",
  "The five sizes in MB are 8, 16, 32, 64 and 128. Retained storage is the sum of kept copies.",
  "Will 200 MB hold the latest three copies?",
  "Start at 128 and add 64.",
  "Compare with 200 before adding 32.",
  "Check both totals against the explanation below.",
  "Find the least capacity for the last four backups.",
  "How much space do the newest two require?",
  "192 MB",
  "128 MB",
  "224 MB",
  "128 + 64 = 192. The other copies are excluded."
 ],
 "panel": [
  "Choose a review panel",
  "I6",
  "Counting pairs",
  "Distinguish choosing a team from assigning a chair.",
  "Five people are available and A must join a two-person team. Swapping unranked members changes nothing.",
  "Does adding a chair double the count?",
  "List all partners available to A.",
  "For each pair, mark each possible chair in turn.",
  "Check your reasoning and try the restriction below.",
  "Keep A on the team but require the partner to chair.",
  "How many unchaired teams include A?",
  "4",
  "8",
  "10",
  "A has four possible partners. Chair choices enter only in the second count."
 ],
 "fault": [
  "Locate the Fault",
  "I15",
  "Counting links",
  "Locate a failed station using the fewest sensors.",
  "Each sensor reports shortest-path distance in edges. A station’s ordered readings are its signature. Equal rows mean the fault cannot be located uniquely.",
  "Can a single sensor at the middle of a line identify every station?",
  "Choose Line, press Clear sensors and tap the middle station C.",
  "Find two equal rows in the distance table. Clear sensors and tap only an endpoint.",
  "Compare the unique counts. Simulate a fault, then check the minimum placement.",
  "On Loop, compare opposite sensors with two neighbouring sensors.",
  "Which single position resolves a five-station line?",
  "An endpoint",
  "The middle",
  "Every position",
  "From an endpoint the five distances are 0, 1, 2, 3 and 4. Interior positions have equidistant neighbours."
 ],
 "colour": [
  "Two-Step Colour Challenge",
  "B8",
  "Counting neighbours",
  "Colour seats so that no linked pair shares a colour.",
  "A seat is a vertex. A line marks a forbidden match and a dashed line marks a conflict. In two-step mode seats at distance two also conflict.",
  "Will two alternating colours close a five-seat circle?",
  "Begin with five seats and one step. Pick a swatch, then tap a seat.",
  "Alternate two colours around the circle. Use Check my colouring and inspect the closing edge.",
  "Repair the conflict and compare the two-step rounds. Reset clears the current attempt.",
  "Why might adding a sixth seat reduce the two-step colour count?",
  "In a five-cycle, how many other seats are within two steps of one seat?",
  "4",
  "2",
  "3",
  "Two adjacent seats and two more at distance two cover every other seat."
 ],
 "pack": [
  "Pack It Fairly",
  "B6",
  "Remainders",
  "Find the largest number of identical supply kits without leftovers.",
  "Each inventory count must divide evenly by the kit count. The largest valid count is their greatest common divisor.",
  "Will ten kits use every item?",
  "Use Reset packing and set Kits to make to 10.",
  "Read the remainder for each item. Test 6 and 12 kits.",
  "Add one eraser and check which counts still work. Reset delivery affects the separate deadline task.",
  "Find the fewest changes that make the new delivery fit 12 kits.",
  "How many identical kits are possible at most from 48, 36 and 60?",
  "12",
  "6",
  "24",
  "Twelve divides all three counts. No larger divisor of 48 and 36 is possible."
 ],
 "scan": [
  "Catch the Typo",
  "B6",
  "Remainders",
  "Test which digit changes a check digit can detect.",
  "The plain check digit is the sum of the four digits modulo 10. Weighted mode multiplies by 1, 3, 1 and 3 before adding.",
  "Will a swap change the plain sum?",
  "Start with the plain scanner. Select Reset code and then Scan code for 4832–7.",
  "Swap positions 2 and 3, then scan again. Compare the remainders.",
  "Reset and use the one-digit typo. Compare with weighted mode using its own baseline.",
  "Find a swap of equal-weight positions that weighted mode misses.",
  "Does a successful scan prove the code is the original?",
  "No",
  "Yes",
  "Only for odd digits",
  "Different sequences can produce the same remainder, including swapped digits in plain mode."
 ],
 "sim": [
  "Storage Simulator",
  "B8",
  "Addition and doubling",
  "Decide when a camera exceeds a storage budget.",
  "Camera A adds 4 to its daily count. B doubles from 2. Each drive keeps all previous batches.",
  "Will both cameras fit if their final daily counts agree?",
  "Set 32 batches and four days. Choose a prediction, then press Run.",
  "Run starts day 1. Select Next day to compare daily bars with running totals.",
  "Use Next day until day 4. Reset and try a five-day trial.",
  "Find a capacity that fits both cameras for exactly four days.",
  "How much does B send in the first four days?",
  "30",
  "16",
  "32",
  "The daily values 2, 4, 8 and 16 sum to 30."
 ],
 "dinner": [
  "Dinner filters",
  "B4",
  "Lists",
  "Choose dishes meeting both a time limit and a dietary rule.",
  "A contains quick dishes and B contains vegetarian dishes. Intersection means both. Union allows either. A − B excludes items in B.",
  "How many names appear on both lists?",
  "Compare Set A and Set B. Find one dish listed in both.",
  "Select Both and compare the highlighted names with your list.",
  "Switch to Either or both, then Quick, not vegetarian. Compare what disappears.",
  "Write a rule that removes all quick dishes from the vegetarian list.",
  "Which set contains vegetarian dishes taking over 20 minutes?",
  "B − A",
  "A − B",
  "A ∩ B",
  "Keep vegetarian dishes and remove all quick choices."
 ],
 "prime": [
  "The Prime Lock",
  "I15",
  "Multiplication and division",
  "Use a repeating remainder to uncover factors of 21.",
  "Each turn doubles the previous value modulo 21. A period is the number of turns until the first return to 1.",
  "How many turns will the dial need to return to 1?",
  "Select Try the box’s number dial. Start at 1 and turn once.",
  "Record each remainder until the dial returns to 1. Mark the halfway value.",
  "Use Why does the middle matter and test which clue divides 21. Restart the story to repeat.",
  "Try another lock and check whether the halfway clue still helps.",
  "What is the remainder of 32 divided by 21?",
  "11",
  "10",
  "1",
  "Subtract one full group of 21 from 32."
 ],
 "edge": [
  "The Missing Edge",
  "B5",
  "Counting neighbours",
  "Identify which nodes lose messages when one edge disappears.",
  "Each vertex sends a one to every neighbour. One sum of incoming messages equals the vertex degree.",
  "Which scores change when edge 6–1 disappears?",
  "Trace the two neighbours of each node in the original ring.",
  "Choose how many nodes will score 1 to remove the edge.",
  "Compare the endpoint scores with the interior scores. Reset to repeat.",
  "Explain why the observed path alone cannot reveal its history.",
  "By how much does the total degree fall after one deletion?",
  "2",
  "1",
  "6",
  "Each endpoint loses one neighbour, so the degree sum decreases by two."
 ],
 "proof": [
  "Pattern or Proof?",
  "B6",
  "Prime numbers",
  "Disprove a universal claim with one counterexample.",
  "A prime has exactly two positive divisors. A single composite value disproves a claim that every output is prime.",
  "Do several prime outputs guarantee the next one?",
  "Enter 3 and select Test n. Check the output.",
  "Try the number one below 41 and look for a factor of 41.",
  "Compare with the separate claim about consecutive integers and select a justification.",
  "Find another nonnegative input that makes the polynomial divisible by 41.",
  "At n = 40, what is 40² + 40 + 41?",
  "41²",
  "40²",
  "41",
  "The value is 1681. Since 41 × 41 = 1681, it is composite."
 ],
 "land": [
  "Landmark distances",
  "I10",
  "Shortest paths",
  "Tell apart local and global identification in a network.",
  "A landmark reports distance in edges. Local identification separates neighbours. Global identification separates every pair.",
  "Can two nonadjacent vertices have identical readings?",
  "Choose Path, three vertices and landmark 1.",
  "Compare vertices 0 and 2. Move the landmark to 0.",
  "Try a six-cycle with two landmarks. Compare opposite and adjacent choices.",
  "Explain why a star can have many leaves tied at distance one.",
  "Does the middle landmark on a three-vertex path separate every adjacent pair?",
  "Yes",
  "No",
  "Only with two landmarks",
  "The readings are 1, 0 and 1. Each edge has unequal endpoints but the outer vertices tie."
 ],
 "sample": [
  "Decode the network",
  "B3",
  "Counting",
  "Count links in a closed chain without counting a link twice.",
  "A cycle joins consecutive vertices and closes the final gap back to the first.",
  "Does the closing edge change the count?",
  "Sketch five dots in a circle.",
  "Join successive dots and close the circle. Choose a count in the sample below.",
  "Read the feedback and check by summing the degrees. No pilot code is needed for the sample.",
  "Count the edges after one link is removed.",
  "How many edges are in a six-vertex cycle?",
  "6",
  "5",
  "12",
  "Each vertex has degree two. The twelve endpoints count every edge twice."
 ],
 "work": [
  "Group similar trips",
  "I10",
  "Distance between points",
  "Explain how a distance threshold turns eight trips into connected groups.",
  "A point is a trip. A link joins sufficiently close trips. A chain of links can connect distant endpoints.",
  "Can increasing the radius split a connected group?",
  "Move Similarity radius to its minimum and count the separate groups.",
  "Increase the radius slowly and watch for a new link between groups.",
  "Compare the group count before and after that link. Use Reset experiment to repeat.",
  "Find two trips in the same group without a direct link.",
  "What can happen to the component count as the radius increases?",
  "Stay fixed or decrease",
  "Only increase",
  "Always decrease",
  "Increasing the threshold can add edges. Existing paths remain available."
 ],
 "gnn": [
  "Stress-test a graph representation",
  "A12",
  "Degree and averages",
  "Distinguish an encoder collision from a failed separation guarantee.",
  "The fixed encoder begins with degree divided by five. A flip adds or removes one edge. The clean gap compares the original graphs. Drift measures movement from each original.",
  "Can the bound fail while every tested pair remains distinct?",
  "Choose Ring vs star with zero flips and zero averaging rounds.",
  "Allow one flip per graph. Compare the combined drift with the clean gap.",
  "Read the smallest observed gap. Switch to Ring vs two triangles with zero flips and compare. Reset restores the initial controls.",
  "Explain why averaging cannot separate two graphs when all nodes start with the same constant value.",
  "What does a nonpositive lower bound alone establish?",
  "The test is inconclusive",
  "A collision must occur",
  "All variants are distinct",
  "The lower bound can be loose. Direct enumeration may still show a positive minimum gap."
 ],
 "period": [
  "More prime locks",
  "A12",
  "Modular arithmetic",
  "Test whether a repeated power gives a useful factor clue.",
  "For a base coprime to the lock, the period is the first positive exponent returning 1 modulo the lock. An even period provides a halfway power.",
  "Will every base give a useful halfway clue?",
  "Choose lock 21 and Base 2. Select a prediction to enable Next step.",
  "Select Next step twice. Use Show full cycle to find the first return to 1.",
  "Compare the halfway power with 1 and −1 modulo the lock. Reset before changing the base.",
  "Why is a halfway remainder of −1 unhelpful for splitting an odd lock?",
  "For period six, which exponent gives the halfway power?",
  "3",
  "2",
  "6",
  "Half the period is three. The corresponding power of two is eight."
 ],
 "message": [
  "Send a secret message",
  "B5",
  "Prime factors",
  "Distinguish a public key from the receiver’s private key.",
  "The animation is a model of encryption. It illustrates a message changing form, with a private key used to recover it.",
  "Should an observer see the original text while the message is sealed?",
  "Read Sana’s original message and select Seal with the public key.",
  "Advance the story and compare the watcher’s view with the original text.",
  "Continue to the judge, then use Restart message to replay.",
  "Explain why this illustration cannot establish the security of a real system.",
  "Which key does the intended receiver keep secret?",
  "Private key",
  "Public key",
  "Both are public",
  "The public key may be shared. The receiver protects the private key."
 ]
};
const extra={
 fault:[['How many sensors suffice on a loop of six stations?','2','1','6 as a minimum','One sensor ties its two neighbours. Two adjacent sensors give all six stations distinct distance pairs.'],['Can opposite sensors resolve that loop?','No','Always','Only if swapped','Reflection in their axis fixes both sensors while exchanging other stations.']],
 work:[['How many groups are there if no two of eight trips are joined?','8','0','1','Each isolated trip is a component.'],['A links to B and B to C. Are A and C connected?','Yes','Never','Only with a direct link','The path through B connects them.']],
 prime:[['Which prime pairs with 7 to make 21?','3','9','2','21 divided by 7 is 3.'],['What is 8 squared modulo 21?','1','0','8','64 is one more than three groups of 21.']],
 land:[['Can the centre alone resolve a star with three leaves?','No','Yes','Only for four vertices','Every leaf is one step away.'],['What is the distance of a vertex to itself?','0','1','2','The empty path uses zero edges.']],
 gnn:[['How many possible edges are there on six labelled vertices?','15','6','30','Each unordered pair is a possible edge.'],['Which case collides even without flips?','Ring and two triangles','Ring and path','Ring and star','Every degree is two in both regular graphs, and averaging keeps the constant signal.']]
};
const controls={
 logic:'#toggle-p',quant:'[data-quantifier]',equiv:'#toggle-p',induct:'#grow-button',number:'#day-slider',reading:'#day-control',recurrence:'#model-control',route:'#start-vertex',tree:'#traversal-mode',fault:'[data-net="line"]',pack:'#kitSlider',scan:'#submitScan',sim:'#capacity',prime:'#story-start',message:'#rsa-next',work:'#radius',proof:'#proof-lab-n',gnn:'#gnn-pair',land:'#landmark-view select',dinner:'#roster-A',colour:'#stages button',period:'#more-locks button'
};
const css=`
:host{display:block;grid-column:1/-1;min-width:0;max-width:100%;clear:both;margin:1rem 0;scroll-margin-top:92px;color-scheme:light}
*{box-sizing:border-box}
aside{font:normal 16px/1.5 system-ui,sans-serif;letter-spacing:normal;text-align:left;color:#173554;background:#f0f8fa;border:1px solid #b6d6da;border-left:4px solid #087970;border-radius:14px;padding:clamp(12px,2vw,21px);overflow-wrap:anywhere}
header,footer,.row{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap}
header{justify-content:space-between;font-weight:700;font-size:.86rem;color:#14605f}
h3{font:600 1.25rem/1.24 Georgia,serif;margin:.5rem 0}p{margin:.48rem 0;max-width:70ch}
button,a,summary{font:600 .94rem/1.35 system-ui;cursor:pointer;color:#174b82;min-height:44px;max-width:100%}
button{background:white;border:1px solid #97b5c8;padding:.6rem .85rem;border-radius:9px}
button:hover,summary:hover{color:#095951;background:#def4f0}
button.active,button.go{background:#16487d;color:white;border-color:#16487d}
:focus-visible{outline:3px solid #ae4d14;outline-offset:3px}
details{border-top:1px solid #c9dfe4;margin-top:.6rem}
summary{padding:.65rem 0}details[open]{padding-bottom:.5rem}
label{display:block;font-weight:600;margin-top:.65rem}
textarea,input{display:block;border:1px solid #8baab7;width:100%;color:#172f4d;background:white;border-radius:8px;padding:.6rem;font:1rem/1.45 system-ui;margin:.35rem 0 .6rem}
textarea{resize:vertical}ol{padding-left:1.4rem}li{margin:.35rem 0}
.first{padding:.35rem .55rem;background:white;border-radius:9px}
footer{margin-top:.5rem;gap:.25rem .9rem}
a{display:inline-flex;align-items:center;text-underline-offset:3px}
[hidden]{display:none!important}
.status{font-weight:600;color:#10605b}
@media(max-width:540px){aside{font-size:15px;padding:10px;line-height:1.4}header{gap:.12rem .5rem}button{padding:.45rem .6rem}details{margin-top:.3rem}p{margin:.34rem 0}}
@media print{aside{border:none;padding:0}button,footer{display:none}}
`;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const embedded=document.querySelector('main[data-course-path]');
const route=embedded?.dataset.coursePath||location.pathname;
const course=window.courseGuides;
if(course){
 Object.assign(lessons,course.lessons);
 Object.assign(controls,course.controls);
 for(const [url,items] of Object.entries(course.pages))pages[url]={...pages[url],...items};
}
const modes={work:'connect',studiofit:'fit',studioclassify:'classify'};
const requested=new URLSearchParams(location.search).get('mode');
if(Object.values(modes).includes(requested))document.querySelector('[data-mode="'+requested+'"]')?.click();
const current=pages[route];
if(!current)return;
for(const [key,selector] of Object.entries(current)){
 const target=document.querySelector(selector);
 if(!target)continue;
 const [title,code,prior,goal,idea,predict,one,two,three,challenge,...check]=lessons[key];
 const steps=[one,two,three],questions=[check,...(extra[key]||[])];
 const level={B:'Beginner',I:'Intermediate',A:'Advanced'}[code[0]];
 const meta=level+' · About '+code.slice(1)+' min';
 const host=document.createElement('div');
 host.className='discrete-guide';
 const root=host.attachShadow({mode:'open'});
 const first=target.querySelector(':scope > h2,:scope > h3,:scope > summary,:scope > .gamehead,:scope > .intro,:scope > .finale-head');
 if(key==='colour'){target.before(host);host.id='colour-guide'}
 else if(key==='gnn')target.querySelector('.gr-disclosure').after(host);
 else if(first)first.after(host);else target.prepend(host);
 if(modes[key]){
  const tab=document.querySelector('[data-mode="'+modes[key]+'"]');
  const sync=()=>{host.hidden=tab.getAttribute('aria-pressed')!=='true'};
  new MutationObserver(sync).observe(tab,{attributes:true,attributeFilter:['aria-pressed']});sync();
 }
 const related=course?.recs[key] && route.startsWith("/courses/")?route.slice(0,route.lastIndexOf("/")+1):route.includes('/lectures/')?'/courses/discrete-mathematics-for-ai/':route.includes('/discrete-structures/')?'/courses/discrete-structures/':'/math-mini-labs.html?type=practice#course-labs';
 const recommend=course?.recs[key]||{
  logic:'portal',quant:'proof',infer:'argument',equiv:'alert',induct:'proof',function:'adviser',relation:'chain',number:'pack',reading:'sim',camera:'sim',recurrence:'growth',count:'panel',rank:'panel',route:'fault',schedule:'colour',tree:'network',
  network:'fault',portal:'logic',alert:'equiv',argument:'infer',sets2:'dinner',chain:'relation',adviser:'function',growth:'reading',retention:'sim',panel:'rank',
  fault:'land',colour:'schedule',pack:'scan',scan:'number',sim:'reading',dinner:'sets2',prime:'number',period:'prime',message:'prime',edge:'gnn',proof:'induct',land:'fault',sample:'colour',work:'network',gnn:'edge'
 }[key];
 const [nextPage,selectors]=Object.entries(pages).find(([,items])=>items[recommend]);
 const next=nextPage+(recommend==='prime'?'#rsa-finale':recommend==='colour'?'#colour-guide':selectors[recommend].startsWith('#')?selectors[recommend]:recommend==='proof'?'#proof-puzzle':'#main');
 const legend=course?.scenes?.[key];
 const outline=steps.map(s=>'<li>'+s+'</li>').join('');
 const anchor=key==='colour'?'colour-guide':key==='proof'?'proof-puzzle':target.id||'main';
 const origin=embedded?new URL(document.baseURI).origin:location.origin;
 const link=origin+route+(modes[key]?'?mode='+modes[key]:'')+'#'+anchor;
 root.innerHTML=`<style>${css}</style><aside aria-label="${title} student guide">
 <header><span>START HERE · ${title}</span><span>${meta}</span></header>
 <p>${goal}</p><p class="first"><b>First move</b> · ${one}</p>
 <div class="row"><button class="go" id="start" aria-expanded="false" aria-controls="guide">Start guided lab</button><button id="explore">Explore</button></div>
 <div id="guide" hidden><p><b>Before you start</b> · ${prior}</p><p>${idea}</p>
 <label>Predict · ${predict}<input id="guess" placeholder="Your prediction (optional)"></label>
 <h3>How to use the lab</h3><ol>${outline}</ol><button class="go" id="try">Go to the activity ↓</button></div>
 ${legend?'<details><summary>How to read this graph</summary><p>'+legend+'</p></details>':''}
 <details id="resources"><summary>Trials, challenge &amp; manual</summary>
 <button id="challenge">Challenge</button>
 <details id="notes"><summary>Record a trial</summary><label>What did you change?<input id="setting" placeholder="Setting, case or input"></label>
 <label>What happened?<textarea id="seen" rows="2" placeholder="Result and your explanation"></textarea></label><button id="save">Record trial</button>
 <p class="status" role="status" id="status"></p><ol id="list"></ol>
 <p>${embedded?'Keep trial adds readings to this manual. Reset experiment keeps all trials. Clear records removes them. Download before closing.':'Trials stay on this page until you reload or leave.'} Download the manual to keep your notes.</p></details>
 <details id="test"><summary>Challenge &amp; self-check</summary><h3>Apply · Try a new case</h3><p>${challenge}</p>
 <details><summary>Show the mathematical idea</summary><p>${idea}</p></details>
 <div id="questions"></div><label>Reflect · What evidence changed or confirmed your prediction?<textarea id="reflect" rows="2"></textarea></label>
 <button id="again">Retry self-check</button></details>
 <footer><a href="${next}">Next · ${lessons[recommend][0]} →</a><a id="manual" href="#" download="${key}-lab-manual.html">Download manual</a><a href="/tutor.html">MathAI Tutor</a><a href="${related}">${related.includes('courses')?'Course lessons':'More practice'}</a></footer></details>
 </aside>`;
 if(embedded)root.querySelectorAll('footer a:not([download])').forEach(a=>a.target='_top');
 const el=id=>root.getElementById(id);
 const show=open=>{el('guide').hidden=!open;el('start').textContent=open?'Hide guide':'Start guided lab';el('start').setAttribute('aria-expanded',String(open))};
 el('start').onclick=()=>show(el('guide').hidden);
 const activity=()=>{
  let control=controls[key]?document.querySelector(controls[key]):null;
  if(!control||!control.getClientRects().length)control=[...target.querySelectorAll('button:not(:disabled),select,input,summary')].find(c=>c.getClientRects().length);
  if(selector==='#apply')control=target.querySelector('p');
  const item=control||host.nextElementSibling||target;
  if(!item.matches('button,select,input,summary,[tabindex]'))item.tabIndex=-1;
  item.scrollIntoView({block:'center'});
  item.focus({preventScroll:true});
  if(!matchMedia("(prefers-reduced-motion: reduce)").matches)item.animate([{outline:'3px solid #c45a12',outlineOffset:'4px'},{outline:'3px solid #c45a12',outlineOffset:'4px'}],1900);
 };
 const back=document.createElement('div');
 back.style.cssText='grid-column:1/-1;margin:.7rem 0;clear:both';
 const backUI=back.attachShadow({mode:'open'});
 backUI.innerHTML='<style>'+css+'</style><button>↑ Record a trial or review the guide</button>';
 backUI.querySelector('button').onclick=()=>{el('resources').open=true;el('notes').open=true;el('setting').focus();el('notes').scrollIntoView({block:'center'})};
 if(key==='colour')document.querySelector('section.work').after(back);
 else if(modes[key])document.getElementById(modes[key]+'-controls').append(back);
 else if(key==='prime')document.querySelector('.story-foot').after(back);
 else if(key==='proof')document.querySelector('[aria-labelledby="proof-control"]').append(back);
 else target.append(back);
 el('explore').onclick=()=>{show(false);activity()};
 el('try').onclick=activity;
 el('challenge').onclick=()=>{el('test').open=true;el('test').querySelector('summary').focus();el('test').scrollIntoView({block:'center'})};
 if(legend){
  const capture=document.createElement('button');capture.type='button';capture.textContent='Record current reading';
  backUI.querySelector('button').before(capture);
  capture.onclick=()=>{
   const read=id=>target.querySelector('#'+id);
   const surface=!!read('shape');
   const choice=id=>read(id).selectedOptions[0].textContent;
   const setting=surface?choice('shape')+' · x '+read('cx').value+', y '+read('cy').value+', direction '+read('theta').value+'°':
    key==='studiod10'?'Threshold '+read('threshold').value+' cm, miss cost '+read('cost').value:choice('pair')+' · '+choice('group')+' · line '+(read('fit').checked?'on':'off');
   const output=(surface?['point','values','meaning']:['metrics','interpret']).map(id=>read(id).textContent).join(' · ');
   const item=document.createElement('li');item.textContent=setting+' → '+output;records.push(item.textContent);el('list').append(item);
   capture.textContent='Saved '+records.length+' · Record another reading';capture.setAttribute('aria-live','polite');
  };
 }
 const presets=course?.trials[key];
 if(presets){
  const slider=target.querySelector('#vary');
  const panel=document.createElement('div');
  const ui=panel.attachShadow({mode:'open'});
  ui.innerHTML='<style>'+css+'</style><div class="row" role="group" aria-label="Guided trials"><b>Guided trials</b></div>';
  for(const value of presets){
   const button=document.createElement('button');
   button.type='button';button.textContent=value;
   button.onclick=()=>{slider.value=value;slider.dispatchEvent(new Event('input',{bubbles:true}))};
   ui.querySelector('.row').append(button);
  }
  target.querySelector('label[for="vary"]').before(panel);
  if(embedded)target.querySelector('p').hidden=true;
 }
 const records=[];
 if(embedded){
  document.getElementById('clearRecords').onclick=()=>{
   if(records.length&&!confirm('Remove every recorded trial from the player and the manual?'))return;
   records.length=0;el('list').replaceChildren();document.getElementById('trials').replaceChildren();
   el('status').textContent='All trial records cleared.';
  };
  const keep=document.getElementById('keep');
  keep.addEventListener('click',()=>{
   const saved=[el('setting').value,el('seen').value];
   el('setting').value=document.getElementById('vary').value;
   el('seen').value=document.getElementById('result').textContent;
   el('save').click();[el('setting').value,el('seen').value]=saved;keep.focus();
  });
 }
 el('save').onclick=()=>{
  const setting=el('setting').value.trim(),seen=el('seen').value.trim();
  if(!setting||!seen){el('status').textContent='Enter a setting and an observation first.';el(!setting?'setting':'seen').focus();return}
  const item=document.createElement('li');item.textContent=setting+' → '+seen;records.push(item.textContent);el('list').append(item);
  el('setting').value=el('seen').value='';el('status').textContent='Trial '+records.length+' recorded.';if(!embedded)el('setting').focus();
 };
 function quiz(){
  el('questions').replaceChildren();
  questions.forEach(([q,correct,a,b,reason],index)=>{
   const box=document.createElement('div'),out=document.createElement('p');
   box.innerHTML='<p><b>'+q+'</b></p><div class="row"></div>';
   out.setAttribute('role','status');out.className='status';
   const options=[a,b];options.splice((title.length+index)%3,0,correct);
   for(const choice of options){
    const btn=document.createElement('button');btn.textContent=choice;
    btn.onclick=()=>{
     for(const other of box.querySelectorAll('button'))other.classList.toggle('active',other===btn);
     out.textContent=choice===correct?'Correct. '+reason:'Try again. '+idea;
    };
    box.querySelector('.row').append(btn);
   }
   box.append(out);el('questions').append(box);
  });
 }
 quiz();el('again').onclick=()=>{quiz();el('questions').querySelector('button').focus()};
 el('manual').onclick=()=>{
  const html=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} · Math &amp; AI Lab</title><style>${css}body{max-width:740px;margin:1rem auto;padding:1rem}li{break-inside:avoid}h3{margin-top:1.2rem}</style><aside>
  <header>Math &amp; AI Lab · Student manual · ${meta}</header><h1>${title}</h1><p>Name ___________________ &nbsp; Registration no. ______________</p><a href="${link}">Open the activity online</a>
  <p>${goal}</p><p>Prerequisite · ${prior}</p><h3>Mathematical idea</h3><p>${idea}</p><h3>Predict</h3><p>${predict}</p><p>${esc(el('guess').value)||'________________________'}</p>
  ${legend?'<h3>How to read this graph</h3><p>'+legend+'</p>':''}<h3>Procedure</h3><ol>${outline}</ol><h3>Trials · Input → observation</h3><ol>${records.map(r=>'<li>'+esc(r)+'</li>').join('')}<li>________ → ____________________</li><li>________ → ____________________</li></ol>
  <h3>Challenge</h3><p>${challenge}</p><h3>Understand · Check your reasoning</h3><ol>${questions.map(q=>'<li>'+q[0]+'</li>').join('')}</ol>
  <h3>Calculations</h3><p>__________________________________</p><h3>Conclusion · What evidence supports your conclusion?</h3><p>${esc(el('reflect').value)||'____________________________'}</p>
  <h3>Instructor remarks</h3><p>__________________________________</p><details><summary>Answer check</summary><ol>${questions.map(q=>'<li>'+q[1]+'. '+q[4]+'</li>').join('')}</ol></details>
  <p><a href="${origin+next}">Next · ${lessons[recommend][0]}</a> · <a href="${origin}/tutor.html">MathAI Tutor</a></p>
  <button onclick="window.print()">Print / save PDF</button><p>Open this file in a browser to read it offline or use Print to save a PDF.</p></aside></html>`;
  const url=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));el('manual').href=url;setTimeout(()=>URL.revokeObjectURL(url),60000);
 };
}
})();
