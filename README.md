# Amer Karim - Percentage and Finance

The percentage work of the maths course, and the money questions it turns into, as a working page:
percentage change, raising and lowering, simple and compound interest, depreciation, VAT both ways, profit
and loss, and splitting an amount in a ratio.

Every number on the page comes from `lib.js`, the same file the test suite runs.

## What it does

- **Percentage change**: the difference and the percentage of where it started, with the direction named,
  and a first value of zero refused because a percentage of it means nothing.
- **Raising and lowering** by a percentage, and a percentage of an amount.
- **Interest**: simple interest, the compound amount with the interest added any whole number of times a
  year (once a year gives 1210 on 1000 at 10 per cent over two years, monthly gives 1220.39), and what a
  value is worth after years of depreciation at a rate.
- **VAT**: added to a net price, and taken back out of a price that already includes it, so 100 at 14 per
  cent comes to 114 and 114 goes back to 100.
- **Profit and loss** as a percentage of the cost, named as a profit, a loss or break even.
- **Splitting in a ratio** to the piastre, with the rounding shared out so the shares add up to exactly the
  amount: 100 in the ratio 1:2:3 gives 16.67, 33.33 and 50.
- Refusals: a zero first value, a negative number of years, a fractional number of interest periods, a ratio
  list that is empty or holds a zero, and text that is not a number.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`. One test loads the file in a bare context with no module and asserts the global the page
calls exists.

## Files

- `lib.js` - the percentages, the interest, the tax, the profit and the ratio split, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/percentage.test.mjs` - the suite.

## License

MIT, Amer Karim.