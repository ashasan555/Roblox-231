#!/usr/bin/env python3
"""Hooks-order audit: flag any React hook called AFTER a conditional early return
inside a functional component. Remotion renders frames by scrubbing time in one
React tree, so a component whose hook count changes with frame props crashes
(minified React #300/#310) at the transition frame — e.g. a ghost that unmounts
when its dissolve finishes. Rule: ALL hooks before ANY conditional return.
Usage: python3 hooks_audit.py <file.tsx> [more files...]  (exit 1 if any flag)
"""
import re, sys, pathlib

HOOK = re.compile(r'\b(useState|useEffect|useMemo|useRef|useCallback|useContext|useReducer|useLayoutEffect|useImperativeHandle|useDebugValue|useTransition)\s*\(')
COND_RETURN = re.compile(r'\bif\s*\([^\n;]*\)\s*(?:\{)?\s*return\b')

def components(text):
    # find `const Name ... = (...) => {` component bodies via brace matching
    out = []
    for m in re.finditer(r'const\s+([A-Z]\w*)\s*(?::[^=]+)?=\s*(?:\([^)]*\)|[A-Za-z_$][\w$]*)\s*=>\s*\{', text):
        start = m.end() - 1  # at '{'
        depth = 0; i = start; instr = None; esc = False
        while i < len(text):
            ch = text[i]
            if instr:
                if esc: esc = False
                elif ch == '\\': esc = True
                elif ch == instr: instr = None
            else:
                if ch in ('"', "'", '`'): instr = ch
                elif ch == '{': depth += 1
                elif ch == '}':
                    depth -= 1
                    if depth == 0: break
            i += 1
        out.append((m.group(1), text[start:i+1], text.count('\n', 0, start) + 1))
    return out

def audit(path):
    text = pathlib.Path(path).read_text(encoding='utf-8', errors='ignore')
    flags = []
    for (name, body, line0) in components(text):
        cr = COND_RETURN.search(body)
        if not cr: continue
        hooks_after = []
        for h in HOOK.finditer(body):
            if h.start() > cr.start():
                ln = line0 + body.count('\n', 0, h.start())
                hooks_after.append((h.group(1), ln))
        if hooks_after:
            cr_line = line0 + body.count('\n', 0, cr.start())
            flags.append((name, cr_line, hooks_after))
    return flags

if __name__ == '__main__':
    bad = 0
    for p in sys.argv[1:]:
        fl = audit(p)
        if fl:
            bad += 1
            for (name, cr_line, ha) in fl:
                print(f"FLAG {p}: component {name} conditional return @line {cr_line}, hooks after it: {ha}")
        else:
            print(f"OK   {p}: no hooks after conditional returns")
    sys.exit(1 if bad else 0)
