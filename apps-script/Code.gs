var SHEET_ID = '1Eajxq41kT8OfxlwPMvWK9qXY7tEkklH860lm9IqTZpg';
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index').setTitle('環台企業集團｜會議室使用現況');
}
function getBoardState(key) {
  try {
    var expected = PropertiesService.getScriptProperties().getProperty('READ_KEY');
    if (!expected || typeof key !== 'string' || key !== expected) return {success:false,error:'Access denied'};
    var rows = SpreadsheetApp.openById(SHEET_ID).getSheetByName('工作表1').getRange('A2:B52').getValues();
    var data = {};
    for (var i=0;i<rows.length;i++) data[rows[i][0]]=rows[i][1];
    return {success:true,data:data,updatedAt:new Date().toISOString()};
  } catch(e) { return {success:false,error:'Read failed'}; }
}