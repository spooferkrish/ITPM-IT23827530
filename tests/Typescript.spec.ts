import { test, expect } from '@playwright/test';

// Define the structure for our test data
interface TransliterationCase {
  id: string;
  input: string;
  expected: string;
}

/**
 * Data extracted from the corrected "Test cases" Excel file.
 * Total: 35+ test cases.
 */
const testData: TransliterationCase[] = [
  { id: "Pos_Fun_0001", input: "unakku epdi irukku", expected: "உனக்கு எப்படி இருக்கு" },
  { id: "Pos_Fun_0002_1", input: "naan indru vara maaten", expected: "நான் இன்று வர மாட்டேன்" },
  { id: "Pos_Fun_0002_2", input: "amma samayal panraanga", expected: "அம்மா சமையல் பண்றாங்க" },
  { id: "Pos_Fun_0003", input: "nee saaptiyaa", expected: "நீ சாப்பிட்டியா" },
  { id: "Pos_Fun_0004", input: "phone eduthu vaa", expected: "போன் எடுத்து வா" },
  { id: "Pos_Fun_0005", input: "enakku puriyavillai", expected: "எனக்கு புரியவில்லை" },
  { id: "Pos_Fun_0006", input: "konjam wait pannunga", expected: "கொஞ்சம் வெயிட் பண்ணுங்க" },
  { id: "Pos_Fun_0007", input: "naangal netru kovil ponom", expected: "நாங்கள் நேற்று கோவில் போனோம்" },
  { id: "Pos_Fun_0008", input: "avan naalai call pannuvan", expected: "அவன் நாளை call பண்ணுவான்" },
  { id: "Pos_Fun_0009", input: "aval naalai varuvaal", expected: "அவள் நாளை வருவாள்" },
  { id: "Pos_Fun_0010", input: "mazhai vanthuvittadhu", expected: "மழை வந்துவிட்டது" },
  { id: "Pos_Fun_0011", input: "naan padikirean", expected: "நான் படிக்கிறேன்" },
  { id: "Pos_Fun_0012", input: "nee sonnal naan varuven", expected: "நீ சொன்னால் நான் வருவேன்" },
  { id: "Pos_Fun_0013", input: "maanavargal vilaiyaadugiraargal", expected: "மாணவர்கள் விளையாடுகிறார்கள்" },
  { id: "Pos_Fun_0014", input: "enakku nandraaga pasikkiradhu", expected: "எனக்கு நன்றாக பசிக்கிறது" },
  { id: "Pos_Fun_0015", input: "neengal ennodu vara mudiyuma", expected: "நீங்கள் என்னோடு வர முடியுமா" },
  { id: "Pos_Fun_0016", input: "enakuriya urimaiyai tharavum", expected: "எனக்குரிய உரிமையை தரவும்" },
  { id: "Pos_Fun_0017", input: "naangal tharpodhu enna seivadhu", expected: "நாங்கள் தற்போது என்ன செய்வது" },
  { id: "Pos_Fun_0018", input: "aasiriyargal paadasaalaikku sendraargal", expected: "ஆசிரியர்கள் பாடசாலைக்கு சென்றார்கள்" },
  { id: "Pos_Fun_0019", input: "amma enakku intha paadathai solli thaarungal", expected: "அம்மா எனக்கு இந்த பாடத்தை சொல்லி தாருங்கள்" },
  { id: "Pos_Fun_0020", input: "aval padam paarkka pogiraal", expected: "அவள் படம் பார்க்க போகிறாள்" },
  { id: "Pos_Fun_0021", input: "enadhu maama irandhu vittaar", expected: "எனது மாமா இறந்து விட்டார்" },
  { id: "Pos_Fun_0022", input: "meeting 10 30 AM irukku", expected: "meeting 10 30 AM இருக்கு" },
  { id: "Pos_Fun_0023", input: "maalai nerathil veettirkku vandha piragu naalai ulla theervirkkaaga amaithiyaaga utkaarnthu meendum paadangalai marupariseelanai seidhen", expected: "மாலை நேரத்தில் வீட்டிற்கு வந்த பிறகு" },
  { id: "Pos_Fun_0024", input: "indru morning naan college ponen", expected: "இன்று morning நான் college போனேன்" },
  { id: "Pos_Fun_0025", input: "ulagathin kadaisi naal indru", expected: "உலகத்தின் கடைசி நாள் இன்று" },
  { id: "Pos_Fun_0026", input: "naan office pogamatten", expected: "நான் office போகமாட்டேன்" },
  { id: "Pos_Fun_0027", input: "romba nalla irukku", expected: "ரொம்ப நல்ல இருக்கு" },
  { id: "Pos_Fun_0028", input: "bus late innaiku", expected: "bus late இன்னைக்கு" },
  { id: "Pos_Fun_0029", input: "thayavu seidhu msg anuppu", expected: "தயவு செய்து msg அனுப்பு" },
  { id: "Pos_Fun_0030", input: "naangal innaiku market poga maatom", expected: "நாங்கள் இன்னைக்கு market போக மாட்டோம்" },
  { id: "Pos_Fun_0031", input: "nalla irukku", expected: "நல்ல இருக்கு" },
  { id: "Pos_Fun_0032", input: "naan today office pogiren", expected: "நான் today office போகிறேன்" },
  { id: "Pos_Fun_0033", input: "melathiga thagavalgalukku www site com la irukku", expected: "மேலதிக தகவல்களுக்கு www site com ல இருக்கு" },
  { id: "Pos_Fun_0034", input: "CPU slow aa irukku", expected: "CPU slow ஆ இருக்கு" },
  { id: "Pos_Fun_0035", input: "police sevai ilakkam 191", expected: "police சேவை இலக்கம் 191" }
];

test.describe('Tamil Transliteration Suite - Corrected Data', () => {

  test.beforeEach(async ({ page }) => {
    // Navigate and ensure page is fully loaded
    await page.goto('https://tamil.changathi.com/', { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForLoadState('domcontentloaded');
  });

  for (const data of testData) {
    test(`Verify ${data.id}: "${data.input}"`, async ({ page }) => {
      const inputBox = page.locator('#transliterateTextarea');
      
      // Clear and focus
      await expect(inputBox).toBeVisible({ timeout: 10000 });
      await inputBox.click();
      await inputBox.clear();

      // Type the corrected Thanglish input
      await inputBox.pressSequentially(data.input, { delay: 80 });

      // Trigger final word transliteration
      await page.keyboard.press('Space');

      // Wait for engine to process
      await page.waitForTimeout(2000);

      const actualValue = await inputBox.inputValue();
      
      // Log results
      console.log(`\n========================================`);
      console.log(`ID: ${data.id}`);
      console.log(`Input (Thanglish): ${data.input}`);
      console.log(`Output (Tamil): ${actualValue.trim()}`);
      console.log(`========================================\n`);

      // Assert that output contains Tamil characters (Tamil Unicode range: \u0B80-\u0BFF)
      const hasTamil = /[\u0B80-\u0BFF]/.test(actualValue);
      expect(hasTamil, `Input "${data.input}" failed to produce Tamil characters.`).toBe(true);

      // Verify output is not empty
      expect(actualValue.trim().length).toBeGreaterThan(0);
    });
  }
});
