"""Refresh US stock financial metrics using the same Yahoo feed as the price workflow."""
import json
import math
import re
import time
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "data"
EPS, NET, EQUITY = "DilutedEPS", "NetIncome", "StockholdersEquity"
REV = ["TotalRevenue"]
def metrics(symbol, facts, today):
    def series(keys, unit):
        items = {}
        for k in keys:
            for row in facts.get((k, unit), []):
                end = date.fromisoformat(row["end"])
                if end <= today and math.isfinite(row["val"]):
                    items.setdefault(end, row["val"])
        return items

    def prior(xs, end, n=1):
        return next((v for d, v in xs.items() if abs((end - d).days - n * 365.25) < 16), None)

    q = series([EPS], "q")
    if not q:
        return {}
    end = max(q)
    if (today - end).days > 205:
        return {}
    result = dict(period=end.isoformat(), source=f"https://finance.yahoo.com/quote/{symbol}/financials/")
    for name, xs in (("qEpsGrowth", q), ("qRevGrowth", series(REV, "q"))):
        base = prior(xs, end)
        if end in xs and base is not None and base > 0:
            result[name] = round(100 * (xs[end] / base - 1), 4)
    annual = series([EPS], "y")
    if annual and 0 <= (end - max(annual)).days < 365:
        yr = max(annual)
        base = prior(annual, yr, 3)
        if base and base > 0 and annual[yr] > 0:
            result["aEpsGrowth"] = round(100 * ((annual[yr] / base) ** (1/3) - 1), 3)
        eq = series([EQUITY], "i")
        net = series([NET], "y")
        start = prior(eq, yr)
        if yr in net and eq.get(yr, 0) > 0 and start and start > 0:
            result["roe"] = round(200 * net[yr] / (start + eq[yr]), 2)
        if yr == end:
            result["epsTtm"] = annual[yr]
    dates = sorted(q, reverse=True)[:4]
    if len(dates) == 4 and all(70 < (a-b).days < 110 for a,b in zip(dates, dates[1:])):
        result["epsTtm"] = round(sum(q[d] for d in dates), 3)
    return result



def fetch_one(symbol):
    from yfinance import Ticker
    today = datetime.now(timezone.utc)
    fields = {"quarterlyDilutedEPS": (EPS, "q"), "quarterlyTotalRevenue": (REV[0], "q"),
              "annualDilutedEPS": (EPS, "y"), "annualStockholdersEquity": (EQUITY, "i"),
              "annualNetIncome": (NET, "y")}
    start = int(today.timestamp()) - 6 * 366 * 86400
    url = (f"https://query2.finance.yahoo.com/ws/fundamentals-timeseries/v1/finance/timeseries/{symbol}"
           f"?symbol={symbol}&type={','.join(fields)}&period1={start}&period2={int(today.timestamp())}")
    facts = {}
    time.sleep(0.5)
    try:
        response = Ticker(symbol)._data.cache_get(url=url, timeout=15)
        response.raise_for_status()
        for series in response.json()["timeseries"]["result"]:
            for key, field in fields.items():
                for point in series.get(key) or []:
                    if not point or point.get("currencyCode", "USD") != "USD":
                        continue
                    value = (point.get("reportedValue") or {}).get("raw")
                    if isinstance(value, (int, float)) and point.get("asOfDate"):
                        facts.setdefault(field, []).append({"end":point["asOfDate"], "val":value})
        return metrics(symbol, facts, today.date())
    except Exception as exc:
        if symbol in ("AAPL", "MSFT", "MU"):
            print(symbol, type(exc).__name__, flush=True)
        return {}


def main():
    prices = json.loads((ROOT / "canslim.json").read_text())["stocks"]
    symbols = sorted(s for s in prices if re.fullmatch(r"[A-Z][A-Z0-9.-]{0,13}", s))
    path = ROOT / "canslim-financials.json"
    old = json.loads(path.read_text())["stocks"] if path.exists() else {}
    out = {s:v for s,v in old.items() if s in symbols}
    # Verify the data source before continuing to the full universe.
    sample = [s for s in ("MSFT","AAPL","MU","GOOG","NVDA") if s in symbols]
    order = sample + [s for s in symbols if s not in sample]
    good = 0
    with ThreadPoolExecutor(max_workers=3) as pool:
        for i in range(0, len(order), 20):
            for symbol, result in zip(order[i:i+20], pool.map(fetch_one, order[i:i+20])):
                if not result:
                    continue
                good += 1
                if out.get(symbol,{}).get("period","") <= result["period"]:
                    out[symbol] = result
            print("Reports read:", good, flush=True)
            if not good:
                raise RuntimeError("Provider unavailable. Existing data retained.")
    if len(out) < 0.55 * len(prices):
        raise RuntimeError("Insufficient coverage. Existing data retained.")
    path.write_text(json.dumps({"version":1, "asOf":datetime.now(timezone.utc).date().isoformat(),
                                "stocks":out},sort_keys=True,separators=(",",":")))


if __name__ == "__main__":
    main()
