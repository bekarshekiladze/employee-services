export const formatDate = (input) => {
    let date;
    if (typeof input === "number") {
        date = new Date(input);
    }
    else if (typeof input === "object" &&
        input.day != null &&
        input.month != null &&
        input.year != null) {
        const { day, month, year } = input;
        date = new Date(year, month - 1, day);
    }
    else {
        throw new Error("Invalid date input");
    }
    return date.toLocaleDateString("en", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};
//# sourceMappingURL=formatDate.js.map