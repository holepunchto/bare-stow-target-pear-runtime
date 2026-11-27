import { JavaScriptOptions, Target, TargetLanguage } from 'bare-stow'

/** The target accepts no options. */
type PearRuntimeOptions = Record<string, never>

interface PearRuntimeTarget extends Target<PearRuntimeOptions> {
  languages: {
    javascript: TargetLanguage<JavaScriptOptions, PearRuntimeOptions>
  }
}

declare const target: PearRuntimeTarget

export = target
