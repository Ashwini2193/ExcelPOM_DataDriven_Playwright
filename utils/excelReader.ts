import * as XLSX from 'xlsx'

export function getExcelData(filePath:string){
    const wb=XLSX.readFile('data/users.xlsx')

    const sheetname=wb.SheetNames[0]

    const sheet=wb.Sheets[sheetname]

    return XLSX.utils.sheet_to_json(sheet)
}