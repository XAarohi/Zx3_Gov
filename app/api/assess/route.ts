import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import {
  DecisionInput,
  AgentType,
  AGENTS,
  CONTEXTS,
  DOMAINS,
  CRITERIA,
  TensorCell,
  VetoGate,
  AssessmentResult,
  CellScore,
  Valence,
  Context,
  Domain,
  Criterion
} from '@/types';
import { getAgentSystemPrompt, getAgentAssessmentPrompt } from '@/utils/agentPrompts';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

interface AgentAssessment {
  context: Context;
  domain: Domain;
  criterion: Criterion;
  score: Valence;
  rationale: string;
}

interface AgentResponse {
  assessments: AgentAssessment[];
}

async function callAgent(agentType: AgentType, decision: DecisionInput): Promise<AgentResponse> {
  const systemPrompt = getAgentSystemPrompt(agentType);
  const userPrompt = getAgentAssessmentPrompt(decision);

  try {
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 8000,
      system: systemPrompt,
      messages: [{
        role: 'user',
        content: userPrompt
      }]
    });

    const content = message.content[0];
    if (content.type !== 'text') {
      throw new Error('Unexpected response type from Claude');
    }

    // Extract JSON from the response
    const jsonMatch = content.text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No JSON found in response');
    }

    const parsed = JSON.parse(jsonMatch[0]) as AgentResponse;

    // Validate we got all 27 assessments
    if (!parsed.assessments || parsed.assessments.length !== 27) {
      console.warn(`Agent ${agentType} returned ${parsed.assessments?.length || 0} assessments instead of 27`);
    }

    return parsed;
  } catch (error) {
    console.error(`Error calling ${agentType} agent:`, error);
    throw error;
  }
}

function buildTensorCells(agentResponses: Map<AgentType, AgentResponse>): TensorCell[] {
  const cells: TensorCell[] = [];

  // Create all 27 cells
  for (const context of CONTEXTS) {
    for (const domain of DOMAINS) {
      for (const criterion of CRITERIA) {
        const scores: Record<AgentType, CellScore> = {} as Record<AgentType, CellScore>;

        // Collect scores from all agents for this cell
        for (const agentType of AGENTS) {
          const agentResponse = agentResponses.get(agentType);
          const assessment = agentResponse?.assessments.find(
            a => a.context === context && a.domain === domain && a.criterion === criterion
          );

          scores[agentType] = assessment
            ? { score: assessment.score, rationale: assessment.rationale }
            : { score: 0, rationale: 'No assessment provided' };
        }

        // Calculate conflict severity
        const scoreValues = Object.values(scores).map(s => s.score);
        const maxScore = Math.max(...scoreValues);
        const minScore = Math.min(...scoreValues);
        const conflictSeverity = maxScore - minScore;

        // Check if this cell triggers veto
        const vetoTriggered = checkCellVeto(scores, criterion);

        cells.push({
          context,
          domain,
          criterion,
          scores,
          conflictSeverity,
          vetoTriggered
        });
      }
    }
  }

  return cells;
}

function checkCellVeto(scores: Record<AgentType, CellScore>, criterion: Criterion): boolean {
  // Gate B: If Help=-1 in any cell by any agent, veto
  if (criterion === 'Help') {
    return Object.values(scores).some(s => s.score === -1);
  }

  return false;
}

