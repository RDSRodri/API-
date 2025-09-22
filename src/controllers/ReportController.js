const { Op } = require("sequelize");
const User = require("../models/User");

module.exports = {
  async show(req, res) {
    const users = await User.findAll({
      attributes: ["name", "email"],
      where: {
        email: {
          [Op.iLike]: "%@rafael.com", // Email termina com @rafael.com
        },
      },
      include: [
        {
          association: "addresses",
          where: {
            street: {
              [Op.iLike]: "%luar do rosario%", // Mais seguro e flexível
            },
          },
        },
        {
          association: "techs",
          required: false,
          where: {
            name: {
              [Op.iLike]: "React%",
            },
          },
        },
      ],
    });

    return res.json(users);
  },
};
