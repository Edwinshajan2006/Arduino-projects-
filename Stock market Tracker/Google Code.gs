
function doGet(e) {
  try {
    const symbol = e.parameter.symbol || "RELIANCE.NS";

    const url =
      "https://query1.finance.yahoo.com/v8/finance/chart/" +
      encodeURIComponent(symbol) +
      "?interval=1m&range=1d";

    const response = UrlFetchApp.fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0"
      },
      muteHttpExceptions: true
    });

    if (response.getResponseCode() !== 200) {
      throw new Error("Yahoo API error");
    }

    const data = JSON.parse(response.getContentText());
    const result = data.chart.result[0];
    const meta = result.meta;

    const price = meta.regularMarketPrice;
    const previous =
      meta.previousClose || meta.chartPreviousClose;

    const change = ((price - previous) / previous) * 100;

    const output = {
      symbol: symbol,
      price: price,
      change: change,
      currency: meta.currency
    };

    return ContentService
      .createTextOutput(JSON.stringify(output))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ error: error.message })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
