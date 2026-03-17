import { db } from "./index";
import { onboardingPlans, phases, milestones, tasks } from "./schema";

interface MilestoneData {
  title: string;
  sortOrder: number;
  dueDayStart: number;
  dueDayEnd: number;
  subtasks: string[];
}

interface PhaseData {
  key: string;
  title: string;
  description: string;
  sortOrder: number;
  milestones: MilestoneData[];
}

const FRAMEWORK: PhaseData[] = [
  {
    key: "days-1-30",
    title: "Days 1–30: Learn, Orient, Build Foundations",
    description:
      "Focus on understanding your new environment, building relationships, and establishing credibility through quick wins.",
    sortOrder: 1,
    milestones: [
      {
        title: "Clarify expectations with your manager",
        sortOrder: 1,
        dueDayStart: 1,
        dueDayEnd: 14,
        subtasks: [
          "Schedule an initial expectations conversation",
          "Clarify role scope and what success means in 90 days",
          "Ask how performance will be evaluated",
          "Confirm near-term priorities and what not to focus on",
          "Capture preferred communication style and meeting cadence",
          "Write a short summary of expectations in notes",
        ],
      },
      {
        title: "Understand the business and team context",
        sortOrder: 2,
        dueDayStart: 1,
        dueDayEnd: 21,
        subtasks: [
          "Learn the company mission, product, customers, and business model",
          "Understand how the team contributes to company goals",
          "Review current roadmap, active initiatives, and top risks",
          "Learn the team's vocabulary, recurring acronyms, and key metrics",
          "Identify the most important dashboards, docs, and systems",
        ],
      },
      {
        title: "Diagnose your starting situation",
        sortOrder: 3,
        dueDayStart: 7,
        dueDayEnd: 21,
        subtasks: [
          "Identify whether the team is in startup, turnaround, growth, realignment, or steady-state mode",
          "Note what seems healthy, unclear, or fragile",
          "Identify what appears urgent versus important",
          "Write down first impressions and assumptions to revisit later",
        ],
      },
      {
        title: "Build your relationship map",
        sortOrder: 4,
        dueDayStart: 1,
        dueDayEnd: 30,
        subtasks: [
          "Meet core teammates 1:1",
          "Meet cross-functional partners",
          "Identify decision makers, influencers, and domain experts",
          "Learn who to go to for approvals, unblockers, and historical context",
          "Capture relationship notes and follow-up actions",
        ],
      },
      {
        title: "Learn how work actually gets done",
        sortOrder: 5,
        dueDayStart: 7,
        dueDayEnd: 30,
        subtasks: [
          "Understand planning cadence and release process",
          "Learn decision-making norms",
          "Understand escalation paths and incident processes",
          "Learn where documentation lives and how current it is",
          "Observe the team's culture, pace, and unspoken rules",
        ],
      },
      {
        title: "Secure a few fast credibility wins",
        sortOrder: 6,
        dueDayStart: 14,
        dueDayEnd: 30,
        subtasks: [
          "Fix one small but visible pain point",
          "Improve one document, process, or communication habit",
          "Close one easy loop that others have ignored",
          "Record what you changed and the result",
        ],
      },
      {
        title: "Establish a note-taking and reflection rhythm",
        sortOrder: 7,
        dueDayStart: 1,
        dueDayEnd: 30,
        subtasks: [
          "Capture open questions regularly",
          "Keep a weekly reflection note",
          "Record what surprised you",
          "Record what is still ambiguous",
          "Record signals of progress and concern",
        ],
      },
    ],
  },
  {
    key: "days-31-60",
    title: "Days 31–60: Contribute, Align, Show Momentum",
    description:
      "Shift from learning to executing. Align priorities, deliver early wins, and deepen relationships.",
    sortOrder: 2,
    milestones: [
      {
        title: "Turn learning into a working plan",
        sortOrder: 8,
        dueDayStart: 31,
        dueDayEnd: 40,
        subtasks: [
          "Reassess initial assumptions from the first month",
          "Define your top 3 priorities for the next 30 days",
          "Align priorities with manager and team needs",
          "Explicitly de-scope low-value work",
        ],
      },
      {
        title: "Strengthen manager alignment",
        sortOrder: 9,
        dueDayStart: 31,
        dueDayEnd: 45,
        subtasks: [
          "Review progress against expectations",
          "Ask for direct feedback on strengths and gaps",
          "Clarify where you should go deeper",
          "Confirm whether you are focusing on the right problems",
        ],
      },
      {
        title: "Deliver an early meaningful win",
        sortOrder: 10,
        dueDayStart: 35,
        dueDayEnd: 55,
        subtasks: [
          "Identify one initiative that matters to the team",
          "Define scope tightly",
          "Coordinate with stakeholders",
          "Deliver tangible output",
          "Document outcome, impact, and lessons learned",
        ],
      },
      {
        title: "Improve your working relationships",
        sortOrder: 11,
        dueDayStart: 31,
        dueDayEnd: 60,
        subtasks: [
          "Follow up with key partners",
          "Identify trust gaps or collaboration friction",
          "Learn what each stakeholder cares about most",
          "Adapt communication style where needed",
        ],
      },
      {
        title: "Build system understanding",
        sortOrder: 12,
        dueDayStart: 35,
        dueDayEnd: 60,
        subtasks: [
          "Learn key workflows, architecture, or operational processes relevant to your role",
          "Understand dependencies and bottlenecks",
          "Identify where institutional knowledge is concentrated",
          "Write a simple map of how the system works",
        ],
      },
      {
        title: "Develop your personal operating model",
        sortOrder: 13,
        dueDayStart: 40,
        dueDayEnd: 60,
        subtasks: [
          "Define how you manage tasks and notes",
          "Define how you prepare for recurring meetings",
          "Define how you communicate status updates",
          "Define how you escalate risks",
          "Define how you protect focused work time",
        ],
      },
    ],
  },
  {
    key: "days-61-90",
    title: "Days 61–90: Own, Deliver, Plan Forward",
    description:
      "Take ownership of outcomes. Demonstrate judgment, deliver impact, and build your forward plan.",
    sortOrder: 3,
    milestones: [
      {
        title: "Demonstrate ownership",
        sortOrder: 14,
        dueDayStart: 61,
        dueDayEnd: 75,
        subtasks: [
          "Lead one meaningful area with increasing independence",
          "Make recommendations instead of only observations",
          "Show judgment in prioritization and tradeoffs",
          "Resolve one ambiguous problem with structured thinking",
        ],
      },
      {
        title: "Review your impact so far",
        sortOrder: 15,
        dueDayStart: 70,
        dueDayEnd: 85,
        subtasks: [
          "Summarize what you learned",
          "Summarize key relationships built",
          "Summarize visible wins",
          "Summarize unresolved issues and risks",
          "Capture manager and stakeholder feedback",
        ],
      },
      {
        title: "Build your next-quarter plan",
        sortOrder: 16,
        dueDayStart: 75,
        dueDayEnd: 90,
        subtasks: [
          "Identify the next set of priorities",
          "Define skill or knowledge gaps to close",
          "Propose improvements or initiatives",
          "Create a draft 90–180 day growth plan",
        ],
      },
      {
        title: "Strengthen long-term credibility",
        sortOrder: 17,
        dueDayStart: 61,
        dueDayEnd: 90,
        subtasks: [
          "Share learnings in a useful way",
          "Contribute reusable documentation or process improvements",
          "Make your work visible without over-broadcasting",
          "Be dependable on follow-through",
        ],
      },
      {
        title: "Close the 90-day onboarding cycle",
        sortOrder: 18,
        dueDayStart: 85,
        dueDayEnd: 90,
        subtasks: [
          "Write a final reflection",
          "Record what worked and what did not",
          "Record your current confidence level in the role",
          "Identify the top 3 areas for the next quarter",
          "Mark the onboarding cycle complete",
        ],
      },
    ],
  },
];

