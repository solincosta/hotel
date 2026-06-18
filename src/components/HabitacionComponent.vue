<template>
    <div v-if="disponible" class="habitacion disponible">
        <div class="elemento uno">{{ numero }}</div>
        <div class="elemento dos">
            <img src="../assets/hotel_icon.svg" alt="">
        </div>
        <div class="elemento">{{ camas }}</div>
        <div v-if="vip" class="elemento cuatro disponible-vip"> ⭐️ VIP</div>
        <div v-else class="elemento cuatro disponible-vip"> NORMAL</div>
    </div>
    <div v-else class="habitacion ocupado">
        <div class="elemento uno">{{ numero }}</div>
        <div class="elemento dos">
            <img src="../assets/hotel_icon.svg" alt="">
        </div>
        <div class="elemento">{{ camas }}</div>
        <div v-if="vip" class="elemento cuatro ocupado-vip"> ⭐️ VIP</div>
        <div v-else class="elemento cuatro ocupado-vip"> NORMAL</div>
    </div>
</template>

<script>
export default {
    props: {
        numero: Number,
        camas: Number,
        vip: Boolean,
        disponible: Boolean
    }
}
</script>

<style scoped>
.habitacion {
    width: 100%;
    height: 100%;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 2fr 2fr 1fr;
}

.disponible {
    background-color: #00A75A;
}

.disponible-vip {
    background-color: #00733E !important;
}

.ocupado {
    background-color: #DD4C39;
}

.ocupado-vip {
    background-color: #9C352A !important;
}

.elemento {
    height: 100%;
    width: 100%;
    border: #FFF solid 1px;
    display: flex;
    justify-content: center;
    align-items: center;
    color: #FFF;
    
}

.uno{
    font-size: 1.5rem;
}

.dos {
    grid-row: span 2;
}

.cuatro {
    grid-column: span 2;
}
</style>