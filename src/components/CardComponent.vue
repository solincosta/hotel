<template>
  <div class="card">
    <img class="user-logo " src="../assets/user_icon.png" alt="">
    <h4 class="letter">{{ name }}</h4>
    <h5 class="letter">Edad: {{ year }}</h5>
    <span class="span mayor" v-if="year >= 18">Adulto</span>
    <!-- <span class="span mayor" v-else-if="year < 25">Adulto</span> -->
    <span class="span menor" v-else>Menor</span>
  </div>
</template>

<script>
export default {
 props:{
    name: String,
    year: Number,
 }
}
</script>

<style scope>
*{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
.letter{
    font-family: sans-serif;
}
.user-logo{
    width: 60%;
}

.card{
    display: flex;
    flex-direction: column;
    justify-content: start;
    align-items: center;
    padding: 10px 0;
    gap: 5px;
    box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
    background-color: #FFF;
    border-radius: 1rem;
}

.span{
    border-radius: 1rem;
    font-size: 0.8rem;
    padding: 5px 1rem;
}

.menor{
    background-color: palevioletred;

}

.mayor{
    background: #377D22;
    color: #FFF;
}

.maqueta{
     border: solid red 1px;
}
</style>