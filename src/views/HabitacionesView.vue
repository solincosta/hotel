<template>

    <div class="reservas">

        <input id="filtroFecha" class="filtro" v-model="fechaFiltro" type="date" @change="getReservas">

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
            fechaFiltro: null,
            reservas: [],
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
    },

    methods: {
        buscar: function () {
            alert("CONSULTANDO FECHA" + " " + this.fechaFiltro);
        },

        buscar2: function () {
            alert("CONSULTANDO FECHA" + " " + this.fechaFiltro);
        },

        getReservas: async function () {
            await this.axios.get('http://localhost:3000/api/reservas/getall')
                .then(response => {
                    this.reservas = response.data;
                    console.log(this.reservas);

                    //COMO PUEDO CORTAR LA FECHA
                    //console.log(this.reservas[0].fecha_alojamiento.substring(0, 10));
                })
                .catch(error => console.log(error)
                )
        },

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


.filtro {
    margin: 1rem 0 0 10%;
}
</style>