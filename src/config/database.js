const { underscoredIf } = require("sequelize/lib/utils");

module.exports = {
  dialect: "postgres",
  host: "localhost",
  username: "postgres",
  password: "rafael",
  database: "nova",
  define: {
    timestamps: true, // toda tabela cria um campo created_at, updated_at
    underscored: true, // formato pascal case = dividido por '_'
  },
};
