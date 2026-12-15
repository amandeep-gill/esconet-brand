declare namespace preset {
  interface EsconetPresetOptions {
    /** true: add brand colours alongside Tailwind's defaults. Default (false): replace the palette. */
    extend?: boolean;
  }
  interface EsconetTailwindPreset {
    theme: {
      colors?: Record<string, unknown>;
      extend: Record<string, unknown>;
    };
  }
}

declare const preset: preset.EsconetTailwindPreset & {
  readonly createPreset: (options?: preset.EsconetPresetOptions) => preset.EsconetTailwindPreset;
};

export = preset;
