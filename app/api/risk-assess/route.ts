import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { businessName, buyerCompany, invoiceAmount, description } = body;

    // Smart rule-based scoring system
    let score = 60; // base score

    // Buyer reputation scoring
    const trustedBuyers = [
      "reliance",
      "tata",
      "d-mart",
      "dmart",
      "infosys",
      "wipro",
      "hdfc",
      "icici",
      "amazon",
      "flipkart",
      "mahindra",
      "bajaj",
      "hindustan",
      "itc",
      "nestle",
      "unilever",
      "maruti",
      "hero",
      "tcs",
      "hcl",
      "tech mahindra",
      "larsen",
      "l&t",
      "adani",
      "birla",
      "godrej",
      "dabur",
      "marico",
      "titan",
      "asian paints",
    ];

    const buyerLower = (buyerCompany || "").toLowerCase();
    const isTrustedBuyer = trustedBuyers.some((b) => buyerLower.includes(b));
    if (isTrustedBuyer) score += 20;

    // Invoice amount scoring
    const amount = parseFloat(invoiceAmount) || 0;
    if (amount < 100000) score += 10; // under 1 lakh - low risk
    else if (amount < 500000) score += 5; // 1-5 lakh - medium
    else if (amount < 2000000) score -= 5; // 5-20 lakh - slightly risky
    else score -= 15; // above 20 lakh - high risk

    // Business name scoring
    const businessLower = (businessName || "").toLowerCase();
    if (
      businessLower.includes("pvt") ||
      businessLower.includes("ltd") ||
      businessLower.includes("private") ||
      businessLower.includes("limited")
    ) {
      score += 8; // registered company
    }

    // Description quality scoring
    const desc = (description || "").trim();
    if (desc.length > 20) score += 5; // detailed description
    if (desc.length > 50) score += 3; // very detailed

    // Cap score between 30 and 95
    score = Math.min(95, Math.max(30, score));
    score = Math.round(score);

    // Determine decision
    let decision, interest_rate, approval_time, reason;

    if (score >= 70) {
      decision = "APPROVED";
      approval_time = "Instant";
      if (score >= 85) {
        interest_rate = "4.5% per annum";
        reason = isTrustedBuyer
          ? `Strong buyer reputation of ${buyerCompany} ensures high payment reliability.`
          : "Excellent invoice profile with low risk indicators and strong business credentials.";
      } else {
        interest_rate = "6.5% per annum";
        reason = `Good invoice profile. ${
          isTrustedBuyer
            ? buyerCompany + " is a trusted buyer."
            : "Invoice amount and terms are within acceptable range."
        }`;
      }
    } else if (score >= 50) {
      decision = "UNDER REVIEW";
      interest_rate = "9% per annum";
      approval_time = "24-48 hours";
      reason = `Invoice requires manual verification. ${
        !isTrustedBuyer ? "Buyer company verification needed. " : ""
      }Additional documentation may be required.`;
    } else {
      decision = "REJECTED";
      interest_rate = "Not applicable";
      approval_time = "Not eligible";
      reason =
        "Invoice does not meet current risk criteria. Consider reapplying with a registered buyer company and clear invoice documentation.";
    }

    return NextResponse.json({
      score,
      decision,
      interest_rate,
      reason,
      approval_time,
    });
  } catch (error: any) {
    console.error("Error:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
