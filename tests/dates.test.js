const assert = require('node:assert/strict')
const { execFileSync } = require('node:child_process')
const test = require('node:test')

const filter = require.resolve('../src/filters/dateFilter.js')
const { episodes } = require('../src/data/episodes.json')

const shown = (date, TZ) =>
    execFileSync(process.execPath, ['-p', `require(${JSON.stringify(filter)})(${JSON.stringify(date)})`], {
        env: { ...process.env, TZ },
    }).toString().trim()

test('a date shows as the day it names, wherever the site is built', () => {
    for (const TZ of ['UTC', 'America/New_York', 'Asia/Tokyo']) {
        assert.equal(shown('2026-06-30', TZ), 'June 30, 2026')
        assert.equal(shown('2025-12-31', TZ), 'December 31, 2025')
    }
})

test('every episode date is a real day written as YYYY-MM-DD', () => {
    for (const { title, date } of episodes) {
        assert.match(date, /^\d{4}-\d{2}-\d{2}$/, title)
        assert.equal(new Date(date).toISOString().slice(0, 10), date, title)
    }
})
