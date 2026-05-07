<script lang="ts">
  import { formatDate } from '$lib/utils'
  import * as config from '$lib/config'
  let { data } = $props()
</script>

<h2>Tag: #{data.category}</h2>

{#each data.posts as post}
  <section class="post">
    <a href="/blog/{post.date}/{post.slug}" class="title">{post.title}</a>
    <p class="date">{formatDate(post.date)}</p>
    <p class="description">{post.description}</p>
  </section>
{/each}
