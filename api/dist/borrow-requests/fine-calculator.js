"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateFine = calculateFine;
function calculateFine(dueDate, returnDate, ratePerDay = 10) {
    const daysLate = Math.max(0, Math.ceil((returnDate.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24)));
    return daysLate * ratePerDay;
}
//# sourceMappingURL=fine-calculator.js.map