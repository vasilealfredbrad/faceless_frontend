import { VOICE_LANGUAGES, PickerVoice } from "./voices.gen";

const byId = new Map<string, PickerVoice>();
for (const lang of VOICE_LANGUAGES) {
  for (const v of lang.voices) byId.set(v.id, v);
}


/** Display names for voice UUIDs from jobs created in the Cartesia era —
 *  kept so old dashboard rows don't render as bare UUIDs. */
const LEGACY_CARTESIA_NAMES: Record<string, string> = {
  "db6b0ed5-d5d3-463d-ae85-518a07d3c2b4": "Skylar",
  "f786b574-daa5-4673-aa0c-cbe3e8534c02": "Katie",
  "273f9ef7-9fc2-4def-88bb-ab108c6249ca": "Julia",
  "2a12b36c-7f9b-4c3a-9f7a-72731b15323a": "Ella",
  "10bd4af4-825b-49b8-b8bd-0ca11865536e": "Rachel",
  "c2ad7092-0447-47ea-948b-61fbb6faf153": "Grace",
  "a33f7a4c-100f-41cf-a1fd-5822e8fc253f": "Lauren",
  "d7bf7d75-64b7-4c1e-86c0-79d647366587": "Michelle",
  "25d7abcb-4d6d-4aca-adce-8a1c85620c8b": "Jessica",
  "f9836c6e-a0bd-460e-9d3c-f7299fa60f94": "Caroline",
  "a5136bf9-224c-4d76-b823-52bd5efcffcc": "Jameson",
  "79f8b5fb-2cc8-479a-80df-29f7a7cf1a3e": "Theo",
  "30894953-bcce-41fe-892c-15ce19c843ff": "Parker",
  "1fcd23d0-bf12-4896-8f60-4f21ef5c9b98": "Austin",
  "47c38ca4-5f35-497b-b1a3-415245fb35e1": "Daniel",
  "aa2cafe9-97ba-4052-ac3c-875000f95212": "Zander",
  "8c254787-4eb4-4577-bd3d-fb3c273baea2": "Rowan",
  "62ae83ad-4f6a-430b-af41-a9bede9286ca": "Gemma",
  "ef191366-f52f-447a-a398-ed8c0f2943a1": "Archie",
};

/** Display name for a voice key (id from the picker, a legacy Cartesia UUID,
 *  or a legacy name). */
export function voiceName(key: string): string {
  return byId.get(key)?.name || LEGACY_CARTESIA_NAMES[key.toLowerCase()] || key;
}

/** Voices of one language, split into Female/Male groups for the picker. */
export function voiceGroupsFor(code: string): { group: string; voices: PickerVoice[] }[] {
  const lang = VOICE_LANGUAGES.find((l) => l.code === code);
  if (!lang) return [];
  const female = lang.voices.filter((v) => v.gender === "female");
  const male = lang.voices.filter((v) => v.gender === "male");
  const groups = [];
  if (female.length) groups.push({ group: "Female", voices: female });
  if (male.length) groups.push({ group: "Male", voices: male });
  return groups;
}

/** Noah (en) — the app default. */
export const DEFAULT_VOICE_ID = "Noah";
