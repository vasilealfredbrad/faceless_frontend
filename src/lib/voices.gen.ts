// AUTO-GENERATED for the Unreal Speech v8 voice roster — keep in sync with
// backend/src/services/tts-unreal.ts (UNREAL_VOICES). Voice ids ARE the
// display names (Unreal has no separate voice UUIDs).
export interface PickerVoice {
  id: string;
  name: string;
  tagline: string;
  gender: "female" | "male";
}

export interface VoiceLanguage {
  code: string;
  label: string;
  voices: PickerVoice[];
}

export const VOICE_LANGUAGES: VoiceLanguage[] = [
  {
    code: "en",
    label: "English",
    voices: [
      { id: "Autumn", name: "Autumn", tagline: "Warm · Conversational", gender: "female" },
      { id: "Melody", name: "Melody", tagline: "Bright · Upbeat", gender: "female" },
      { id: "Hannah", name: "Hannah", tagline: "Calm · Clear", gender: "female" },
      { id: "Emily", name: "Emily", tagline: "Friendly · Natural", gender: "female" },
      { id: "Ivy", name: "Ivy", tagline: "Youthful · Energetic", gender: "female" },
      { id: "Kaitlyn", name: "Kaitlyn", tagline: "Confident · Crisp", gender: "female" },
      { id: "Luna", name: "Luna", tagline: "Soft · Storyteller", gender: "female" },
      { id: "Willow", name: "Willow", tagline: "Smooth · Relaxed", gender: "female" },
      { id: "Lauren", name: "Lauren", tagline: "Professional · Warm", gender: "female" },
      { id: "Sierra", name: "Sierra", tagline: "Expressive · Dynamic", gender: "female" },
      { id: "Noah", name: "Noah", tagline: "Deep · Narrator", gender: "male" },
      { id: "Jasper", name: "Jasper", tagline: "Casual · Friendly", gender: "male" },
      { id: "Caleb", name: "Caleb", tagline: "Energetic · Youthful", gender: "male" },
      { id: "Ronan", name: "Ronan", tagline: "Rich · Confident", gender: "male" },
      { id: "Ethan", name: "Ethan", tagline: "Clear · Engaging", gender: "male" },
      { id: "Daniel", name: "Daniel", tagline: "Mature · Steady", gender: "male" },
      { id: "Zane", name: "Zane", tagline: "Bold · Punchy", gender: "male" },
    ],
  },
  {
    code: "zh",
    label: "Chinese",
    voices: [
      { id: "Mei", name: "Mei", tagline: "Warm · Natural", gender: "female" },
      { id: "Lian", name: "Lian", tagline: "Bright · Clear", gender: "female" },
      { id: "Ting", name: "Ting", tagline: "Soft · Calm", gender: "female" },
      { id: "Jing", name: "Jing", tagline: "Expressive · Lively", gender: "female" },
      { id: "Wei", name: "Wei", tagline: "Deep · Steady", gender: "male" },
      { id: "Jian", name: "Jian", tagline: "Clear · Confident", gender: "male" },
      { id: "Hao", name: "Hao", tagline: "Casual · Friendly", gender: "male" },
      { id: "Sheng", name: "Sheng", tagline: "Rich · Narrator", gender: "male" },
    ],
  },
  {
    code: "es",
    label: "Spanish",
    voices: [
      { id: "Lucía", name: "Lucía", tagline: "Warm · Expressive", gender: "female" },
      { id: "Mateo", name: "Mateo", tagline: "Clear · Engaging", gender: "male" },
      { id: "Javier", name: "Javier", tagline: "Deep · Confident", gender: "male" },
    ],
  },
  {
    code: "fr",
    label: "French",
    voices: [
      { id: "Élodie", name: "Élodie", tagline: "Elegant · Smooth", gender: "female" },
    ],
  },
  {
    code: "hi",
    label: "Hindi",
    voices: [
      { id: "Ananya", name: "Ananya", tagline: "Bright · Friendly", gender: "female" },
      { id: "Priya", name: "Priya", tagline: "Warm · Natural", gender: "female" },
      { id: "Arjun", name: "Arjun", tagline: "Clear · Confident", gender: "male" },
      { id: "Rohan", name: "Rohan", tagline: "Deep · Engaging", gender: "male" },
    ],
  },
  {
    code: "it",
    label: "Italian",
    voices: [
      { id: "Giulia", name: "Giulia", tagline: "Expressive · Warm", gender: "female" },
      { id: "Luca", name: "Luca", tagline: "Rich · Smooth", gender: "male" },
    ],
  },
  {
    code: "pt",
    label: "Portuguese",
    voices: [
      { id: "Camila", name: "Camila", tagline: "Bright · Lively", gender: "female" },
      { id: "Thiago", name: "Thiago", tagline: "Casual · Friendly", gender: "male" },
      { id: "Rafael", name: "Rafael", tagline: "Deep · Steady", gender: "male" },
    ],
  },
];
