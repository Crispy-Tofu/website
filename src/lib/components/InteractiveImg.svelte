<script>
    import { scale } from "svelte/transition";
    let {small, large, alt} = $props();
    
    let smallimg = $state(true)
 
    let largesrc = large;
    let smallsrc = small;

    let smallstate = $state(true)
    let source = $state(smallsrc)
    
</script>
    <div class='container'>
        <img transition:scale class={smallstate ? 'smallimg' : 'bigimg'} src={source} alt={alt} onclick={() => {
            
            if (smallstate) {
                source = largesrc
                smallstate = false
            }
            else {
                 source = smallsrc
                 smallstate = true
            }
            }}  >
    </div>

<style lang=scss>
    @use '../../scss/abstracts/abstracts' as *;
    @use '../../scss/layout/spacing' as *;
    @use '../../scss/abstracts/fx' as *;

    .container {
        
    }
    .bigimg, .smallimg {
        display: block;
        margin: auto;
        
        margin-block: $spacer-large;
        border-radius: $border-radius-small;
        box-shadow: $box-shadow-primary-small;
        transition: all ease-in-out .25s;
        


        cursor: pointer;
        

    }

    .smallimg {
        max-width: min($max-width/1.333, 30rem);
            &:hover{
            scale: 1.02;
            transition: all ease-in-out .5;
            box-shadow: $box-shadow-primary-medium;
            outline: $outline-accent-small;
        }
    }

    .bigimg {
        max-width: 90vw;
        width: 90vw;
        margin-}


</style>

