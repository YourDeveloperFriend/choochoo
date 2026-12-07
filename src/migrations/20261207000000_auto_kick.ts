import { DataTypes } from "@sequelize/core";
import type { Migration } from "../scripts/migrations";

export const up: Migration = async ({ context: queryInterface }) => {
  await queryInterface.sequelize.transaction(async () => {
    await queryInterface.addColumn("Games", "autoKick", {
      type: DataTypes.BOOLEAN,
      allowNull: true,
    });
    await queryInterface.sequelize.query(
      `UPDATE "Games" SET "autoKick" = false`,
    );
    await queryInterface.changeColumn("Games", "autoKick", {
      type: DataTypes.BOOLEAN,
      allowNull: false,
    });
  });
};

export const down: Migration = async ({ context: queryInterface }) => {
  await queryInterface.removeColumn("Games", "autoKick");
};
