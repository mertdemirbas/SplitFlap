import test from 'node:test';
import assert from 'node:assert/strict';
import {normalize,changes} from './splitflap.mjs';
test('fixed width padding',()=>assert.deepEqual(normalize('AB',4),['A','B',' ',' ']));
test('truncate',()=>assert.deepEqual(normalize('ABCDE',3),['A','B','C']));
test('Turkish characters',()=>assert.deepEqual(normalize('iğüş',4),['İ','Ğ','Ü','Ş']));
test('only changed cells',()=>assert.deepEqual(changes(['A','B'],['A','C']),[{index:1,from:'B',to:'C'}]));
test('invalid width',()=>assert.throws(()=>normalize('x',0),RangeError));
test('mismatch',()=>assert.throws(()=>changes([],['A']),RangeError));
