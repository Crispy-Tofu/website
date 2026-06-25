<script lang='ts'>
	import { formatDate } from "$lib/utils";

const {slug, title, date, description} = $props();

</script>


		<div class="post"> <a class="post__link" href="/blog/{date}/{slug}">
			<div class="post__container">
				<h4>{title}</h4>
				<p class="post__date">{formatDate(date)}</p>
				<p class="post__description">{description}</p>
			</div>
			</a>
		</div>


