
const app = Vue.createApp({

    data: function(){
        return {
            mensaje1: "¡Hello World",
            mensaje2: "mensaje del cuerpo faaah"
        };
    },
    methods:{
        mostrarUrl (){
            return "https://unpkg.com/vue@3/dist/vue.global.js";
        }

    }

});

app.mount('#app');







