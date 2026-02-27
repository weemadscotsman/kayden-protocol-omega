
import React from 'react';
import { Protocol } from './types';

export const OMEGA_PROTOCOLS: Protocol[] = [
  {
    id: 0,
    title: "PROTOCOL 0: ASSUME BREACH",
    objective: "Maintain baseline security posture.",
    condition: "Silence in the domicile.",
    response: [
      "Silence = planning.",
      "If the house is quiet, it's already too late.",
      "Deploy visual confirm immediately."
    ]
  },
  {
    id: 1,
    title: "PROTOCOL 1: PERIMETER DENIAL",
    objective: "Limit goblin maneuverability.",
    condition: "Entry into shared zones.",
    response: [
      "All pockets emptied before entry.",
      "Phone locked with Face ID only (no fingers, no toes, no noses).",
      "Snacks moved to elevated, line-of-sight storage.",
      "Announce: 'This area is under dad control' (Still required despite zero effect)."
    ]
  },
  {
    id: 2,
    title: "PROTOCOL 2: NARRATIVE JAMMING",
    objective: "Prevent reality rewrites.",
    condition: "Marriage declarations, role reassignment, or 'I'm the baby' loopholes.",
    response: [
      "Respond with: 'That's interesting. We'll log that.'",
      "Logging immediately kills 73% of goblin schemes."
    ]
  },
  {
    id: 3,
    title: "PROTOCOL 3: FORM SHIFT DETECTION",
    objective: "Track transformations.",
    condition: "Costume shedding, species evolution, or declared rebirth.",
    response: [
      "Acknowledge the new form.",
      "Do not praise excessively.",
      "Do not question motives.",
      "Overreaction feeds the creature."
    ]
  },
  {
    id: 4,
    title: "PROTOCOL 4: BIOMETRIC LOCKDOWN",
    objective: "Prevent identity theft.",
    condition: "Fingerprint shank attempt.",
    response: [
      "Gloves on during high-risk play.",
      "Phone kept above goblin chest height.",
      "If shank occurs: assume total system compromise, rotate credentials, hide biscuits."
    ]
  },
  {
    id: 5,
    title: "PROTOCOL 5: TOTAL DECONTAMINATION",
    objective: "Remove goblin residue.",
    condition: "Any confirmed gremlin contact.",
    response: [
      "Spray touched surfaces.",
      "Spray adjacent surfaces.",
      "Spray emotionally adjacent surfaces.",
      "Declare: 'This area has been purified.'"
    ]
  },
  {
    id: 6,
    title: "PROTOCOL 6: STRATEGIC DISTRACTION",
    objective: "Buy time.",
    condition: "High energy accumulation.",
    response: [
      "Deploy absurd questions.",
      "Assign sudden missions (e.g., 'Can you check if sharks can fly?').",
      "Use the magic phrase: 'Oi... what do you think this button does?'"
    ]
  },
  {
    id: 7,
    title: "PROTOCOL 7: ACCEPTANCE OF FUTILITY",
    objective: "Preserve dad sanity.",
    condition: "Realization of being outmatched.",
    response: [
      "Laugh.",
      "Adapt.",
      "Document for future embarrassment.",
      "Containment is a theory, not a practice."
    ]
  }
];

export const SHARK_SVG = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10-10-4.477-10-10 4.477-10 10-10z" />
    <path d="M12 2c.5 3 2.5 5.5 5.5 6.5" />
    <path d="M12 2c-.5 3-2.5 5.5-5.5 6.5" />
    <path d="M22 12h-4" />
    <path d="M2 12h4" />
    <path d="M12 22v-4" />
    <path d="M16 16l2 2" />
    <path d="M8 16l-2 2" />
  </svg>
);
