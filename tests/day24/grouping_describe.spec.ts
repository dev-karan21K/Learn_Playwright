import test from '@playwright/test';



test.describe('Group1', () => {
    test('Test1', async() => {
        console.log('this is test 1');
    })

    test('Test2', async() => {
        console.log('this is test 2');
    })
})

test.describe('Group2', () => {
    test('Test3', async() => {
        console.log('this is test 3');
    })

    test('Test4', async() => {
        console.log('this is test 4');
    })
})

// nested groups
test.describe('E-Commerce', () => {
    test.describe('Group1', () => {
        test('Test1', async() => {
            console.log('this is test 1');
        })

        test('Test2', async() => {
            console.log('this is test 2');
        })
    })

    test.describe('Group2', () => {
        test('Test3', async() => {
            console.log('this is test 3');
        })

        test('Test4', async() => {
            console.log('this is test 4');
        })
    })
})


test.describe.serial('Another Group', () => {
    test('Test1', async() => {
        console.log('this is test 1');
    })

    test('Test2', async() => {
        console.log('this is test 2');
    })
})



// npx playwright test tests/day24/grouping_describe.spec.ts --grep "Group1"