import assert from 'node:assert/strict'
import {flightComparison} from '../src/suit-compare.js'

const metrics=flightComparison({cruise:35,boost:102,charge:.165,run:6.9,sprint:12.6})
assert.deepEqual(metrics.map(row=>row[1]),[126,367,6.1,24.8,45.4])
assert.deepEqual(metrics.map(row=>row[2]),['km/h','km/h','s','km/h','km/h'])
console.log('Suit comparison flight metrics passed')
