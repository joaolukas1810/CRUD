import express from 'express';
import conection from './database/database.js';
import rotas from './routes/routes.js';

const app = express();

app.use(express.json());
app.use(rotas);

conection.query('select 1').then(() => {
    console.log('Conexão com o Banco de Dados realizada com sucesso');
    app.listen(3000, () => {
        console.log("O servidor está rodando em:");
        console.log("url: http://localhost:3000");
    });
}).catch(erro => {
    console.log(erro);
    console.log('\nFalha na conexão com o Banco de Dados');
});

export default app;
