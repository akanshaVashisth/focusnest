import assert from 'node:assert/strict';
import { freshTimer, remainingAt, startTimer, pauseTimer, formatTime, stats, nextMode, minutes } from '../lib/timer.ts';
import { binauralFrequencies } from '../lib/audio.ts';
const t=startTimer(freshTimer('focus'),1000);assert.equal(remainingAt(t,61000),1440);assert.equal(remainingAt(t,9e6),0);
const paused=pauseTimer(startTimer(freshTimer('focus',1),1000),21000);assert.equal(paused.remaining,40);assert.equal(remainingAt(paused,99000),40);assert.equal(remainingAt(startTimer(paused,100000),110000),30);
assert.equal(formatTime(5),'00:05');assert.equal(minutes(999),180);assert.equal(minutes(-1),1);assert.equal(nextMode('focus',4),'long');assert.equal(nextMode('focus',1),'short');assert.equal(nextMode('short',4),'focus');
const now=new Date(2026,11,26,12).getTime();assert.deepEqual(stats([{id:'1',completedAt:now,minutes:25,intention:''},{id:'2',completedAt:new Date(2026,11,25,12).getTime(),minutes:50,intention:''}],now),{minutes:25,sessions:1,streak:2});assert.equal(binauralFrequencies.right-binauralFrequencies.left,40);console.log('All 6 timer/audio smoke checks passed');
