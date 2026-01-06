/*tag#id
tag.class
tag[attribute=value]
tag.class[attribute=value]
tag is optional
page.locator(css/xpath)

in CSS selector 

to write absolute CSS we have to use >

indexing in css

html>body>div:nth-child(2)
html>body>div:first-child
html>body>div:last-child

//methods

p[id^=ma] - starts with
p[id$='2'] - ends with
p[class*='ai'] - contains
p[class='main][id='para1'] - and
p[class='main']:not([id='para3']) - or
p:not([class='main']):not([class='main'])





*/

import {test,expect,Locator} from '@playwright/test'
import { time } from 'node:console';
import { TIMEOUT } from 'node:dns';

test("verify css selector",async({page})=>{

    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator("input.search-box-text").fill("laptop")
    await page.locator("input.search-box-button").click()

    


})