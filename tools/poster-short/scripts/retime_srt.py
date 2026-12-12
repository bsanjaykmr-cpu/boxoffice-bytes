# Retime captions-en.srt to the actual narration clips: each script block's cues are
# spread across that clip's speech span in proportion to their character counts.
import re, sys
src, dst = sys.argv[1], sys.argv[2]
blocks = [(0.16, 8.75, [1,2,3]), (9.16, 8.00, [4,5]), (18.16, 12.10, [6,7,8]), (31.16, 6.60, [9,10]), (40.16, 9.40, [11,12,13,14])]
cues = {}
for m in re.finditer(r'(?m)^(\d+)\n[\d:,]+ --> [\d:,]+\n(.*?)(?:\n\n|\Z)', open(src, encoding='utf-8').read().strip() + '\n\n', re.S):
    cues[int(m.group(1))] = m.group(2).strip()
def ts(t):
    ms = int(round(t * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f'{h:02}:{m:02}:{s:02},{ms:03}'
out = []
for start, speech, ids in blocks:
    w = [len(cues[i].replace('\n', ' ')) for i in ids]; tot = sum(w); t = start
    for i, wi in zip(ids, w):
        d = speech * wi / tot
        out.append(f'{i}\n{ts(t)} --> {ts(t + d)}\n{cues[i]}\n'); t += d
open(dst, 'w', encoding='utf-8').write('\n'.join(out))
