<script lang="ts">
  import { formatDate } from '$lib/utils'
  import * as config from '$lib/config'
  let { data } = $props()
</script>

<svelte:head>
  <title>{data.meta.title}</title>
  <meta property="og:type" content="article" />
  <meta property="og:title" content={data.meta.title} />
</svelte:head>

<article>
  <header>
    <h1>{data.meta.title}</h1>
    <p>Published {formatDate(data.meta.date)}</p>
  </header>
  <section class="tags">
    {#each data.meta.categories as category}
      <span class="surface-4"><a href="/tag/{category}">&num;{category}</a></span>
    {/each}
  </section>
  <section class="prose">
    <data.content />
  </section>
</article>
