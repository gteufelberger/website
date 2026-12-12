<script lang="ts">
  import { onMount } from "svelte";

  let randomData = $state(randomString());
  let nonce = $state(0);
  let difficulty = $state(4);
  let hash = $state("");
  let isCalculating = $state(false);
  let challengePassed = $derived(hash.startsWith("0".repeat(difficulty)));

  const estimatedTime = [
    "Instantly",
    "Instantly",
    "<1ms",
    "~1 second",
    "<10 seconds",
    "<30 seconds",
    "a few minutes",
    "a few hours",
    "over a day",
    "about a month",
    "more than a year",
    "almost two decades",
    "multiple centuries",
    "multiple millenia",
    "why are you still going higher?!",
    "please stop!",
    "seriously it's enough!!",
    "well, hope you're having fun",
    "but seriously stop now",
    "ok bye",
    "-",
  ];

  function randomString() {
    const minLength = 5;
    const maxLength = 20;
    const length = minLength + Math.floor(Math.random() * maxLength);
    let result = "";
    const characters =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    for (let i = 0; i < length; i++) {
      result += characters.charAt(
        Math.floor(Math.random() * characters.length),
      );
    }
    return result;
  }

  async function sha256Hex(text: string) {
    const bytes = new TextEncoder().encode(text);
    const hash = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(hash), (b) =>
      b.toString(16).padStart(2, "0"),
    ).join("");
  }

  function refresh() {
    const input = `${randomData}${nonce}`;
    sha256Hex(input).then((h) => {
      hash = h;
    });
  }

  async function autoCalc() {
    isCalculating = true;
    try {
      let i = 0;
      while (true) {
        const input = `${randomData}${nonce}`;
        const h = await sha256Hex(input);
        hash = h;

        // Check if challenge passed
        if (h.startsWith("0".repeat(difficulty))) break;

        //Otherwise increment and retry
        nonce += 1;

        // Hack to force update the UI
        if (++i % 1000 === 0) await new Promise((r) => setTimeout(r, 0));
      }
    } finally {
      isCalculating = false;
    }
  }

  onMount(refresh);
</script>

<div class="border rounded-xl p-4">
  <form>
    <label for="randomData">Random Data:</label>
    <input
      id="randomData"
      type="text"
      bind:value={randomData}
      oninput={(e) => {
        refresh();
      }}
    /><br /><br />
    <label for="nonce">Nonce:</label>
    <input
      id="nonce"
      type="number"
      step="1"
      min="0"
      bind:value={nonce}
      oninput={(e) => {
        refresh();
      }}
    /><br /><br />
    <label for="difficulty">Difficulty:</label>
    <input
      id="difficulty"
      type="number"
      step="1"
      min="0"
      max="64"
      bind:value={difficulty}
    />
    Calculation time: {estimatedTime[
      Math.max(0, Math.min(estimatedTime.length - 1, difficulty))
    ]}
    <br /><br />
  </form>

  <div
    class="border rounded-xl p-4"
    class:border-2={challengePassed}
    class:bg-green-50={challengePassed}
    class:border-green-500={challengePassed}
  >
    Hash = {hash}
  </div>

  <button
    type="button"
    onclick={autoCalc}
    disabled={isCalculating}
    class="rounded-xl border-2 p-1 m-1"
  >
    {isCalculating ? "Calculating..." : "Find hash"}
  </button>
</div>
