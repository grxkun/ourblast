// SPDX-License-Identifier: BUSL-1.1
import { ADVISOR_HELP, advisorPrompt, planningReply } from "./advisor";

/** Read-only advisory. Deterministic only: calculators, object inspection and static guidance; no AI calls. */
export async function launchAdvice(text: string, _history: { who: "me" | "bot"; text: string }[] = []): Promise<string> {
  const prompt = advisorPrompt(text);
  if (!prompt) return ADVISOR_HELP;
  const calculation = planningReply(prompt);
  if (calculation) return calculation;
  const inspect = prompt.match(/^inspect\s+(0x[a-f0-9]{1,64})$/i);
  if (inspect?.[1]) return inspectLaunchObject(inspect[1]);
  // AI advice was removed to stop credit usage; free-form questions get the calculator guide.
  return ADVISOR_HELP;
}

export async function inspectLaunchObject(id: string): Promise<string> {
  const { suiCompatCall } = await import("@/lib/terminal/sui-rpc-compat.server");
  try {
    const obj = await suiCompatCall<{ data?: { type?: string; content?: { fields?: Record<string, unknown> } } }>("sui_getObject", [id, { showType: true, showContent: true }]);
    const type = obj.data?.type;
    if (!type) return "Object could not be read. No launch state or trade eligibility verified.";
    if (type.includes("::blast_presale::Presale<")) {
      const { loadVerifiedPresale, presaleCard } = await import("@/lib/tg/presale.server");
      const verified = await loadVerifiedPresale(id);
      return verified.ok ? `Read-only inspection\n${presaleCard(verified.sale)}\nPresale participation is not a snipe. Claim/vesting and deployed ABI must be checked before participation.` : `Inspection blocked: ${verified.error}`;
    }
    if (type.includes("::memez_fun::MemezFun<")) return `Read-only inspection\nObject: ${id}\nType: ${type}\nHistorical MemezFun deployment — not the current Blast v2 curve. Modern opening-round, vesting and target formulas must not be assumed. Sniper uses an unsigned live trade simulation, then rechecks on confirmation.\nhttps://docs.blast.fun/developers/addresses/`;
    return `Object: ${id}\nType: ${type}\nThis deployment is not supported by the Blast advisor state decoder. Trading state, fees, vesting and graduation remain unverified; no snipe authorized.`;
  } catch { return "Sui object inspection failed. No state or trade eligibility verified; nothing submitted."; }
}