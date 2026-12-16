# Hallmark check

Hallmark 0 FAIL, 0 REFLEX, 5 WARN, 0 waived, 0 notes · render: ran · lang: uk

render tier: 5 screenshots in C:\Users\aser3\veon-work\veon-prichaldom\site\.hallmark\shots (1280x800, 1440x900, 1920x1080 folds; 1440 and 375 full pages)

| Grade | Gate | Where | Evidence | Fix |
|---|---|---|---|---|
| WARN | 25 | src\styles\home.css:220 | measure 14ch on .banya__body .h2 (45-75ch range) | Set prose measure between 45 and 75ch; a one-sentence lede or caption from 28ch |
| WARN | 49 | src\components\Header.astro:29 | long clickable label "{phones[0].label} Зателефонувати" without nowrap | Shorten the label or set nowrap |
| WARN | F4 | src\styles\home.css:106 | 2 filled primary-button recipes: .btn + .sticky-call__btn--call | One filled primary per page; demote the rest to outline/quiet variants |
| WARN | F6 | src\styles\home.css:223 | numeric selector .stat at display size without tabular figures | Add font-variant-numeric: tabular-nums |
| WARN | F17 | http://localhost:4321/:1 | [1440px] "Детальніше
: Люкс 1
Розділ у" squeezed to 103px wide over 4 lines (td.room-row__more) | A grid placement or a span ran wide; give the text its column back |

RESULT: PASS
