<svelte:head><title>Sol Electronics - Workshops</title></svelte:head>
<script lang="ts">
	const { title } = $props();
</script>

<h1>{title}</h1>
<div class="wrapper">
  <section>
    <h2>Elektronica- en reparatieworkshop</h2>
    <div class="flow text-container">
      <p>
		Vanaf 13 oktober geef ik weer een workshop bij de Buurwerkplaatsen. De workshop begint met drie lessen waarin we de basis van elektronica bespreken. Elke les eindigt met een klein project. Ook krijg je onderdelen mee naar huis zodat je thuis verder kunt experimenteren. De laatste drie lessen gaan we (huishoudelijke) apparaten repareren. Je kunt je eigen apparaten meenemen, die van je vrienden en familie, maar er ligt ook wat voor je klaar zodat je altijd aan de slag kunt. Hopelijk heb je  aan het eind van de workshopreeks het zelfvertrouwen en de kennis om te blijven repareren, verder te leren en zelfs af en toe bij een Repair Cafe aan de slag te gaan.
      </p>
    </div>
  </section>
  <section>
	  <h3>Praktische informatie</h3>
	  <div class="flow text-container">
    	<h4 class='subheader'>Data</h4>	
			<p>
				De workshop begint op 13 oktober en vindt zes weken lang elke dinsdagochtend plaats. 
			</p>
    	<h4 class='subheader'>Locatie</h4>
			<p>
				De workshop vindt plaats in bij <a href="https://buurtwerkplaatsen.nl/">de Buurwerkplaatsen</a>.
				Het adres is Cliffordstraat 36.
			</p>
			
		  <h4 class='subheader'>Wat we gaan doen/leren</h4>
			<ul class="list">
				<li>Solderen</li>
				<li>Een eerste introductie in de elektronica</li>
				<li>Leren problemen oplossen in apparaten</li>
			</ul>
	</section>

	<section>
	  <div class="flow text-container">
		  <p class='bold'>Helaas is de workshop uitverkocht. Wil je in de toekomst meedoen? Hou dan de cursuswebsite van <a href="https://bwpcursus.nl/">de Buurwerkplaatsen</a> in de gaten.</p>	
	  </div>
	</section>

</div>
