module.exports = function dateFilter(value) {
    const dateObject = new Date(value)

    const months = [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December'
    ]
    // Dates are stored as plain days, which JavaScript reads as midnight UTC.
    return `${
        months[dateObject.getUTCMonth()]
    } ${dateObject.getUTCDate()}, ${dateObject.getUTCFullYear()}`
}
