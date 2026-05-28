import { error } from '@sveltejs/kit'
import type { Post } from '$lib/types'


export async function load({ params }) {
    try {
        // TODO
        const date_part = params.date_part;
	const post = await import(`../../../../posts/${date_part}.md`);

        // const response = await fetch('/api/posts')
        // const posts: Post[] = await response.json()
	// const post = posts.find((post) => post.slug === params.slug);
        // console.log(post);

	return {
	    content: post.default,
	    meta: post.metadata,
	}
    } catch (e) {
	// error(404, `Could not find ${params.date_part}`)
    }
}
