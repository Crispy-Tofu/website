<script>
    import { scale } from "svelte/transition";
    let {small, large, alt} = $props();
    
    let smallimg = $state(true)
 
    let largesrc = large;
    let smallsrc = small;
    console.log(small, large)

    
    
</script>

    <img  class="interactive-img small-img" src={smallsrc} alt={alt} onclick={(evt) => {
            let {target} = evt;
            if (smallimg && target instanceof HTMLElement) {
            
            target.src = largesrc
            target?.classList.add('big-img')
            target?.classList.remove('small-img')    
            smallimg = false; 
        }
        else {
            target.src = smallsrc
            target?.classList.remove('big-img')
            target?.classList.add('small-img') 
            smallimg = true; 
        }
        }}  >


<style lang=scss>
    @use '../../scss/abstracts/abstracts' as *;
    @use '../../scss/layout/spacing' as *;
    @use '../../scss/abstracts/fx' as *;
    .interactive-img {
        display: block;
        margin: auto;
        
        margin-block: $spacer-large;
        border-radius: $border-radius-small;
        box-shadow: $box-shadow-primary-small;
        transition: all ease-in-out .25s;
        


        cursor: pointer;
        

    }

    .trigger {
        padding: 0 !important;
        margin: 0 !important;
        outline: none !important;
        scale: 1!important;

    }
    .small-img {
        max-width: min($max-width/1.333, 30rem);
            &:hover{
            scale: 1.02;
            transition: all ease-in-out .5;
            box-shadow: $box-shadow-primary-medium;
            outline: $outline-accent-small;
        }
    }
    .big-img{
        width: 120%;
    }

    .hidden {
        scale: 0;
    }

</style>

