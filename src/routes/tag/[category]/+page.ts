import { error } from '@sveltejs/kit'
import type { Post } from '$lib/types'

export async function load({ params, parent }) {
    const target_category = params.category
    const { posts, tags } = await parent();
    let tag_posts = []

    console.log(target_category)
    // $inspect("test")
    console.log(posts.length)

    for (const post of posts) {
    //     console.log("here")
        console.log(post.categories)
        if (post.categories.some((value, idx, post) => {
            return (value == target_category ? true : false)
        })) {
            console.log(post)
            tag_posts.push(post)
        }
    }
    return { posts: tag_posts, category: target_category }
}

