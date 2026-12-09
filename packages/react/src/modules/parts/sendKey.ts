// Whether a key press in the question box sends the question: Enter alone does, Shift and Enter add a line,
// and an Enter that belongs to an input method's composition confirms the word being written, in Japanese,
// Chinese or Korean, and sends nothing.

export interface PressedKey {
  key: string;
  shiftKey: boolean;
  isComposing: boolean;
  keyCode: number;
}

// The key code every browser gives a key press an input method handles, whatever the key.
const COMPOSITION_KEY_CODE = 229;

/**
 * True for the Enter that sends. Safari ends the composition before it sends the `keydown` of the Enter that
 * confirms it (WebKit bug 165004), so that press reads `isComposing` false; its key code still names the
 * input method, and is the one sign left.
 */
export function isSendKey({ key, shiftKey, isComposing, keyCode }: PressedKey): boolean {
  return key === 'Enter' && !shiftKey && !isComposing && keyCode !== COMPOSITION_KEY_CODE;
}
