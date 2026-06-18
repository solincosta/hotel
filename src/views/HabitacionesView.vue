<template>

    <div class="reservas">
        <input type="date">
        <div class="habitaciones-panel">
            <habitacion-component v-for="hab in habitaciones" :key="hab.numero" :numero="hab.numero" :camas="hab.camas"
                :disponible="hab.disponible" :vip="hab.vip">
            </habitacion-component>
        </div>
    </div>

</template>

<script>
export default {
    data() {
        return {
            habitaciones: [
                {
                    numero: 101,
                    camas: 2,
                    vip: true,
                    disponible: true
                },
                {
                    numero: 201,
                    camas: 1,
                    vip: false,
                    disponible: false
                },
                {
                    numero: 301,
                    camas: 2,
                    vip: true,
                    disponible: false
                },
                {
                    numero: 401,
                    camas: 2,
                    vip: true,
                    disponible: true
                },
                {
                    numero: 501,
                    camas: 2,
                    vip: true,
                    disponible: true
                },
                {
                    numero: 201,
                    camas: 2,
                    vip: true,
                    disponible: true
                },
                {
                    numero: 202,
                    camas: 2,
                    vip: false,
                    disponible: true
                },
                {
                    numero: 203,
                    camas: 1,
                    vip: false,
                    disponible: true
                },
            ]
        };
    }
}
</script>

<style scoped>
.habitaciones-panel {
    height: fit-content;
    width: 80%;
    margin: 2rem auto;
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 10px;
}
</style>