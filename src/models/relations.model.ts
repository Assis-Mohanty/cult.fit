import IdempotencyKey from "./idempotencykey";
import CenterHolidays from "./centerholidays";

// Define associations *after* all models are imported
IdempotencyKey.hasOne(CenterHolidays, {
  foreignKey: "idemKey",
  sourceKey: "idemKey",
});

CenterHolidays.belongsTo(IdempotencyKey, {
  foreignKey: "idemKey",
  targetKey: "idemKey",
});

export { IdempotencyKey, CenterHolidays };
