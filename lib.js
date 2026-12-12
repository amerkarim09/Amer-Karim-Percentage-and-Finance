// Amer Karim Percentage and Finance - percentages, interest, depreciation, VAT, ratios and profit (no DOM)
(function (root) {
  'use strict';

  function num(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error(name + ' لازم يكون رقم');
    return n;
  }

  function positive(v, name) {
    var n = num(v, name);
    if (n <= 0) throw new Error(name + ' لازم يكون أكبر من صفر');
    return n;
  }

  function percentOf(amount, pct) {
    return num(amount, 'المقدار') * num(pct, 'النسبة') / 100;
  }

  // The change from one value to another, in figures and as a percentage of where it started.
  function percentChange(from, to) {
    var a = num(from, 'القيمة الأولى');
    if (a === 0) throw new Error('القيمة الأولى مش ممكن تكون صفر');
    var b = num(to, 'القيمة التانية');
    var change = b - a;
    return {
      change: change,
      percent: change / Math.abs(a) * 100,
      direction: change > 0 ? 'increase' : (change < 0 ? 'decrease' : 'no change')
    };
  }

  function increase(amount, pct) {
    return num(amount, 'المقدار') * (1 + num(pct, 'النسبة') / 100);
  }

  function decrease(amount, pct) {
    return num(amount, 'المقدار') * (1 - num(pct, 'النسبة') / 100);
  }

  function simpleInterest(principal, ratePct, years) {
    return positive(principal, 'المبلغ') * num(ratePct, 'الفائدة') / 100 * num(years, 'عدد السنين');
  }

  // Compound amount, with the interest added n times a year.
  function compound(principal, ratePct, years, timesPerYear) {
    var p = positive(principal, 'المبلغ');
    var r = num(ratePct, 'الفائدة') / 100;
    var t = num(years, 'عدد السنين');
    var n = timesPerYear === undefined ? 1 : positive(timesPerYear, 'عدد المرات في السنة');
    if (Math.floor(n) !== n) throw new Error('عدد المرات في السنة لازم يكون رقم صحيح');
    if (t < 0) throw new Error('عدد السنين مش ممكن يكون سالب');
    return p * Math.pow(1 + r / n, n * t);
  }

  // What something worth a value today is worth after years of depreciation at this rate.
  function depreciation(value, ratePct, years) {
    var v = positive(value, 'القيمة');
    var r = num(ratePct, 'نسبة الإهلاك') / 100;
    var t = num(years, 'عدد السنين');
    if (t < 0) throw new Error('عدد السنين مش ممكن يكون سالب');
    return v * Math.pow(1 - r, t);
  }

  // VAT added to a net price.
  function vatOn(net, ratePct) {
    var n = num(net, 'السعر قبل الضريبة');
    var v = percentOf(n, ratePct);
    return { net: n, vat: v, gross: n + v };
  }

  // The net price behind a price that already includes the tax.
  function vatFromGross(gross, ratePct) {
    var g = num(gross, 'السعر بعد الضريبة');
    var r = num(ratePct, 'نسبة الضريبة') / 100;
    if (r <= -1) throw new Error('نسبة الضريبة مش صحيحة');
    var net = g / (1 + r);
    return { net: net, vat: g - net, gross: g };
  }

  function profitLoss(cost, selling) {
    var c = positive(cost, 'التكلفة');
    var s = num(selling, 'سعر البيع');
    var profit = s - c;
    return {
      profit: profit,
      percent: profit / c * 100,
      kind: profit > 0 ? 'profit' : (profit < 0 ? 'loss' : 'break even')
    };
  }

  // An amount split in a ratio, to the piastre, so the shares add up to exactly the amount.
  function splitByRatio(amount, ratios) {
    var total = num(amount, 'المبلغ');
    if (!Array.isArray(ratios) || ratios.length === 0) throw new Error('اكتب نسب القسمة');
    var parts = ratios.map(function (r, i) {
      var n = Number(r);
      if (!isFinite(n) || n <= 0) throw new Error('النسبة ' + (i + 1) + ' لازم تكون أكبر من صفر');
      return n;
    });
    var sum = parts.reduce(function (a, b) { return a + b; }, 0);
    var cents = Math.round(total * 100);
    var exact = parts.map(function (p) { return cents * p / sum; });
    var floors = exact.map(function (v) { return Math.floor(v); });
    var left = cents - floors.reduce(function (a, b) { return a + b; }, 0);
    var order = exact.map(function (v, i) { return { i: i, frac: v - Math.floor(v) }; })
      .sort(function (a, b) { return b.frac - a.frac || a.i - b.i; });
    var shares = floors.slice();
    for (var k = 0; k < left; k++) shares[order[k % order.length].i] += 1;
    return {
      amount: total,
      shares: shares.map(function (c) { return c / 100; }),
      totalShared: shares.reduce(function (a, b) { return a + b; }, 0) / 100
    };
  }

  var api = {
    percentOf: percentOf,
    percentChange: percentChange,
    increase: increase,
    decrease: decrease,
    simpleInterest: simpleInterest,
    compound: compound,
    depreciation: depreciation,
    vatOn: vatOn,
    vatFromGross: vatFromGross,
    profitLoss: profitLoss,
    splitByRatio: splitByRatio
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.PercentageAndFinance = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);