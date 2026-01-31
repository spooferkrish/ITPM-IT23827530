import { test, expect } from '@playwright/test';

// Define the structure for our test data
interface TransliterationCase {
  id: string;
  input: string;
  expected: string;
}

const testData: TransliterationCase[] = [
  { id: "Pos_Fun_0001", input: "unakku epdi irukku", expected: "test" },
  { id: "Pos_Fun_0002_1", input: "naan indru vara maaten", expected: "test" },
  { id: "Pos_Fun_0002_2", input: "amma samayal panraanga", expected: "test" },
  { id: "Pos_Fun_0003", input: "nee saaptiyaa", expected: "test" },
  { id: "Pos_Fun_0004", input: "phone eduthu vaa", expected: "test" },
  { id: "Pos_Fun_0005", input: "enakku puriyavillai", expected: "test" },
  { id: "Pos_Fun_0006", input: "konjam wait pannunga", expected: "test" },
  { id: "Pos_Fun_0007", input: "naangal netru kovil ponom", expected: "test" },
  { id: "Pos_Fun_0008", input: "avan naalai call pannuvan", expected: "test" },
  { id: "Pos_Fun_0009", input: "aval naalai varuvaal", expected: "test" },
  { id: "Pos_Fun_0010", input: "mazhai vanthuvittadhu", expected: "test" },
  { id: "Pos_Fun_0011", input: "naan padikirean", expected: "test" },
  { id: "Pos_Fun_0012", input: "nee sonnal naan varuven", expected: "test" },
  { id: "Pos_Fun_0013", input: "maanavargal vilaiyaadugiraargal", expected: "test" },
  { id: "Pos_Fun_0014", input: "enakku nandraaga pasikkiradhu", expected: "test" },
  { id: "Pos_Fun_0015", input: "neengal ennodu vara mudiyuma", expected: "test" },
  { id: "Pos_Fun_0016", input: "enakuriya urimaiyai tharavum", expected: "test" },
  { id: "Pos_Fun_0017", input: "naangal tharpodhu enna seivadhu", expected: "test" },
  { id: "Pos_Fun_0018", input: "aasiriyargal paadasaalaikku sendraargal", expected: "test" },
  { id: "Pos_Fun_0019", input: "amma enakku intha paadathai solli thaarungal", expected: "test" },
  { id: "Pos_Fun_0020", input: "aval padam paarkka pogiraal", expected: "test" },
  { id: "Pos_Fun_0021", input: "enadhu maama irandhu vittaar", expected: "test" },
  { id: "Pos_Fun_0022", input: "meeting 10 30 AM irukku", expected: "test" },
  { id: "Pos_Fun_0023", input: "maalai nerathil veettirkku vandha piragu naalai ulla theervirkkaaga amaithiyaaga utkaarnthu meendum paadangalai marupariseelanai seidhen", expected: "test" },
  { id: "Pos_Fun_0024", input: "indru morning naan college ponen", expected: "test" },
  { id: "Pos_Fun_0025", input: "ulagathin kadaisi naal indru", expected: "test" },
  { id: "Pos_Fun_0026", input: "naan office pogamatten", expected: "test" },
  { id: "Pos_Fun_0027", input: "romba nalla irukku", expected: "test" },
  { id: "Pos_Fun_0028", input: "bus late innaiku", expected: "test" },
  { id: "Pos_Fun_0029", input: "thayavu seidhu msg anuppu", expected: "test" },
  { id: "Pos_Fun_0030", input: "naangal innaiku market poga maatom", expected: "test" },
  { id: "Pos_Fun_0031", input: "nalla irukku", expected: "test" },
  { id: "Pos_Fun_0032", input: "naan today office pogiren", expected: "test" },
  { id: "Pos_Fun_0033", input: "melathiga thagavalgalukku www site com la irukku", expected: "test" },
  { id: "Pos_Fun_0034", input: "CPU slow aa irukku", expected: "test" },
  { id: "Pos_Fun_0035", input: "police sevai ilakkam 191", expected: "test" },
  { id: "Pos_UI_0001", input: "nee eppo varuvay", expected: "test" }
];

test.describe('Tamil Transliteration Suite', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://tamil.changathi.com/', { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForLoadState('domcontentloaded');
  });

  for (const data of testData) {
    test('Verify ' + data.id + ': ' + data.input, async ({ page }) => {
      const inputBox = page.locator('#transliterateTextarea');
      
      await expect(inputBox).toBeVisible({ timeout: 10000 });
      await inputBox.click();
      await inputBox.clear();

      await inputBox.pressSequentially(data.input, { delay: 80 });
      await page.keyboard.press('Space');
      await page.waitForTimeout(2000);

      const actualValue = await inputBox.inputValue();
      
      console.log('\n========================================');
      console.log('ID: ' + data.id);
      console.log('Input (Thanglish): ' + data.input);
      console.log('Output (Tamil): ' + actualValue.trim());
      console.log('========================================\n');

      const hasTamil = /[\u0B80-\u0BFF]/.test(actualValue);
      expect(hasTamil, 'Input "' + data.input + '" failed to produce Tamil characters.').toBe(true);
      expect(actualValue.trim().length).toBeGreaterThan(0);
    });
  }
});

test.describe('UI Tests - Real-time Conversion', () => {
  
  test('Pos_UI_0001 - Tamil output updates automatically in real-time', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/', { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForLoadState('domcontentloaded');
    
    const inputBox = page.locator('#transliterateTextarea');
    await expect(inputBox).toBeVisible({ timeout: 10000 });
    await inputBox.click();
    await inputBox.clear();

    const input = 'nee eppo varuvay';
    
    await inputBox.pressSequentially(input, { delay: 100 });
    await page.keyboard.press('Space');
    await page.waitForTimeout(2000);
    
    const actualValue = await inputBox.inputValue();
    
    console.log('\n========================================');
    console.log('UI TEST: Pos_UI_0001 - Real-time Conversion');
    console.log('Input (Thanglish): ' + input);
    console.log('Actual (Tamil): ' + actualValue.trim());
    console.log('========================================\n');

    const hasTamil = /[\u0B80-\u0BFF]/.test(actualValue);
    expect(hasTamil).toBe(true);
    expect(actualValue.trim().length).toBeGreaterThan(0);
  });
});
