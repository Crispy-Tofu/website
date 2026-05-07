<script lang="ts">
  let { tags } = $props()
</script>

<aside class="right_aside">
  <h2>Tags</h2>
  <ul>
  {#each tags.tags as tag}
    <li><a href="/tag/{tag.tag}">#{tag.tag}</a>{#if tag.count > 1 }&nbsp;({tag.count}){/if}</li>
  {/each}
  </ul>
</aside>
