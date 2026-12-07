<script lang="ts">
  let near_infrared = $state(0.6);
  let red = $state(0.2);
</script>

<div class="border-solid border 2 rounded-xl p-4">
  <form>
    <label for="near_infrared">Near-Infrared:</label>
    <input id="near_infrared" type="number" bind:value={near_infrared} /><br
    /><br />
    <label for="red">Red:</label>
    <input id="red" type="number" bind:value={red} /><br /><br />
  </form>

  NDVI = ({near_infrared} - {red})/({near_infrared} + {red}) =
  {(near_infrared - red) / (near_infrared + red)}
</div>
