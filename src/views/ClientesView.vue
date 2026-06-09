<template>
  <div class="content-clients">
    <card-component v-for="cli in clients" :key="cli.documento" :name="cli.nombre" :year="cli.edad" />
  </div>
</template>

<script>

export default {
  name: 'ClientesView',

  data() {
    return {
      clients: []
    };
  },
  methods: {
    getClientes: async function () {
      await this.axios.get('http://localhost:3000/api/clientes/getall')
        .then(response => {
          this.clients = response.data;

          console.log(this.clients);
        })
        .catch(error => console.log(error)
        )
    },
  },
  mounted() {
    this.getClientes();
  }
}
</script>

<style scoped>
.content-clients {
  width: 80%;
  height: fit-content;
  display: grid;
  grid-template-columns: 25% 25% 25% 25%;
  margin: 0 auto;
  gap: 5px;
}
</style>
