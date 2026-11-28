# Debugger Steps

## Breakpoint 1: Before the API request (`fetchData`)
**What it represents:** The last moment before the app contacts the Winnipeg Open Data API.
[paused line shows value of `term`]

![picture](ScreenShots/bp1.png)

## Breakpoint 2: After parsing the response (`handleSearch`)
**What it represents:** The JSON has been parsed into a JavaScript array and returned to the caller.
[`data` is an array of objects]

![picture](ScreenShots/bp2.png)

## Breakpoint 3: Updating the DOM (`renderTable`)
**What it represents:** Raw data becomes visible table rows.
[<tr> appended to <tbody> with data retrieved from the API]

![picture](ScreenShots/bp3.png)