export async function seedOnboardingPlan(userId: string) {
  return await db.transaction(async (tx) => {
    const [plan] = await tx
      .insert(onboardingPlans)
      .values({
        userId,
        title: "Start Strong — Your First 90 Days",
        status: "active",
      })
      .returning();

    for (const phaseData of FRAMEWORK) {
      const [phase] = await tx
        .insert(phases)
        .values({
          onboardingPlanId: plan.id,
          key: phaseData.key,
          title: phaseData.title,
          description: phaseData.description,
          sortOrder: phaseData.sortOrder,
        })
        .returning();

      for (const milestoneData of phaseData.milestones) {
        const [milestone] = await tx
          .insert(milestones)
          .values({
            phaseId: phase.id,
            title: milestoneData.title,
            sortOrder: milestoneData.sortOrder,
            status: "not_started",
            dueDayStart: milestoneData.dueDayStart,
            dueDayEnd: milestoneData.dueDayEnd,
          })
          .returning();

        const taskValues = milestoneData.subtasks.map((title, idx) => ({
          milestoneId: milestone.id,
          title,
          sortOrder: idx + 1,
          status: "pending" as const,
        }));

        if (taskValues.length > 0) {
          await tx.insert(tasks).values(taskValues);
        }
      }
    }

    return plan;
  });
}
