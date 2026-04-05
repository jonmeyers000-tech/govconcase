export interface Slide {
  id: number;
  title: string;
  subtitle?: string;
  imageUrl: string;
}

export const slides: Slide[] = [
  { id: 1, title: "Bits & Giggles Technologies", subtitle: "A Case for Disciplined Acquisition", imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663508910276/8xYxQPRrkKKUHiv6ts3MXk/img_01_b0cfb219.png" },
  { id: 2, title: "Meet the Operator", subtitle: "Why I Belong in This Space", imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663508910276/8xYxQPRrkKKUHiv6ts3MXk/img_02_a4002608.png" },
  { id: 3, title: "The Opportunity", subtitle: "One Agency, One Model, Unlimited Upside", imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663508910276/8xYxQPRrkKKUHiv6ts3MXk/img_03_e3f1b2ab.png" },
  { id: 4, title: "Where the Growth Lives", subtitle: "Break the Single-Agency Ceiling", imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663508910276/8xYxQPRrkKKUHiv6ts3MXk/img_04_21b09918.png" },
  { id: 5, title: "What Makes This Model Defensible", subtitle: "Hard-to-Replicate Access", imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663508910276/8xYxQPRrkKKUHiv6ts3MXk/img_05_a7b26145.png" },
  { id: 6, title: "18 Years of Revenue", subtitle: "Stable but Flat", imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663508910276/8xYxQPRrkKKUHiv6ts3MXk/img_06_637e9bd2.png" },
  { id: 7, title: "What the Right Operator Could Unlock", subtitle: "Financial Projections", imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663508910276/8xYxQPRrkKKUHiv6ts3MXk/img_07_28435464.png" },
  { id: 8, title: "Day One Through Year Two", subtitle: "Acquisition Transition Plan", imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663508910276/8xYxQPRrkKKUHiv6ts3MXk/img_08_e27ec1a0.png" },
  { id: 9, title: "The Numbers Behind the Ask", subtitle: "Valuation Analysis", imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663508910276/8xYxQPRrkKKUHiv6ts3MXk/img_09_627877b4.png" },
  { id: 10, title: "Structural Risks Worth Considering", subtitle: "Risk Aversion Strategies", imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663508910276/8xYxQPRrkKKUHiv6ts3MXk/img_10_4ebbc8ac.png" },
  { id: 11, title: "The Verdict and What Comes Next", subtitle: "Timeline & Vision", imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663508910276/8xYxQPRrkKKUHiv6ts3MXk/img_11_020c2713.png" },
  { id: 12, title: "Thank You", subtitle: "Jonathan Meyers", imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663508910276/8xYxQPRrkKKUHiv6ts3MXk/img_12_174f8115.png" },
];

export const scriptSections = [
  {
    slideId: 1,
    time: "0:00 - 0:30",
    script: `Good afternoon, everyone. I'm Jonathan Meyers. Today I'm going to walk you through a real acquisition opportunity I analyzed — a government contracting company we're calling "Bits & Giggles Technologies." The name is anonymized, but the numbers, the analysis, and the lessons are all real.

By the end of this presentation, you'll understand how to evaluate a GovCon business, what makes one worth buying, and what my final recommendation is on this particular deal.`
  },
  {
    slideId: 2,
    time: "0:30 - 1:15",
    script: `Before we get into the company, let me give you some context on why I'm qualified to evaluate a deal like this.

I'm a Senior Systems Engineer at AWS Marketplace. My role involves deploying software solutions to government organizations across the defense and intelligence landscape. I hold the required security clearances to work across multiple agencies — which gives me a perspective most buyers in this space simply don't have.

Beyond the technical side, I've built and led teams in high-stakes environments. I understand how the government procures technology, how contracts get awarded, and what separates a GovCon company that's built to last from one that's just getting by.

I'm working in partnership with New Majority Capital to identify and acquire businesses in this sector. So this isn't academic for me — this is the work I'm actively pursuing.`
  },
  {
    slideId: 3,
    time: "1:15 - 2:15",
    script: `So let me introduce you to the target. Bits & Giggles Technologies has been in business since 2003 — over 20 years. They provide cleared IT staffing to government agencies. On the surface, the profile looks attractive: approximately $12.4 million in annual revenue, 44 employees, and $170 million in cumulative sales over their history.

But here's where it gets interesting. Every single one of their 13 active contracts serves essentially one agency cluster. One hundred percent concentration. That's a significant risk factor — but it's also an opportunity if you're someone who can open doors at other agencies.

Now, the company does bring some valuable credentials to the table. They hold ISO 9001 certification, which means their quality management processes are audited and standardized. They've achieved CMMI Level 3, which tells government buyers that their project delivery is mature and repeatable. And they carry SDB and MBE designations — federal and state certifications that provide preference in certain contract competitions. These credentials take years to earn and can't simply be purchased.`
  },
  {
    slideId: 4,
    time: "2:15 - 2:55",
    script: `If someone were to acquire this company, the growth strategy writes itself.

First, break the single-agency dependency. This company has actually held prime contracts at multiple agencies in the past. They've demonstrated the ability to work across the government landscape — they just stopped pursuing it. The right operator would reactivate that capability immediately.

Second, convert subcontracts to prime contracts. Currently, every dollar flows through a prime contractor who takes their margin first. But the company holds positions on GSA MAS and CIO-SP3 — government-wide contract vehicles that enable direct relationships with agencies. Even converting 20% of revenue from sub to prime would meaningfully improve margins.

Third, build a systematic recruiting engine. They have 1,150 negotiated labor categories — an extensive menu of approved positions. But no structured process to fill them. That's untapped capacity sitting on the shelf.`
  },
  {
    slideId: 5,
    time: "2:55 - 3:35",
    script: `To be fair, this company has some genuinely defensible strengths.

GovCon is a $700 billion market, and you can't just walk in and start winning work. It requires years of relationships, past performance, and institutional trust. Bits & Giggles has spent two decades building partnerships with major defense primes — the kind of relationships that take a long time to develop and are difficult to replicate.

And here's what I consider the crown jewel: out of 44 employees, 36 hold top-tier security clearances with full-scope polygraphs. For context, that's the highest level of personnel vetting the government conducts. These individuals have been investigated, cleared, and entrusted with the most sensitive programs in the country. In GovCon, cleared talent is the product. You can't recruit these people through conventional channels. That talent base is genuinely hard to replicate.`
  },
  {
    slideId: 6,
    time: "3:35 - 4:25",
    script: `Now let's look at the financials, because this is where the picture gets more complicated.

Over 18 years, the company has generated $170 million in total revenue. That sounds impressive. But look at the trajectory: they grew from $2.6 million to roughly $10 million by 2012, and then the growth essentially stopped. For the past decade, revenue has hovered in the same range. That's not a growth company — that's a company that found a comfortable ceiling and stayed there.

Here's an important nuance on profitability. The P&L shows $563,000 in net income — a 4.53% margin. That looks thin. But both owners have already paid themselves approximately $600,000 combined before that number. So the real cash flow available to an owner — what we call Seller's Discretionary Earnings — is closer to $1.16 million. Adjusted EBITDA comes in around $1.3 million.

That distinction matters, because acquisition pricing is based on EBITDA or SDE — not net income. Keep those numbers in mind as we get to the valuation discussion.`
  },
  {
    slideId: 7,
    time: "4:25 - 5:00",
    script: `Could the right operator change the trajectory? I believe so.

We modeled a scenario where prime contracts are secured and operational discipline is tightened. Under those assumptions, this business could reach $18 to $20 million in revenue within three to five years, with EBITDA margins expanding from 10% to 15%.

There's also a pending prime contract opportunity that would require 95 new hires — more than doubling the current workforce. If that award comes through, it would be transformative.

But — and this is important — that contract hasn't been awarded yet. Projections built on unconfirmed opportunities are exactly that: projections. The question is whether the current asking price reflects what the business is today, or what it might become. And that's a critical distinction.`
  },
  {
    slideId: 8,
    time: "5:00 - 5:30",
    script: `We developed a full transition playbook for this acquisition.

The first six months would focus on stability: retain all key personnel, map every contract renewal date, and upgrade the back-office systems from manual processes to proper infrastructure.

Months six through twelve would shift to growth: activate the GSA schedule, pursue prime contract opportunities, and invest in employee development and retention programs.

In year two, the strategy expands: roll up smaller commercial managed service providers, diversify the agency footprint, and build a platform that combines government stability with commercial scale.

The operational plan was sound. The question was always going to come down to price.`
  },
  {
    slideId: 9,
    time: "5:30 - 6:30",
    script: `And this is where I need everyone to pay close attention, because this slide is the core of the analysis.

The asking price is $11 million. With EBITDA of $1.3 million, that represents an 8.5x multiple.

In the GovCon space, a subcontract-only staffing company — no proprietary products, no intellectual property, no prime contracts — typically trades at 3x to 5x EBITDA. That puts the fair value range between $3.9 million and $6.5 million. The seller is asking for nearly double the top of that range.

Why doesn't the premium hold up? Three reasons.

First: zero prime contracts. All 13 active contracts are subcontracts. The company previously held primes at multiple agencies and lost them. That's not a growth story — that's a regression.

Second: no intellectual property. They sell labor hours. There's no software, no recurring revenue, nothing proprietary that creates a moat.

Third: thin margins driven by the pass-through model. Direct labor and subcontractors consume 59% of revenue before you touch overhead. The prime contractor captures the upside — not the sub.

If I were to structure an offer, it would be in the range of $4.5 to $5 million, with an earnout tied to the pending prime contract. If it lands, the sellers participate in the upside. If it doesn't, the buyer is protected. But $11 million? That number doesn't align with what the business delivers today.`
  },
  {
    slideId: 10,
    time: "6:30 - 7:00",
    script: `Beyond the valuation, there are two structural risks that any buyer needs to consider carefully.

The first is owner dependency. The founders are the relationships. Every partnership with a major prime contractor — those connections live with the founders personally, not in a system. If they exit after the sale, those relationships leave with them.

The second is subcontract dependency. The company has no direct contractual relationship with any government agency. Every engagement flows through a prime. If a prime decides to bring that work in-house or replace the subcontractor, that revenue disappears — and there's no recourse.

These aren't issues you solve with better marketing. They're structural realities that fundamentally affect what this business is worth.`
  },
  {
    slideId: 11,
    time: "7:00 - 7:40",
    script: `So here's my conclusion.

At $11 million, this deal does not work. The valuation is roughly double what the fundamentals support. At $4.5 to $5 million with an earnout structure, there would be a conversation worth having. But at the asking price, I'm passing on this opportunity.

That said, this analysis reinforced exactly what I'm looking for. Through New Majority Capital, I'm building toward a specific thesis: acquire a GovCon company that already has prime contracts and serves multiple agencies. Leverage my background and access to expand across the broader government landscape. Then roll up smaller commercial MSPs to add recurring revenue and diversify the customer base. That combination — government stability plus commercial scale — is where the strongest exit multiples live.

Bits & Giggles wasn't the right vehicle. But the destination hasn't changed.`
  },
  {
    slideId: 12,
    time: "7:40 - 8:00",
    script: `The GovCon space is full of companies like this one — real revenue, real people, real work. But often mispriced by sellers who believe what they've built is worth more than what the market supports.

The operator who can see through the noise, run disciplined analysis, and buy at the right price — that person is going to build something significant. And I intend to be that person.

Thank you. I'm Jonathan Meyers. Happy to take any questions.`
  },
];

export const HEADSHOT_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663508910276/8xYxQPRrkKKUHiv6ts3MXk/CHD02616_ea204f34.webp";
export const PDF_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663508910276/8xYxQPRrkKKUHiv6ts3MXk/Avid_Technology_Professionals__A_GovCon_Acquisition_Case_Study_cc971db8.pdf";
export const PPTX_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663508910276/8xYxQPRrkKKUHiv6ts3MXk/Avid_Technology_Professionals__A_GovCon_Acquisition_Case_Study_6e2ed991.pptx";
