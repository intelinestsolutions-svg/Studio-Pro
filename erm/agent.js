/**
 * Studio Pro ERM — sales agent conversation engine.
 * Runs entirely in the browser. No API key, no server cost, works offline.
 *
 * Lead capture: the agent collects name → business → contact → interest,
 * then offers a handoff (WhatsApp / mailto / copy summary) and optionally
 * POSTs the lead to LEAD_ENDPOINT (see LEAD_ENDPOINT below).
 */

import { PRODUCT, PLANS, MODULES, OBJECTIONS, FAQ, QUICK_REPLIES, SYSTEM_SUGGEST } from './agent-knowledge.js';

// Set this to an endpoint that accepts JSON {name, business, contact, interest, transcript}
// e.g. a Formspree form or your own API. Leave '' to only use WhatsApp/email handoff.
const LEAD_ENDPOINT = '';

const money = (n) => 'RM' + n.toLocaleString('en-MY');
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const norm = (s) => String(s || '').toLowerCase().replace(/[^\w\s@.+-]/g, ' ').replace(/\s+/g, ' ').trim();

const has = (text, words) => words.some((w) => text.includes(w));

const MODULE_IDS = MODULES.map((m) => m.id);

/** Score every module for a message; returns matches with score > 0. */
export function matchModules(rawText) {
  const text = norm(rawText);
  return MODULES.map((m) => {
    let score = 0;
    for (const w of m.tellIf) if (text.includes(norm(w))) score += w.includes(' ') ? 3 : 2;
    if (text.includes(norm(m.name))) score += 5;
    return { module: m, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);
}

function planAnswer() {
  return (
    'Here are the three packages — all one-time prices, no monthly fee:\n\n' +
    PLANS.map((p) => {
      const badge = p.best ? '  ⭐ most popular' : '';
      return `• ${p.name} — ${money(p.price)}${badge}\n   ${p.modules}, ${p.seats.toLowerCase()}`;
    }).join('\n\n') +
    '\n\nEvery plan includes unlimited records, role-based access and the license is yours to keep.'
  );
}

function moduleAnswer(matches) {
  if (matches.length === 1) {
    const m = matches[0].module;
    return `${m.icon} ${m.name} — ${m.short}\n\n${m.points.map((p) => '• ' + p).join('\n')}`;
  }
  if (matches.length > 1) {
    return (
      'Those map to ' +
      matches.map((x) => x.module.name).join(' and ') +
      '. Both are covered from the Standard package upward.\n\n' +
      matches.map((x) => `${x.module.icon} ${x.module.name}: ${x.module.short}`).join('\n')
    );
  }
  return null;
}

function allModulesAnswer() {
  return (
    'Five modules, and you only install what you need:\n\n' +
    MODULES.map((m) => `${m.icon} ${m.name} — ${m.short}`).join('\n') +
    '\n\nYou can add or remove modules any time from the marketplace.'
  );
}

function faqAnswer(rawText) {
  const text = norm(rawText);
  let best = null;
  let bestScore = 0;
  for (const f of FAQ) {
    const words = norm(f.q).split(' ').filter((w) => w.length > 3);
    const score = words.reduce((a, w) => a + (text.includes(w) ? 1 : 0), 0);
    if (score > bestScore) {
      bestScore = score;
      best = f;
    }
  }
  return bestScore >= 2 ? best : null;
}

function objectionAnswer(rawText) {
  const text = norm(rawText);
  for (const o of OBJECTIONS) {
    if (has(text, o.match.map(norm))) return o;
  }
  return null;
}

function isGreeting(text) {
  return /^(hi|hello|hey|halo|helo|good (morning|afternoon|evening)|salam|assalam|hai)\b/.test(text);
}

function isThanks(text) {
  return has(text, ['thank', 'thanks', 'terima kasih', 'tq', 'noted']);
}

// ---------------------------------------------------------------- lead phases
const PHASES = ['idle', 'ask_name', 'ask_business', 'ask_contact', 'ask_interest', 'done'];

export function createAgent() {
  let phase = 'idle';
  const lead = { name: '', business: '', contact: '', interest: '', transcript: [] };
  const askedModules = new Set();

  function remember(who, text) {
    lead.transcript.push({ who, text, at: new Date().toISOString() });
  }

  function startLead(reason) {
    if (phase !== 'idle' && phase !== 'done') return null;
    phase = 'ask_name';
    return reason || 'Happy to help with that! First — what should I call you?';
  }

  function nextLeadQuestion() {
    if (phase === 'ask_name') {
      phase = 'ask_business';
      return `Nice to meet you, ${lead.name}. What is the business called, and what do you do?`;
    }
    if (phase === 'ask_business') {
      phase = 'ask_contact';
      return `Got it. What is the best WhatsApp number or email to reach you on?`;
    }
    if (phase === 'ask_contact') {
      phase = 'ask_interest';
      return 'Noted. Which parts are you hoping to sort out — HR, payroll, accounting, sales, or rentals?';
    }
    return null;
  }

  function finishLead() {
    phase = 'done';
    const summary =
      `Thanks ${lead.name}. Here is what I have:\n\n` +
      `• Name: ${lead.name}\n` +
      `• Business: ${lead.business}\n` +
      `• Contact: ${lead.contact}\n` +
      `• Wants help with: ${lead.interest}`;
    return summary;
  }

  function submitLead() {
    if (!LEAD_ENDPOINT || !lead.contact) return;
    try {
      fetch(LEAD_ENDPOINT, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(lead),
      }).catch(() => {});
    } catch {
      /* never block the conversation on a failed lead post */
    }
  }

  /**
   * @param {string} raw user message
   * @returns {{text: string, chips?: string[], handoff?: boolean}}
   */
  function reply(raw) {
    const text = norm(raw);
    remember('user', raw);

    const out = (t, chips, handoff) => {
      remember('agent', t);
      return { text: t, chips, handoff };
    };

    // ---- Lead capture has priority once started ----
    if (phase === 'ask_name') {
      lead.name = raw.trim().split(/\s+/).slice(0, 4).join(' ').replace(/[^\p{L}\p{N} .'-]/gu, '') || 'there';
      return out(nextLeadQuestion(), null);
    }
    if (phase === 'ask_business') {
      lead.business = raw.trim().slice(0, 120);
      return out(nextLeadQuestion(), null);
    }
    if (phase === 'ask_contact') {
      lead.contact = raw.trim().slice(0, 160);
      return out(nextLeadQuestion(), null);
    }
    if (phase === 'ask_interest') {
      lead.interest = raw.trim().slice(0, 200);
      const mods = matchModules(lead.interest).map((x) => x.module.name);
      if (mods.length) lead.interest += ` (${mods.join(', ')})`;
      submitLead();
      return out(finishLead(), ['Book a demo', 'Get a quote', 'Talk on WhatsApp'], true);
    }

    // ---- Booking / quote / handoff ----
    if (has(text, ['book', 'demo', 'appointment', 'meeting', 'call me', 'walkthrough', 'show me'])) {
      const started = startLead();
      return out(
        started ||
          'I can arrange that. Let me take your details so we can schedule it.' +
            (started ? '' : ''),
        null
      );
    }
    if (has(text, ['quote', 'quotation', 'proposal', 'invoice me', 'buy', 'purchase', 'order', 'nak beli'])) {
      const started = startLead();
      return out(started || 'I can prepare a quotation — let me take a few details first.', null);
    }
    if (has(text, ['whatsapp', 'whats app', 'wa me', 'chat now', 'human', 'agent', 'person', 'talk to someone'])) {
      return out(
        'You can reach our team directly on WhatsApp — tap the button below. We usually reply within business hours.',
        ['Talk on WhatsApp', 'Book a demo'],
        true
      );
    }

    // ---- Price ----
    if (has(text, ['price', 'cost', 'how much', 'expensive', 'cheap', 'discount', 'package', 'plan', 'berapakah', 'harga'])) {
      return out(planAnswer(), ['Which plan fits me?', 'Book a demo', 'Get a quote']);
    }

    // ---- Modules ----
    if (has(text, ['which module', 'what module', 'modules', 'everything', 'all module', 'list'])) {
      return out(allModulesAnswer(), ['What does it cost?', 'Book a demo']);
    }

    const modMatches = matchModules(raw);
    if (modMatches.length && modMatches[0].score >= 2) {
      const answer = moduleAnswer(modMatches);
      const chips = QUICK_REPLIES.filter((c) => !askedModules.has(c)).slice(0, 3);
      chips.forEach((c) => askedModules.add(c));
      if (answer) return out(answer, chips.length ? chips : ['What does it cost?', 'Book a demo']);
    }

    // ---- FAQ ----
    const faq = faqAnswer(raw);
    if (faq) return out(`${faq.a}`, ['What does it cost?', 'Book a demo']);

    // ---- Objections ----
    const obj = objectionAnswer(raw);
    if (obj) return out(obj.reply, [obj.followUp, 'Book a demo']);

    // ---- Small talk ----
    if (isGreeting(text)) {
      return out(
        `Hi! I'm the Studio Pro ERM assistant. ${PRODUCT.tagline}\n\nAsk me anything about the system, or I can point you to the right package.`,
        QUICK_REPLIES.slice(0, 4)
      );
    }
    if (isThanks(text)) {
      return out("Happy to help! Anything else I can explain? If you'd like, I can book you a demo.", ['Book a demo', 'Talk on WhatsApp']);
    }

    // ---- Business-type small talk ----
    if (has(text, ['my business', 'we are', 'we do', 'i run', 'our company', 'consultant', 'shop', 'workshop', 'tour', 'contractor'])) {
      return out(
        'Good to know — the system is built for general business operations, not one industry. ' +
          'Most businesses your size start with CRM plus one operational module. Which one would save you the most time right now?',
        ['Which modules do I need?', 'Book a demo']
      );
    }

    // ---- Diary / founder entry ----
    if (has(text, ['diary', 'founder', 'co-founder', 'internal', 'note', 'idea', 'roadmap'])) {
      return out(
        'That is our internal Diary tool for Studio Pro notes and ideas — not part of the ERM itself. ' +
          'I can help with the ERM products here, or connect you to the team for anything else.',
        ['What does it cost?', 'Talk on WhatsApp']
      );
    }

    // ---- Fallback ----
    const started = startLead();
    if (started) return out(started, null);

    return out(
      `I am not sure I have that one — but our team does. Want me to take your details so someone can get back to you with an answer?\n\nMeanwhile, I can explain pricing, modules, data migration or hosting.`,
      ['What does it cost?', 'Which modules do I need?', 'Talk on WhatsApp']
    );
  }

  return {
    reply,
    getPhase: () => phase,
    getLead: () => ({ ...lead, transcript: [...lead.transcript] }),
    quickReplies: () => QUICK_REPLIES,
    suggestions: () => SYSTEM_SUGGEST,
    greeting: () =>
      `${PRODUCT.tagline}\n\nI can explain what it does, what it costs, or book you a demo. What would you like to start with?`,
  };
}

export { PRODUCT, PLANS, MODULES, FAQ, QUICK_REPLIES };
