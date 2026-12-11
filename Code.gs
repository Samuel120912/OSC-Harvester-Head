const SHEET_NAME = "Form";
const HEADERS = ["NAMA","TANGGAL","OBSERVER","SN/No. Unit","Pit","Lokasi","OPERATOR","UNIT KOMPETENSI","ITEMS","RULE OF THUMB","Pass 1","Pass 2","Pass 3","Pass 4","Pass 5","Pass 6","Pass 7","Pass 8","Pass 9","COUNT","RESULT","SUGGEST IMPROVEMENT","Catatan Operator"];

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);

    const rows = (payload.items || []).map(item => [
      payload.nama || "", payload.tanggal || "", payload.observer || "",
      payload.sn || "", payload.pit || "", payload.lokasi || "", payload.operator || "",
      item.unitKompetensi || "", item.items || "", item.correctiveAction || "",
      ...(item.passes || []).slice(0,9).map(v => v === "-" ? "" : v),
      item.count || 0, item.result || "", item.suggestImprovement || "", item.catatanOperator || ""
    ]);
    if (rows.length) sheet.getRange(sheet.getLastRow()+1, 1, rows.length, HEADERS.length).setValues(rows);
    return ContentService.createTextOutput(JSON.stringify({status:"success",savedRows:rows.length}))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({status:"error",message:String(err)}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
