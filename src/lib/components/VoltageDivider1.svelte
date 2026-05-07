<script>
  let bottom = $state(8000);

  let top = $state(2000);

  let total = $derived(top  + bottom );
  let input = $state(10)
  let output = $derived((bottom/total) * input);

  function rounding(number, decimals = 2) {
      if(typeof(number) !== 'number') {
          return
      }

      let rounded = Math.floor(number);
      let remainder = number - rounded;
      let roundedString = '';
      let stringNumber = remainder.toString()
      let up = false;
      let turnedover = false;
      let returnNumber;

      if (stringNumber.length <= decimals) {
          return number
      }

      if (parseInt(stringNumber.slice(decimals + 2, decimals + 3 )) >= 5)	{
          up = true
      }

      console.log(rounded)

      let decimalString = stringNumber.slice(2, decimals + 2);
      if (up === true) {
          let decimalNumber = parseFloat(decimalString) + 1
          if (decimalNumber % 10 === 0) {
              number = rounded + 1;
              return number
          }
          decimalString = decimalNumber.toString()
      }

      let returnString = rounded.toString() + "." + decimalString
      returnNumber = parseFloat(returnString)
      return returnNumber
  }


  function magnitude(number, unit, short=true) {
      if (!number) {
          return 0 + ' ' + unit
      }
      let none = short ? '' : ' '
      let kilo = short ? ' k' : ' kilo'
      let mega = short ? ' M' : ' mega'

      if (number >= 1000000) {
          return `${number / 1000000}` + mega + unit
      }
      else if (number >= 1000) {
          return `${number / 1000}` + kilo + unit
      }
      else {
          return `${number}` + none +  unit
      }
  }

</script>

<div class=wrapper>

  <div class="container">
    <p class='input'>Input: {magnitude(rounding(input),"V")}</p>
    <div class='resistor top'>
      <span class='r-value'>{top}Ω</span>
    </div>

    <div class='resistor bottom'>
      <span class='r-value'>{bottom}Ω</span>
    </div>
    <p class='ouput'>Output: {magnitude(rounding(output), "V")}</p>

  </div>

  <div class="calculations">
    <div class="resistors">
      <div class="resistor-inputs">
        <label for="top-resistor">Top resistor: </label>
        <input name="top-resistor" type='number' bind:value={top} min="1" placeholder="set top value" /><br />
        <label for="bottom"> Bottom resistor: </label>
        <input name="bottom" type='number' bind:value={bottom} min="1" placeholder="set bottom value" />
      </div>

      <p>Resistor top:  {magnitude(top, "ohm", false)}</p>
      <p>Resistor bottom: {magnitude(bottom, "ohm")}</p>
      <p>Resistor total:  {magnitude(total, "ohm")}</p>
    </div>


    <div class='voltages'>
      <label for='input-voltage'>Input voltage:</label>
      <input name='input voltage' bind:value={input}>
      <p>

        Output voltage: {magnitude(rounding(output, 7), "volt", false)}

      </p>


    </div>
    <div class="voltcalc">


      <p> Vout = Vin * Rbottom / (Rtop + Rbottom) </p>
      <p> Vout = <span class=number> {input} * {bottom} </span> /  <span class=number> ({top} + {bottom}) </span> </p>
      <p> Vout = <span class=number> {input * bottom} </span> / <span class=number> {total} </span> = <span class=number> {magnitude(rounding(output, 5), "volt", false)} </span></p>
    </div>
  </div>


</div>
<style>

  .resistors {
      padding-block-end: 2rem;
  }
  .wrapper {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;

  }

  .container {
      position: relative;
      width: 300px;
      height: 500px;
      background-color: white;
      border: purple 2px solid;
      border-radius: 10px;
      color: black;
      & p {
          position: absolute;
          font-size: 1.5em
      }
      & .input {
          top: 5%;
          left: 5%
      }
      & .ouput {
          top: 40%;
          right: 10%;
      }
  }
  .resistor {
      position: absolute;
      width: 40px;
      height: 100px;
      left: 75px;
      border: purple 3px solid;
      border-radius: 2px;
      background-color: purple 50%;

  }

  .voltcalc {
      padding-top: 2rem;
  }

  .number {
      color: red;
  }

  .top {
      top: 100px;

  }
  .bottom {
      bottom: 100px;
  }
</style>
