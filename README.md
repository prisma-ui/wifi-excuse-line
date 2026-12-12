# The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping

[![make.fun · u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/prisma-ui/wifi-excuse-line/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/prisma-ui/wifi-excuse-line/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)

An entry for the make.fun [The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef) bounty.

`main.ts` (Node 22, stdlib only) writes one funny line — the excuse the Wi-Fi gave for dropping the connection, in the router's own voice — to `/output/entry.txt`:

> I didn't drop the connection, I blinked. Fourteen devices, a screaming microwave — and you only look at me when I stop.

The drop is reframed as a blink — one human moment from a box whose light never stops — and the router's grievance is one every user recognises: it only gets looked at when it stops. A length guard in the program fails loudly instead of shipping an entry outside the 200-character cap.

## Run

```sh
node main.ts /input /output
cat /output/entry.txt
```
