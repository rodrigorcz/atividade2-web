import express from "express";
import cors from "cors";

import sequelize from "./database.js";
import PotionModel from "./models/Potion.js";

const app = express();

// uso de cors e json
app.use(cors());
app.use(express.json());
// Servir arquivos estáticos do frontend
app.use(express.static("public"));

// modelo de poção
const Potion = PotionModel(sequelize);

/*
* INICIALIZAR BANCO DE DADOS
*/
async function initializeDatabase() {

    await sequelize.sync({ force: true });

    await Potion.bulkCreate([
        {
            name: "Poção Blue Sky",
            description: "Essa poção provê um surto de inspiração por 24 horas.",
            image: "https://i.ibb.co/ZzS7xb2/rsz-sky.png",
            price: 300
        },
        {
            name: "Poção do Perfume Misterioso",
            description: "Essa poção faz com que você fique cheirando lilás e groselha por 24 dias.",
            image: "https://i.ibb.co/pyhZJXf/rsz-lilas.png",
            price: 200
        },
        {
            name: "Poção de Pinus",
            description: "Essa poção faz com que você fique 10 cm mais alto!",
            image: "https://i.ibb.co/DkzdL1q/rsz-pinus.png",
            price: 3000
        },
        {
            name: "Poção da Beleza Eterna",
            description: "Veneno que mata rápido.",
            image: "https://i.ibb.co/9p872NK/rsz-1beleza.png",
            price: 100
        },
        {
            name: "Poção do Arco Íris",
            description: "Traz felicidade momentânea.",
            image: "https://i.ibb.co/PrC09MP/rsz-2unicornio.png",
            price: 120
        },
        {
            name: "Caldeirão das Verdades Secretas",
            description: "As pessoas lhe dirão apenas verdades por 1 hora.",
            image: "https://i.ibb.co/s9Lyvj8/rsz-verdades.png",
            price: 150
        }
    ]);

    console.log("Banco inicializado!");
}

/*
 * LISTAR TODAS AS POÇÕES
 */
app.get("/potions", async (req, res) => {

    try {

        const potions = await Potion.findAll();

        res.json(potions);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

/*
 * CADASTRAR POÇÃO
 */
app.post("/potions", async (req, res) => {

    try {

        const potion = await Potion.create(req.body);

        res.status(201).json(potion);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

/*
 * REMOVER POÇÃO
 */
app.delete("/potions/:id", async (req, res) => {

    try {

        const deleted = await Potion.destroy({
            where: {
                id: req.params.id
            }
        });

        if (!deleted) {

            return res.status(404).json({
                message: "Poção não encontrada"
            });

        }

        res.json({
            message: "Poção removida com sucesso"
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

/*
 * ROTA RAIZ
 */
app.get("/", (req, res) => {

    // Redireciona para a listagem de poções
    res.redirect("/potions");

});

/*
 * iniciar servidor
 */
initializeDatabase().then(() => {

    // servidor ouvindo na porta 4000
    app.listen(4000, () => {

        console.log("servidor: http://localhost:4000");

    });

});