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
				<p class="">
					Neem gerust contact op via email of via Whatsapp of Signal. Doordeweeks ben ik bereikbaar tussen 9u en 15u op 0648225280. Dit is altijd vrijblijvend.
				</p>
			</div>
		</section>
		<section class="flow">
			<div class="text-container">
				<h2 class="">Prijzen</h2>
				<h3>Gitaarversterkers</h3>
					<p class="">De reparaties van gitaarversterkers beginnen bij 55 euro exclusief materiaal en btw. De meeste reparaties hoeven gelukkig niet veel meer te kosten. Daarbij krijgt je amp meteen een servicebeurt en zorg ik ervoor dat alles weer soepel loopt. </p>
					<p>In sommige gevallen is er meer werk nodig. Mocht dat zo zijn, neem ik altijd eerst contact met je op en overleg ik over wat ik denk dat er moet gebeuren. Dan kun je altijd zelf beslissen wat je wel of niet wil laten doen.</p>
				<h3>Gitaarpedalen</h3>
					<p>Voor gitaarpedalen reken ik een vaste prijs: 25 euro exclusief materiaal en btw. Gezien de constructie en prijs van de meeste pedalen, is het het niet waard om er meer tijd aan te besteden.</p>
					<p>In het geval dat je een vintage of meer kostbaar/complex pedaal wil laten repareren, kan dat natuurlijk altijd. We kunnen dan een geschikte prijs afspreken.</p>
				<h3>Overige reparaties</h3>
					<p>De meeste overige reparaties, zoals synthesizers, PA-versterkers of andere muziekapparatuur, worden op dezelfde manier geprijsd als gitaarversterkers. De reparatie begint bij 55 euro exclusief materiaal en btw. Als er meer werk nodig is, zal ik dat altijd overleggen. </p>
				<h3>Vastzetten/vervangen/krakende potmeters en inputs</h3>
					<p>Soms is het alleen nodig om wat onderdelen vast te zetten of schoon te maken. De prijs hiervoor is 35 euro exclusief materiaal en btw. Omdat de meeste apparatuur en instrumenten niet meer gemaakt zijn om uit elkaar te halen en te repareren, kost dit helaas vaak meer tijd dan verwacht. Ik loop daarbij wel meteen alle connecties langs. Soms kan een krakende potmeter of input een onderliggend probleem verhullen of blootleggen, in dat geval neem ik altijd even contact op.</p>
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
