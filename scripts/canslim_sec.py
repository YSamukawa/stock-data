"""Refresh public GAAP metrics for the index universe. No portfolio information."""
import csv
import io
import json
import math
import time
from datetime import date, datetime, timezone
from pathlib import Path
from urllib.request import urlopen, Request
from urllib.error import HTTPError

ROOT = Path(__file__).resolve().parent.parent / "data"
SEC = "https://data.sec.gov/api/xbrl/"
HEADER = {"User-Agent": "StockData financial ratios (https://github.com/YSamukawa/stock-data/issues)"}
EPS, NET, EQUITY = "EarningsPerShareDiluted", "NetIncomeLoss", "StockholdersEquity"
REV = ["RevenueFromContractWithCustomerExcludingAssessedTax", "Revenues", "SalesRevenueNet"]


def read(url):
    for attempt in range(3):
        time.sleep(0.4)
        try:
            with urlopen(Request(url, headers=HEADER), timeout=40) as response:
                return json.load(response)
        except HTTPError as exc:
            if exc.code == 404:
                return {}
            if exc.code in (403, 429):
                raise
        except (TimeoutError, OSError):
            pass
        time.sleep(4 * (attempt + 1))
    return {}


def metrics(cik, facts, today):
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
    result = dict(period=end.isoformat(), source=f"{SEC}companyfacts/CIK{cik:010d}.json")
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


def main():
    prices = json.loads((ROOT / "canslim.json").read_text())["stocks"]
    url = "https://raw.githubusercontent.com/datasets/s-and-p-500-companies/main/data/constituents.csv"
    with urlopen(Request(url, headers=HEADER), timeout=45) as response:
        listing = list(csv.DictReader(io.TextIOWrapper(response, encoding="utf-8-sig")))
    companies = {x["Symbol"].replace(".", "-"): int(x["CIK"]) for x in listing
                 if x["Symbol"].replace(".", "-") in prices and x["CIK"].isdigit()}
    if len(companies) < 0.8 * len(prices):
        raise RuntimeError("No valid constituent mapping")
    today = datetime.now(timezone.utc).date()
    tables = {cik: {} for cik in companies.values()}

    def collect(key, period, unit):
        denom = "USD-per-shares" if key == EPS else "USD"
        data = read(f"{SEC}frames/us-gaap/{key}/{denom}/{period}.json")
        for row in data.get("data", []):
            cik = int(row["cik"])
            if cik in tables:
                tables[cik].setdefault((key,unit),[]).append(row)
    now = today.year * 4 + (today.month - 1) // 3
    for number in range(now, now - 9, -1):
        period = f"CY{number//4}Q{number%4+1}"
        for tag in [EPS, *REV]:
            collect(tag, period, "q")
        collect(EQUITY, period+"I", "i")
    for year in range(today.year, today.year-6, -1):
        collect(EPS, f"CY{year}", "y")
        if today.year-year <= 2:
            collect(NET, f"CY{year}", "y")
    out = {}
    for symbol, cik in companies.items():
        m = metrics(cik,tables[cik],today)
        if m:
            out[symbol] = m
    if len(out) < 0.55 * len(prices):
        raise RuntimeError("Insufficient SEC coverage. Prior data retained.")
    print("SEC quarterly data:",len(out))
    (ROOT / "canslim-sec.json").write_text(json.dumps({"version":1,"asOf":today.isoformat(),"stocks":out},sort_keys=True,separators=(",",":")))


if __name__ == "__main__":
    main()
