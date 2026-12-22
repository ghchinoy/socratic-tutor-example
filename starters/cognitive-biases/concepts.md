# Cognitive Biases & Decision Traps — Starter Reference

*Systematic patterns of deviation from rational judgment — why smart people misread evidence, probabilities, and sunk costs.*  
*(Concept synthesis grounded in classic cognitive psychology literature and public Wikipedia summaries of cognitive biases, heuristics, and statistical fallacies.)*

---

## Core Biases at a Glance

| Bias / Fallacy | Core Mechanism | Classic Example | Often Confused With |
| --- | --- | --- | --- |
| **Survivorship Bias** | Drawing conclusions only from cases that passed a selection filter while ignoring invisible failures | WWII bomber armor (Abraham Wald): reinforcing bullet holes on *returning* planes instead of engines where hits prevented return | Selection bias (broader parent category) |
| **Confirmation Bias** | Seeking, interpreting, and remembering evidence that favors an existing belief while discounting disconfirming data | Reading only product reviews that justify a purchase you already want to make | Selection bias (sampling flaw vs. motivated reasoning) |
| **Availability Heuristic** | Estimating probability by how easily vivid or recent examples come to mind rather than actual frequency | Fearing shark attacks or plane crashes after news coverage while underestimating routine car accidents | Base-rate neglect (ignoring prior odds altogether) |
| **Base-Rate Neglect** | Focusing on specific diagnostic evidence while ignoring the underlying prevalence (prior probability) in the population | Assuming a 99%-accurate test for a 1-in-10,000 disease means a positive result is ~99% likely to be true (actual posterior is ~1%) | Availability heuristic |
| **Anchoring Effect** | Relying too heavily on the first number or reference point offered, even when arbitrary, and adjusting insufficiently from it | Starting a salary or price negotiation high pulls the final counteroffer toward the anchor | Framing effect (wording gain vs. loss) |
| **Sunk Cost Fallacy** | Continuing an investment because of irrecoverable past time, money, or effort rather than marginal future value | Staying through a miserable movie or failing software rewrite solely because you already spent $20 / 6 months | Loss aversion (the underlying psychological pain of realizing a loss) |
| **Fundamental Attribution Error** | Over-attributing others' behavior to personality/character while attributing our own identical behavior to situational context | "They were late because they're inconsiderate; I was late because traffic was awful." | Self-serving bias |

---

## Classic Misconception Traps (Great for Socratic Probing)

1. **"Survivorship bias and confirmation bias are the same thing."**
   - *Distinction:* Confirmation bias is a **cognitive/motivational** filter (you seek what supports your hypothesis). Survivorship bias is a **data-visibility / sampling** filter — even an unbiased analyst gets the wrong answer if the failures literally never appear in the dataset.
2. **"If a medical test is 99% accurate and comes back positive, I'm ~99% sure I have the condition."**
   - *Distinction:* Without the **base rate** (prior prevalence), test accuracy alone misleads wildly. When a condition is rare (e.g., 1 in 10,000), false positives from the healthy 9,999 vastly outnumber the 1 true positive (~100 false positives vs. 1 true positive → ~1% posterior probability).
3. **"Sunk cost means you should always walk away once something gets hard."**
   - *Distinction:* Ignoring sunk costs doesn't mean quitting everything — it means evaluating **future marginal cost vs. future expected benefit** from today forward, treating past spend as zero on both sides of the ledger.
4. **"Knowing about a cognitive bias makes you immune to it."**
   - *Distinction:* **Bias blind spot** — people spot biases effortlessly in others while underestimating their own susceptibility. Real debiasing requires *structural mechanisms* (pre-mortems, blind reviews, base-rate checklists, red-teaming), not willpower.
5. **"Heuristics are always bugs we should eliminate."**
   - *Distinction:* Heuristics are fast, frugal mental shortcuts that work remarkably well in familiar environments; biases emerge specifically when a shortcut misfires outside its ecological niche (e.g., rare-event probabilities or adversarial negotiations).

---

## Suggested 0–5 Skill Map Subskills

- **Sampling & Visibility Biases** *(Survivorship bias, selection bias, unseen denominators)*
- **Belief & Evidence Processing** *(Confirmation bias, motivated reasoning, bias blind spot)*
- **Probability & Risk Intuition** *(Availability heuristic, base-rate neglect, Bayesian intuition)*
- **Value, Choice & Commitment Traps** *(Anchoring, framing, loss aversion, sunk cost fallacy)*
- **Practical Debiasing Systems** *(Pre-mortems, reference-class forecasting, structured decision checklists)*

---

## Socratic Scenario Probes

1. **Startup Advice:** A founder reads ten biographies of college-dropout billionaires and concludes dropping out increases startup odds. Which bias is dominating, and what exact missing data would test the claim?
2. **The Rare Bug Detector:** An automated security scanner flags 95% of real vulnerabilities and has a 5% false-positive rate. If only 1 in 1,000 commits actually contains a vulnerability, roughly what share of alerts are real?
3. **The 80%-Done Rewrite:** Your team has spent 9 months rewriting a service, needs 6 more months to finish, and a turnkey replacement just launched that takes 2 weeks to adopt. How do you separate sunk cost from legitimate switching costs?
4. **Incident Postmortem:** After a production outage, an engineer says *"The on-call dev was careless"* — what attribution trap is at work, and how would a blameless postmortem reframe it?