function detectVetos(tensor: TensorCell[]): VetoGate[] {
  const vetos: VetoGate[] = [];

  // Gate A: If (Consent=-1 AND Undo=-1 in ANY cell by ANY agent) THEN VETO
  const gateAViolations = new Map<string, { agents: AgentType[], cell: TensorCell }>();

  for (const cell of tensor) {
    if (cell.criterion === 'Consent' || cell.criterion === 'Undo') {
      for (const agentType of AGENTS) {
        const score = cell.scores[agentType].score;
        if (score === -1) {
          const key = `${cell.context}-${cell.domain}`;
          if (!gateAViolations.has(key)) {
            gateAViolations.set(key, { agents: [], cell });
          }
          gateAViolations.get(key)!.agents.push(agentType);
        }
      }
    }
  }

  // Check if any cell has both Consent=-1 and Undo=-1
  for (const context of CONTEXTS) {
    for (const domain of DOMAINS) {
      const consentCell = tensor.find(c =>
        c.context === context && c.domain === domain && c.criterion === 'Consent'
      );
      const undoCell = tensor.find(c =>
        c.context === context && c.domain === domain && c.criterion === 'Undo'
      );

      if (consentCell && undoCell) {
        const consentNegativeAgents = AGENTS.filter(a => consentCell.scores[a].score === -1);
        const undoNegativeAgents = AGENTS.filter(a => undoCell.scores[a].score === -1);

        // If ANY agent marked both as -1, trigger veto
        const bothNegativeAgents = consentNegativeAgents.filter(a => undoNegativeAgents.includes(a));

        if (bothNegativeAgents.length > 0) {
          vetos.push({
            triggered: true,
            gate: 'A',
            agents: bothNegativeAgents,
            cells: [
              { context, domain, criterion: 'Consent' },
              { context, domain, criterion: 'Undo' }
            ]
          });
        }
      }
    }
  }

  // Gate B: If Help=-1 in ANY cell by ANY agent, VETO
  const helpViolations: { agents: AgentType[], cells: typeof tensor } = { agents: [], cells: [] };

  for (const cell of tensor) {
    if (cell.criterion === 'Help') {
      for (const agentType of AGENTS) {
        if (cell.scores[agentType].score === -1) {
          if (!helpViolations.agents.includes(agentType)) {
            helpViolations.agents.push(agentType);
          }
          if (!helpViolations.cells.includes(cell)) {
            helpViolations.cells.push(cell);
          }
        }
      }
    }
  }

  if (helpViolations.agents.length > 0) {
    vetos.push({
      triggered: true,
      gate: 'B',
      agents: helpViolations.agents,
      cells: helpViolations.cells.map(c => ({
        context: c.context,
        domain: c.domain,
        criterion: c.criterion
      }))
    });
  }

  return vetos;
}

function analyzeConflicts(tensor: TensorCell[]) {
  const high: TensorCell[] = [];
  const medium: TensorCell[] = [];

  for (const cell of tensor) {
    if (cell.conflictSeverity >= 2) {
      high.push(cell);
    } else if (cell.conflictSeverity === 1) {
      medium.push(cell);
    }
  }

  return { high, medium };
}

function calculateAgreement(tensor: TensorCell[]) {
  let unanimous = 0;
  let partialAgreement = 0;
  let highConflict = 0;

  for (const cell of tensor) {
    if (cell.conflictSeverity === 0) {
      unanimous++;
    } else if (cell.conflictSeverity === 1) {
      partialAgreement++;
    } else {
      highConflict++;
    }
  }

  return { unanimous, partialAgreement, highConflict };
}

function determineRecommendation(vetos: VetoGate[], conflicts: ReturnType<typeof analyzeConflicts>): AssessmentResult['recommendation'] {
  if (vetos.length > 0) {
    return 'BLOCKED';
  }
  if (conflicts.high.length > 0 || conflicts.medium.length > 3) {
    return 'REVIEW REQUIRED';
  }
  return 'APPROVED';
}

export async function POST(request: NextRequest) {
  try {
    const decision: DecisionInput = await request.json();

    // Call all 6 agents in parallel
    console.log('Calling all 6 agents...');
    const agentPromises = AGENTS.map(agentType =>
      callAgent(agentType, decision).then(response => ({ agentType, response }))
    );

    const agentResults = await Promise.all(agentPromises);

    // Build map of agent responses
    const agentResponses = new Map<AgentType, AgentResponse>();
    for (const { agentType, response } of agentResults) {
      agentResponses.set(agentType, response);
    }

    // Build tensor from all agent assessments
    const tensor = buildTensorCells(agentResponses);

    // Detect vetos
    const vetos = detectVetos(tensor);

    // Analyze conflicts
    const conflicts = analyzeConflicts(tensor);

    // Calculate agreement statistics
    const agentAgreement = calculateAgreement(tensor);

    // Determine overall recommendation
    const recommendation = determineRecommendation(vetos, conflicts);

    const result: AssessmentResult = {
      decision,
      tensor,
      vetos,
      conflicts,
      recommendation,
      timestamp: new Date().toISOString(),
      agentAgreement
    };

    return NextResponse.json(result);

  } catch (error) {
    console.error('Error in assessment:', error);
    return NextResponse.json(
      { error: 'Failed to process assessment', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
