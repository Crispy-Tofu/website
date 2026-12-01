<svelte:head><title>Sol Electronics - Contact</title></svelte:head>

<script lang="ts">

	import '../../scss/global.scss'

	const title = 'Contact';




</script>

<main>
	<div class="wrapper">
		<h1>{title}</h1>

		<section class="flow">
			<div class='text-container'>
				<h2>Adres</h2>
				<p class='text-center adres'>Van Ostadestraat 49E</p>
				<p class='text-center adres'>1072SN Amsterdam</p>
			<div>
		</section>

		<hr>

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
				<p>De meeste PA-versterkers zijn te repareren. Het zijn echter vaak complexe apparaten met veel vermogen, waar veel in fout kan gaan. Reken er dus van te voren op dat de prijs vaak hoger uit zal komen. Als je eerst een indicatie van de prijs wilt, kan dat altijd.</p>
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

  hr {
    color: inherit;
    align: center;
    size: 2px;
    width: 50%;
  }

  .adres {
	font-size: $fs-large;
	line-height: .8;
  }


</style>
