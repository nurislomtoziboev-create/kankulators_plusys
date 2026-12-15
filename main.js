
const CalculatorMain = {
    format(value) {
        if (!Number.isFinite(value)) return "Ошибка";

        return Number(value.toPrecision(12)).toLocaleString("ru-RU", {
            maximumFractionDigits: 10
        });
    },

    safeCalculate(expression) {
        if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
            throw new Error("Недопустимое выражение");
        }

        const result = Function('"use strict"; return (' + expression + ')')();

        if (typeof result !== "number" || !Number.isFinite(result)) {
            throw new Error("Ошибка вычисления");
        }

        return result;
    }
};
