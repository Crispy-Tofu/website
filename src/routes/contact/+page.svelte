<svelte:head><title>Sol Electronics - Contact</title></svelte:head>

<script lang="ts">

	import '../../scss/global.scss'

	const title = 'Contact';




</script>

<main>
	
	<div class="wrapper">
		<h1>{title}</h1>
		<section class="flow">
			<div class="text-container">
			<h2 class="">Heb je een vraag?</h2>
			<p>
				Neem gerust contact op via email of via Whatsapp of Signal. Doordeweeks ben ik bereikbaar tussen 9u en 15u op 0648225280. Dit is altijd vrijblijvend. Voor de meeste reparaties gelden onderstaande prijzen, maar er zijn natuurlijk altijd uitzonderingen te maken.  Als je meer wilt weten over specifieke reparaties, prijzen of prijsindicaties, kun je altijd bellen.
			</p>
		</div>
		</section>

		<section>
			<h2>Prijzen</h2>
			<div class="flow text-container">
			<h3>Gitaar- en basversterkers</h3>
				<p>Je kunt voor alle buizenversterkers en andere versterkers bij me terecht. Ik hanteer een beginprijs van 55 euro exclusief materiaal en btw. Hierbij zit een service inbegrepen (potmeters uitspuiten, vastdraaien bouten van de speaker, meten van de bias van de buizen, etcetera). Mocht de versterker veel werk nodig hebben of meerdere complexe problemen hebben, dan kost dat vaak meer tijd en geld. In dat geval neem ik altijd even contact met je op.</p>
			</div>
			<div class="flow text-container">
				<h3>Effectpedalen</h3>
				<p>Ik repareer ook effectpedalen. De meeste pedalen hebben simpele problemen (verouderde soldeerpunten, losse draadjes) en zijn makkelijk weer werkend te krijgen. Voor dit soort reparaties reken ik 25 euro exclusief materiaal en btw. Als er meer moet gebeuren, zal ik ook altijd even contact met je opnemen.</p>
			</div>
			<div class="flow text-container">
			<h3>PA-apparatuur</h3>
				<p>De meeste PA-versterkers zijn te repareren. Het zijn echter vaak complexe apparaten met veel vermogen, waar veel in fout kan gaan. Reken er dus van te voren op dat de prijs vaak hoger uit zal komen. Als je eerst </p>
			</div>
		</section>
	</div>
</main>






<style lang="scss">
	@use '../../scss/global.scss' as *;
	.row {
		display: flex;
		flex-direction: row;
		gap: clamp(0.3rem, 7vw, 5rem);
		align-items: start;

	& > * {
		flex-grow: 1;
		text-align: left;
		font-weight: bold;
	}
	& > * + * {
		text-align: right;
		font-weight: normal;
	}
	}

	.ohnohoney {
		opacity: 0;
		position: absolute;
		top: 0;
		left: 0;
		height: 0;
		width: 0;
		z-index: -1;
  }

  .form-wrapper {
	width: min(90%, $max-width);
	margin: auto;
  }
  .contact-form {
	width: 100%;
	display: grid;

  }

  hr {
    color: inherit;
    align: center;
    size: 2px;
    width: 50%;
  }
  .question-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0.5rem;
  }

  label {
    color: inherit;
    text-transform: uppercase;
  }

  .form-description {
	padding-bottom: clamp(.5rem, 3vh, 1rem);
  }

  input,
  textarea {
    border: none;
    padding: 0.5rem;
    border-radius: 0.25rem;
    box-shadow: $box-shadow-light;

    margin-top: 0.25rem;
	background-color: inherit;
	color: inherit;
	outline: 1px solid var(--theme-clr-text);

    &:focus-visible,
    &:focus-within,
    &:active {
      outline: $outline-accent-small;
	  box-shadow: $box-shadow-primary-small;
    }
	&:user-invalid {
		box-shadow: $box-shadow-error-small;
	}
  }

  input {
	width: min(25rem, 90%);
  }

  textarea {
    width: min(30rem, 90%);
    min-height: 4rem;
    max-height: 10rem;
    border: none;
	resize: vertical;
	
  }

  textarea {
	min-width: calc($size-10 * 1.5);
  }

  .submit-btn {
      padding-inline: 1.5rem;
      padding-block: 0.75rem;
	  margin-top: 2rem;
      text-transform: uppercase;
      font-weight: bold;
      font-size: 1.25rem;
      letter-spacing: 0.2ch;
	  background-color: var(--theme-colour-background);
	  color: var(--theme-colour-text);

	  grid-column: 1 / -1;
	  justify-self: center;

	&:hover,
	&:focus-visible {
      box-shadow: $box-shadow-primary-medium;
      background-color: var(--background-see-through);
      outline: $outline-accent-small;
	  color: currentColor;
    }}

	.message {
		padding: $size-1 $size-4;
		display: block;
		max-width: max-content;
		text-align: center;
		margin: auto;
		margin-top: 2rem;
		box-shadow: $box-shadow-primary-medium;
		border-radius: $border-radius-medium;
		
	}

	.error, .success {
		animation: shake .3s forwards;
		animation-iteration-count: 2;
	}

	.error {
		box-shadow: $box-shadow-error-medium;
	}

	.success {
		outline: $outline-accent;
	}

</style>
