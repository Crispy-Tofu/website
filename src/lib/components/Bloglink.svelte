<script lang='ts'>;
const {slug, title, date, description} = $props();
import { formatDate } from '$lib/utils';
import * as config from '$lib/config';
</script>


		<div class="post"> <a href="/blog/{date}/{slug}">
			<div class="post__container">
				<h4>{title}</h4>
				<p class="date">{formatDate(date)}</p>
				<p class="description">{description}</p>

			</div>
			</a>
		</div>


