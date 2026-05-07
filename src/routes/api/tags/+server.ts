import { json } from '@sveltejs/kit'
import type { Post } from '$lib/types'

async function getTags() {
    let tags: Array[{tag: string, count: number}] = []

    const paths = import.meta.glob('/src/posts/*.md', { eager: true })

    for (const path in paths) {
	const file = paths[path]
	// const slug = path.split('/').at(-1)?.replace('.md', '')
	// const slug = path.split('/').at(-1)?.replace('.md', '')

	if (file && typeof file === 'object' && 'metadata' in file) {
	    const metadata = file.metadata as Post
            const categories = metadata.categories
	    const post = { ...metadata } satisfies Post
	    if (post.published) {
                
                categories.forEach((obj) => {
                    const idx = tags.findIndex(tag => tag.tag === obj)
                    if (idx !== -1) {
                        tags[idx] = {tag: obj, count: tags[idx].count + 1}
                    }
                    else {
                        tags.push({tag: obj, count: 1})
                    }
                })
            }
	}
    }

    return { tags }
}

export async function GET() {
    const tags = await getTags()
    return json(tags)
}
