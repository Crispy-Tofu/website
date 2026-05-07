import type { Post } from '$lib/types'

export async function load({ fetch }) {
    const post_response = await fetch('/api/posts')
    const posts: Post[] = await post_response.json()
    const tags_response = await fetch('/api/tags')
    const tags: string[] = await tags_response.json()
    return { posts, tags }
}
