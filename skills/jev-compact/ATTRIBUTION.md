# Attribution

The Python token estimator and compaction workflow adapt logic from [tamaratran/fast-jev-compaction](https://github.com/tamaratran/fast-jev-compaction), commit `e3f262a7f4d42bd8dd32ced30d26176f7cb545b0`, particularly `src/state.ts` and `src/compact.ts`.

Retained adaptations: tool pairing, approximate token estimation, token-budgeted question batches, and separate keep/shorten/drop decisions. The hybrid uses full candidate chunks, prompt-directed relevance, Luna summaries, and source-linked normalized output. It no longer uses upstream fixed-head truncation or recent-message pinning. The transcript adapters and source audit are local additions. This is not the upstream Claude Code hook.

The upstream MIT license and copyright notice are preserved in `UPSTREAM-LICENSE`.
