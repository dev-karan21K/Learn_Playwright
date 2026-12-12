import test, { expect } from "@playwright/test";

test('validate product table', async({page}) => {
    await page.goto('https://sdetqa.vercel.app/autoplay')

    // functional validations
    const table = page.locator('table').first()
    const headers = table.locator('thead th')
    const rows = table.locator('tbody tr')

    console.log('table rows==>', await rows.count());
    console.log('table headers==>', await headers.count());

    await expect(headers).toHaveCount(5)
    await expect(rows).toHaveCount(4)

    const thirdRowCells = rows.nth(2).locator('td')
    console.log('Third row data:', await thirdRowCells.allTextContents());
    await expect(thirdRowCells).toHaveText(['Keyboard','Electronics','$79','0','Out of Stock'])

    const tableData:string[][] = []
    const rowCount = await rows.count()

    for(let r=0; r<rowCount; r++){
        const cellvalues = await rows.nth(r).locator('td').allInnerTexts()
        tableData.push(cellvalues)
        console.log(`Row ${r + 1}:`, cellvalues);
    }
    console.log('particular row:', tableData[1]);


    const productNames = []
    for(let r=0; r<tableData.length; r++){
        // console.log(tableData[r][0]);
        productNames.push(tableData[r][0])
    }
    console.log('productNames==>',productNames);
    expect(productNames).toEqual([ 'Laptop', 'Mouse', 'Keyboard', 'Monitor' ])

    // print products where stock is 0
    const outOfStock = []
    for(let r=0; r<tableData.length; r++){
        if(tableData[r][3]==='0'){
            outOfStock.push(tableData[r][0])
        }
    }
    expect(outOfStock).toEqual(['Keyboard'])

    // print products where status -> In Stock
    const inStock = []
    for(let r=0; r<tableData.length; r++){
        if(tableData[r][4]==='In Stock'){
            inStock.push(tableData[r][0])
        }
    }
    console.log('instock==>',inStock)
    expect(inStock).toEqual(['Laptop', 'Mouse', 'Monitor' ])

    // count numer of product instock and outofstock
    expect(outOfStock.length).toBe(1)
    expect(inStock.length).toBe(3)

    // Get price of specific product
    let mousePrice;
    for(let r=0; r<tableData.length; r++){
        if(tableData[r][0]==='Mouse'){
            mousePrice = tableData[r][2]
            break
        }
    }
    console.log('mouseprice==>',mousePrice);
    expect(mousePrice).toBe('$29')


    // Data processing
    // calculate total price
    let totalPrice = 0;
    for(let r=0; r<tableData.length; r++){
        totalPrice += Number(tableData[r][2].replace('$',''))
    }
    expect(totalPrice).toBe(1456)
})