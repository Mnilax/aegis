import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import {existsSync} from 'node:fs'

const executablePath=[process.env.STEEL_BROWSER,'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(p=>p&&existsSync(p))
const browser=await chromium.launch({executablePath,headless:true,args:['--enable-webgl']})
try{
  const page=await browser.newPage({viewport:{width:1440,height:900}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(pathToFileURL(resolve('dist/AEGIS.html')).href)
  await page.locator('#start:not([disabled])').waitFor({timeout:120000})
  await page.locator('#compareSuits').click()
  assert.equal(await page.locator('#suitCompare').evaluate(d=>d.open),true)
  assert.equal(await page.locator('#compareResults .compare-row').count(),5)
  await page.selectOption('#compareSecond','2')
  const before=await page.locator('#compareFirst').inputValue()
  await page.locator('#swapCompare').click()
  assert.equal(await page.locator('#compareSecond').inputValue(),before)
  await page.keyboard.press('Escape')
  assert.equal(await page.locator('#suitCompare').evaluate(d=>d.open),false)
  assert.deepEqual(errors,[])
  console.log('Suit comparison browser checks passed')
}finally{await browser.close()}
