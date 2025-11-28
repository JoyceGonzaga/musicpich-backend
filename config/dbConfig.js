const sequelize = require('sequelize')

const conexao = new sequelize('defaultdb', 'avnadmin', 'AVNS_PFRtt4p-hJAg-OpN-Cl', {
    host: 'musicpich-joyce-1849.g.aivencloud.com',
    port: 20644,
    dialect: 'mysql',
    dialectOptions:{
        ssl:{
            require: true,
            rejectUnauthorized: false
        }
    },
    logging: false
})

async function testarConexao() {
    try{

        await conexao.authenticate()
        console.log("Banco conectado com snode aopcesso")

    } catch(err){
        console.log("Não deu certo, moio")
    }
}

testarConexao()

module.exports = conexao